/**
 * TESTE DE NÃO REGRESSÃO DE PALMITAL (D57). NUNCA apague nem pule este teste.
 *
 * Dois bancos idênticos, com o seed de Palmital e um pacote de questões da FAU. No segundo
 * entra também um pacote de OUTRA banca, que fica em quarentena: questões publicadas dos
 * mesmos assuntos da trilha de Palmital (inclusive específicas da área administrativa) e um
 * assunto novo com questões suficientes para virar seção.
 *
 * O mesmo aluno de Palmital (mesmo relógio, mesmo sorteio) faz o mesmo caminho nos dois
 * bancos: trilha, lições, treino inteligente, revisão e simulado. Tudo tem de devolver
 * exatamente as mesmas questões, e nenhuma questão da outra banca pode aparecer.
 */
import { eq, inArray } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import {
  aplicarPacote,
  FORMATO_PACOTE,
  schema,
  type PacoteConteudo,
  type QuestaoPacote,
} from '@fuse/db';
import type { AreaCargo, SlugDisciplina } from '@fuse/shared';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';
import { fazerLicao, responderTudo } from './ajuda.js';

const INICIO = '2026-12-01T08:00:00-03:00';
const URL_FAU = 'https://www.pciconcursos.com.br/provas/download/teste-nao-regressao-fau-2025';
const URL_OUTRA = 'https://acervo.exemplo/provas/teste-nao-regressao-outra-banca-2024';

interface AssuntoTrilha {
  disciplina: SlugDisciplina;
  slug: string;
  nome: string;
  area: AreaCargo | null;
}

/** Assuntos das seções da trilha de Palmital, com a área da unidade. */
async function assuntosDaTrilha(t: AmbienteTeste): Promise<AssuntoTrilha[]> {
  const linhas = await t.db
    .select({
      slug: schema.assuntos.slug,
      nome: schema.assuntos.nome,
      disciplina: schema.disciplinas.slug,
      area: schema.unidades.area,
    })
    .from(schema.secoes)
    .innerJoin(schema.unidades, eq(schema.unidades.id, schema.secoes.unidadeId))
    .innerJoin(schema.concursos, eq(schema.concursos.id, schema.unidades.concursoId))
    .innerJoin(schema.assuntos, eq(schema.assuntos.id, schema.secoes.assuntoId))
    .innerJoin(schema.disciplinas, eq(schema.disciplinas.id, schema.assuntos.disciplinaId))
    .where(eq(schema.concursos.slug, 'palmital-pr-2026'));
  const vistos = new Map<string, AssuntoTrilha>();
  for (const l of linhas) {
    const area = (l.area ?? null) as AreaCargo | null;
    if (l.disciplina === 'especificos' && !area) continue;
    vistos.set(`${l.disciplina}:${l.slug}:${area}`, {
      disciplina: l.disciplina as SlugDisciplina,
      slug: l.slug,
      nome: l.nome,
      area,
    });
  }
  return [...vistos.values()].sort((a, b) =>
    `${a.disciplina}:${a.slug}:${a.area}`.localeCompare(`${b.disciplina}:${b.slug}:${b.area}`),
  );
}

function questaoDe(
  prova: string,
  numero: number,
  a: { disciplina: SlugDisciplina; slug: string; area: AreaCargo | null },
  rotulo: string,
): QuestaoPacote {
  return {
    prova,
    numero,
    disciplina: a.disciplina,
    assunto: a.slug,
    areas: a.disciplina === 'especificos' ? [a.area ?? 'administrativo'] : [],
    dificuldade: 2,
    textoApoio: null,
    enunciado: `${rotulo}: enunciado ${numero} (${a.disciplina}/${a.slug}).`,
    alternativas: (['A', 'B', 'C', 'D', 'E'] as const).map((letra) => ({
      letra,
      texto: `${rotulo} ${numero} alternativa ${letra}`,
    })),
    gabarito: 'C',
    status: 'publicada',
    dica: 'Dica de teste.',
    explicacao: 'Explicação de teste.',
    dicaBolso: 'Bolso de teste.',
  };
}

