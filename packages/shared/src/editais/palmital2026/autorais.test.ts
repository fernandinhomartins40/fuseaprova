import { describe, expect, it } from 'vitest';
import {
  areasDoAssuntoAutoralNo,
  arquivoAutoralDo,
  assuntoForaDoCargo,
  cargosDivergentesNo,
  codigoDoCargo,
  numeroDaAlternativa,
  ordenarAlternativas,
  type AssuntoAutoral,
} from '../pacote.js';
import { ASSUNTOS_AUTORAIS_PALMITAL } from './autorais.js';
import { CARGOS_PALMITAL } from './cargos.js';
import { PACOTE_PALMITAL_2026 as P } from './pacote.js';

const codigoDoCargoPalmital = (nome: string) => codigoDoCargo(P, nome);
// Palmital não tem prova da FAU no banco: nenhuma questão de lei municipal é do município (D53).
const assuntoForaDoCargoPalmital = (
  a: { disciplina: string; slug: string; visiveis: number },
  codigo: number | null,
  minimo: number,
) => assuntoForaDoCargo(P, [P], { ...a, doMunicipio: 0 }, codigo, minimo);
const areasDoAssuntoAutoral = (a: AssuntoAutoral) => areasDoAssuntoAutoralNo(P, a);
const ArquivoAutoral = arquivoAutoralDo(P);
const cargosDivergentes = (a: Parameters<typeof cargosDivergentesNo>[1]) =>
  cargosDivergentesNo(P, a);

const R = ASSUNTOS_AUTORAIS_PALMITAL;
const fora = (chave: string, codigo: number | null, visiveis = 10) =>
  assuntoForaDoCargoPalmital(
    { disciplina: R[chave]!.disciplina, slug: R[chave]!.slug, visiveis },
    codigo,
    5,
  );

describe('assuntos autorais de Palmital (D52)', () => {
  it('as regras citam só cargos do edital, e todo slug novo é igual à chave', () => {
    const codigos = new Set(CARGOS_PALMITAL.map((c) => c.codigo));
    expect(Object.keys(R)).toHaveLength(35);
    for (const [chave, a] of Object.entries(R)) {
      if (a.cargos !== 'todos') for (const c of a.cargos) expect(codigos, chave).toContain(c);
      if (
        a.slug.startsWith('palmital-') ||
        a.slug.startsWith('edu-') ||
        a.slug.startsWith('comum-') ||
        a.slug.startsWith('saude-etica-')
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
    // D64: a ética de uma profissão não vai para outra.
    expect(fora('saude-etica-medica', 113)).toBe(false);
    expect(fora('saude-etica-medica', 119)).toBe(true);
    expect(fora('saude-etica-odontologia', 113)).toBe(true);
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
        { disciplina: 'gerais', slug: 'cultura-brasileira', visiveis: 0 },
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

describe('ordem das alternativas autorais (D52)', () => {
  const alt = (textos: string[]) => textos.map((texto, i) => ({ letra: 'ABCDE'[i]!, texto }));

  it('embaralha com semente: o gabarito acompanha e a mesma entrada dá a mesma ordem', () => {
    const entrada = alt(['certa', 'b', 'c', 'd', 'e']);
    const r = ordenarAlternativas(entrada, 'A', 'enunciado 1');
    expect(r).toEqual(ordenarAlternativas(entrada, 'A', 'enunciado 1'));
    expect(r.alternativas.find((a) => a.letra === r.gabarito)!.texto).toBe('certa');
    expect(r.alternativas.map((a) => a.letra).join('')).toBe('ABCDE');
    // A sequência repetida dos arquivos (E, C, A, D, B...) não sobrevive: 50 enunciados, gabaritos variados.
    const gabs = new Set(
      Array.from({ length: 50 }, (_, i) => ordenarAlternativas(entrada, 'A', `q${i}`).gabarito),
    );
    expect(gabs.size).toBe(5);
  });

  it('só números: ordem crescente', () => {
    const r = ordenarAlternativas(alt(['1961.', '1929.', 'R$ 1.250,50', '12%', '-3']), 'B', 'x');
    expect(r.alternativas.map((a) => a.texto)).toEqual([
      '-3',
      '12%',
      'R$ 1.250,50',
      '1929.',
      '1961.',
    ]);
    expect(r.gabarito).toBe('D');
    expect(numeroDaAlternativa('12 metros')).toBeNull();
  });

  it('alternativa que cita outra mantém a ordem', () => {
    const entrada = alt(['x', 'y', 'z', 'A e B estão corretas.', 'Todas as anteriores.']);
    expect(ordenarAlternativas(entrada, 'D', 's')).toEqual({
      alternativas: entrada,
      gabarito: 'D',
    });
  });
});
