import { eq } from 'drizzle-orm';
import type { LightMyRequestResponse } from 'fastify';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { completarCpf } from '@fuse/shared';
import { descricaoCobrancaExtraApostila, NOME_COOKIE_APOSTILA, type ProdutoExtraApostila } from '@fuse/shared/api';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';
import { idsDaApostila } from '../src/servicos/apostilaOnline.js';
import { resumoPainel } from '../src/servicos/apostilaPainel.js';
import { preferirSem } from '../src/servicos/simulado.js';
import { usuario } from './ajuda.js';

/** D72: extras da apostila online (pacotes de simulados) e os simulados com crédito. */
let t: AmbienteTeste;
let n = 0;

beforeAll(async () => {
  t = await criarAmbienteTeste();
}, 60_000);
afterAll(() => t.fechar());

const cookieApostila = (r: LightMyRequestResponse) => {
  const c = r.cookies.find((x) => x.name === NOME_COOKIE_APOSTILA);
  return `${NOME_COOKIE_APOSTILA}=${c!.value}`;
};

async function cadastrar() {
  n++;
  const r = await t.chamar('apostilaCadastro', {
    corpo: {
      nome: `Lia Loja${n} Souza`,
      email: `loja${n}.${Date.now()}@teste.com`,
      cpf: completarCpf(String(300000000 + n * 7919 + (Date.now() % 1000) * 97).slice(-9)),
      celular: '42998765432',
      senha: 'senha-forte-123',
      aceiteTermos: true,
    },
  });
  expect(r.statusCode, r.body).toBe(201);
  const cookie = cookieApostila(r);
  const cargos = (await t.chamar('apostilaCargos')).json().cargos as { id: string; nome: string }[];
  const c = cargos.find((x) => x.nome === 'Agente Administrativo')!;
  expect((await t.chamar('apostilaMeAtualizar', { cookie, corpo: { cargoId: c.id } })).statusCode).toBe(200);
  return { id: r.json().usuario.id as string, cookie };
}

async function pagarPedido(id: string) {
  const [p] = await t.db.select().from(schema.pedidos).where(eq(schema.pedidos.id, id));
  expect((await t.webhook('PAYMENT_CONFIRMED', p!.asaasPaymentId!)).statusCode).toBe(200);
  await t.app.deps.aguardarTarefas();
  return p!;
}

async function comprarApostila(cookie: string) {
  const pix = await t.chamar('apostilaPix', { cookie });
  expect(pix.statusCode, pix.body).toBe(200);
  await pagarPedido(pix.json().pedidoId);
}

async function comprarExtra(cookie: string, produto: ProdutoExtraApostila) {
  const pix = await t.chamar('apostilaLojaPix', { cookie, params: { produto } });
  expect(pix.statusCode, pix.body).toBe(200);
  return pagarPedido(pix.json().pedidoId);
}

const creditos = async (cookie: string) => (await t.chamar('apostilaLoja', { cookie })).json().creditos as number;

