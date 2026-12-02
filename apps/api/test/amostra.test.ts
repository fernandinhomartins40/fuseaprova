import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { FOLGA_AMOSTRA, QUESTOES_AMOSTRA } from '@fuse/shared';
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

/** Grava `n` tentativas antigas para o aluno, como se ele já tivesse respondido. */
async function gastar(id: string, n: number) {
  const qs = await t.db.select({ id: schema.questoes.id }).from(schema.questoes).limit(n);
  await t.db.insert(schema.tentativas).values(qs.map((q) => ({ usuarioId: id, questaoId: q.id, resposta: 'A' as const, acertou: false })));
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

  it('no limite, não começa outra lição (402 amostra_esgotada); a lição começada termina com folga', async () => {
    const a = await t.cadastrar();
    await cargo(a.cookie);
    await gastar(a.id, QUESTOES_AMOSTRA - 1);
    const id = await licaoAtual(t, a.cookie);
    const ini = await t.chamar('licaoIniciar', { cookie: a.cookie, params: { id } });
    expect(ini.statusCode, ini.body).toBe(200);
    const ses = ini.json();
    for (const q of ses.questoes) {
      const r = await t.chamar('sessaoResponder', { cookie: a.cookie, params: { id: ses.sessaoId }, corpo: { questaoId: q.id, resposta: 'A', tempoMs: 1000 } });
      expect(r.statusCode, r.body).toBe(200);
    }
    expect((await t.chamar('sessaoConcluir', { cookie: a.cookie, params: { id: ses.sessaoId } })).statusCode).toBe(200);
    const nova = await t.chamar('licaoIniciar', { cookie: a.cookie, params: { id: await licaoAtual(t, a.cookie) } });
    expect(nova.statusCode).toBe(402);
    expect(nova.json().codigo).toBe('amostra_esgotada');
  });

  it('responder também trava depois da folga, e quem paga segue sem limite', async () => {
    const a = await t.cadastrar();
    await cargo(a.cookie);
    await gastar(a.id, QUESTOES_AMOSTRA - 1);
    const ini = (await t.chamar('licaoIniciar', { cookie: a.cookie, params: { id: await licaoAtual(t, a.cookie) } })).json();
    await gastar(a.id, FOLGA_AMOSTRA + 1);
    const r = await t.chamar('sessaoResponder', { cookie: a.cookie, params: { id: ini.sessaoId }, corpo: { questaoId: ini.questoes[0].id, resposta: 'A', tempoMs: 1000 } });
    expect(r.statusCode).toBe(402);

    const pago = await t.alunoPago();
    await gastar(pago.id, QUESTOES_AMOSTRA + FOLGA_AMOSTRA + 5);
    expect((await t.chamar('meObter', { cookie: pago.cookie })).json().amostra).toBeNull();
    await fazerLicao(t, pago.cookie);
  });
});
