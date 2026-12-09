/**
 * Cupons com regras novas (aluno específico, período, uma vez por aluno, Pix/cartão com desconto
 * próprio) e o MCP da IA (/api/mcp) com chaves por grupo de permissão.
 */
import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';

let t: AmbienteTeste;
let sup: Awaited<ReturnType<AmbienteTeste['superadmin']>>;

beforeAll(async () => {
  t = await criarAmbienteTeste();
  sup = await t.superadmin();
}, 90_000);
afterAll(() => t.fechar());

const conf = () => ({ senha: sup.senha });
const base = { descricao: '', validoAte: null, limiteUsos: null, concursoId: null, ativo: true, motivo: 'Campanha de dezembro' };
async function criarCupom(dados: Record<string, unknown>) {
  const r = await t.chamar('superCupomCriar', { cookie: sup.cookie, corpo: { ...base, confirmacao: conf(), ...dados } });
  expect(r.statusCode, r.body).toBe(200);
  return r.json().cupom;
}
const consultar = (cookie: string, codigo: string) => t.chamar('pagamentoCupom', { cookie, corpo: { codigo } });

describe('cupons: quem, quando e em que forma de pagamento', () => {
  it('cupom só para um aluno: o dono do e-mail usa e já recebe o cupom; outro aluno não', async () => {
    const dono = await t.cadastrar();
    const outro = await t.cadastrar();
    const c = await criarCupom({ codigo: 'SOPRAVOCE', tipo: 'percentual', valor: 30, emails: [dono.email.toUpperCase()], umPorAluno: true });
    expect(c).toMatchObject({ emails: [dono.email.toLowerCase()], umPorAluno: true, link: expect.stringContaining('/pagamento?cupom=SOPRAVOCE') });

    expect((await consultar(outro.cookie, 'SOPRAVOCE')).json().campos.cupom).toMatch(/não vale para a sua conta/);
    expect((await consultar(dono.cookie, 'sopravoce')).json()).toMatchObject({ valorCentavos: 27790, valePix: true, valeCartao: true });
    expect((await t.chamar('pagamentoMeuCupom', { cookie: dono.cookie })).json()).toEqual({ codigo: 'SOPRAVOCE' });
    expect((await t.chamar('pagamentoMeuCupom', { cookie: outro.cookie })).json()).toEqual({ codigo: null });

    // Pago uma vez: não vale de novo e some do "meu cupom".
    const pix = (await t.chamar('pagamentoPix', { cookie: dono.cookie, corpo: { cupom: 'SOPRAVOCE' } })).json();
    await t.db.update(schema.pedidos).set({ status: 'pago', pagoEm: t.relogio.agora() }).where(eq(schema.pedidos.id, pix.pedidoId));
    expect((await consultar(dono.cookie, 'SOPRAVOCE')).json().campos.cupom).toMatch(/já usou/);
    expect((await t.chamar('pagamentoMeuCupom', { cookie: dono.cookie })).json()).toEqual({ codigo: null });
    const lista = (await t.chamar('superCupons', { cookie: sup.cookie })).json().itens;
    expect(lista.find((x: { codigo: string }) => x.codigo === 'SOPRAVOCE').usadoPor).toEqual([
      expect.objectContaining({ usuarioId: dono.id, valorCentavos: 27790, cartao: false }),
    ]);
  });

  it('período: antes do início não vale; fim antes do início é recusado', async () => {
    const a = await t.cadastrar();
    const amanha = new Date(t.relogio.agora().getTime() + 86_400_000).toISOString();
    await criarCupom({ codigo: 'AMANHA', tipo: 'fixo', valor: 5000, validoDe: amanha });
    expect((await consultar(a.cookie, 'AMANHA')).json().campos.cupom).toMatch(/ainda não começou/);
    const ruim = await t.chamar('superCupomCriar', {
      cookie: sup.cookie,
      corpo: { ...base, confirmacao: conf(), codigo: 'TORTO', tipo: 'fixo', valor: 100, validoDe: amanha, validoAte: t.relogio.agora().toISOString() },
    });
    expect(ruim.statusCode).toBe(400);
    expect(ruim.json().campos.validoAte).toMatch(/depois do início/);
  });

  it('cupom só no cartão, com desconto próprio, libera o cartão mesmo depois da campanha', async () => {
    const a = await t.cadastrar();
    await criarCupom({ codigo: 'CARTAO40', tipo: 'percentual', valor: 10, valorCartao: 40, valePix: false });
    const r = (await consultar(a.cookie, 'CARTAO40')).json();
    expect(r).toMatchObject({ valePix: false, valeCartao: true, valorCentavos: 39700, valorCartaoCentavos: 23820 });
    expect((await t.chamar('pagamentoPix', { cookie: a.cookie, corpo: { cupom: 'CARTAO40' } })).json().campos.cupom).toMatch(/só no cartão/);

    const antes = t.relogio.agora();
    t.relogio.definir('2026-11-26T00:01:00-03:00'); // depois do CARTAO_ATE do teste
    try {
      expect((await t.chamar('pagamentoCartao', { cookie: a.cookie, corpo: { parcelas: 3 } })).statusCode).toBe(409);
      const c = await t.chamar('pagamentoCartao', { cookie: a.cookie, corpo: { parcelas: 3, cupom: 'CARTAO40' } });
      expect(c.statusCode, c.body).toBe(200);
      expect(c.json()).toMatchObject({ valorCentavos: 23820, parcelas: 3 });
    } finally {
      t.relogio.definir(antes);
    }
  });

  it('Pix e cartão desmarcados juntos é recusado', async () => {
    const r = await t.chamar('superCupomCriar', {
      cookie: sup.cookie,
      corpo: { ...base, confirmacao: conf(), codigo: 'NADA', tipo: 'fixo', valor: 100, valePix: false, valeCartao: false },
    });
    expect(r.json().campos.valePix).toMatch(/Pix, o cartão ou os dois/);
  });
});