describe('loja da apostila', () => {
  it('só abre para quem pagou a apostila', async () => {
    const a = await cadastrar();
    expect((await t.chamar('apostilaLoja', { cookie: a.cookie })).statusCode).toBe(402);
    expect((await t.chamar('apostilaLojaPix', { cookie: a.cookie, params: { produto: 'apostila_simulados_10' } })).statusCode).toBe(402);
    expect((await t.chamar('apostilaSimuladoCriar', { cookie: a.cookie, corpo: {} })).statusCode).toBe(402);
  });

  it('vende os pacotes pelos preços padrão; o intensivão ainda não', async () => {
    const a = await cadastrar();
    await comprarApostila(a.cookie);
    const loja = (await t.chamar('apostilaLoja', { cookie: a.cookie })).json();
    expect(loja).toMatchObject({ creditos: 0, intensivo: false });
    expect(loja.produtos.map((p: { produto: string; precoCentavos: number }) => [p.produto, p.precoCentavos])).toEqual([
      ['apostila_simulados_10', 2900],
      ['apostila_simulados_20', 4900],
      ['apostila_simulados_30', 6700],
    ]);
    const r = await t.chamar('apostilaLojaPix', { cookie: a.cookie, params: { produto: 'apostila_intensivo' } });
    expect(r.statusCode).toBe(409);
  });

  it('o pacote pago dá créditos, pode ser comprado de novo e o estorno tira os créditos', async () => {
    const a = await cadastrar();
    await comprarApostila(a.cookie);
    const p = await comprarExtra(a.cookie, 'apostila_simulados_10');
    expect(p).toMatchObject({ produto: 'apostila_simulados_10', valorCentavos: 2900, concursoId: null });
    expect(t.asaas.cobrancas.get(p.asaasPaymentId!)!.dados).toMatchObject({
      value: 29,
      description: descricaoCobrancaExtraApostila('apostila_simulados_10'),
    });
    const email = t.mailer.enviados.at(-1)!;
    expect(email.assunto).toBe('Pagamento confirmado: 10 simulados');
    expect(email.html).not.toMatch(/Fuse Aprova/);
    expect(await creditos(a.cookie)).toBe(10);
    expect((await t.chamar('apostilaLojaStatus', { cookie: a.cookie, params: { produto: 'apostila_simulados_10' } })).json()).toMatchObject({
      status: 'pago',
      pedidoId: p.id,
    });

    // De novo: soma.
    const p2 = await comprarExtra(a.cookie, 'apostila_simulados_20');
    expect(await creditos(a.cookie)).toBe(30);
    const p3 = await comprarExtra(a.cookie, 'apostila_simulados_10');
    expect(p3.id).not.toBe(p.id);
    expect(await creditos(a.cookie)).toBe(40);

    // A apostila continua liberada; o Fuse Aprova, não.
    expect((await usuario(t, a.id)).acesso).toBe(false);

    expect((await t.webhook('PAYMENT_REFUNDED', p2.asaasPaymentId!)).statusCode).toBe(200);
    await t.app.deps.aguardarTarefas();
    expect(await creditos(a.cookie)).toBe(20);
    expect(t.mailer.enviados.at(-1)!.texto).toMatch(/20 simulados saiu da sua conta/);
    expect((await t.chamar('apostilaMaterias', { cookie: a.cookie })).statusCode).toBe(200);

    const resumo = await resumoPainel(t.db, new Date());
    expect(resumo.extras.find((e) => e.nome === '10 simulados')!.vendas).toBeGreaterThanOrEqual(2);
  });
});

describe('troca de cargo (segurança)', () => {
  it('a 1ª escolha é livre; depois, 3 trocas e a 4ª é recusada; repetir o mesmo cargo não conta', async () => {
    const a = await cadastrar(); // já escolheu Agente Administrativo
    const cargos = (await t.chamar('apostilaCargos')).json().cargos as { id: string; nome: string }[];
    const outros = cargos.filter((c) => c.nome !== 'Agente Administrativo').slice(0, 4);
    expect(outros).toHaveLength(4);
    for (const c of outros.slice(0, 3)) {
      const r = await t.chamar('apostilaMeAtualizar', { cookie: a.cookie, corpo: { cargoId: c.id } });
      expect(r.statusCode, r.body).toBe(200);
    }
    const mesmo = await t.chamar('apostilaMeAtualizar', { cookie: a.cookie, corpo: { cargoId: outros[2]!.id } });
    expect(mesmo.statusCode).toBe(200);
    const quarta = await t.chamar('apostilaMeAtualizar', { cookie: a.cookie, corpo: { cargoId: outros[3]!.id } });
    expect(quarta.statusCode).toBe(409);
    expect(quarta.json().erro).toMatch(/trocou de cargo 3 vezes/);
    expect((await t.chamar('apostilaMe', { cookie: a.cookie })).json().cargo.id).toBe(outros[2]!.id);
  });
});

