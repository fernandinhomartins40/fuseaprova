/**
 * D85: preço próprio por concurso (cheio, riscado e promoção com data), o link do grupo de estudos,
 * o cadastro vindo do anúncio (?concurso=<slug>) e as ferramentas do MCP. Palmital, sem preço
 * próprio, continua no preço global.
 */
import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { completarCpf } from '@fuse/shared';
import { EDITAL_PUBLICO_PALMITAL } from '@fuse/shared/palmital2026';
import { cookieDe, criarAmbienteTeste, type AmbienteTeste, type Aluno } from '../src/teste/index.js';

let t: AmbienteTeste;
let sup: Awaited<ReturnType<AmbienteTeste['superadmin']>>;
let exemploId: string;
const SLUG = 'exemplo-sc-2026';
const DIA = 24 * 3600_000;

beforeAll(async () => {
  t = await criarAmbienteTeste();
  sup = await t.superadmin();
  const [o] = await t.db
    .insert(schema.concursos)
    .values({
      nome: 'Concurso da Prefeitura de Exemplo-SC 2026',
      slug: SLUG,
      banca: 'FURB',
      orgao: 'Prefeitura Municipal de Exemplo',
      municipio: 'Exemplo',
      uf: 'SC',
      ano: 2026,
      dataProva: '2027-03-01',
      ativo: true,
      venda: 'vendendo',
      edital: { ...EDITAL_PUBLICO_PALMITAL, orgao: 'Prefeitura Municipal de Exemplo', banca: 'FURB' },
    })
    .returning();
  exemploId = o!.id;
}, 120_000);
afterAll(() => t?.fechar());

const salvar = (corpo: Record<string, unknown>, slug = SLUG) =>
  t.chamar('superConcursoPrecoSalvar', {
    cookie: sup.cookie,
    params: { slug },
    corpo: { precoCentavos: null, precoDeCentavos: null, promoCentavos: null, promoAte: null, motivo: 'Calendário de preços', confirmacao: { senha: sup.senha }, ...corpo },
  });
const publico = async (slug: string) => (await t.chamar('publicoConcurso', { params: { slug } })).json();
const pix = (a: Aluno, concursoId?: string) => t.chamar('pagamentoPix', { cookie: a.cookie, corpo: concursoId ? { concursoId } : {} });
const pedido = async (id: string) => (await t.db.select().from(schema.pedidos).where(eq(schema.pedidos.id, id)))[0]!;

let n = 0;
async function cadastrarDoAnuncio(concurso: string) {
  const r = await t.chamar('authCadastro', {
    corpo: {
      nome: `Ana Anuncio${++n} Lima`,
      email: `anuncio${n}.${Date.now()}@teste.com`,
      cpf: completarCpf(String(300000000 + n * 7919 + (Date.now() % 1000) * 97).slice(-9)),
      celular: '42998765432',
      senha: 'senha-forte-123',
      aceiteTermos: true,
      concurso,
    },
  });
  expect(r.statusCode, r.body).toBe(201);
  return { r: r.json(), cookie: cookieDe(r)! };
}

