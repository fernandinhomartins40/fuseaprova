/**
 * D58: escopo por concurso. Cada concurso só vê as questões de prova das suas bancas
 * (`bancasDoConcurso` do pacote do edital e a banca do próprio concurso). Questão autoral
 * aparece em todos.
 *
 * Um banco com Palmital (FAU) e um 2º concurso de outra banca. Entram questões das duas bancas,
 * ativas, nos mesmos assuntos. O aluno de Palmital não vê nenhuma da outra banca, e o aluno do
 * 2º concurso não vê nenhuma da FAU, em lições, treino, simulado e pacote offline.
 */
import { and, eq, inArray, sql } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { aplicarPacote, FORMATO_PACOTE, schema, type PacoteConteudo, type QuestaoPacote } from '@fuse/db';
import type { AreaCargo, SlugDisciplina } from '@fuse/shared';
import { chaveBanca } from '@fuse/shared/editais';
import { criarAmbienteTeste, type AmbienteTeste, type Aluno } from '../src/teste/index.js';
import { chaveBancaSql, questaoVisivel } from '../src/servicos/questoes.js';
import { consultar } from '../src/util.js';
import { fazerLicao, responderTudo } from './ajuda.js';

const INICIO = '2026-12-01T08:00:00-03:00';
const SLUG_OUTRO = 'teste-escopo-outra-banca-2026';
const URL_FAU = 'https://www.pciconcursos.com.br/provas/download/teste-escopo-fau-2025';
const URL_OUTRA = 'https://acervo.exemplo/provas/teste-escopo-outra-banca-2024';

interface Assunto {
  disciplina: SlugDisciplina;
  slug: string;
  nome: string;
  area: AreaCargo | null;
}

async function assuntosDaTrilha(t: AmbienteTeste): Promise<Assunto[]> {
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
  const vistos = new Map<string, Assunto>();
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
  return [...vistos.values()];
}

function pacoteDe(assuntos: Assunto[], url: string, banca: string, rotulo: string): PacoteConteudo {
  const questoes: QuestaoPacote[] = [];
  let n = 0;
  for (const a of assuntos)
    for (let i = 0; i < 3; i++) {
      n++;
      questoes.push({
        prova: url,
        numero: n,
        disciplina: a.disciplina,
        assunto: a.slug,
        areas: a.disciplina === 'especificos' ? [a.area ?? 'administrativo'] : [],
        dificuldade: 2,
        textoApoio: null,
        enunciado: `${rotulo}: enunciado ${n} (${a.disciplina}/${a.slug}).`,
        alternativas: (['A', 'B', 'C', 'D', 'E'] as const).map((letra) => ({
          letra,
          texto: `${rotulo} ${n} alternativa ${letra}`,
        })),
        gabarito: 'B',
        status: 'publicada',
        dica: 'Dica de teste.',
        explicacao: 'Explicação de teste.',
        dicaBolso: 'Bolso de teste.',
      });
    }
  const unicos = new Map(assuntos.map((a) => [`${a.disciplina}:${a.slug}`, a]));
  return {
    formato: FORMATO_PACOTE,
    assuntos: [...unicos.values()].map((a) => ({ disciplina: a.disciplina, slug: a.slug, nome: a.nome })),
    provas: [{ url, cargo: 'Agente Administrativo', ano: 2025, orgao: `Pref. ${rotulo}/PR`, banca }],
    questoes,
  };
}

async function idsDaProva(t: AmbienteTeste, url: string): Promise<Set<string>> {
  const [p] = await t.db.select().from(schema.provasOrigem).where(eq(schema.provasOrigem.urlPagina, url));
  expect(p?.status).toBe('ativa');
  const qs = await t.db
    .select({ id: schema.questoes.id })
    .from(schema.questoes)
    .where(eq(schema.questoes.provaOrigemId, p!.id));
  return new Set(qs.map((q) => q.id));
}

let t: AmbienteTeste;
let palmitalId: string;
let outroId: string;
let idsFau: Set<string>;
let idsOutra: Set<string>;

beforeAll(async () => {
  t = await criarAmbienteTeste({ inicio: INICIO });
  const adm = await t.admin();
  const [c] = await t.db.select().from(schema.concursos).orderBy(schema.concursos.criadoEm).limit(1);
  palmitalId = c!.id;
  const clone = await t.chamar('adminConcursoClonar', {
    cookie: adm.cookie,
    params: { id: palmitalId },
    corpo: {
      nome: 'Concurso de Teste de Outra Banca 2026',
      slug: SLUG_OUTRO,
      banca: 'Instituto Exemplo',
      orgao: 'Prefeitura de Teste',
      municipio: 'Teste',
      uf: 'PR',
      ano: 2026,
      dataProva: '2027-03-20',
    },
  });
  expect(clone.statusCode, clone.body).toBe(200);
  outroId = clone.json().concurso.id;
  // D77: só vende o concurso `vendendo` (decisão do superadmin).
  await t.db.update(schema.concursos).set({ venda: 'vendendo' }).where(eq(schema.concursos.id, outroId));
  const ativo = await t.chamar('adminConcursoAtualizar', {
    cookie: adm.cookie,
    params: { id: outroId },
    corpo: { ativo: true },
  });
  expect(ativo.statusCode, ativo.body).toBe(200);

  const assuntos = await assuntosDaTrilha(t);
  expect(assuntos.length).toBeGreaterThan(0);
  await aplicarPacote(t.db, pacoteDe(assuntos, URL_FAU, 'FAU-Unicentro', 'FAU'));
  await aplicarPacote(t.db, pacoteDe(assuntos, URL_OUTRA, 'Instituto Exemplo', 'OUTRA'), SLUG_OUTRO, {
    statusProva: 'ativa',
  });
  idsFau = await idsDaProva(t, URL_FAU);
  idsOutra = await idsDaProva(t, URL_OUTRA);
  expect(idsFau.size).toBeGreaterThan(0);
  expect(idsOutra.size).toBeGreaterThan(0);
}, 240_000);
afterAll(() => t?.fechar());