describe('simulados da apostila', () => {
  it('preferirSem: a lista sem as evitadas vem antes da original', () => {
    expect(preferirSem(new Set(['b']), [['a', 'b'], ['c']])).toEqual([['a'], ['a', 'b'], ['c'], ['c']]);
    expect(preferirSem(undefined, [['a']])).toEqual([['a']]);
  });

  it('sem crédito não começa; com crédito gasta 1, devolve o aberto e não dá XP nem liga', async () => {
    const a = await cadastrar();
    await comprarApostila(a.cookie);
    const sem = await t.chamar('apostilaSimuladoCriar', { cookie: a.cookie, corpo: { modo: 'prova' } });
    expect(sem.statusCode).toBe(409);
    expect(sem.json().codigo).toBe('sem_creditos');

    await comprarExtra(a.cookie, 'apostila_simulados_10');
    const s = await t.chamar('apostilaSimuladoCriar', { cookie: a.cookie, corpo: { modo: 'prova' } });
    expect(s.statusCode, s.body).toBe(200);
    expect(s.body).not.toMatch(/Fuse Aprova|"gabarito"/);
    const sim = s.json();
    expect(await creditos(a.cookie)).toBe(9);

    // Dois toques: o mesmo simulado, sem gastar outro crédito.
    const deNovo = await t.chamar('apostilaSimuladoCriar', { cookie: a.cookie, corpo: { modo: 'prova' } });
    expect(deNovo.json().id).toBe(sim.id);
    expect(await creditos(a.cookie)).toBe(9);

    // Fora das questões que a apostila já mostra (quando o banco tem questões para isso).
    const daApostila = new Set(await idsDaApostila(t.db, await usuario(t, a.id)));
    const ids = sim.questoes.map((q: { questao: { id: string } }) => q.questao.id) as string[];
    const repetidas = ids.filter((id) => daApostila.has(id)).length;
    expect(repetidas).toBeLessThan(32); // sem a preferência, o seed repete 32 das 40

    const q1 = ids[0]!;
    const resp = await t.chamar('apostilaSimuladoResposta', {
      cookie: a.cookie,
      params: { id: sim.id },
      corpo: { questaoId: q1, letra: 'A' },
    });
    expect(resp.statusCode, resp.body).toBe(200);
    for (const id of ids.slice(1)) {
      await t.chamar('apostilaSimuladoResposta', { cookie: a.cookie, params: { id: sim.id }, corpo: { questaoId: id, letra: 'B' } });
    }
    const ent = await t.chamar('apostilaSimuladoEntregar', { cookie: a.cookie, params: { id: sim.id } });
    expect(ent.statusCode, ent.body).toBe(200);
    expect(ent.json()).toMatchObject({ estado: 'entregue', situacao: 'corrigido', recompensa: false, xpGanho: 0 });
    expect(ent.body).not.toMatch(/Fuse Aprova/);
    const u = await usuario(t, a.id);
    expect(u.xpTotal).toBe(0);
    const naLiga = await t.db
      .select()
      .from(schema.ligasMembros)
      .where(eq(schema.ligasMembros.usuarioId, a.id));
    expect(naLiga).toHaveLength(0);

    const hist = (await t.chamar('apostilaSimulados', { cookie: a.cookie })).json();
    expect(hist.emAndamento).toBeNull();
    expect(hist.itens).toHaveLength(1);
    expect((await t.chamar('apostilaSimulado', { cookie: a.cookie, params: { id: sim.id } })).json().estado).toBe('entregue');
  });

  it('o simulado de um aluno não abre para outro', async () => {
    const a = await cadastrar();
    await comprarApostila(a.cookie);
    await comprarExtra(a.cookie, 'apostila_simulados_10');
    const sim = (await t.chamar('apostilaSimuladoCriar', { cookie: a.cookie, corpo: {} })).json();
    const b = await cadastrar();
    await comprarApostila(b.cookie);
    expect((await t.chamar('apostilaSimulado', { cookie: b.cookie, params: { id: sim.id } })).statusCode).toBe(404);
    expect((await t.chamar('apostilaSimuladoEntregar', { cookie: b.cookie, params: { id: sim.id } })).statusCode).toBe(404);
  });

  it('dois pedidos ao mesmo tempo gastam só o crédito que existe', async () => {
    const a = await cadastrar();
    await comprarApostila(a.cookie);
    await comprarExtra(a.cookie, 'apostila_simulados_10');
    // Deixa só 1 crédito: 9 simulados já começados e entregues.
    for (let i = 0; i < 9; i++) {
      const s = (await t.chamar('apostilaSimuladoCriar', { cookie: a.cookie, corpo: {} })).json();
      await t.chamar('apostilaSimuladoEntregar', { cookie: a.cookie, params: { id: s.id } });
    }
    expect(await creditos(a.cookie)).toBe(1);
    const rs = await Promise.all([1, 2].map(() => t.chamar('apostilaSimuladoCriar', { cookie: a.cookie, corpo: {} })));
    expect(rs.every((r) => r.statusCode === 200)).toBe(true);
    expect(rs[0]!.json().id).toBe(rs[1]!.json().id);
    expect(await creditos(a.cookie)).toBe(0);
  });
});