describe('preço próprio por concurso (D85)', () => {
  it('sem preço próprio tudo vale o global; a lista do /super mostra os dois concursos', async () => {
    const lista = (await t.chamar('superConcursosPrecos', { cookie: sup.cookie })).json().itens;
    expect(lista.map((c: { slug: string }) => c.slug)).toEqual(expect.arrayContaining(['palmital-pr-2026', SLUG]));
    expect(lista.find((c: { slug: string }) => c.slug === SLUG)).toMatchObject({ precoCentavos: null, vigente: { centavos: 39700, deCentavos: null, promoAte: null }, grupoUrl: null });
    expect(await publico(SLUG)).toMatchObject({ precoCentavos: 39700, precoDeCentavos: null, promoAte: null, grupoUrl: null });
    expect((await t.chamar('superConcursoPreco', { cookie: sup.cookie, params: { slug: 'nao-existe' } })).statusCode).toBe(404);
  });

  it('validação: promoção sem data, riscado menor e promoção vencida dão 400', async () => {
    expect((await salvar({ precoCentavos: 29700, promoCentavos: 19700 })).json().campos.promoAte).toBeTruthy();
    expect((await salvar({ precoCentavos: 29700, precoDeCentavos: 19700 })).json().campos.precoDeCentavos).toMatch(/maior/);
    const vencida = await salvar({ precoCentavos: 29700, promoCentavos: 19700, promoAte: '2026-10-19' });
    expect(vencida.statusCode).toBe(400);
    expect(vencida.json().campos.promoAte).toMatch(/já passou/);
  });

  it('promoção com data, cadastro do anúncio, Pix refeito só do concurso e volta sozinha ao cheio', async () => {
    const palmital = await t.cadastrar();
    const pixPalmital = (await pix(palmital)).json();
    expect(pixPalmital.valorCentavos).toBe(39700);

    const r = await salvar({ precoCentavos: 29700, promoCentavos: 19700, promoAte: '2026-10-21' });
    expect(r.statusCode, r.body).toBe(200);
    expect(r.json().item).toMatchObject({ vigente: { centavos: 19700, deCentavos: 29700, promoAte: '2026-10-21' } });
    expect(await publico(SLUG)).toMatchObject({ precoCentavos: 19700, precoDeCentavos: 29700, promoAte: '2026-10-21' });
    expect(await publico('palmital-pr-2026')).toMatchObject({ precoCentavos: 39700, precoDeCentavos: null, promoAte: null });

    // O cadastro do anúncio nasce no concurso e o Pix sai com o preço dele.
    const { r: sessao, cookie } = await cadastrarDoAnuncio(SLUG);
    expect(sessao.concursoDoAnuncio).toBe(true);
    const aluno = { cookie } as Aluno;
    expect((await t.chamar('meusConcursos', { cookie })).json()).toMatchObject({ ativoId: exemploId, seguidos: [{ id: exemploId, precoCentavos: 19700, precoDeCentavos: 29700, promoAte: '2026-10-21' }] });
    const p1 = (await pix(aluno)).json();
    expect(p1.valorCentavos).toBe(19700);

    // Mudar o preço do concurso refaz só os Pix dele.
    const r2 = await salvar({ precoCentavos: 29700, promoCentavos: 14700, promoAte: '2026-10-21' });
    expect(r2.json().cobrancasCanceladas).toBe(1);
    expect(await pedido(p1.pedidoId)).toMatchObject({ status: 'vencido' });
    expect(await pedido(pixPalmital.pedidoId)).toMatchObject({ status: 'pendente' });
    expect((await pix(aluno)).json().valorCentavos).toBe(14700);

    // Passou o último dia (São Paulo): volta ao cheio sem ninguém mexer.
    t.relogio.avancar(2 * DIA);
    expect(await publico(SLUG)).toMatchObject({ precoCentavos: 29700, precoDeCentavos: null, promoAte: null });
    const depois = (await pix(aluno)).json();
    expect(depois.valorCentavos).toBe(29700);
    // A sessão do superadmin expira parada; o resto do arquivo volta ao dia de antes.
    t.relogio.avancar(-2 * DIA);

    const audR = await t.chamar('superAuditoria', { cookie: sup.cookie, query: { acao: 'concurso.preco' } });
    expect(audR.statusCode, audR.body).toBe(200);
    const aud = audR.json();
    expect(aud.itens.find((i: { depois: { promoCentavos?: number } }) => i.depois.promoCentavos === 14700)).toMatchObject({ acao: 'concurso.preco', motivo: 'Calendário de preços', antes: { promoCentavos: 19700 } });
  });

  it('slug que não está à venda cai no concurso padrão, sem marcar o anúncio', async () => {
    await t.db.update(schema.concursos).set({ venda: 'em_preparacao' }).where(eq(schema.concursos.id, exemploId));
    const { r, cookie } = await cadastrarDoAnuncio(SLUG);
    expect(r.concursoDoAnuncio).toBe(false);
    expect((await t.chamar('meusConcursos', { cookie })).json().ativoId).not.toBe(exemploId);
    await t.db.update(schema.concursos).set({ venda: 'vendendo' }).where(eq(schema.concursos.id, exemploId));
  });

  it('concurso adicional paga o menor entre o adicional global e o preço do concurso', async () => {
    await salvar({});
    const a = await t.alunoPago();
    const adicional = (await pix(a, exemploId)).json();
    expect(adicional.valorCentavos).toBe(19700);
    const s1 = await salvar({ precoCentavos: 14700 });
    expect(s1.statusCode, s1.body).toBe(200);
    expect((await pix(a, exemploId)).json().valorCentavos).toBe(14700);
    // Sem preço próprio de novo: volta ao global.
    await salvar({});
    expect((await pix(a, exemploId)).json().valorCentavos).toBe(19700);
  });
});

