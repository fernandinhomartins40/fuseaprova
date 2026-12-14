/**
 * D53: o pacote do edital não muda nada em Palmital. As funções "antes" são cópias fiéis das regras
 * de Palmital como estavam na D52 (commit 898ad4d), e o teste compara com as regras genéricas em
 * todos os cargos do edital, em todos os assuntos com regra e em várias contagens de questões.
 */
import { describe, expect, it } from 'vitest';
import { AREAS_CARGO } from '../dominio.js';
import { profissaoDoNomeDeCargo, type Profissao } from '../profissoes.js';
import {
  ASSUNTOS_LEI_DE_OUTRO_MUNICIPIO,
  areasDoAssuntoAutoralNo,
  assuntoForaDoCargo,
  codigoDoCargo,
  EDITAIS,
  pacoteDoConcurso,
  profissoesDoCargoNo,
  slugsComRegra,
  type AssuntoAutoral,
  type PacoteEdital,
} from './index.js';
import { ASSUNTOS_AUTORAIS_PALMITAL } from './palmital2026/autorais.js';
import { CARGOS_PALMITAL } from './palmital2026/cargos.js';
import { AREA_DO_CARGO_PALMITAL, PROFISSOES_DO_CARGO_PALMITAL } from './palmital2026/cargosApp.js';
import { PACOTE_PALMITAL_2026 as P } from './palmital2026/pacote.js';

/* ------------------------------------------- antes (D52, só Palmital, copiado) */
const antes = {
  codigo: (nome: string) => CARGOS_PALMITAL.find((c) => c.nome === nome)?.codigo ?? null,
  profissoes(nome: string): readonly Profissao[] {
    const doEdital = CARGOS_PALMITAL.find((c) => c.nome === nome);
    if (doEdital) return PROFISSOES_DO_CARGO_PALMITAL[doEdital.codigo] ?? [];
    const pelaRegra = profissaoDoNomeDeCargo(nome);
    return pelaRegra ? [pelaRegra] : [];
  },
  regra: (disciplina: string, slug: string) =>
    Object.values(ASSUNTOS_AUTORAIS_PALMITAL).find(
      (a) => a.disciplina === disciplina && a.slug === slug,
    ) ?? null,
  fora(
    a: { disciplina: string; slug: string; visiveis: number },
    codigo: number | null,
    min: number,
  ) {
    if (ASSUNTOS_LEI_DE_OUTRO_MUNICIPIO.has(a.slug)) return true;
    const regra = antes.regra(a.disciplina, a.slug);
    if (!regra) return false;
    const novo = ASSUNTOS_AUTORAIS_PALMITAL[regra.slug] === regra;
    const noCargo = regra.cargos === 'todos' || (codigo !== null && regra.cargos.includes(codigo));
    return (novo && !noCargo) || a.visiveis < min;
  },
  areas(a: AssuntoAutoral) {
    if (a.disciplina !== 'especificos') return [];
    if (a.cargos === 'todos') return [...AREAS_CARGO];
    return AREAS_CARGO.filter((area) =>
      (a.cargos as readonly number[]).some((c) => AREA_DO_CARGO_PALMITAL[c] === area),
    );
  },
};

const NOMES = [
  ...CARGOS_PALMITAL.map((c) => c.nome),
  // Cargos genéricos (antes do edital) e um sem regra.
  'Médico',
  'Professor',
  'Agente de Endemias',
  'Fiscal',
  'Recepcionista',
];
const ASSUNTOS = [
  ...Object.values(ASSUNTOS_AUTORAIS_PALMITAL).map((a) => ({ d: a.disciplina, s: a.slug })),
  ...[...ASSUNTOS_LEI_DE_OUTRO_MUNICIPIO].flatMap((s) => [
    { d: 'especificos', s },
    { d: 'gerais', s },
  ]),
  { d: 'gerais', s: 'atualidades' },
  { d: 'portugues', s: 'crase' },
  // O slug certo na disciplina errada não é a regra.
  { d: 'gerais', s: 'palmital-posturas' },
];

