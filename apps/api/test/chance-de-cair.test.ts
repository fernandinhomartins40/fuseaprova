import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { recalcularIncidencia, schema } from '@fuse/db';
import { ResponderResposta } from '@fuse/shared/api';
import { criarAmbienteTeste, type AmbienteTeste, type Aluno } from '../src/teste/index.js';
import { errada, gabaritos, licaoAtual } from './ajuda.js';

/**
 * D78: chance de cair. Provas e ligações inventadas para o teste (nunca dados da Quest): a 1ª questão
 * da lição vira questão de prova da FAU (banca de Palmital) que caiu em 3 provas.
 */
let t: AmbienteTeste;
let a: Aluno;
let sessaoId: string;
let ids: string[];
let provasFau: string[];

beforeAll(async () => {
  t = await criarAmbienteTeste();
  a = await t.alunoPago();
  const ini = await t.chamar('licaoIniciar', {
    cookie: a.cookie,
    params: { id: await licaoAtual(t, a.cookie) },
  });
  expect(ini.statusCode, ini.body).toBe(200);
  // D106: a barrinha vem em toda questão, já antes de responder, e não traz a resposta.
  for (const q of ini.json().questoes) {
    expect(q.chance).toMatchObject({ provas: expect.any(Number) });
    expect(q).not.toHaveProperty('gabarito');
  }
  sessaoId = ini.json().sessaoId;
  ids = ini.json().questoes.map((q: { id: string }) => q.id);

  const prova = async (
    banca: string,
    ano: number,
    status: 'ativa' | 'quarentena' | 'retirada' = 'ativa',
  ) => {
    const [p] = await t.db
      .insert(schema.provasOrigem)
      .values({
        banca,
        orgao: 'Prefeitura Teste',
        cargo: 'Agente Administrativo',
        ano,
        status,
        fonte: 'pci',
      })
      .returning();
    return p!.id;
  };
  const p1 = await prova('FAU-Unicentro', 2023);
  const p2 = await prova('FAU', 2024, 'quarentena');
  const p3 = await prova('FAU - Fundação de Apoio', 2025);
  provasFau = [p1, p2, p3];
  const retirada = await prova('FAU-Unicentro', 2026, 'retirada');
  const outra = await prova('Outra Banca', 2026);
  await t.db
    .update(schema.questoes)
    .set({ origem: 'fau_real', provaOrigemId: p1, numeroOrigem: 1 })
    .where(eq(schema.questoes.id, ids[0]!));
  await t.db
    .insert(schema.questoesProvas)
    .values([p2, p3, retirada, outra].map((p) => ({ questaoId: ids[0]!, provaOrigemId: p })));
  await recalcularIncidencia(t.db);
}, 120_000);
afterAll(() => t.fechar());

describe('chance de cair na correção (D78)', () => {
  it('vem depois de responder: 3 provas da banca, sem a retirada e sem a de outra banca', async () => {
    const gab = await gabaritos(t, ids);
    const r = await t.chamar('sessaoResponder', {
      cookie: a.cookie,
      params: { id: sessaoId },
      corpo: { questaoId: ids[0], resposta: errada(gab.get(ids[0]!)!), tempoMs: 4000 },
    });
    expect(r.statusCode, r.body).toBe(200);
    const j = ResponderResposta.parse(r.json());
    expect(j.chance).toMatchObject({ nivel: 'alta', provas: 3, provasDoCargo: 3, ultimoAno: 2025 });
  });

  it('questão autoral (sem prova) vem sem chance na correção (app antigo)', async () => {
    const gab = await gabaritos(t, ids);
    const r = await t.chamar('sessaoResponder', {
      cookie: a.cookie,
      params: { id: sessaoId },
      corpo: { questaoId: ids[1], resposta: errada(gab.get(ids[1]!)!), tempoMs: 4000 },
    });
    expect(r.statusCode, r.body).toBe(200);
    expect(r.json().chance).toBeNull();
  });

  it('a revisão traz primeiro a de chance alta, mesmo vencendo depois', async () => {
    // A autoral (ids[1]) vence antes da de prova (ids[0]).
    await t.db
      .update(schema.revisoes)
      .set({ venceEm: new Date('2026-10-01T00:00:00Z') })
      .where(eq(schema.revisoes.questaoId, ids[1]!));
    await t.db
      .update(schema.revisoes)
      .set({ venceEm: new Date('2026-10-10T00:00:00Z') })
      .where(eq(schema.revisoes.questaoId, ids[0]!));
    const rev = await t.chamar('revisaoIniciar', { cookie: a.cookie, corpo: {} });
    expect(rev.statusCode, rev.body).toBe(200);
    const q = rev.json().questoes.map((x: { id: string }) => x.id);
    expect(q.indexOf(ids[0])).toBe(0);
    expect(q).toContain(ids[1]);
  });

  it('"Mais cobradas": desempenho conta e o reforço traz as de chance alta não acertadas', async () => {
    const d = await t.chamar('desempenho', { cookie: a.cookie });
    expect(d.statusCode, d.body).toBe(200);
    expect(d.json().resumo.maisCobradas).toBe(1);
    const r = await t.chamar('reforcoIniciar', { cookie: a.cookie, corpo: { maisCobradas: true } });
    expect(r.statusCode, r.body).toBe(200);
    expect(r.json().questoes.map((x: { id: string }) => x.id)).toEqual([ids[0]]);
    expect(r.json().gastaVidas).toBe(false);
  });

  it('o simulado traz a chance de cada questão, no andamento e depois de entregue', async () => {
    const b = await t.alunoPago();
    const [cargo] = await t.db
      .select()
      .from(schema.cargos)
      .where(eq(schema.cargos.nome, 'Agente Administrativo'));
    const s = (
      await t.chamar('simuladoCriar', { cookie: b.cookie, corpo: { cargoId: cargo!.id } })
    ).json();
    const qs: string[] = s.questoes.map((q: { questao: { id: string } }) => q.questao.id);
    await t.db
      .insert(schema.questoesProvas)
      .values(provasFau.slice(0, 2).map((p) => ({ questaoId: qs[0]!, provaOrigemId: p })));
    await recalcularIncidencia(t.db);
    const andamento = await t.chamar('simuladoObter', { cookie: b.cookie, params: { id: s.id } });
    const chances = andamento.json().questoes.map((q: { questao: { chance: unknown } }) => q.questao.chance);
    expect(chances[0]).toMatchObject({ provas: 2, ultimoAno: 2024 });
    expect(chances.every(Boolean)).toBe(true);
    const gab = await gabaritos(t, qs);
    for (const q of qs) {
      const r = await t.chamar('simuladoResposta', {
        cookie: b.cookie,
        params: { id: s.id },
        corpo: { questaoId: q, letra: gab.get(q) },
      });
      expect(r.statusCode, r.body).toBe(200);
    }
    const res = (
      await t.chamar('simuladoEntregar', { cookie: b.cookie, params: { id: s.id } })
    ).json();
    const corrigida = (id: string) =>
      res.questoes.find((q: { questao: { id: string } }) => q.questao.id === id);
    expect(corrigida(qs[0]!).chance).toMatchObject({ provas: 2, ultimoAno: 2024 });
  });
});
