import { and, eq } from 'drizzle-orm';
import type { LightMyRequestResponse } from 'fastify';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { completarCpf } from '@fuse/shared';
import { NOME_COOKIE_APOSTILA } from '@fuse/shared/api';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';
import { criarConvitePainel } from '../src/servicos/apostilaPainelCli.js';
import { gerarCodigoTotp } from '../src/servicos/totp.js';

/** Painel da Apostila Certa, onda 1 (16/12/2026): as ações do dono, presas à marca apostila. */
let t: AmbienteTeste;
let dono: string;
let n = 0;
const SENHA = 'senha-do-dono-123';
const conf = { reconfirmacao: { senha: SENHA } };

const cookieApostila = (r: LightMyRequestResponse) => {
  const c = r.cookies.find((x) => x.name === NOME_COOKIE_APOSTILA);
  return `${NOME_COOKIE_APOSTILA}=${c!.value}`;
};

beforeAll(async () => {
  t = await criarAmbienteTeste();
  const { link } = await criarConvitePainel(t.db, 'https://apostilacerta.com', t.relogio.agora());
  const email = `dono-acoes${Date.now()}@apostila.com`;
  await t.chamar('apostilaPainelConvite', { corpo: { token: link.split('/painel/convite/')[1]!, nome: 'Dono da Apostila', email, senha: SENHA } });
  dono = cookieApostila(await t.chamar('apostilaPainelEntrar', { corpo: { email, senha: SENHA } }));
  const ini = await t.chamar('apostilaPainel2faIniciar', { cookie: dono });
  const segredo = (ini.json().chaveManual as string).replace(/\s+/g, '');
  await t.chamar('apostilaPainel2faAtivar', { cookie: dono, corpo: { codigo: gerarCodigoTotp(segredo, t.relogio.agora()) } });
}, 60_000);
afterAll(() => t.fechar());

async function cadastrar() {
  n++;
  const email = `acoes${n}.${Date.now()}@teste.com`;
  const r = await t.chamar('apostilaCadastro', {
    corpo: {
      nome: `Rui Acoes${n} Lima`,
      email,
      cpf: completarCpf(String(500000000 + n * 7919 + (Date.now() % 1000) * 97).slice(-9)),
      celular: '42998765432',
      senha: 'senha-forte-123',
      aceiteTermos: true,
    },
  });
  expect(r.statusCode, r.body).toBe(201);
  return { id: r.json().usuario.id as string, email, cookie: cookieApostila(r) };
}

async function comprarApostila(cookie: string) {
  const pix = await t.chamar('apostilaPix', { cookie });
  expect(pix.statusCode, pix.body).toBe(200);
  const [p] = await t.db.select().from(schema.pedidos).where(eq(schema.pedidos.id, pix.json().pedidoId));
  expect((await t.webhook('PAYMENT_CONFIRMED', p!.asaasPaymentId!)).statusCode).toBe(200);
  await t.app.deps.aguardarTarefas();
  return p!;
}

