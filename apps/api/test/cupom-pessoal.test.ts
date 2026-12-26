/**
 * D96: convite pessoal (celular convidado, CPF e máximo de parcelas).
 */
import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';

let t: AmbienteTeste;
beforeAll(async () => {
  t = await criarAmbienteTeste();
}, 90_000);
afterAll(() => t.fechar());

const criar = (codigo: string, dados: Partial<typeof schema.cupons.$inferInsert>) =>
  t.db.insert(schema.cupons).values({ codigo, tipo: 'fixo', valor: 10_000, limiteUsos: 1, umPorAluno: true, parcelasMax: 2, ...dados });
const cupomDe = async (codigo: string) => (await t.db.select().from(schema.cupons).where(eq(schema.cupons.codigo, codigo)))[0]!;
const dadosDe = async (id: string) => (await t.db.select().from(schema.usuarios).where(eq(schema.usuarios.id, id)))[0]!;
const consultar = (cookie: string, codigo: string) => t.chamar('pagamentoCupom', { cookie, corpo: { codigo } });

describe('convite pessoal (D96)', () => {
  it('vale só para o WhatsApp convidado e prende ao CPF na primeira cobrança', async () => {
    const dono = await t.cadastrar();
    const outro = await t.cadastrar();
    await t.db.update(schema.usuarios).set({ celular: '42911112222' }).where(eq(schema.usuarios.id, dono.id));
    await t.db.update(schema.usuarios).set({ celular: '42933334444' }).where(eq(schema.usuarios.id, outro.id));
    // O WhatsApp antigo vem sem o nono dígito.
    await criar('NATALA', { celular: '4211112222' });

    expect((await consultar(outro.cookie, 'NATALA')).json().campos.cupom).toMatch(/pessoal/);
    expect((await t.chamar('pagamentoPix', { cookie: outro.cookie, corpo: { cupom: 'NATALA' } })).statusCode).toBe(400);
    expect((await consultar(dono.cookie, 'NATALA')).json()).toMatchObject({ valorCentavos: 29700, parcelasMax: 2 });
    expect((await cupomDe('NATALA')).cpf).toBeNull();

    const pix = await t.chamar('pagamentoPix', { cookie: dono.cookie, corpo: { cupom: 'NATALA' } });
    expect(pix.statusCode, pix.body).toBe(200);
    expect((await cupomDe('NATALA')).cpf).toBe((await dadosDe(dono.id)).cpf);

    // Outra conta com o mesmo celular não aproveita: o convite já é do CPF do dono.
    await t.db.update(schema.usuarios).set({ celular: '42911112222' }).where(eq(schema.usuarios.id, outro.id));
    expect((await consultar(outro.cookie, 'NATALA')).json().campos.cupom).toMatch(/pessoal/);
  });

  it('com CPF definido, só aquele CPF usa, mesmo com outro celular', async () => {
    const dono = await t.cadastrar();
    const outro = await t.cadastrar();
    await criar('NATALB', { cpf: (await dadosDe(dono.id)).cpf, celular: '42955556666' });
    expect((await consultar(dono.cookie, 'NATALB')).statusCode).toBe(200);
    expect((await consultar(outro.cookie, 'NATALB')).json().campos.cupom).toMatch(/pessoal/);
  });

  it('cartão até o máximo do cupom', async () => {
    const a = await t.cadastrar();
    await criar('NATALC', { cpf: (await dadosDe(a.id)).cpf });
    const tres = await t.chamar('pagamentoCartao', { cookie: a.cookie, corpo: { cupom: 'NATALC', parcelas: 3 } });
    expect(tres.statusCode).toBe(400);
    expect(tres.json().erro).toMatch(/até 2x/);
    const duas = await t.chamar('pagamentoCartao', { cookie: a.cookie, corpo: { cupom: 'NATALC', parcelas: 2 } });
    expect(duas.statusCode, duas.body).toBe(200);
    expect(duas.json()).toMatchObject({ parcelas: 2, valorCentavos: 29700 });
  });
});