async function visiveis(escopo: Parameters<typeof questaoVisivel>[0]): Promise<Set<string>> {
  const todas = [...idsFau, ...idsOutra];
  const r = await t.db
    .select({ id: schema.questoes.id })
    .from(schema.questoes)
    .where(and(inArray(schema.questoes.id, todas), questaoVisivel(escopo)));
  return new Set(r.map((q) => q.id));
}

/** Aluno pago do 2º concurso: compra o acesso dele e escolhe o cargo de lá. */
async function alunoDoOutro(): Promise<Aluno> {
  const a = await t.cadastrar();
  const pix = await t.chamar('pagamentoPix', { cookie: a.cookie, corpo: { concursoId: outroId } });
  expect(pix.statusCode, pix.body).toBe(200);
  const [p] = await t.db.select().from(schema.pedidos).where(eq(schema.pedidos.id, pix.json().pedidoId));
  await t.webhook('PAYMENT_CONFIRMED', p!.asaasPaymentId!);
  await t.app.deps.aguardarTarefas();
  await t.db.update(schema.usuarios).set({ concursoId: outroId }).where(eq(schema.usuarios.id, a.id));
  const [cargo] = await t.db
    .select()
    .from(schema.cargos)
    .where(and(eq(schema.cargos.concursoId, outroId), eq(schema.cargos.nome, 'Agente Administrativo')));
  const me = await t.chamar('meAtualizar', {
    cookie: a.cookie,
    corpo: { cargoId: cargo!.id, onboardingConcluido: true },
  });
  expect(me.statusCode, me.body).toBe(200);
  return a;
}

/** Lições, treino, simulado e pacote offline do aluno: todos os ids de questão que ele recebe. */
async function oQueOAlunoVe(a: Aluno, cargoId: string): Promise<string[]> {
  const vistas: string[] = [];
  for (let i = 0; i < 3; i++) {
    const l = await fazerLicao(t, a.cookie, 2);
    vistas.push(...l.inicio.questoes.map((q: { id: string }) => q.id));
  }
  const ref = await t.chamar('reforcoIniciar', { cookie: a.cookie, corpo: {} });
  expect(ref.statusCode, ref.body).toBe(200);
  const treino = ref.json().questoes.map((q: { id: string }) => q.id) as string[];
  vistas.push(...treino);
  await responderTudo(t, a.cookie, ref.json().sessaoId, treino);
  const sm = await t.chamar('simuladoCriar', { cookie: a.cookie, corpo: { cargoId } });
  expect(sm.statusCode, sm.body).toBe(200);
  vistas.push(...sm.json().questoes.map((q: { questao: { id: string } }) => q.questao.id));
  const off = await t.chamar('offlinePacote', { cookie: a.cookie });
  expect(off.statusCode, off.body).toBe(200);
  const doPacote = [...off.body.matchAll(/"id":"([0-9a-f-]{36})"/g)].map((m) => m[1]!);
  expect(doPacote.length).toBeGreaterThan(0);
  vistas.push(...doPacote);
  return vistas;
}

describe('escopo por concurso (D58)', () => {
  it('a chave da banca no SQL é a mesma do shared', async () => {
    const nomes = ['FAU', 'FAU-Unicentro', ' fau/unicentro', 'Faurgs', 'Instituto Exemplo', 'Fundação Getúlio Vargas', 'IBFC', 'Instituto AOCP', 'Consulplan'];
    for (const n of nomes) {
      const [r] = await consultar<{ chave: string }>(t.db, sql`select ${chaveBancaSql(sql`${n}::text`)} as chave`);
      expect(r!.chave, n).toBe(chaveBanca(n));
    }
  });

  it('a visibilidade segue as bancas do concurso; sem escopo, vale tudo', async () => {
    expect(await visiveis({ concursoId: palmitalId })).toEqual(idsFau);
    expect(await visiveis({ concursoId: outroId })).toEqual(idsOutra);
    expect((await visiveis(null)).size).toBe(idsFau.size + idsOutra.size);
  });

  it('o aluno de Palmital nunca recebe questão da outra banca', async () => {
    const a = await t.alunoPago();
    expect(await visiveis({ usuarioId: a.id })).toEqual(idsFau);
    const [cargo] = await t.db
      .select()
      .from(schema.cargos)
      .where(and(eq(schema.cargos.concursoId, palmitalId), eq(schema.cargos.nome, 'Agente Administrativo')));
    const vistas = await oQueOAlunoVe(a, cargo!.id);
    expect(vistas.filter((id) => idsOutra.has(id))).toEqual([]);
    expect(vistas.some((id) => idsFau.has(id))).toBe(true);
  });

  it('o aluno do outro concurso nunca recebe questão da FAU', async () => {
    const a = await alunoDoOutro();
    expect(await visiveis({ usuarioId: a.id })).toEqual(idsOutra);
    const [cargo] = await t.db
      .select()
      .from(schema.cargos)
      .where(and(eq(schema.cargos.concursoId, outroId), eq(schema.cargos.nome, 'Agente Administrativo')));
    const vistas = await oQueOAlunoVe(a, cargo!.id);
    expect(vistas.filter((id) => idsFau.has(id))).toEqual([]);
    expect(vistas.some((id) => idsOutra.has(id))).toBe(true);
  });
});
