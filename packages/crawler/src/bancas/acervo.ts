/** Leitura e escrita do acervo (catalogo/<banca>.json e FILA.json) e derivação da fila. */
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import type { CertameBanca, DocumentoBanca, ItemFila } from './tipos.js';

export function chaveItem(
  banca: string,
  certame: string,
  cargo: string,
  urlCaderno: string,
): string {
  const norm = (s: string) =>
    s
      .normalize('NFKD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  const sufixo = urlCaderno ? norm(urlCaderno.split('/').pop() ?? '').slice(-40) : '';
  return [banca, norm(certame), norm(cargo || 'geral'), sufixo].filter(Boolean).join(':');
}

/**
 * Um item por caderno que tem gabarito DEFINITIVO. Sem definitivo não entra na fila
 * (regra do plano: nunca importar com o preliminar). Cadernos sem cargo casam com gabarito sem cargo.
 */
export function itensDaFila(banca: string, certames: CertameBanca[], agora: string): ItemFila[] {
  const itens: ItemFila[] = [];
  for (const c of certames) {
    const gabaritos = c.documentos.filter((d) => d.tipo === 'gabarito_definitivo');
    const gabaritoDe = (d: DocumentoBanca): DocumentoBanca | undefined =>
      gabaritos.find((g) => g.cargo && d.cargo && g.cargo === d.cargo) ??
      (gabaritos.length === 1 && !gabaritos[0]!.cargo ? gabaritos[0] : undefined);
    for (const d of c.documentos.filter((x) => x.tipo === 'caderno')) {
      const g = gabaritoDe(d);
      if (!g) continue;
      itens.push({
        id: chaveItem(banca, c.id, d.cargo ?? '', d.url),
        banca,
        certame: c.id,
        orgao: c.orgao,
        cargo: d.cargo ?? '',
        ...(c.ano !== undefined ? { ano: c.ano } : {}),
        urlCaderno: d.url,
        urlGabarito: g.url,
        estado: 'descoberto',
        atualizadoEm: agora,
      });
    }
  }
  return itens;
}

/** Junta itens novos à fila existente sem mexer no estado dos que já existem. */
export function mesclarFila(
  atual: ItemFila[],
  novos: ItemFila[],
): { fila: ItemFila[]; adicionados: number } {
  const ids = new Set(atual.map((i) => i.id));
  const extras = novos.filter((i) => !ids.has(i.id));
  return { fila: [...atual, ...extras], adicionados: extras.length };
}

async function lerJson<T>(caminho: string, padrao: T): Promise<T> {
  try {
    return JSON.parse(await readFile(caminho, 'utf8')) as T;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'ENOENT') return padrao;
    throw e;
  }
}

async function gravarJson(caminho: string, dados: unknown): Promise<void> {
  await mkdir(dirname(caminho), { recursive: true });
  const tmp = `${caminho}.tmp`;
  await writeFile(tmp, `${JSON.stringify(dados, null, 2)}\n`, 'utf8');
  await rename(tmp, caminho);
}

export const lerFila = (acervo: string) => lerJson<ItemFila[]>(join(acervo, 'FILA.json'), []);
export const gravarFila = (acervo: string, fila: ItemFila[]) =>
  gravarJson(join(acervo, 'FILA.json'), fila);
export const gravarCatalogo = (acervo: string, banca: string, certames: CertameBanca[]) =>
  gravarJson(join(acervo, 'catalogo', `${banca}.json`), { banca, certames });
export const lerCatalogo = (acervo: string, banca: string) =>
  lerJson<{ banca: string; certames: CertameBanca[] }>(join(acervo, 'catalogo', `${banca}.json`), {
    banca,
    certames: [],
  });