describe('MCP: preço e grupo pelo slug (D85)', () => {
  const rpc = (token: string, method: string, params: Record<string, unknown> = {}) =>
    t.app.inject({
      method: 'POST',
      url: '/api/mcp',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      payload: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
    });

  it('a chave de preços lê e define o preço e grava o grupo; a de leitura só lê', async () => {
    const leitura = (await t.chamar('superIaChaveCriar', { cookie: sup.cookie, corpo: { nome: 'IA leitura', permissoes: [], confirmacao: { senha: sup.senha } } })).json();
    const nomesLeitura = (await rpc(leitura.token, 'tools/list')).json().result.tools.map((x: { name: string }) => x.name);
    expect(nomesLeitura).toEqual(expect.arrayContaining(['superConcursoPreco', 'superConcursosPrecos']));
    expect(nomesLeitura).not.toContain('superConcursoPrecoSalvar');

    const k = (await t.chamar('superIaChaveCriar', { cookie: sup.cookie, corpo: { nome: 'IA preços', permissoes: ['precos'], confirmacao: { senha: sup.senha } } })).json();
    const definir = (
      await rpc(k.token, 'tools/call', {
        name: 'superConcursoPrecoSalvar',
        arguments: { params: { slug: SLUG }, corpo: { precoCentavos: 29700, precoDeCentavos: 39700, promoCentavos: 19700, promoAte: '2026-12-31', motivo: 'Calendário do dono' } },
      })
    ).json().result;
    expect(definir.isError, definir.content[0].text).toBe(false);
    expect(JSON.parse(definir.content[0].text).item.vigente).toMatchObject({ centavos: 19700, deCentavos: 39700, promoAte: '2026-12-31' });

    const url = 'https://chat.whatsapp.com/AbCdEf1234567890XyZ';
    const grupo = (await rpc(k.token, 'tools/call', { name: 'superConcursoGrupoSalvar', arguments: { params: { slug: SLUG }, corpo: { url, motivo: 'Grupo criado pelo dono' } } })).json().result;
    expect(grupo.isError, grupo.content[0].text).toBe(false);
    expect((await publico(SLUG)).grupoUrl).toBe(url);
    const ler = (await rpc(k.token, 'tools/call', { name: 'superConcursoPreco', arguments: { params: { slug: SLUG } } })).json().result;
    expect(JSON.parse(ler.content[0].text)).toMatchObject({ grupoUrl: url, promoCentavos: 19700 });

    // Trocar o link substitui o antigo; null tira.
    await rpc(k.token, 'tools/call', { name: 'superConcursoGrupoSalvar', arguments: { params: { slug: SLUG }, corpo: { url: null, motivo: 'Grupo encerrado' } } });
    expect((await publico(SLUG)).grupoUrl).toBeNull();
    const aud = (await t.chamar('superAuditoria', { cookie: sup.cookie, query: { acao: 'concurso.grupo' } })).json();
    expect(aud.itens.find((i: { motivo: string }) => i.motivo === 'Grupo encerrado')).toMatchObject({ antes: { grupoUrl: url }, detalhes: expect.objectContaining({ viaIa: 'IA preços' }) });
  });
});
