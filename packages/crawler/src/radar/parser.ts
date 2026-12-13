/**
 * Radar (plano de expansão, frente 3): lê a página de "inscrições abertas" de uma fonte e devolve
 * os concursos listados (link e título, e o que a lista já diz: UF, vagas, salário). Só lê o HTML
 * que o `ClienteHttp` buscou, com robots.txt e 1 requisição a cada 2 s por host.
 *
 * O PCI Concursos tem leitura própria (blocos `.ca` / `.cc` / `.cd` / `.ce` de cada concurso);
 * as páginas das bancas usam a leitura genérica (links cujo texto fala de concurso).
 */
import { load, type CheerioAPI } from 'cheerio';
import { chaveRadar } from '@fuse/shared';
import { limparEspacos } from '../util/texto.js';

export interface ItemListaRadar {
  url: string;
  titulo: string;
  uf: string | null;
  vagas: number | null;
  /** Data (AAAA-MM-DD) que a lista mostra, em geral o fim das inscrições. */
  inscricoesAte: string | null;
}

/** Máximo de itens de uma página (uma lista maior que isso é página errada). */
export const MAX_ITENS_PAGINA_RADAR = 400;

const RE_CONCURSO =
  /\b(concurso|processo seletivo|selec[aã]o|edital|prefeitura|c[aâ]mara municipal|aut[aá]rquia|cons[oó]rcio|instituto de previd[eê]ncia|servi[cç]o aut[oô]nomo)\b/i;
const RE_UF_FIM = /[-–(/]\s*([A-Z]{2})\)?\s*$/;
const RE_VAGAS = /(\d[\d.]*)\s+vagas?/i;
const RE_DATA = /(\d{2})\/(\d{2})\/(\d{4})/;

function absoluta(href: string, base: string): string | null {
  try {
    const u = new URL(href, base);
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString() : null;
  } catch {
    return null;
  }
}

function dataDe(texto: string): string | null {
  const m = RE_DATA.exec(texto);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : null;
}

function vagasDe(texto: string): number | null {
  const m = RE_VAGAS.exec(texto);
  if (!m) return null;
  const n = Number(m[1]!.replace(/\./g, ''));
  return Number.isInteger(n) ? n : null;
}

function ufDe(titulo: string): string | null {
  return RE_UF_FIM.exec(titulo)?.[1] ?? null;
}

function ehPci(url: string): boolean {
  return /(^|\.)pciconcursos\.com\.br$/i.test(new URL(url).hostname);
}

function lerPci($: CheerioAPI, base: string): ItemListaRadar[] {
  const itens: ItemListaRadar[] = [];
  $('div.ca').each((_, el) => {
    const ca = $(el);
    const a = ca.find('a[href]').first();
    const url = absoluta(a.attr('href') ?? '', base);
    const titulo = limparEspacos(a.attr('title') || a.text());
    if (!url || !titulo) return;
    const resto = ca.nextUntil('div.ca');
    const uf = limparEspacos(resto.filter('.cc').first().text());
    const detalhes = limparEspacos(resto.filter('.cd').first().text());
    const prazo = limparEspacos(resto.filter('.ce').first().text());
    itens.push({
      url,
      titulo,
      uf: /^[A-Z]{2}$/.test(uf) ? uf : ufDe(titulo),
      vagas: vagasDe(detalhes),
      inscricoesAte: dataDe(prazo),
    });
  });
  return itens;
}

function lerGenerico($: CheerioAPI, base: string): ItemListaRadar[] {
  const itens: ItemListaRadar[] = [];
  $('a[href]').each((_, el) => {
    const a = $(el);
    const titulo = limparEspacos(a.attr('title') || a.text());
    if (titulo.length < 10 || titulo.length > 250 || !RE_CONCURSO.test(titulo)) return;
    const url = absoluta(a.attr('href') ?? '', base);
    if (!url) return;
    const bloco = limparEspacos(a.closest('li, tr, article, .card, div').text());
    itens.push({ url, titulo, uf: ufDe(titulo), vagas: vagasDe(bloco), inscricoesAte: dataDe(bloco) });
  });
  return itens;
}

/** Concursos de uma página de lista. Sem repetição (pela `chaveRadar`) e sem a própria página. */
export function parseListaRadar(html: string, urlPagina: string): ItemListaRadar[] {
  const $ = load(html);
  const brutos = ehPci(urlPagina) ? lerPci($, urlPagina) : lerGenerico($, urlPagina);
  const propria = chaveRadar(urlPagina);
  const vistos = new Set<string>([propria]);
  const itens: ItemListaRadar[] = [];
  for (const i of brutos) {
    const chave = chaveRadar(i.url);
    if (vistos.has(chave)) continue;
    vistos.add(chave);
    itens.push(i);
    if (itens.length >= MAX_ITENS_PAGINA_RADAR) break;
  }
  return itens;
}

/** Texto visível de uma página de concurso (para a IA ler), sem scripts, menus e rodapés. */
export function textoDaPaginaRadar(html: string, maxCaracteres = 30_000): string {
  const $ = load(html);
  $('script, style, noscript, nav, header, footer, iframe, svg, form').remove();
  const principal = $('main, article, #conteudo, .conteudo, #content, .content').first();
  const texto = limparEspacos((principal.length ? principal : $('body')).text());
  return texto.slice(0, maxCaracteres);
}

/** Links de PDF de edital numa página de concurso. */
export function linksDeEditalRadar(html: string, urlPagina: string): string[] {
  const $ = load(html);
  const links = new Set<string>();
  $('a[href]').each((_, el) => {
    const a = $(el);
    const url = absoluta(a.attr('href') ?? '', urlPagina);
    if (!url) return;
    const texto = `${a.text()} ${url}`;
    if (/\.pdf(\?|$)/i.test(url) && /edital/i.test(texto)) links.add(url);
  });
  return [...links];
}
