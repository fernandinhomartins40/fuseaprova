import { and, eq } from 'drizzle-orm';
import type { LightMyRequestResponse } from 'fastify';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { schema } from '@fuse/db';
import { completarCpf } from '@fuse/shared';
import {
  descricaoCobrancaApostilaOnline,
  NOME_COOKIE_APOSTILA,
  NOME_COOKIE_SESSAO,
  PRECO_APOSTILA_ONLINE_CENTAVOS,
} from '@fuse/shared/api';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';
import { CHAVE_PRECO_APOSTILA_ONLINE } from '../src/servicos/apostilas.js';
import { QUESTOES_POR_MATERIA } from '../src/servicos/apostilaOnline.js';
import { gabaritos, errada, usuario } from './ajuda.js';
import { condicaoSegmento } from '../src/rotas/super/comunicacao.js';
import { sql } from 'drizzle-orm';

/** Plano da 2ª marca (M1): a apostila online, com conta, cookie e produto próprios. */
let t: AmbienteTeste;
let n = 0;

beforeAll(async () => {
  t = await criarAmbienteTeste();
}, 60_000);
afterAll(() => t.fechar());

const cookieApostila = (r: LightMyRequestResponse) => {
  const c = r.cookies.find((x) => x.name === NOME_COOKIE_APOSTILA);
  return c ? `${NOME_COOKIE_APOSTILA}=${c.value}` : undefined;
};
/** O mesmo token com o nome do cookie da outra marca. */
const trocarNome = (cookie: string, nome: string) => `${nome}=${cookie.split('=').slice(1).join('=')}`;

function dados(o: { email?: string; cpf?: string } = {}) {
  n++;
  return {
    nome: `Paula Apostila${n} Lima`,
    email: o.email ?? `apostila${n}.${Date.now()}@teste.com`,
    cpf: o.cpf ?? completarCpf(String(200000000 + n * 7919 + (Date.now() % 1000) * 97).slice(-9)),
    celular: '42998765432',
    senha: 'senha-forte-123',
    aceiteTermos: true,
  };
}

async function cadastrarApostila(o: { email?: string; cpf?: string } = {}) {
  const corpo = dados(o);
  const r = await t.chamar('apostilaCadastro', { corpo });
  expect(r.statusCode, r.body).toBe(201);
  return { id: r.json().usuario.id as string, email: corpo.email, cpf: corpo.cpf, senha: corpo.senha, cookie: cookieApostila(r)! };
}

async function escolherCargo(cookie: string, nome = 'Agente Administrativo') {
  const cargos = (await t.chamar('apostilaCargos')).json().cargos as { id: string; nome: string }[];
  const c = cargos.find((x) => x.nome === nome)!;
  const r = await t.chamar('apostilaMeAtualizar', { cookie, corpo: { cargoId: c.id } });
  expect(r.statusCode, r.body).toBe(200);
}

/** Gera o Pix da apostila e confirma pelo webhook. */
async function comprar(cookie: string) {
  const pix = await t.chamar('apostilaPix', { cookie });
  expect(pix.statusCode, pix.body).toBe(200);
  const [p] = await t.db.select().from(schema.pedidos).where(eq(schema.pedidos.id, pix.json().pedidoId));
  expect((await t.webhook('PAYMENT_CONFIRMED', p!.asaasPaymentId!)).statusCode).toBe(200);
  await t.app.deps.aguardarTarefas();
  return p!;
}