describe('painel da apostila: pagamentos', () => {
  it('filtra, exporta, estorna pelo Asaas uma vez só e o acesso cai no webhook', async () => {
    const a = await cadastrar();
    const p = await comprarApostila(a.cookie);
    const lista = (await t.chamar('apostilaPainelPagamentos', { cookie: dono, query: { status: 'pago', busca: a.email } })).json();
    expect(lista.pagamentos).toHaveLength(1);
    expect(lista.pagamentos[0]).toMatchObject({ produtoCodigo: 'apostila_online', reembolsoSolicitadoEm: null });
    expect((await t.chamar('apostilaPainelPagamentos', { cookie: dono, query: { status: 'pendente', busca: a.email } })).json().pagamentos).toHaveLength(0);

    const csv = await t.chamar('apostilaPainelPagamentosCsv', { cookie: dono, query: { busca: a.email } });
    expect(csv.statusCode, csv.body).toBe(200);
    expect(csv.json().conteudo).toContain(a.email);

    // Sem reconfirmação: não passa. Senha errada: não passa.
    expect((await t.chamar('apostilaPainelEstornar', { cookie: dono, params: { id: p.id }, corpo: {} })).statusCode).toBe(400);
    expect((await t.chamar('apostilaPainelEstornar', { cookie: dono, params: { id: p.id }, corpo: { reconfirmacao: { senha: 'errada' } } })).statusCode).toBeGreaterThanOrEqual(400);
    const e = await t.chamar('apostilaPainelEstornar', { cookie: dono, params: { id: p.id }, corpo: conf });
    expect(e.statusCode, e.body).toBe(200);
    expect(e.json().mensagem).toContain('Asaas');
    expect((await t.chamar('apostilaPainelEstornar', { cookie: dono, params: { id: p.id }, corpo: conf })).statusCode).toBe(409);

    expect((await t.webhook('PAYMENT_REFUNDED', p.asaasPaymentId!)).statusCode).toBe(200);
    await t.app.deps.aguardarTarefas();
    expect((await t.chamar('apostilaMaterias', { cookie: a.cookie })).statusCode).toBe(402);

    const aud = (await t.chamar('apostilaPainelAuditoria', { cookie: dono })).json().itens as { acao: string; alvo: string }[];
    expect(aud.some((x) => x.acao === 'pedido.reembolso' && x.alvo === `pedido:${p.id}`)).toBe(true);
    expect(aud.some((x) => x.acao === 'exportar.csv')).toBe(true);
  });

  it('não mexe em pedido nem em aluno do Fuse Aprova', async () => {
    const f = await t.alunoPago();
    const [p] = await t.db.select().from(schema.pedidos).where(eq(schema.pedidos.usuarioId, f.id));
    expect((await t.chamar('apostilaPainelEstornar', { cookie: dono, params: { id: p!.id }, corpo: conf })).statusCode).toBe(404);
    expect((await t.chamar('apostilaPainelReenviarEmail', { cookie: dono, params: { id: p!.id } })).statusCode).toBe(404);
    expect((await t.chamar('apostilaPainelCortesia', { cookie: dono, params: { id: f.id }, corpo: { produto: 'apostila_online', motivo: 'teste' } })).statusCode).toBe(404);
    expect((await t.chamar('apostilaPainelBloquear', { cookie: dono, params: { id: f.id }, corpo: { motivo: 'teste' } })).statusCode).toBe(404);
    expect((await t.chamar('apostilaPainelPagamentos', { cookie: dono, query: { busca: f.email } })).json().pagamentos).toHaveLength(0);
  });
});