describe('MCP da IA (/api/mcp)', () => {
  const rpc = (token: string, method: string, params: Record<string, unknown> = {}) =>
    t.app.inject({
      method: 'POST',
      url: '/api/mcp',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      payload: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
    });
  async function chave(permissoes: string[]) {
    const r = await t.chamar('superIaChaveCriar', { cookie: sup.cookie, corpo: { nome: `IA ${permissoes.join('+') || 'leitura'}`, permissoes, confirmacao: conf() } });
    expect(r.statusCode, r.body).toBe(200);
    expect(r.json().endereco).toMatch(/\/api\/mcp$/);
    return r.json();
  }

  it('sem chave ou com chave revogada: 401', async () => {
    expect((await rpc('fap_ia_falsa', 'tools/list')).statusCode).toBe(401);
    const k = await chave([]);
    expect((await t.chamar('superIaChaveRevogar', { cookie: sup.cookie, params: { id: k.chave.id } })).statusCode).toBe(200);
    expect((await rpc(k.token, 'tools/list')).statusCode).toBe(401);
  });

  it('chave só de leitura lista as consultas e não alcança cupom, estorno nem as próprias chaves', async () => {
    const k = await chave([]);
    const init = (await rpc(k.token, 'initialize', { protocolVersion: '2025-06-18' })).json();
    expect(init.result).toMatchObject({ protocolVersion: '2025-06-18', serverInfo: { name: 'fuseaprova' }, capabilities: { tools: {} } });
    const nomes = (await rpc(k.token, 'tools/list')).json().result.tools.map((x: { name: string }) => x.name);
    expect(nomes).toEqual(expect.arrayContaining(['superCupons', 'superUsuariosListar', 'superFinanceiro']));
    for (const fora of ['superCupomCriar', 'superPagamentoReembolso', 'superUsuarioAnonimizar', 'superIaChaves', 'superIaChaveCriar', 'superUsuarioPapel']) {
      expect(nomes).not.toContain(fora);
    }
    const negado = (await rpc(k.token, 'tools/call', { name: 'superCupomCriar', arguments: {} })).json().result;
    expect(negado.isError).toBe(true);
    // Direto na rota, com a mesma chave: 403.
    const direto = await t.app.inject({ method: 'PUT', url: '/api/super/precos', headers: { authorization: `Bearer ${k.token}` }, payload: {} });
    expect(direto.statusCode).toBe(403);
  });

  it('chave de cupons cria cupom para um aluno sem reconfirmação, e tudo fica na auditoria', async () => {
    const k = await chave(['cupons']);
    const tools = (await rpc(k.token, 'tools/list')).json().result.tools;
    const criar = tools.find((x: { name: string }) => x.name === 'superCupomCriar');
    expect(criar.inputSchema.properties.corpo.properties).toHaveProperty('emails');
    expect(criar.inputSchema.properties.corpo.properties).not.toHaveProperty('confirmacao');

    const r = (
      await rpc(k.token, 'tools/call', {
        name: 'superCupomCriar',
        arguments: { corpo: { codigo: 'MARIA20', tipo: 'percentual', valor: 20, emails: ['maria@exemplo.com'], umPorAluno: true, validoAte: null, limiteUsos: 1, concursoId: null, ativo: true, motivo: 'Pedido do dono pelo ZapFuse' } },
      })
    ).json().result;
    expect(r.isError, r.content[0].text).toBe(false);
    expect(JSON.parse(r.content[0].text).cupom).toMatchObject({ codigo: 'MARIA20', emails: ['maria@exemplo.com'], link: expect.stringContaining('cupom=MARIA20') });

    const aud = (await t.chamar('superAuditoria', { cookie: sup.cookie, query: { acao: 'cupom.criar' } })).json();
    expect(aud.itens.find((i: { motivo: string }) => i.motivo === 'Pedido do dono pelo ZapFuse')).toMatchObject({ detalhes: expect.objectContaining({ viaIa: 'IA cupons' }) });
    const op = (await t.chamar('superAuditoria', { cookie: sup.cookie, query: { acao: 'ia.operacao' } })).json();
    expect(op.itens[0]).toMatchObject({ detalhes: expect.objectContaining({ rota: 'superCupomCriar', status: 200 }) });

    // Leitura com parâmetros de rota e query também passa.
    const ficha = (await rpc(k.token, 'tools/call', { name: 'superUsuarioObter', arguments: { params: { id: sup.id } } })).json().result;
    expect(ficha.isError).toBe(false);
    expect(JSON.parse(ficha.content[0].text).usuario).toHaveProperty('id', sup.id);
  });

  it('notificação sem id responde 202 e lote devolve lista', async () => {
    const k = await chave([]);
    const n = await t.app.inject({
      method: 'POST',
      url: '/api/mcp',
      headers: { authorization: `Bearer ${k.token}`, 'content-type': 'application/json' },
      payload: JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }),
    });
    expect(n.statusCode).toBe(202);
    const lote = await t.app.inject({
      method: 'POST',
      url: '/api/mcp',
      headers: { authorization: `Bearer ${k.token}`, 'content-type': 'application/json' },
      payload: JSON.stringify([{ jsonrpc: '2.0', id: 7, method: 'ping' }, { jsonrpc: '2.0', id: 8, method: 'nada' }]),
    });
    expect(lote.json()).toEqual([
      { jsonrpc: '2.0', id: 7, result: {} },
      { jsonrpc: '2.0', id: 8, error: { code: -32601, message: 'Método não suportado: nada' } },
    ]);
  });
});