describe('pacote do edital: Palmital igual a antes (D53)', () => {
  it('código e profissões de cada cargo', () => {
    for (const nome of NOMES) {
      expect(codigoDoCargo(P, nome), nome).toBe(antes.codigo(nome));
      expect(profissoesDoCargoNo(P, nome), nome).toEqual(antes.profissoes(nome));
    }
  });

  it('assunto fora do cargo: todos os cargos × assuntos × contagens', () => {
    const codigos = [...CARGOS_PALMITAL.map((c) => c.codigo), null];
    let casos = 0;
    for (const codigo of codigos)
      for (const { d, s } of ASSUNTOS)
        for (const visiveis of [0, 4, 5, 6, 100]) {
          const a = { disciplina: d, slug: s, visiveis };
          // Palmital não tem prova da FAU no banco: nenhuma questão de lei municipal é de lá.
          expect(
            assuntoForaDoCargo(P, EDITAIS, { ...a, doMunicipio: 0 }, codigo, 5),
            `${codigo} ${d}/${s} ${visiveis}`,
          ).toBe(antes.fora(a, codigo, 5));
          casos++;
        }
    expect(casos).toBeGreaterThan(5000);
  }, 60_000);

  it('áreas da questão autoral', () => {
    for (const a of Object.values(ASSUNTOS_AUTORAIS_PALMITAL))
      expect(areasDoAssuntoAutoralNo(P, a), a.slug).toEqual(antes.areas(a));
  });

  it('o registro acha Palmital pelo slug do concurso', () => {
    expect(pacoteDoConcurso('palmital-pr-2026')).toBe(P);
    expect(pacoteDoConcurso('outro')).toBeNull();
    expect(pacoteDoConcurso(null)).toBeNull();
    expect(new Set(EDITAIS.map((p) => p.slug)).size).toBe(EDITAIS.length);
  });
});

describe('pacote do edital: concurso novo (D53)', () => {
  const N: PacoteEdital = {
    slug: 'outra-cidade-pr-2027',
    cargos: [
      { codigo: 101, nome: 'Fiscal de Obras' },
      { codigo: 102, nome: 'Enfermeiro' },
    ],
    areaDoCargo: { 101: 'administrativo', 102: 'saude_superior' },
    profissoesDoCargo: { 101: ['fiscal_obras'], 102: ['enfermagem'] },
    assuntosAutorais: {
      'outra-posturas': {
        disciplina: 'especificos',
        slug: 'outra-posturas',
        nome: 'Código de Posturas de Outra Cidade',
        cargos: [101],
      },
    },
    unidadeLeisLocais: null,
    temasDoEdital: {},
    bancasDoConcurso: ['Instituto Mais'],
  };
  const todos = [...EDITAIS, N];
  const a = (disciplina: string, slug: string, doMunicipio = 0) => ({
    disciplina,
    slug,
    visiveis: 50,
    doMunicipio,
  });

  it('profissões e código vêm do pacote do concurso, não de Palmital', () => {
    expect(codigoDoCargo(N, 'Fiscal de Obras')).toBe(101);
    expect(profissoesDoCargoNo(N, 'Enfermeiro')).toEqual(['enfermagem']);
    // Cargo de Palmital que não está no edital novo: a regra do nome.
    expect(profissoesDoCargoNo(N, 'Vigia 12X36')).toEqual(['vigia']);
  });

  it('as leis de Palmital saem do concurso novo; as dele ficam para o cargo da regra', () => {
    expect(assuntoForaDoCargo(N, todos, a('especificos', 'palmital-posturas'), 101, 5)).toBe(true);
    expect(assuntoForaDoCargo(N, todos, a('gerais', 'palmital-historia-geografia'), 101, 5)).toBe(
      true,
    );
    expect(assuntoForaDoCargo(N, todos, a('especificos', 'outra-posturas'), 101, 5)).toBe(false);
    expect(assuntoForaDoCargo(N, todos, a('especificos', 'outra-posturas'), 102, 5)).toBe(true);
    // E Palmital não vê as do concurso novo.
    expect(assuntoForaDoCargo(P, todos, a('especificos', 'outra-posturas'), 305, 5)).toBe(true);
    // Assunto que já existia e Palmital reaproveitou (regência) continua para todos.
    expect(assuntoForaDoCargo(N, todos, a('portugues', 'regencia'), 101, 5)).toBe(false);
  });

  it('lei municipal fica quando há questão de prova do município do concurso', () => {
    expect(assuntoForaDoCargo(N, todos, a('especificos', 'lei-organica-municipal'), 101, 5)).toBe(
      true,
    );
    expect(
      assuntoForaDoCargo(N, todos, a('especificos', 'lei-organica-municipal', 3), 101, 5),
    ).toBe(false);
  });

  it('concurso sem pacote: sai a lei de outra cidade e os assuntos novos de todos os pacotes', () => {
    expect(assuntoForaDoCargo(null, todos, a('especificos', 'palmital-posturas'), null, 5)).toBe(
      true,
    );
    expect(assuntoForaDoCargo(null, todos, a('portugues', 'regencia'), null, 5)).toBe(false);
    expect(slugsComRegra(todos)).toEqual(
      expect.arrayContaining(['realidade-municipal', 'palmital-posturas', 'outra-posturas']),
    );
  });
});
