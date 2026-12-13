/**
 * Radar: leitura das páginas de "inscrições abertas". As páginas são sintéticas, no formato
 * observado do PCI e de sites de banca, porque esta sessão não acessa os sites (proxy). Ao rodar
 * de verdade, a aba "Fontes" mostra quantos itens cada fonte trouxe.
 */
import { describe, expect, it } from 'vitest';
import { linksDeEditalRadar, MAX_ITENS_PAGINA_RADAR, parseListaRadar, textoDaPaginaRadar } from '../src/index.js';

const PCI = `<html><body><div id="concursos">
<div class="ca"><a href="https://www.pciconcursos.com.br/noticias/prefeitura-de-palmeira-pr-abre-concurso" title="Prefeitura de Palmeira - PR">Prefeitura de Palmeira - PR</a></div>
<div class="cc">PR</div><div class="cd">35 vagas<br>até R$ 6.500,00<span>Diversos cargos</span></div><div class="ce"><span>20/01/2027</span></div>
<div class="ca"><a href="/noticias/camara-de-ivai-pr?utm_source=x">Câmara de Ivaí</a></div>
<div class="cc">--</div><div class="cd">1.200 vagas</div><div class="ce"></div>
<div class="ca"><a href="https://www.pciconcursos.com.br/noticias/prefeitura-de-palmeira-pr-abre-concurso/">Repetido</a></div>
<div class="ca"><a href="javascript:void(0)">Sem link</a></div>
</div></body></html>`;

const BANCA = `<html><body><nav><a href="/">Início</a><a href="/concursos">Concursos</a></nav>
<ul>
<li><a href="/concurso/123">Concurso Público Prefeitura de Teste/SC</a> 12 vagas - inscrições até 15/02/2027</li>
<li><a href="https://banca.exemplo/concurso/124">Processo Seletivo Simplificado - Câmara Municipal de Outra</a></li>
<li><a href="/noticias/1">Notícia sobre o tempo bom de hoje</a></li>
<li><a href="mailto:x@banca.exemplo">Fale com a comissão do concurso por e-mail</a></li>
</ul></body></html>`;

describe('parseListaRadar', () => {
  it('lê os blocos do PCI, com UF, vagas e prazo, sem repetir', () => {
    const r = parseListaRadar(PCI, 'https://www.pciconcursos.com.br/concursos/sul/');
    expect(r).toEqual([
      {
        url: 'https://www.pciconcursos.com.br/noticias/prefeitura-de-palmeira-pr-abre-concurso',
        titulo: 'Prefeitura de Palmeira - PR',
        uf: 'PR',
        vagas: 35,
        inscricoesAte: '2027-01-20',
      },
      {
        url: 'https://www.pciconcursos.com.br/noticias/camara-de-ivai-pr?utm_source=x',
        titulo: 'Câmara de Ivaí',
        uf: null,
        vagas: 1200,
        inscricoesAte: null,
      },
    ]);
  });

  it('nas outras fontes, pega os links que falam de concurso', () => {
    const r = parseListaRadar(BANCA, 'https://banca.exemplo/concursos');
    expect(r.map((i) => i.url)).toEqual(['https://banca.exemplo/concurso/123', 'https://banca.exemplo/concurso/124']);
    expect(r[0]).toMatchObject({ uf: 'SC', vagas: 12, inscricoesAte: '2027-02-15' });
    expect(r[1]).toMatchObject({ uf: null, vagas: null, inscricoesAte: null });
  });

  it('para no máximo de itens por página', () => {
    const muitos = Array.from({ length: MAX_ITENS_PAGINA_RADAR + 5 }, (_, i) => `<a href="/concurso/${i}">Concurso Público número ${i}</a>`).join('');
    expect(parseListaRadar(`<body>${muitos}</body>`, 'https://banca.exemplo/')).toHaveLength(MAX_ITENS_PAGINA_RADAR);
  });
});

describe('página de um concurso', () => {
  const PAGINA = `<html><head><script>var x=1</script></head><body><nav>Menu</nav>
  <main><h1>Prefeitura de Palmeira</h1><p>Inscrições até 20/01/2027.</p>
  <a href="/arquivos/edital-01-2026.pdf">Edital de abertura</a>
  <a href="/arquivos/anexo.pdf">Anexo I</a>
  <a href="https://outro.exemplo/Edital.PDF?v=2">Baixar</a></main><footer>Rodapé</footer></body></html>`;

  it('tira o texto principal, sem script, menu e rodapé', () => {
    const t = textoDaPaginaRadar(PAGINA);
    expect(t).toContain('Prefeitura de Palmeira');
    expect(t).not.toMatch(/Menu|Rodapé|var x/);
    expect(textoDaPaginaRadar('<body><p>abcdef</p></body>', 3)).toBe('abc');
  });

  it('acha os PDFs de edital', () => {
    expect(linksDeEditalRadar(PAGINA, 'https://pref.exemplo/concurso')).toEqual([
      'https://pref.exemplo/arquivos/edital-01-2026.pdf',
      'https://outro.exemplo/Edital.PDF?v=2',
    ]);
  });
});