describe('apostila online: pagamento (402 e webhook)', () => {
  it('sem pagamento: matérias, matéria e responder respondem 402', async () => {
    const a = await cadastrarApostila();
    const me = (await t.chamar('apostilaMe', { cookie: a.cookie })).json();
    expect(me).toMatchObject({ comprado: false, cargo: null, precoCentavos: PRECO_APOSTILA_ONLINE_CENTAVOS });
    const [q] = await t.db.select({ id: schema.questoes.id, assuntoId: schema.questoes.assuntoId }).from(schema.questoes).where(eq(schema.questoes.status, 'publicada')).limit(1);
    expect((await t.chamar('apostilaMaterias', { cookie: a.cookie })).statusCode).toBe(402);
    expect((await t.chamar('apostilaMateria', { cookie: a.cookie, params: { id: q!.assuntoId } })).statusCode).toBe(402);
    const r = await t.chamar('apostilaResponder', { cookie: a.cookie, corpo: { questaoId: q!.id, letra: 'A' } });
    expect(r.statusCode).toBe(402);
    expect(r.json().codigo).toBe('sem_acesso');
  });

  it('o webhook do Pix libera só a apostila online, pelo preço da configuração', async () => {
    const a = await cadastrarApostila();
    const p = await comprar(a.cookie);
    expect(p).toMatchObject({ produto: 'apostila_online', concursoId: null, valorCentavos: PRECO_APOSTILA_ONLINE_CENTAVOS });
    expect(t.asaas.cobrancas.get(p.asaasPaymentId!)!.dados).toMatchObject({
      billingType: 'PIX',
      value: 97,
      description: descricaoCobrancaApostilaOnline(),
    });
    expect((await t.chamar('apostilaStatus', { cookie: a.cookie })).json()).toMatchObject({ comprado: true, status: 'pago' });
    expect((await t.chamar('apostilaMaterias', { cookie: a.cookie })).statusCode).toBe(200);
    // Não libera o Fuse Aprova (nem o acesso geral nem as apostilas em PDF).
    expect((await usuario(t, a.id)).acesso).toBe(false);
    expect((await t.db.select().from(schema.usuariosConcursos).where(eq(schema.usuariosConcursos.usuarioId, a.id))).length).toBe(0);
    // Já comprada: não gera outro Pix.
    expect((await t.chamar('apostilaPix', { cookie: a.cookie })).statusCode).toBe(409);

    // Preço editável (configuração `preco_apostila_online`).
    await t.db.insert(schema.configuracoes).values({ chave: CHAVE_PRECO_APOSTILA_ONLINE, valor: 5900 });
    const b = await cadastrarApostila();
    expect((await t.chamar('apostilaMe', { cookie: b.cookie })).json().precoCentavos).toBe(5900);
    expect((await t.chamar('apostilaPix', { cookie: b.cookie })).json().valorCentavos).toBe(5900);
    await t.db.delete(schema.configuracoes).where(eq(schema.configuracoes.chave, CHAVE_PRECO_APOSTILA_ONLINE));
  });

  it('D89: cartão em até 3x sem juros; pago, libera a apostila e cancela o Pix aberto', async () => {
    const a = await cadastrarApostila();
    const pix = (await t.chamar('apostilaPix', { cookie: a.cookie })).json();
    const r = await t.chamar('apostilaCartao', { cookie: a.cookie, corpo: { parcelas: 3 } });
    expect(r.statusCode, r.body).toBe(200);
    expect(r.json()).toMatchObject({ valorCentavos: 9700, parcelas: 3 });
    const pedido = async (id: string) => (await t.db.select().from(schema.pedidos).where(eq(schema.pedidos.id, id)))[0]!;
    const c = await pedido(r.json().pedidoId);
    expect(c).toMatchObject({ produto: 'apostila_online', concursoId: null, parcelas: 3, status: 'pendente' });
    expect(t.asaas.cobrancas.get(c.asaasPaymentId!)!.dados).toMatchObject({
      billingType: 'CREDIT_CARD',
      installmentCount: 3,
      totalValue: 97,
      description: descricaoCobrancaApostilaOnline(),
    });
    // O Pix continua o mesmo; o cartão com as mesmas parcelas é reaproveitado e com outras é trocado.
    expect((await t.chamar('apostilaPix', { cookie: a.cookie })).json().pedidoId).toBe(pix.pedidoId);
    expect((await t.chamar('apostilaCartao', { cookie: a.cookie, corpo: { parcelas: 3 } })).json().pedidoId).toBe(c.id);
    const c2 = await pedido((await t.chamar('apostilaCartao', { cookie: a.cookie, corpo: { parcelas: 2 } })).json().pedidoId);
    expect(c2.id).not.toBe(c.id);
    expect((await pedido(c.id)).status).toBe('vencido');
    expect((await t.chamar('apostilaCartao', { cookie: a.cookie, corpo: { parcelas: 4 } })).statusCode).toBe(400);
    // O Asaas informa o valor de UMA parcela.
    const w = await t.chamar('webhookAsaas', {
      headers: { 'asaas-access-token': t.config.asaas.webhookToken },
      corpo: { id: `evt_apostila_cartao_${c2.id}`, event: 'PAYMENT_CONFIRMED', payment: { id: c2.asaasPaymentId!, value: 48.5, netValue: 46, billingType: 'CREDIT_CARD' } },
    });
    expect(w.statusCode).toBe(200);
    await t.app.deps.aguardarTarefas();
    expect((await t.chamar('apostilaStatus', { cookie: a.cookie })).json().comprado).toBe(true);
    expect((await t.chamar('apostilaMaterias', { cookie: a.cookie })).statusCode).toBe(200);
    expect((await pedido(pix.pedidoId)).status).toBe('vencido');
    expect((await t.chamar('apostilaCartao', { cookie: a.cookie, corpo: { parcelas: 3 } })).statusCode).toBe(409);
  });

  it('D91: conta provisória sem CPF; completa os dados e só então gera a cobrança', async () => {
    const { cpf, ...semCpf } = dados();
    const r = await t.chamar('apostilaCadastro', { corpo: { ...semCpf, nome: 'Paula' } });
    expect(r.statusCode, r.body).toBe(201);
    const cookie = cookieApostila(r)!;
    expect((await t.chamar('apostilaMe', { cookie })).json()).toMatchObject({ nome: 'Paula', dadosCompletos: false });
    // Várias contas sem CPF convivem; sem os dados, não há cobrança.
    const { cpf: _outro, ...semCpf2 } = dados();
    const outra = cookieApostila(await t.chamar('apostilaCadastro', { corpo: semCpf2 }))!;
    expect(outra).toBeDefined();
    expect((await t.chamar('apostilaPix', { cookie })).statusCode).not.toBe(200);
    expect((await t.chamar('apostilaDados', { corpo: { nome: 'Paula Lima', cpf } })).statusCode).toBe(401);
    expect((await t.chamar('apostilaDados', { cookie, corpo: { nome: 'Paula', cpf } })).statusCode).toBe(400);
    expect((await t.chamar('apostilaDados', { cookie, corpo: { nome: 'Paula Lima', cpf: '11111111111' } })).statusCode).toBe(400);

    const ok = await t.chamar('apostilaDados', { cookie, corpo: { nome: 'Paula Lima', cpf } });
    expect(ok.statusCode, ok.body).toBe(200);
    expect(ok.json()).toMatchObject({ nome: 'Paula Lima', dadosCompletos: true });
    // Repetir o mesmo CPF não faz mal; trocar, ou usar o de outra conta, é recusado.
    expect((await t.chamar('apostilaDados', { cookie, corpo: { nome: 'Paula Lima', cpf } })).statusCode).toBe(200);
    expect((await t.chamar('apostilaDados', { cookie, corpo: { nome: 'Paula Lima', cpf: dados().cpf } })).statusCode).toBe(409);
    const repetido = await t.chamar('apostilaDados', { cookie: outra, corpo: { nome: 'Rita Souza', cpf } });
    expect(repetido.statusCode).toBe(409);
    expect(repetido.json().campos.cpf).toMatch(/outra conta/);
    await comprar(cookie);
    expect((await t.chamar('apostilaMaterias', { cookie })).statusCode).toBe(200);
  });

  it('D92: cadastro e compra avisam o painel só com a origem da Apostila Certa', async () => {
    const campanhas = t.app.deps.config.campanhas;
    const antes = { ...campanhas };
    Object.assign(campanhas, { url: 'https://painel.teste/campanhas/mcp', chave: 'zf_teste' });
    const envio = vi.fn(async (_url: string, _init: RequestInit) => new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', envio);
    try {
      const corpo = { ...dados(), origem: { fbc: 'fb.1.1000.abc', campanha: '500' } };
      const r = await t.chamar('apostilaCadastro', { corpo });
      expect(r.statusCode, r.body).toBe(201);
      const p = await comprar(cookieApostila(r)!);
      await vi.waitFor(() => expect(envio).toHaveBeenCalledTimes(2));
      const eventos = envio.mock.calls.map(([, init]) => JSON.parse(String(init.body)));
      expect(eventos[0]).toMatchObject({
        origem: 'apostilacerta',
        evento: 'cadastro',
        event_id: `cadastro-${r.json().usuario.id}`,
        fbc: 'fb.1.1000.abc',
        campanha: '500',
      });
      expect(eventos[1]).toMatchObject({ origem: 'apostilacerta', evento: 'compra', event_id: `compra-${p.id}`, valor: p.valorCentavos / 100 });
      for (const e of eventos) {
        expect(e.url).toContain('apostilacerta.com');
        // A política promete: nome e CPF não saem para a medição de anúncios.
        expect(JSON.stringify(e)).not.toContain(corpo.cpf);
        expect(JSON.stringify(e)).not.toContain(corpo.nome);
      }
    } finally {
      vi.unstubAllGlobals();
      Object.assign(campanhas, antes);
    }
  });

  it('o Pix do Fuse Aprova não libera a apostila', async () => {
    const f = await t.alunoPago();
    const a = await cadastrarApostila({ email: f.email });
    expect((await t.chamar('apostilaMaterias', { cookie: a.cookie })).statusCode).toBe(402);
  });
});

describe('apostila online: conteúdo sem vazar gabarito', () => {
  it('a matéria vem sem gabarito; a resposta traz o gabarito e guarda a marcação', async () => {
    const a = await cadastrarApostila();
    await escolherCargo(a.cookie);
    await comprar(a.cookie);
    const lista = (await t.chamar('apostilaMaterias', { cookie: a.cookie })).json();
    expect(lista.cargo.nome).toBe('Agente Administrativo');
    expect(lista.materias.length).toBeGreaterThan(1);
    expect(lista.materias.some((m: { disciplina: { slug: string } }) => m.disciplina.slug === 'especificos')).toBe(true);

    const mat = await t.chamar('apostilaMateria', { cookie: a.cookie, params: { id: lista.materias[0].id } });
    expect(mat.statusCode, mat.body).toBe(200);
    expect(mat.body).not.toMatch(/gabarito|explicacao|dicaBolso/);
    const j = mat.json();
    expect(j).toHaveProperty('introducao');
    // Ensina e pergunta: as questões trazem a mini-aula, sem repetir o mesmo texto.
    const aulas = j.questoes.map((q: { aula: { texto: string } | null }) => q.aula?.texto).filter(Boolean);
    expect(new Set(aulas).size).toBe(aulas.length);
    expect(j.questoes.length).toBeGreaterThan(0);
    expect(j.questoes.every((q: { marcacao: unknown }) => q.marcacao === null)).toBe(true);

    const [q1, q2] = j.questoes as { id: string }[];
    const gab = await gabaritos(t, [q1!.id, q2!.id]);
    const certo = await t.chamar('apostilaResponder', { cookie: a.cookie, corpo: { questaoId: q1!.id, letra: gab.get(q1!.id) } });
    expect(certo.statusCode, certo.body).toBe(200);
    expect(certo.json()).toMatchObject({ acertou: true, gabarito: gab.get(q1!.id) });
    expect(typeof certo.json().explicacao).toBe('string');
    const errou = await t.chamar('apostilaResponder', { cookie: a.cookie, corpo: { questaoId: q2!.id, letra: errada(gab.get(q2!.id)!) } });
    expect(errou.json()).toMatchObject({ acertou: false, gabarito: gab.get(q2!.id) });

    const depois = (await t.chamar('apostilaMateria', { cookie: a.cookie, params: { id: lista.materias[0].id } })).json();
    const marca = new Map(depois.questoes.map((q: { id: string; marcacao: string | null }) => [q.id, q.marcacao]));
    expect(marca.get(q1!.id)).toBe('acertou');
    expect(marca.get(q2!.id)).toBe('errou');
    // Responder de novo troca a marcação (fica a última).
    await t.chamar('apostilaResponder', { cookie: a.cookie, corpo: { questaoId: q2!.id, letra: gab.get(q2!.id) } });
    const [m] = await t.db.select().from(schema.apostilaRespostas).where(eq(schema.apostilaRespostas.questaoId, q2!.id));
    expect(m!.acertou).toBe(true);

    // Matéria que não é do cargo: 404.
    const outra = await t.chamar('apostilaMateria', { cookie: a.cookie, params: { id: '3f0c7a8e-2b1d-4c5e-9f00-0123456789ab' } });
    expect(outra.statusCode).toBe(404);
  });

  it('não há amostra grátis: sem pagamento nada abre', async () => {
    expect((await t.chamar('apostilaMaterias')).statusCode).toBe(401);
    const r = await t.app.inject({ method: 'GET', url: '/api/apostila/amostra' });
    expect(r.statusCode).toBe(404);
  });
});

describe('apostila online: uma marca não entra na outra', () => {
  it('o aluno da apostila (mesmo pago) não acessa nenhuma rota do Fuse Aprova', async () => {
    const a = await cadastrarApostila();
    await comprar(a.cookie);
    // O cookie da apostila não vale fora de /apostila/*.
    for (const rota of ['meObter', 'trilha', 'revisao', 'pagamentoStatus'] as const) {
      expect((await t.chamar(rota, { cookie: a.cookie })).statusCode, rota).toBe(401);
    }
    // E o mesmo token no cookie do Fuse Aprova é recusado pelas guardas (403).
    const comoFuse = trocarNome(a.cookie, NOME_COOKIE_SESSAO);
    for (const rota of ['meObter', 'trilha', 'revisao', 'pagamentoStatus'] as const) {
      expect((await t.chamar(rota, { cookie: comoFuse })).statusCode, rota).toBe(403);
    }
    expect((await t.chamar('pagamentoPix', { cookie: comoFuse })).statusCode).toBe(403);
    // O login do Fuse Aprova não acha a conta da apostila.
    const login = await t.chamar('authLogin', { corpo: { email: a.email, senha: a.senha } });
    expect(login.statusCode).toBe(401);
  });

  it('o aluno do Fuse Aprova (pago) não acessa a apostila', async () => {
    const f = await t.alunoPago();
    expect((await t.chamar('apostilaMaterias', { cookie: f.cookie })).statusCode).toBe(401);
    expect((await t.chamar('apostilaMe', { cookie: f.cookie })).statusCode).toBe(401);
    const comoApostila = trocarNome(f.cookie, NOME_COOKIE_APOSTILA);
    expect((await t.chamar('apostilaMaterias', { cookie: comoApostila })).statusCode).toBe(403);
    expect((await t.chamar('apostilaPix', { cookie: comoApostila })).statusCode).toBe(403);
    const login = await t.chamar('apostilaLogin', { corpo: { email: f.email, senha: f.senha } });
    expect(login.statusCode).toBe(401);
  });

  it('a comunicação do Fuse Aprova (e-mail e push em massa) nunca chega a quem é só da apostila', async () => {
    const a = await cadastrarApostila();
    await t.db.update(schema.usuarios).set({ marketing: true }).where(eq(schema.usuarios.id, a.id));
    const f = await t.alunoPago();
    await t.db.update(schema.usuarios).set({ marketing: true, acesso: false }).where(eq(schema.usuarios.id, f.id));
    const cond = condicaoSegmento('email', 'sem_pagamento', null, new Date());
    const r = await t.db.execute(sql`select u.id from usuarios u where ${cond}`);
    const ids = ((r as unknown as { rows?: { id: string }[] }).rows ?? (r as unknown as { id: string }[])).map((x) => x.id);
    expect(ids).toContain(f.id); // o aluno do Fuse Aprova sem pagamento continua no segmento
    expect(ids).not.toContain(a.id);
  });

  it('o mesmo e-mail e CPF podem ter conta nas duas marcas, e cada login abre a sua', async () => {
    const corpo = dados();
    const f = await t.cadastrar({ email: corpo.email, cpf: corpo.cpf });
    const a = await cadastrarApostila({ email: corpo.email, cpf: corpo.cpf });
    expect(a.id).not.toBe(f.id);
    // Na mesma marca, continua único.
    const dup = await t.chamar('apostilaCadastro', { corpo: { ...dados(), cpf: corpo.cpf } });
    expect(dup.statusCode).toBe(409);
    expect((await t.chamar('authCadastro', { corpo: { ...dados(), email: corpo.email } })).statusCode).toBe(409);

    const lf = await t.chamar('authLogin', { corpo: { email: corpo.email, senha: corpo.senha } });
    expect(lf.statusCode).toBe(200);
    expect(lf.json().usuario.id).toBe(f.id);
    const la = await t.chamar('apostilaLogin', { corpo: { email: corpo.email, senha: corpo.senha } });
    expect(la.statusCode).toBe(200);
    expect(la.json().usuario.id).toBe(a.id);
    expect(cookieApostila(la)).toBeDefined();
    expect(la.cookies.some((c) => c.name === NOME_COOKIE_SESSAO)).toBe(false);
    const [u] = await t.db.select().from(schema.usuarios).where(eq(schema.usuarios.id, f.id));
    expect(u!.marca).toBe('fuse');

    // Sair da apostila não derruba a sessão do Fuse Aprova.
    expect((await t.chamar('apostilaSair', { cookie: a.cookie })).statusCode).toBe(200);
    expect((await t.chamar('apostilaMe', { cookie: a.cookie })).statusCode).toBe(401);
    expect((await t.chamar('meObter', { cookie: f.cookie })).statusCode).toBe(200);
  });
});

describe('apostila online: conta, senha e e-mails da marca', () => {
  const daMarca = (m: { remetente?: string; html: string; texto: string; assunto: string }) => {
    expect(m.remetente).toMatch(/Apostila Certa/);
    expect(`${m.html}${m.texto}${m.assunto}`).not.toMatch(/fuse ?aprova|fuseaprova/i);
  };

  it('cadastro e pagamento mandam e-mails da Apostila Certa, sem o nome do Fuse', async () => {
    const a = await cadastrarApostila();
    await t.app.deps.aguardarTarefas();
    const boasVindas = t.mailer.enviados.at(-1)!;
    expect(boasVindas.para).toBe(a.email);
    daMarca(boasVindas);
    const p = await comprar(a.cookie);
    const liberada = t.mailer.enviados.at(-1)!;
    expect(liberada.assunto).toMatch(/liberada/);
    expect(liberada.html).toContain('apostilacerta.com/email/logo.png');
    daMarca(liberada);
    expect((await t.webhook('PAYMENT_REFUNDED', p.asaasPaymentId!)).statusCode).toBe(200);
    await t.app.deps.aguardarTarefas();
    const reembolso = t.mailer.enviados.at(-1)!;
    expect(reembolso.assunto).toMatch(/reembolso/i);
    daMarca(reembolso);
  });

  it('recuperar: mesma resposta sempre; o link redefine, encerra as sessões e entra', async () => {
    const a = await cadastrarApostila();
    await t.app.deps.aguardarTarefas();
    const antes = t.mailer.enviados.length;
    const inexistente = await t.chamar('apostilaRecuperar', { corpo: { email: `ninguem.${Date.now()}@teste.com` } });
    const r = await t.chamar('apostilaRecuperar', { corpo: { email: a.email } });
    expect(r.statusCode).toBe(200);
    expect(inexistente.json()).toEqual(r.json());
    await t.app.deps.aguardarTarefas();
    expect(t.mailer.enviados.length).toBe(antes + 1);
    const email = t.mailer.enviados.at(-1)!;
    daMarca(email);
    const token = /\/redefinir\/([\w-]+)/.exec(email.texto)![1]!;
    // O token da apostila não serve na redefinição do Fuse Aprova.
    expect((await t.chamar('authRedefinir', { corpo: { token, senha: 'outra-senha-456' } })).statusCode).toBe(400);
    const red = await t.chamar('apostilaRedefinir', { corpo: { token, senha: 'outra-senha-456' } });
    expect(red.statusCode, red.body).toBe(200);
    expect(cookieApostila(red)).toBeDefined();
    expect((await t.chamar('apostilaMe', { cookie: a.cookie })).statusCode).toBe(401);
    expect((await t.chamar('apostilaRedefinir', { corpo: { token, senha: 'mais-uma-789' } })).statusCode).toBe(400);
    expect((await t.chamar('apostilaLogin', { corpo: { email: a.email, senha: 'outra-senha-456' } })).statusCode).toBe(200);
  });

  it('a conta do Fuse Aprova não recebe link pela apostila', async () => {
    const f = await t.alunoPago();
    const u = await usuario(t, f.id);
    await t.app.deps.aguardarTarefas();
    const antes = t.mailer.enviados.length;
    expect((await t.chamar('apostilaRecuperar', { corpo: { email: u.email } })).statusCode).toBe(200);
    await t.app.deps.aguardarTarefas();
    expect(t.mailer.enviados.length).toBe(antes);
  });

  it('trocar senha confere a atual e derruba as outras sessões', async () => {
    const a = await cadastrarApostila();
    const outra = cookieApostila(await t.chamar('apostilaLogin', { corpo: { email: a.email, senha: a.senha } }))!;
    const errada = await t.chamar('apostilaSenha', { cookie: a.cookie, corpo: { senhaAtual: 'nao-e-essa-1', novaSenha: 'nova-senha-321' } });
    expect(errada.statusCode).toBe(400);
    const ok = await t.chamar('apostilaSenha', { cookie: a.cookie, corpo: { senhaAtual: a.senha, novaSenha: 'nova-senha-321' } });
    expect(ok.statusCode, ok.body).toBe(200);
    expect((await t.chamar('apostilaMe', { cookie: a.cookie })).statusCode).toBe(200);
    expect((await t.chamar('apostilaMe', { cookie: outra })).statusCode).toBe(401);
  });

  it('LGPD: exporta os dados e exclui a conta com a senha', async () => {
    const a = await cadastrarApostila();
    const ex = await t.chamar('apostilaExportar', { cookie: a.cookie });
    expect(ex.statusCode).toBe(200);
    expect(ex.json().perfil.email).toBe(a.email);
    expect(ex.json().perfil.senhaHash).toBeUndefined();
    expect(Array.isArray(ex.json().respostasApostila)).toBe(true);
    expect((await t.chamar('apostilaExcluir', { cookie: a.cookie, corpo: { senha: 'errada-000', confirmacao: 'EXCLUIR' } })).statusCode).toBe(400);
    const del = await t.chamar('apostilaExcluir', { cookie: a.cookie, corpo: { senha: a.senha, confirmacao: 'EXCLUIR' } });
    expect(del.statusCode, del.body).toBe(200);
    expect((await t.chamar('apostilaMe', { cookie: a.cookie })).statusCode).toBe(401);
    expect((await t.chamar('apostilaLogin', { corpo: { email: a.email, senha: a.senha } })).statusCode).toBe(401);
  });
});

describe('apostila online: até 8 questões por matéria (D72)', () => {
  it('cada matéria mostra no máximo 8; uma questão de fora não é corrigida', async () => {
    const a = await cadastrarApostila();
    await escolherCargo(a.cookie);
    await comprar(a.cookie);
    const lista = (await t.chamar('apostilaMaterias', { cookie: a.cookie })).json();
    let fora: string | null = null;
    for (const m of lista.materias as { id: string }[]) {
      const j = (await t.chamar('apostilaMateria', { cookie: a.cookie, params: { id: m.id } })).json();
      expect(j.questoes.length).toBeLessThanOrEqual(QUESTOES_POR_MATERIA);
      if (!fora && j.questoes.length === QUESTOES_POR_MATERIA) {
        const vistas = new Set((j.questoes as { id: string }[]).map((q) => q.id));
        const resto = await t.db
          .select({ id: schema.questoes.id })
          .from(schema.questoes)
          .where(and(eq(schema.questoes.assuntoId, m.id), eq(schema.questoes.status, 'publicada')));
        fora = resto.map((r) => r.id).find((id) => !vistas.has(id)) ?? null;
      }
    }
    if (fora) {
      const r = await t.chamar('apostilaResponder', { cookie: a.cookie, corpo: { questaoId: fora, letra: 'A' } });
      expect(r.statusCode).toBe(404);
    }
  });
});