/** Pacote com `porAssunto` questões publicadas em cada assunto da trilha. */
function pacoteDe(
  assuntos: AssuntoTrilha[],
  prova: { url: string; orgao: string; banca?: string },
  rotulo: string,
  porAssunto: number,
  extra: AssuntoTrilha[] = [],
): PacoteConteudo {
  const todos = [...assuntos, ...extra];
  const questoes: QuestaoPacote[] = [];
  let n = 0;
  for (const a of todos)
    for (let i = 0; i < porAssunto; i++) questoes.push(questaoDe(prova.url, ++n, a, rotulo));
  const unicos = new Map(todos.map((a) => [`${a.disciplina}:${a.slug}`, a]));
  return {
    formato: FORMATO_PACOTE,
    // O nome igual ao do banco: aplicar o pacote não renomeia nada.
    assuntos: [...unicos.values()].map((a) => ({
      disciplina: a.disciplina,
      slug: a.slug,
      nome: a.nome,
    })),
    provas: [
      {
        url: prova.url,
        cargo: 'Agente Administrativo',
        ano: 2025,
        orgao: prova.orgao,
        ...(prova.banca ? { banca: prova.banca } : {}),
      },
    ],
    questoes,
  };
}

interface Caminho {
  trilha: unknown;
  licoes: string[][];
  treino: string[];
  revisao: { pendentes: number; questoes: string[] };
  simulado: string[];
  todas: string[];
}

/** Tira da trilha o que muda de um banco para o outro sem o aluno ver (nada, por enquanto). */
function trilhaComparavel(j: unknown): unknown {
  return JSON.parse(JSON.stringify(j), (k, v) => (k === 'versaoConteudo' ? undefined : v));
}

/** O caminho de um aluno de Palmital: sempre igual, com o mesmo relógio. */
async function percorrer(t: AmbienteTeste): Promise<Caminho> {
  t.relogio.definir(INICIO);
  const a = await t.alunoPago();
  const tr = await t.chamar('trilha', { cookie: a.cookie });
  expect(tr.statusCode, tr.body).toBe(200);
  const trilha = trilhaComparavel(tr.json());

  const licoes: string[][] = [];
  for (let i = 0; i < 4; i++) {
    const l = await fazerLicao(t, a.cookie, 2);
    licoes.push(l.inicio.questoes.map((q: { id: string }) => q.id));
  }

  const ref = await t.chamar('reforcoIniciar', { cookie: a.cookie, corpo: {} });
  expect(ref.statusCode, ref.body).toBe(200);
  const treino = ref.json().questoes.map((q: { id: string }) => q.id) as string[];
  await responderTudo(t, a.cookie, ref.json().sessaoId, treino, 3);
  expect(
    (await t.chamar('sessaoConcluir', { cookie: a.cookie, params: { id: ref.json().sessaoId } }))
      .statusCode,
  ).toBe(200);

  t.relogio.definir('2026-12-02T08:00:00-03:00');
  const pendentes = (await t.chamar('revisao', { cookie: a.cookie })).json().pendentes as number;
  const rv = await t.chamar('revisaoIniciar', { cookie: a.cookie, corpo: {} });
  expect(rv.statusCode, rv.body).toBe(200);
  const revisao = {
    pendentes,
    questoes: rv.json().questoes.map((q: { id: string }) => q.id) as string[],
  };
  await responderTudo(t, a.cookie, rv.json().sessaoId, revisao.questoes);

  const [cargo] = await t.db
    .select()
    .from(schema.cargos)
    .where(eq(schema.cargos.nome, 'Agente Administrativo'));
  const sm = await t.chamar('simuladoCriar', { cookie: a.cookie, corpo: { cargoId: cargo!.id } });
  expect(sm.statusCode, sm.body).toBe(200);
  const simulado = sm
    .json()
    .questoes.map((q: { questao: { id: string } }) => q.questao.id) as string[];

  const todas = [...licoes.flat(), ...treino, ...revisao.questoes, ...simulado];
  return { trilha, licoes, treino, revisao, simulado, todas };
}

let antes: AmbienteTeste;
let depois: AmbienteTeste;
let idsOutraBanca: Set<string>;
let caminhoAntes: Caminho;
let caminhoDepois: Caminho;