describe('painel da apostila: ações no aluno', () => {
  it('cortesia libera sem receita, não repete a apostila e desfaz na hora', async () => {
    const a = await cadastrar();
    expect((await t.chamar('apostilaMaterias', { cookie: a.cookie })).statusCode).toBe(402);
    const antes = (await t.chamar('apostilaPainelResumo', { cookie: dono })).json().receitaCentavos;
    const c = await t.chamar('apostilaPainelCortesia', { cookie: dono, params: { id: a.id }, corpo: { produto: 'apostila_online', motivo: 'parceria' } });
    expect(c.statusCode, c.body).toBe(200);
    expect((await t.chamar('apostilaMaterias', { cookie: a.cookie })).statusCode).toBe(200);
    expect((await t.chamar('apostilaPainelCortesia', { cookie: dono, params: { id: a.id }, corpo: { produto: 'apostila_online', motivo: 'de novo' } })).statusCode).toBe(409);
    expect((await t.chamar('apostilaPainelCortesia', { cookie: dono, params: { id: a.id }, corpo: { produto: 'apostila_intensivo', motivo: 'ainda não' } })).statusCode).toBe(409);
    expect((await t.chamar('apostilaPainelCortesia', { cookie: dono, params: { id: a.id }, corpo: { produto: 'apostila_simulados_10', motivo: 'brinde' } })).statusCode).toBe(200);
    expect((await t.chamar('apostilaLoja', { cookie: a.cookie })).json().creditos).toBe(10);
    expect((await t.chamar('apostilaPainelResumo', { cookie: dono })).json().receitaCentavos).toBe(antes);

    const ficha = (await t.chamar('apostilaPainelAluno', { cookie: dono, params: { id: a.id } })).json();
    expect(ficha.extras).toMatchObject({ creditos: 10, simulados: 0, bloqueioMotivo: null });

    const [p] = await t.db
      .select()
      .from(schema.pedidos)
      .where(and(eq(schema.pedidos.usuarioId, a.id), eq(schema.pedidos.produto, 'apostila_online')));
    const e = await t.chamar('apostilaPainelEstornar', { cookie: dono, params: { id: p!.id }, corpo: conf });
    expect(e.statusCode, e.body).toBe(200);
    expect((await t.chamar('apostilaMaterias', { cookie: a.cookie })).statusCode).toBe(402);
  });

  it('bloqueia, desbloqueia, manda link de senha, encerra sessões e libera troca de cargo', async () => {
    const a = await cadastrar();
    const b = await t.chamar('apostilaPainelBloquear', { cookie: dono, params: { id: a.id }, corpo: { motivo: 'chargeback' } });
    expect(b.statusCode, b.body).toBe(200);
    expect((await t.chamar('apostilaMe', { cookie: a.cookie })).statusCode).toBe(401);
    expect((await t.chamar('apostilaPainelAluno', { cookie: dono, params: { id: a.id } })).json().extras.bloqueioMotivo).toBe('chargeback');
    expect((await t.chamar('apostilaPainelDesbloquear', { cookie: dono, params: { id: a.id } })).statusCode).toBe(200);

    const l = await t.chamar('apostilaPainelLinkSenha', { cookie: dono, params: { id: a.id }, corpo: { enviarEmail: true } });
    expect(l.statusCode, l.body).toBe(200);
    expect(l.json().link).toContain('/redefinir/');
    const token = (l.json().link as string).split('/redefinir/')[1]!;
    const r = await t.chamar('apostilaRedefinir', { corpo: { token, senha: 'senha-nova-456' } });
    expect(r.statusCode, r.body).toBe(200);

    const login = await t.chamar('apostilaLogin', { corpo: { email: a.email, senha: 'senha-nova-456' } });
    expect(login.statusCode).toBe(200);
    const cookie = cookieApostila(login);
    const s = await t.chamar('apostilaPainelEncerrarSessoes', { cookie: dono, params: { id: a.id } });
    expect(s.statusCode, s.body).toBe(200);
    expect((await t.chamar('apostilaMe', { cookie })).statusCode).toBe(401);

    // Troca de cargo: 3 no mês; o painel zera o limite.
    await t.chamar('apostilaPainelCortesia', { cookie: dono, params: { id: a.id }, corpo: { produto: 'apostila_online', motivo: 'teste' } });
    const c2 = cookieApostila(await t.chamar('apostilaLogin', { corpo: { email: a.email, senha: 'senha-nova-456' } }));
    const cargos = ((await t.chamar('apostilaCargos')).json().cargos as { id: string }[]).slice(0, 5);
    for (const c of cargos.slice(0, 4)) await t.chamar('apostilaMeAtualizar', { cookie: c2, corpo: { cargoId: c.id } });
    expect((await t.chamar('apostilaMeAtualizar', { cookie: c2, corpo: { cargoId: cargos[4]!.id } })).statusCode).toBe(409);
    expect((await t.chamar('apostilaPainelLiberarCargo', { cookie: dono, params: { id: a.id } })).statusCode).toBe(200);
    expect((await t.chamar('apostilaMeAtualizar', { cookie: c2, corpo: { cargoId: cargos[4]!.id } })).statusCode).toBe(200);
  });

  it('exporta e exclui (LGPD) só com reconfirmação', async () => {
    const a = await cadastrar();
    expect((await t.chamar('apostilaPainelExportar', { cookie: dono, params: { id: a.id }, corpo: {} })).statusCode).toBe(400);
    const x = await t.chamar('apostilaPainelExportar', { cookie: dono, params: { id: a.id }, corpo: conf });
    expect(x.statusCode, x.body).toBe(200);
    expect(JSON.stringify(x.json())).toContain(a.email);
    const d = await t.chamar('apostilaPainelAnonimizar', { cookie: dono, params: { id: a.id }, corpo: conf });
    expect(d.statusCode, d.body).toBe(200);
    expect((await t.chamar('apostilaLogin', { corpo: { email: a.email, senha: 'senha-forte-123' } })).statusCode).toBe(401);
    expect((await t.chamar('apostilaPainelAluno', { cookie: dono, params: { id: a.id } })).statusCode).toBe(404);
  });
});

describe('painel da apostila: preços', () => {
  it('muda o preço com reconfirmação e a loja passa a cobrar o novo', async () => {
    const p = (await t.chamar('apostilaPainelPrecos', { cookie: dono })).json().itens as { produto: string; precoCentavos: number }[];
    expect(p.find((i) => i.produto === 'apostila_simulados_10')!.precoCentavos).toBe(2900);
    expect((await t.chamar('apostilaPainelPrecosSalvar', { cookie: dono, corpo: { precos: [{ produto: 'apostila_simulados_10', precoCentavos: 50 }], ...conf } })).statusCode).toBe(400);
    const s = await t.chamar('apostilaPainelPrecosSalvar', { cookie: dono, corpo: { precos: [{ produto: 'apostila_simulados_10', precoCentavos: 3500 }], ...conf } });
    expect(s.statusCode, s.body).toBe(200);
    const a = await cadastrar();
    await comprarApostila(a.cookie);
    const loja = (await t.chamar('apostilaLoja', { cookie: a.cookie })).json();
    expect(loja.produtos.find((x: { produto: string }) => x.produto === 'apostila_simulados_10').precoCentavos).toBe(3500);
    const aud = (await t.chamar('apostilaPainelAuditoria', { cookie: dono })).json().itens as { acao: string }[];
    expect(aud.some((x) => x.acao === 'precos.salvar')).toBe(true);
  });
});
