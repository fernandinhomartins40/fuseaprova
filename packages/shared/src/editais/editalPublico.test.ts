import { describe, expect, it } from 'vitest';
import {
  EditalPublicoSchema,
  linksDeInscricao,
  maiorSalario,
  totalDeVagas,
  vendaAberta,
  vendaEfetiva,
} from './editalPublico.js';
import { CARGOS_PALMITAL, DATAS_PALMITAL } from './palmital2026/cargos.js';
import { EDITAL_PUBLICO_PALMITAL } from './palmital2026/editalPublico.js';
import { EDITAIS, pacoteDoConcurso } from './index.js';
import { MONTAGENS } from './montagens.js';

describe('EditalPublico (D77)', () => {
  it('o de Palmital passa no schema e repete os dados de hoje', () => {
    const e = EditalPublicoSchema.parse(EDITAL_PUBLICO_PALMITAL);
    expect(e.cargos).toHaveLength(CARGOS_PALMITAL.length);
    expect(e.cronograma).toHaveLength(DATAS_PALMITAL.length);
    for (const [i, c] of CARGOS_PALMITAL.entries()) {
      expect(e.cargos[i]).toMatchObject({
        codigo: String(c.codigo),
        nome: c.nome,
        vagas: c.vagas,
        salario: c.remuneracao,
        taxa: c.taxa,
      });
    }
    expect(e.inscricoes).toEqual({ inicio: '2026-11-25', fim: '2026-12-27' });
    expect(pacoteDoConcurso('palmital-pr-2026')?.edital).toBe(EDITAL_PUBLICO_PALMITAL);
  });

  it('recusa edital sem cargos, sem link oficial ou com data errada', () => {
    const r = EditalPublicoSchema.safeParse({
      ...EDITAL_PUBLICO_PALMITAL,
      cargos: [],
      links: [],
      publicacao: '18/11/2026',
    });
    expect(r.success).toBe(false);
    const campos = r.success ? [] : r.error.issues.map((i) => i.path[0]);
    expect(campos).toEqual(expect.arrayContaining(['cargos', 'links', 'publicacao']));
  });

  it('D94: a inscrição é a página da banca, nunca PDF nem site da prefeitura', () => {
    const l = (titulo: string, url: string) => ({ titulo, url });
    const banca = l('Página do concurso na FURB', 'https://banca.example/concurso/1');
    const orgao = l('Concurso no site da Prefeitura de Exemplo', 'https://exemplo.example/c');
    const pdf = l('Edital', 'https://banca.example/edital.pdf');
    expect(linksDeInscricao({ links: [orgao, pdf, banca] })).toEqual([banca]);
    expect(linksDeInscricao({ links: [orgao, pdf] })).toEqual([orgao]);
    expect(linksDeInscricao({ links: [pdf] })).toEqual([]);
    const baixar = l('Edital nº 01/2026', 'https://banca.example/concursos/3343/download/');
    expect(linksDeInscricao({ links: [banca, baixar] })).toEqual([banca]);
  });

  it('D95: São Gonçalo fica sem data de prova, com o aviso da suspensão e a venda aberta', () => {
    const m = MONTAGENS.find((x) => x.slug === 'sao-goncalo-rj-2026')!;
    const e = EditalPublicoSchema.parse(m.edital);
    expect(m.dataProva).toBeNull();
    expect(e.aviso?.titulo).toBe('Prova suspensa pela Justiça');
    expect(e.inscricoes?.fim).toBe('2026-12-23');
    expect(e.cronograma.every((x) => x.inicio < '2027-01-01')).toBe(true);
    expect(vendaAberta({ venda: 'vendendo', dataProva: m.dataProva }, new Date('2027-03-01'))).toBe(
      true,
    );
  });

  it('D94: todo concurso tem de 1 a 2 páginas de inscrição (uma por edital em Campina Grande, Itaitinga, Jandira, Duartina e Franca), específicas e em https', () => {
    for (const p of EDITAIS) {
      const links = linksDeInscricao(p.edital!);
      // Campina Grande: geral, Guarda e Trânsito são três editais, cada um com a sua página de inscrição.
      // Itaitinga: idem, com os editais 01, 02 e 03. Jandira: quatro concursos na Vunesp. Duartina: três. Franca: a banca e a página
      // de cada um dos quatro editais na Prefeitura.
      const paginas: Record<string, number> = {
        'campina-grande-pb-2026': 3,
        'itaitinga-ce-2026': 3,
        'jandira-sp-2026': 4,
        'jandira-sp-2026-medio': 3,
        'duartina-sp-2026': 3,
        'franca-sp-2026': 5,
      };
      const maximo = paginas[p.slug] ?? 2;
      expect(links.length, p.slug).toBeGreaterThanOrEqual(1);
      expect(links.length, p.slug).toBeLessThanOrEqual(maximo);
      for (const { url } of links) expect(url, p.slug).toMatch(/^https:\/\//);
    }
  });

  it('venda aberta só com `vendendo` e até o fim do dia da prova em São Paulo', () => {
    const c = { venda: 'vendendo' as const, dataProva: '2027-02-21' };
    // 21/02 às 23h59 em SP = 22/02 02h59 UTC
    expect(vendaAberta(c, new Date('2027-02-22T02:59:00Z'))).toBe(true);
    expect(vendaAberta(c, new Date('2027-02-22T03:00:00Z'))).toBe(false);
    expect(vendaEfetiva(c, new Date('2027-02-22T03:00:00Z'))).toBe('vendas_encerradas');
    expect(vendaAberta({ ...c, venda: 'em_preparacao' }, new Date('2026-12-01'))).toBe(false);
    expect(vendaEfetiva({ ...c, venda: 'em_preparacao' }, new Date('2028-01-01'))).toBe(
      'em_preparacao',
    );
    expect(vendaAberta({ venda: 'vendendo', dataProva: null }, new Date('2030-01-01'))).toBe(true);
  });

  it('maior salário e total de vagas imediatas', () => {
    const e = {
      cargos: [
        { salario: 'R$ 1.518,00', vagas: '02 + CR' },
        { salario: 'R$ 12.345,67', vagas: 'CR' },
        { salario: 'a combinar', vagas: '3' },
      ],
    } as never;
    expect(maiorSalario(e)).toEqual({ texto: 'R$ 12.345,67', centavos: 1234567 });
    expect(totalDeVagas(e)).toBe(5);
    expect(maiorSalario({ cargos: [] })).toBeNull();
  });
});
