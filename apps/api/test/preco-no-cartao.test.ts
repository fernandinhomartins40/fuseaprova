/**
 * D97: preço próprio no cartão, com mais parcelas, que entra quando a promoção acaba.
 */
import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';

const SLUG = 'palmital-pr-2026';
let t: AmbienteTeste;
beforeAll(async () => {
  t = await criarAmbienteTeste();
}, 90_000);
afterAll(() => t.fechar());

const definir = (dados: Partial<typeof schema.concursos.$inferInsert>) =>
  t.db.update(schema.concursos).set(dados).where(eq(schema.concursos.slug, SLUG));
const cartao = (cookie: string, corpo: object) => t.chamar('pagamentoCartao', { cookie, corpo });

describe('preço no cartão por concurso (D97)', () => {
  it('na promoção, Pix e cartão custam o mesmo e o cartão vai até 6x', async () => {
    await definir({ precoCentavos: 24700, promoCentavos: 19700, promoAte: '2099-12-31', cartaoCentavos: 29700, cartaoParcelas: 10 });
    const a = await t.cadastrar();
    expect((await cartao(a.cookie, { parcelas: 6 })).json()).toMatchObject({ valorCentavos: 19700 });
    expect((await cartao(a.cookie, { parcelas: 7 })).json().erro).toMatch(/até 6x/);
    expect((await t.chamar('publicoConcurso', { params: { slug: SLUG } })).json()).toMatchObject({ precoCentavos: 19700, cartaoCentavos: 19700, parcelasMax: 6 });
  });

  it('sem promoção, R$ 247 no Pix e R$ 297 em até 10x; o cupom desconta do preço de cada forma', async () => {
    await definir({ promoCentavos: null, promoAte: null });
    const a = await t.cadastrar();
    expect((await t.chamar('pagamentoPix', { cookie: a.cookie, corpo: {} })).json()).toMatchObject({ valorCentavos: 24700 });
    const dez = await cartao(a.cookie, { parcelas: 10 });
    expect(dez.statusCode, dez.body).toBe(200);
    expect(dez.json()).toMatchObject({ valorCentavos: 29700, parcelas: 10 });
    expect((await cartao(a.cookie, { parcelas: 11 })).statusCode).toBe(400);
    const meu = (await t.chamar('meusConcursos', { cookie: a.cookie })).json();
    expect([...meu.seguidos, ...meu.disponiveis].find((c: { precoCentavos: number }) => c.precoCentavos === 24700)).toMatchObject({ cartaoCentavos: 29700, parcelasMax: 10 });

    await t.db.insert(schema.cupons).values({ codigo: 'CEM', tipo: 'fixo', valor: 10_000 });
    expect((await t.chamar('pagamentoCupom', { cookie: a.cookie, corpo: { codigo: 'CEM' } })).json()).toMatchObject({ valorCentavos: 14700, valorCartaoCentavos: 19700 });
  });
});
