import { describe, expect, it } from 'vitest';
import {
  areasDoAssuntoAutoral,
  ArquivoAutoral,
  ASSUNTOS_AUTORAIS_PALMITAL,
  assuntoForaDoCargoPalmital,
  cargosDivergentes,
  codigoDoCargoPalmital,
} from './autorais.js';
import { CARGOS_PALMITAL } from './cargos.js';

const R = ASSUNTOS_AUTORAIS_PALMITAL;
const fora = (chave: string, codigo: number | null, visiveis = 10) =>
  assuntoForaDoCargoPalmital(
    { disciplina: R[chave]!.disciplina, slug: R[chave]!.slug, visiveis },
    codigo,
    5,
  );

describe('assuntos autorais de Palmital (D52)', () => {
  it('as 14 regras citam só cargos do edital, e todo slug novo é igual à chave', () => {
    const codigos = new Set(CARGOS_PALMITAL.map((c) => c.codigo));
    expect(Object.keys(R)).toHaveLength(14);
    for (const [chave, a] of Object.entries(R)) {
      if (a.cargos !== 'todos') for (const c of a.cargos) expect(codigos, chave).toContain(c);
      if (
        a.slug.startsWith('palmital-') ||
        a.slug.startsWith('edu-') ||
        a.slug.startsWith('comum-')
      )
        expect(a.slug).toBe(chave);
    }
  });

  it('código do cargo pelo nome; cargo genérico fica sem código', () => {
    expect(codigoDoCargoPalmital('Fiscal de Obras')).toBe(305);
    expect(codigoDoCargoPalmital('Médico')).toBeNull();
  });

  it('assunto novo sai da trilha de quem não estuda e enquanto não tem uma lição publicada', () => {
    expect(fora('palmital-codigo-obras', 305)).toBe(false);
    expect(fora('palmital-codigo-obras', 403)).toBe(true);
    expect(fora('palmital-codigo-obras', null)).toBe(true);
    expect(fora('palmital-codigo-obras', 305, 4)).toBe(true);
    expect(fora('palmital-historia-geografia', null)).toBe(false);
    expect(fora('edu-eca-digital', 201)).toBe(false);
  });

  it('assunto que já existia fica para todos; só some com menos de 5 visíveis', () => {
    expect(fora('edu-novo-pne', 305)).toBe(false);
    expect(fora('comum-regencia', 403, 2)).toBe(true);
    expect(fora('comum-regencia', 403, 7)).toBe(false);
  });

  it('lei municipal de outra cidade sai para todos; assunto comum fica', () => {
    for (const slug of [
      'realidade-municipal',
      'lei-organica-municipal',
      'codigo-de-obras-e-posturas-municipal',
      'codigo-de-posturas',
    ])
      expect(
        assuntoForaDoCargoPalmital({ disciplina: 'especificos', slug, visiveis: 99 }, 305, 5),
      ).toBe(true);
    expect(
      assuntoForaDoCargoPalmital(
        { disciplina: 'gerais', slug: 'atualidades', visiveis: 0 },
        305,
        5,
      ),
    ).toBe(false);
  });

  it('áreas da questão: as dos cargos nos específicos, nenhuma nos comuns', () => {
    expect(areasDoAssuntoAutoral(R['palmital-zoneamento-parcelamento']!)).toEqual([
      'administrativo',
    ]);
    expect(areasDoAssuntoAutoral(R['edu-dcn-2013']!)).toEqual(['educacao']);
    expect(areasDoAssuntoAutoral(R['comum-regencia']!)).toEqual([]);
    expect(
      areasDoAssuntoAutoral({ disciplina: 'especificos', slug: 'x', nome: 'x', cargos: 'todos' }),
    ).toHaveLength(7);
  });

  it('arquivo: valida o formato, aceita alternativas em texto e avisa cargos divergentes', () => {
    const q = {
      enunciado: 'E?',
      alternativas: ['a', 'b', 'c', 'd', 'e'],
      gabarito: 'B',
      explicacao: 'Porque.',
      fonte: 'LC 10/2023, art. 1º',
    };
    const ok = ArquivoAutoral.parse({
      assunto: 'palmital-posturas',
      nome: 'Posturas',
      cargos: [305, 108],
      questoes: [q],
    });
    expect(ok.questoes[0]!.alternativas[1]).toEqual({ letra: 'B', texto: 'b' });
    expect(cargosDivergentes(ok)).toBe(false);
    // Como os arquivos reais trazem: códigos em texto e ["todos"].
    const txt = ArquivoAutoral.parse({
      assunto: 'palmital-posturas',
      nome: 'P',
      cargos: ['305', '108'],
      questoes: [q],
    });
    expect(txt.cargos).toEqual([305, 108]);
    expect(cargosDivergentes(txt)).toBe(false);
    expect(
      ArquivoAutoral.parse({
        assunto: 'comum-regencia',
        nome: 'R',
        cargos: ['todos'],
        questoes: [q],
      }).cargos,
    ).toBe('todos');
    expect(cargosDivergentes({ assunto: 'palmital-posturas', cargos: 'todos' })).toBe(true);
    expect(cargosDivergentes({ assunto: 'comum-regencia', cargos: 'todos' })).toBe(false);
    expect(
      ArquivoAutoral.safeParse({ assunto: 'inventado', nome: 'x', cargos: 'todos', questoes: [q] })
        .success,
    ).toBe(false);
    expect(
      ArquivoAutoral.safeParse({
        assunto: 'palmital-posturas',
        nome: 'x',
        cargos: 'todos',
        questoes: [{ ...q, fonte: '' }],
      }).success,
    ).toBe(false);
    const fora = [
      { letra: 'B', texto: 'b' },
      ...['A', 'C', 'D', 'E'].map((letra) => ({ letra, texto: letra })),
    ];
    expect(
      ArquivoAutoral.safeParse({
        assunto: 'palmital-posturas',
        nome: 'x',
        cargos: 'todos',
        questoes: [{ ...q, alternativas: fora }],
      }).success,
    ).toBe(false);
  });
});
