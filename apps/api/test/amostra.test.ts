import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { QUESTOES_AMOSTRA } from '@fuse/shared';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';
import { fazerLicao, licaoAtual } from './ajuda.js';

let t: AmbienteTeste;
beforeAll(async () => {
  t = await criarAmbienteTeste();
}, 60_000);
afterAll(() => t.fechar());

const cargo = async (cookie: string) => {
  const [c] = await t.db.select().from(schema.cargos).where(eq(schema.cargos.nome, 'Agente Administrativo'));
  await t.chamar('meAtualizar', { cookie, corpo: { cargoId: c!.id, onboardingConcluido: true } });
};

/** Grava uma sessão antiga com `n` questões entregues ao aluno (a amostra conta as entregues). */
async function gastar(id: string, n: number) {
  const qs = await t.db.select({ id: schema.questoes.id }).from(schema.questoes).limit(n);
  expect(qs.length).toBe(n);
  await t.db.insert(schema.sessoesEstudo).values({ usuarioId: id, tipo: 'licao', questoes: qs.map((q) => q.id), concluidaEm: new Date() });
}

describe('amostra grátis (D51)', () => {
  it('sem pagar, estuda a trilha e lições de verdade; o resto segue pago', async () => {
    const a = await t.cadastrar();
    await cargo(a.cookie);
    expect((await t.chamar('meObter', { cookie: a.cookie })).json()).toMatchObject({ acesso: false, amostra: { usadas: 0, limite: QUESTOES_AMOSTRA } });
    expect((await t.chamar('trilha', { cookie: a.cookie })).statusCode).toBe(200);
    const { inicio } = await fazerLicao(t, a.cookie, 1);
    const me = (await t.chamar('meObter', { cookie: a.cookie })).json();
    expect(me.amostra.usadas).toBe(inicio.questoes.length);
    for (const n of ['revisao', 'simuladosListar', 'liga', 'redacaoPainel', 'offlinePacote'] as const)
      expect((await t.chamar(n, { cookie: a.cookie })).statusCode, n).toBe(402);
  });

  it('a última lição só leva o que falta das 20; depois, 402 amostra_esgotada', async () => {
    const a = await t.cadastrar();
    await cargo(a.cookie);
    await gastar(a.id, QUESTOES_AMOSTRA - 1);
    const id = await licaoAtual(t, a.cookie);
    const ini = await t.chamar('licaoIniciar', { cookie: a.cookie, params: { id } });
    expect(ini.statusCode, ini.body).toBe(200);
    const ses = ini.json();
    expect(ses.questoes).toHaveLength(1);
    for (const q of ses.questoes) {
      const r = await t.chamar('sessaoResponder', { cookie: a.cookie, params: { id: ses.sessaoId }, corpo: { questaoId: q.id, resposta: 'A', tempoMs: 1000 } });
      expect(r.statusCode, r.body).toBe(200);
    }
    expect((await t.chamar('sessaoConcluir', { cookie: a.cookie, params: { id: ses.sessaoId } })).statusCode).toBe(200);
    const nova = await t.chamar('licaoIniciar', { cookie: a.cookie, params: { id: await licaoAtual(t, a.cookie) } });
    expect(nova.statusCode).toBe(402);
    expect(nova.json().codigo).toBe('amostra_esgotada');
  });

  it('abrir e abandonar lições não renova a amostra: conta as questões entregues, não as respondidas', async () => {
    const a = await t.cadastrar();
    await cargo(a.cookie);
    let entregues = 0;
    for (let i = 0; i < 20; i++) {
      const r = await t.chamar('licaoIniciar', { cookie: a.cookie, params: { id: await licaoAtual(t, a.cookie) } });
      if (r.statusCode === 402) break;
      expect(r.statusCode, r.body).toBe(200);
      entregues += r.json().questoes.length; // abandona sem responder
    }
    expect(entregues).toBe(QUESTOES_AMOSTRA);
    expect((await t.chamar('meObter', { cookie: a.cookie })).json().amostra.usadas).toBe(entregues);
  });

  it('pedidos em paralelo no limite abrem no máximo uma lição', async () => {
    const a = await t.cadastrar();
    await cargo(a.cookie);
    await gastar(a.id, QUESTOES_AMOSTRA - 1);
    const id = await licaoAtual(t, a.cookie);
    const rs = await Promise.all(Array.from({ length: 5 }, () => t.chamar('licaoIniciar', { cookie: a.cookie, params: { id } })));
    expect(rs.filter((r) => r.statusCode === 200)).toHaveLength(1);
  });

  it('o guia de teoria só abre a unidade que o aluno já alcança', async () => {
    const a = await t.cadastrar();
    await cargo(a.cookie);
    const trilha = (await t.chamar('trilha', { cookie: a.cookie })).json();
    const ids: string[] = trilha.unidades.map((u: { id: string }) => u.id);
    const codigos = await Promise.all(ids.map(async (id) => (await t.chamar('guia', { cookie: a.cookie, params: { unidadeId: id } })).statusCode));
    expect(codigos).toContain(200);
    if (ids.length > 1) expect(codigos).toContain(402);
  });

  it('excluir a conta e cadastrar de novo com o mesmo CPF não renova a amostra', async () => {
    const a = await t.cadastrar();
    await cargo(a.cookie);
    await gastar(a.id, QUESTOES_AMOSTRA - 2);
    const [linha] = await t.db.select({ cpf: schema.usuarios.cpf }).from(schema.usuarios).where(eq(schema.usuarios.id, a.id));
    expect((await t.chamar('meExcluir', { cookie: a.cookie, corpo: { senha: a.senha, confirmacao: 'EXCLUIR' } })).statusCode).toBe(200);
    const b = await t.cadastrar({ cpf: linha!.cpf! });
    await cargo(b.cookie);
    expect((await t.chamar('meObter', { cookie: b.cookie })).json().amostra.usadas).toBe(QUESTOES_AMOSTRA - 2);
    const ini = (await t.chamar('licaoIniciar', { cookie: b.cookie, params: { id: await licaoAtual(t, b.cookie) } })).json();
    expect(ini.questoes).toHaveLength(2);
    expect((await t.chamar('licaoIniciar', { cookie: b.cookie, params: { id: await licaoAtual(t, b.cookie) } })).statusCode).toBe(402);
  });

  it('responder trava quem passou de 20 (sessão antiga), e quem paga segue sem limite', async () => {
    const a = await t.cadastrar();
    await cargo(a.cookie);
    await gastar(a.id, QUESTOES_AMOSTRA - 1);
    const ini = (await t.chamar('licaoIniciar', { cookie: a.cookie, params: { id: await licaoAtual(t, a.cookie) } })).json();
    await gastar(a.id, 1);
    const r = await t.chamar('sessaoResponder', { cookie: a.cookie, params: { id: ini.sessaoId }, corpo: { questaoId: ini.questoes[0].id, resposta: 'A', tempoMs: 1000 } });
    expect(r.statusCode).toBe(402);

    const pago = await t.alunoPago();
    await gastar(pago.id, QUESTOES_AMOSTRA + 15);
    expect((await t.chamar('meObter', { cookie: pago.cookie })).json().amostra).toBeNull();
    await fazerLicao(t, pago.cookie);
  });
});
