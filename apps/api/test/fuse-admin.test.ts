import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { assinar } from '../src/http/fuseAdmin.js';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';

const CHAVE = 'chave-do-super-painel-de-teste';
let t: AmbienteTeste;

beforeAll(async () => {
  t = await criarAmbienteTeste({ config: { fuseAdminKey: CHAVE } });
}, 60_000);
afterAll(() => t.fechar());

/** Chamada assinada como o Fuse Control faz. */
function chamar(
  metodo: 'GET' | 'POST' | 'PUT' | 'PATCH',
  caminho: string,
  corpo?: unknown,
  o: { chave?: string; ts?: number } = {},
) {
  const cru = corpo === undefined ? '' : JSON.stringify(corpo);
  const ts = String(o.ts ?? t.relogio.agora().getTime());
  return t.app.inject({
    method: metodo,
    url: `/api${caminho}`,
    headers: {
      'x-fuse-timestamp': ts,
      'x-fuse-signature': assinar(o.chave ?? CHAVE, ts, metodo, caminho, cru),
      ...(cru ? { 'content-type': 'application/json' } : {}),
    },
    ...(cru ? { payload: cru } : {}),
  });
}

describe('conector Fuse Admin v1', () => {
  it('recusa sem assinatura, com chave errada e com horário vencido', async () => {
    expect(
      (await t.app.inject({ method: 'GET', url: '/api/fuse-admin/v1/capabilities' })).statusCode,
    ).toBe(401);
    expect(
      (await chamar('GET', '/fuse-admin/v1/capabilities', undefined, { chave: 'outra' }))
        .statusCode,
    ).toBe(401);
    const velho = t.relogio.agora().getTime() - 6 * 60_000;
    expect(
      (await chamar('GET', '/fuse-admin/v1/capabilities', undefined, { ts: velho })).statusCode,
    ).toBe(401);
  });

  it('capabilities, health e métricas respondem no formato do contrato', async () => {
    const cap = await chamar('GET', '/fuse-admin/v1/capabilities');
    expect(cap.statusCode, cap.body).toBe(200);
    expect(cap.json()).toEqual({
      version: '1',
      app: 'fuseaprova',
      features: ['health', 'metrics', 'users', 'actions', 'super_admin'],
    });
    expect((await chamar('GET', '/fuse-admin/v1/health')).json()).toMatchObject({
      ok: true,
      checks: { db: 'ok' },
    });

    const pago = await t.alunoPago();
    const [u] = await t.db.select().from(schema.usuarios).where(eq(schema.usuarios.id, pago.id));
    const [p] = await t.db
      .select()
      .from(schema.pedidos)
      .where(eq(schema.pedidos.usuarioId, pago.id));
    // Período em volta do cadastro e do pagamento (o relógio do teste e o do banco podem diferir).
    const marcos = [u!.criadoEm.getTime(), p!.pagoEm!.getTime()];
    const de = new Date(Math.min(...marcos) - 60_000).toISOString();
    const ate = new Date(Math.max(...marcos) + 60_000).toISOString();
    const m = await chamar(
      'GET',
      `/fuse-admin/v1/metrics/summary?from=${encodeURIComponent(de)}&to=${encodeURIComponent(ate)}`,
    );
    expect(m.statusCode, m.body).toBe(200);
    const corpo = m.json();
    expect(corpo.currency).toBe('BRL');
    expect(corpo.signups).toBeGreaterThanOrEqual(1);
    expect(corpo.paying).toBeGreaterThanOrEqual(1);
    expect(corpo.revenue_cents).toBeGreaterThan(0);
    expect((await chamar('GET', '/fuse-admin/v1/metrics/summary?from=lixo')).statusCode).toBe(400);
  });

  it('lista e busca alunos sem expor CPF nem senha; conta da equipe fica de fora', async () => {
    const a = await t.cadastrar({ nome: 'Joana Conector Teste' });
    const sup = await t.superadmin();
    const r = await chamar(
      'GET',
      `/fuse-admin/v1/users?q=${encodeURIComponent('Joana Conector')}&per_page=500`,
    );
    expect(r.statusCode, r.body).toBe(200);
    const { users, total } = r.json();
    expect(total).toBe(1);
    expect(users[0]).toEqual({
      id: a.id,
      name: 'Joana Conector Teste',
      email: a.email,
      phone: '42998765432',
      plan: null,
      status: 'active',
      created_at: expect.any(String),
    });
    expect(JSON.stringify(r.json())).not.toMatch(/cpf|senha|hash/i);
    expect((await chamar('GET', `/fuse-admin/v1/users/${sup.id}`)).statusCode).toBe(404);
    expect((await chamar('GET', '/fuse-admin/v1/users/nao-e-uuid')).statusCode).toBe(404);
  });

  it('bloqueia e desbloqueia pelo mesmo serviço do /super, com auditoria', async () => {
    const a = await t.cadastrar();
    const corpo = { action: 'block', reason: 'teste do painel', actor: 'dono@fuse' };
    const b = await chamar('POST', `/fuse-admin/v1/users/${a.id}/actions`, corpo);
    expect(b.statusCode, b.body).toBe(200);
    expect(b.json()).toMatchObject({ ok: true, user: { id: a.id, status: 'blocked' } });
    expect((await t.chamar('meObter', { cookie: a.cookie })).statusCode).toBe(401); // sessão derrubada
    expect((await chamar('POST', `/fuse-admin/v1/users/${a.id}/actions`, corpo)).statusCode).toBe(
      409,
    );

    const [log] = await t.db
      .select()
      .from(schema.auditoria)
      .where(eq(schema.auditoria.alvo, `usuario:${a.id}`));
    expect(log).toMatchObject({
      acao: 'usuario.bloquear',
      adminId: null,
      motivo: 'teste do painel',
      detalhes: { via: 'fuse-control', ator: 'dono@fuse' },
    });

    const d = await chamar('POST', `/fuse-admin/v1/users/${a.id}/actions`, {
      ...corpo,
      action: 'unblock',
    });
    expect(d.json()).toMatchObject({ ok: true, user: { status: 'active' } });
  });

  it('reset_access manda o link de senha; ação sem suporte e sem motivo dão 400', async () => {
    const a = await t.cadastrar();
    const antes = t.mailer.enviados.length;
    const r = await chamar('POST', `/fuse-admin/v1/users/${a.id}/actions`, {
      action: 'reset_access',
      reason: 'pedido do aluno',
      actor: 'dono',
    });
    expect(r.statusCode, r.body).toBe(200);
    expect(t.mailer.enviados.length).toBe(antes + 1);
    expect(t.mailer.enviados.at(-1)!.para).toBe(a.email);
    expect(
      (
        await chamar('POST', `/fuse-admin/v1/users/${a.id}/actions`, {
          action: 'set_plan',
          reason: 'x',
          actor: 'y',
        })
      ).statusCode,
    ).toBe(400);
    expect(
      (
        await chamar('POST', `/fuse-admin/v1/users/${a.id}/actions`, {
          action: 'block',
          actor: 'y',
        })
      ).statusCode,
    ).toBe(400);
  });

  it('traz /super, /admin e o painel da apostila inteiros, sem abrir login, 2FA nem rota de aluno', async () => {
    const base = '/fuse-admin/v1/internal';
    const url = `/api${base}/super/usuarios`;
    expect((await t.app.inject({ method: 'GET', url })).statusCode).toBe(401);
    const sup = await t.superadmin();
    for (const c of ['/super/usuarios', '/super/sistema', '/super/pagamentos', '/admin/painel']) {
      const r = await chamar('GET', base + c);
      expect(r.statusCode, `${c} ${r.body}`).toBe(200);
    }
    for (const c of ['/super/2fa', '/me', '/apostila/painel/eu'])
      expect((await chamar('GET', base + c)).statusCode, c).toBe(404);

    // Exportar pede reconfirmação no site; aqui o código já foi pedido pelo super painel.
    const a = await t.cadastrar();
    const exportar = `${base}/super/usuarios/${a.id}/exportar`;
    const e = await chamar('POST', exportar, { motivo: 'pedido do titular' });
    expect(e.statusCode, e.body).toBe(200);
    const [log] = await t.db
      .select()
      .from(schema.auditoria)
      .where(eq(schema.auditoria.alvo, `usuario:${a.id}`));
    expect(log).toMatchObject({ detalhes: { via: 'fuse-control' } });
    expect(log!.adminId).toBeTruthy();
    const semMotivo = await chamar('POST', exportar, {});
    expect(semMotivo.statusCode).toBe(400);
    expect(typeof semMotivo.json().error).toBe('string');

    // A apostila é outra marca: precisa do superadmin dela, com 2FA.
    const resumo = `${base}/apostila/painel/resumo`;
    expect((await chamar('GET', resumo)).statusCode).toBe(503);
    const [dono] = await t.db
      .select()
      .from(schema.usuarios)
      .where(eq(schema.usuarios.id, sup.id));
    const { id: _id, ...dados } = dono!;
    await t.db
      .insert(schema.usuarios)
      .values({ ...dados, marca: 'apostila', email: 'dono-conector@apostila.com', cpf: null });
    const r = await chamar('GET', resumo);
    expect(r.statusCode, r.body).toBe(200);
  });

  it('envio de arquivo em JSON: confere o tipo, guarda e devolve igual', async () => {
    await t.superadmin();
    const base = '/fuse-admin/v1/internal/super/comprovantes';
    const pdf = Buffer.concat([Buffer.from('%PDF-1.4\n'), Buffer.alloc(3 * 1024 * 1024, 32)]);
    const arquivo = `data:application/pdf;base64,${pdf.toString('base64')}`;
    const r = await chamar('POST', base, { arquivo });
    expect(r.statusCode, r.body).toBe(200);
    const lido = await chamar('GET', `${base}/${r.json().arquivo}`);
    expect(lido.statusCode).toBe(200);
    expect(lido.rawPayload.equals(pdf)).toBe(true);
    const falso = `data:application/pdf;base64,${Buffer.from('nada').toString('base64')}`;
    expect((await chamar('POST', base, { arquivo: falso })).statusCode).toBe(400);
    expect((await chamar('POST', base, {})).statusCode).toBe(400);
  });

  it('sem FUSE_ADMIN_KEY as rotas não existem', async () => {
    const sem = await criarAmbienteTeste({ seed: false });
    try {
      expect(
        (await sem.app.inject({ method: 'GET', url: '/api/fuse-admin/v1/capabilities' }))
          .statusCode,
      ).toBe(404);
    } finally {
      await sem.fechar();
    }
  }, 60_000);
});