beforeAll(async () => {
  antes = await criarAmbienteTeste({ inicio: INICIO });
  depois = await criarAmbienteTeste({ inicio: INICIO });
  const assuntos = await assuntosDaTrilha(antes);
  expect(assuntos.length).toBeGreaterThan(0);
  expect(await assuntosDaTrilha(depois)).toEqual(assuntos);

  // Questões da FAU, nos dois bancos.
  const fau = pacoteDe(assuntos, { url: URL_FAU, orgao: 'Pref. Teste FAU/PR' }, 'FAU', 3);
  await aplicarPacote(antes.db, fau);
  await aplicarPacote(depois.db, fau);

  // Outra banca, só no segundo: entra em quarentena (sem --status-prova).
  const novo: AssuntoTrilha = {
    disciplina: 'portugues',
    slug: 'assunto-so-da-outra-banca',
    nome: 'Assunto só da outra banca',
    area: null,
  };
  const outra = pacoteDe(
    assuntos,
    { url: URL_OUTRA, orgao: 'Pref. Outra/PR', banca: 'Instituto Exemplo' },
    'OUTRA',
    8,
    [novo],
  );
  await aplicarPacote(depois.db, outra);

  const [prova] = await depois.db
    .select()
    .from(schema.provasOrigem)
    .where(eq(schema.provasOrigem.urlPagina, URL_OUTRA));
  expect(prova).toMatchObject({ banca: 'Instituto Exemplo', status: 'quarentena' });
  const qs = await depois.db
    .select({ id: schema.questoes.id, status: schema.questoes.status })
    .from(schema.questoes)
    .where(eq(schema.questoes.provaOrigemId, prova!.id));
  expect(qs.length).toBe(outra.questoes.length);
  expect(qs.every((q) => q.status === 'publicada')).toBe(true);
  idsOutraBanca = new Set(qs.map((q) => q.id));

  caminhoAntes = await percorrer(antes);
  caminhoDepois = await percorrer(depois);
}, 240_000);

afterAll(async () => {
  await antes?.fechar();
  await depois?.fechar();
});

describe('não regressão de Palmital (D57, nunca apague nem pule)', () => {
  it('a estrutura da trilha (unidades, seções e lições) não muda', async () => {
    const estrutura = async (t: AmbienteTeste) => ({
      unidades: (
        await t.db
          .select({ id: schema.unidades.id, titulo: schema.unidades.titulo })
          .from(schema.unidades)
      ).sort((a, b) => a.id.localeCompare(b.id)),
      secoes: (
        await t.db.select({ id: schema.secoes.id, ordem: schema.secoes.ordem }).from(schema.secoes)
      ).sort((a, b) => a.id.localeCompare(b.id)),
      licoes: (
        await t.db
          .select({ id: schema.licoes.id, secaoId: schema.licoes.secaoId })
          .from(schema.licoes)
      ).sort((a, b) => a.id.localeCompare(b.id)),
    });
    expect(await estrutura(depois)).toEqual(await estrutura(antes));
    expect(caminhoDepois.trilha).toEqual(caminhoAntes.trilha);
  });

  it('as lições da trilha sorteiam exatamente as mesmas questões', () => {
    expect(caminhoAntes.licoes.flat().length).toBeGreaterThan(0);
    expect(caminhoDepois.licoes).toEqual(caminhoAntes.licoes);
  });

  it('o treino inteligente devolve exatamente as mesmas questões', () => {
    expect(caminhoAntes.treino.length).toBeGreaterThan(0);
    expect(caminhoDepois.treino).toEqual(caminhoAntes.treino);
  });

  it('a revisão devolve exatamente as mesmas questões', () => {
    expect(caminhoAntes.revisao.questoes.length).toBeGreaterThan(0);
    expect(caminhoDepois.revisao).toEqual(caminhoAntes.revisao);
  });

  it('o simulado devolve exatamente as mesmas questões', () => {
    expect(caminhoAntes.simulado).toHaveLength(40);
    expect(caminhoDepois.simulado).toEqual(caminhoAntes.simulado);
  });

  it('nenhuma questão da outra banca aparece para o aluno', async () => {
    expect(idsOutraBanca.size).toBeGreaterThan(0);
    expect(caminhoDepois.todas.filter((id) => idsOutraBanca.has(id))).toEqual([]);
    const vistas = await depois.db
      .select({ id: schema.tentativas.questaoId })
      .from(schema.tentativas)
      .where(inArray(schema.tentativas.questaoId, [...idsOutraBanca]));
    expect(vistas).toEqual([]);
  });
});
