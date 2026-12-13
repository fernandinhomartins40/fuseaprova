/**
 * D62: o radar de concursos no super admin (lista da semana, decisão sobre cada concurso, pedido
 * de coleta, fontes e a chave da IA criptografada com teto de gasto).
 */
import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { decifrarChaveIaRadar, lerConfigIaRadar, registrarUsoIaRadar, schema } from '@fuse/db';
import { grupoDaRotaIa, ROTAS } from '@fuse/shared/api';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';

let t: AmbienteTeste;
let sup: Awaited<ReturnType<AmbienteTeste['superadmin']>>;
const { radarConcursos, radarFontes, auditoria } = schema;

const FONTES = [
  { id: 'pci-abertos-sul', tipo: 'agregador', nome: 'PCI Sul', url: 'https://www.pciconcursos.com.br/concursos/sul/', formato: 'html' },
  { id: 'fau-abertos', tipo: 'banca', nome: 'FAU', url: 'https://www.concursosfau.com.br/novo/concursos/', banca: 'fau', formato: 'html' },
  { id: 'pncp', tipo: 'pncp', nome: 'PNCP', url: 'https://pncp.gov.br/api/consulta', formato: 'json' },
];

beforeAll(async () => {
  t = await criarAmbienteTeste();
  sup = await t.superadmin();
}, 90_000);
afterAll(() => t.fechar());

const conf = () => ({ senha: sup.senha });

describe('fontes do radar', () => {
  it('carrega o fontes.json, lista e liga/desliga uma fonte, com auditoria', async () => {
    const r = await t.chamar('superRadarFontesImportar', { cookie: sup.cookie, corpo: { fontes: FONTES } });
    expect(r.statusCode, r.body).toBe(200);
    expect(r.json()).toMatchObject({ total: 3, ativas: 2, desligadas: 0 });
    const lista = (await t.chamar('superRadarFontes', { cookie: sup.cookie })).json().itens as { slug: string; ativa: boolean; id: string }[];
    expect(lista.map((f) => [f.slug, f.ativa])).toEqual([
      ['pci-abertos-sul', true],
      ['fau-abertos', true],
      ['pncp', false],
    ]);
    const fau = lista.find((f) => f.slug === 'fau-abertos')!;
    const off = await t.chamar('superRadarFonteAtiva', { cookie: sup.cookie, params: { id: fau.id }, corpo: { ativa: false } });
    expect(off.json()).toMatchObject({ slug: 'fau-abertos', ativa: false });
    const aud = await t.db.select().from(auditoria).where(eq(auditoria.acao, 'radar.fonte_ativa'));
    expect(aud).toHaveLength(1);
    await t.chamar('superRadarFonteAtiva', { cookie: sup.cookie, params: { id: fau.id }, corpo: { ativa: true } });
  });

  it('fontes.json inválido volta 400 com a mensagem', async () => {
    const r = await t.chamar('superRadarFontesImportar', { cookie: sup.cookie, corpo: { fontes: [FONTES[0], FONTES[0]] } });
    expect(r.statusCode).toBe(400);
    expect(r.json().erro).toMatch(/repetidos/);
  });

  it('aluno, admin de conteúdo e quem não está logado não chegam ao radar', async () => {
    const aluno = await t.alunoPago();
    const admin = await t.admin();
    for (const cookie of [aluno.cookie, admin.cookie]) {
      expect((await t.chamar('superRadar', { cookie })).statusCode).toBe(403);
      expect((await t.chamar('superIaRadar', { cookie })).statusCode).toBe(403);
    }
    expect((await t.chamar('superRadarFontes', {})).statusCode).toBe(401);
  });
});

describe('concursos do radar', () => {
  let fonteId: string;
  let ids: Record<string, string>;

  beforeAll(async () => {
    fonteId = (await t.db.select().from(radarFontes).where(eq(radarFontes.slug, 'pci-abertos-sul')))[0]!.id;
    const linhas = await t.db
      .insert(radarConcursos)
      .values([
        { chave: 'a', fonteId, url: 'https://p.exemplo/a', titulo: 'Prefeitura A', banca: 'FAU - Unicentro', nota: 80, semana: '2026-12-14' },
        { chave: 'b', fonteId, url: 'https://p.exemplo/b', titulo: 'Prefeitura B', banca: 'Vunesp', nota: 40, semana: '2026-12-14' },
        { chave: 'c', fonteId, url: 'https://p.exemplo/c', titulo: 'Câmara C', nota: null, semana: '2026-12-14' },
        { chave: 'd', url: 'https://p.exemplo/d', titulo: 'Semana passada', nota: 99, semana: '2026-12-07' },
      ])
      .returning({ id: radarConcursos.id, chave: radarConcursos.chave });
    ids = Object.fromEntries(linhas.map((l) => [l.chave, l.id]));
  });

  it('lista a semana mais recente em ordem de nota (sem nota por último), com a fonte', async () => {
    const r = (await t.chamar('superRadar', { cookie: sup.cookie })).json();
    expect(r.semana).toBe('2026-12-14');
    expect(r.semanas).toEqual(['2026-12-14', '2026-12-07']);
    expect(r.itens.map((i: { titulo: string }) => i.titulo)).toEqual(['Prefeitura A', 'Prefeitura B', 'Câmara C']);
    expect(r.itens[0]).toMatchObject({ fonte: { slug: 'pci-abertos-sul', nome: 'PCI Sul' }, status: 'novo', cargos: [] });
    const antiga = (await t.chamar('superRadar', { cookie: sup.cookie, query: { semana: '2026-12-07' } })).json();
    expect(antiga.itens).toHaveLength(1);
    expect(antiga.itens[0].fonte).toBeNull();
  });

  it('manda para a fila, descarta e abre no app; o pedido de coleta agrupa por banca', async () => {
    for (const k of ['a', 'b', 'c']) {
      const r = await t.chamar('superRadarStatus', { cookie: sup.cookie, params: { id: ids[k]! }, corpo: { status: 'na_fila' } });
      expect(r.statusCode, r.body).toBe(200);
    }
    const fila = (await t.chamar('superRadarFila', { cookie: sup.cookie })).json();
    expect(fila.bancas.map((b: { chave: string | null }) => b.chave)).toEqual(['fau', 'vunesp', null]);
    expect(fila.bancas[0].concursos[0]).toMatchObject({ titulo: 'Prefeitura A', url: 'https://p.exemplo/a', nota: 80 });

    const desc = await t.chamar('superRadarStatus', { cookie: sup.cookie, params: { id: ids.b! }, corpo: { status: 'descartado' } });
    expect(desc.json()).toMatchObject({ status: 'descartado', concursoId: null });
    const filtro = (await t.chamar('superRadar', { cookie: sup.cookie, query: { status: 'descartado' } })).json();
    expect(filtro.itens.map((i: { titulo: string }) => i.titulo)).toEqual(['Prefeitura B']);

    const [concursoApp] = await t.db.select({ id: schema.concursos.id }).from(schema.concursos).limit(1);
    const aberto = await t.chamar('superRadarStatus', {
      cookie: sup.cookie,
      params: { id: ids.a! },
      corpo: { status: 'aberto_no_app', concursoId: concursoApp!.id },
    });
    expect(aberto.json()).toMatchObject({ status: 'aberto_no_app', concursoId: concursoApp!.id });
    const semConcurso = await t.chamar('superRadarStatus', {
      cookie: sup.cookie,
      params: { id: ids.a! },
      corpo: { status: 'aberto_no_app', concursoId: '00000000-0000-4000-8000-000000000000' },
    });
    expect(semConcurso.statusCode).toBe(404);
    expect((await t.chamar('superRadarStatus', { cookie: sup.cookie, params: { id: ids.a! }, corpo: { status: 'aberto_no_app' } })).statusCode).toBe(400);
    expect((await t.db.select().from(auditoria).where(eq(auditoria.acao, 'radar.status'))).length).toBe(5);
  });
});

describe('IA do radar', () => {
  it('sem nada salvo: padrão da Fusai, sem chave, gasto zero', async () => {
    const r = (await t.chamar('superIaRadar', { cookie: sup.cookie })).json();
    expect(r).toMatchObject({
      origem: 'nenhuma',
      chaveFinal: null,
      baseUrl: 'https://api.fusai.com.br/v1',
      modelo: 'fuse/deepseek-chat',
      tetoMensalCentavos: 3000,
      gastoMesCentavos: 0,
      chamadasMes: 0,
    });
  });

  it('salva a chave criptografada (com reconfirmação), mostra só o final e soma o gasto do mês', async () => {
    const corpo = {
      apiKey: 'fai_live_chave-secreta-1234',
      baseUrl: 'https://ia.exemplo/v1/',
      modelo: 'modelo-x',
      tetoMensalCentavos: 5000,
      entradaPorMilhaoCentavos: 100,
      saidaPorMilhaoCentavos: 400,
    };
    expect((await t.chamar('superIaRadarSalvar', { cookie: sup.cookie, corpo: { ...corpo, confirmacao: { senha: 'errada' } } })).statusCode).not.toBe(200);
    const r = await t.chamar('superIaRadarSalvar', { cookie: sup.cookie, corpo: { ...corpo, confirmacao: conf() } });
    expect(r.statusCode, r.body).toBe(200);
    expect(r.body).not.toContain('chave-secreta');
    expect(r.json()).toMatchObject({ origem: 'painel', chaveFinal: '1234', baseUrl: 'https://ia.exemplo/v1', modelo: 'modelo-x', tetoMensalCentavos: 5000 });

    const gravada = await lerConfigIaRadar(t.db);
    expect(JSON.stringify(gravada)).not.toContain('chave-secreta');
    expect(decifrarChaveIaRadar(t.app.deps.config.segredoSessao, gravada.apiKeyCifrada!)).toBe('fai_live_chave-secreta-1234');
    const aud = await t.db.select().from(auditoria).where(eq(auditoria.acao, 'ia.radar_salvar'));
    expect(aud).toHaveLength(1);
    expect(JSON.stringify(aud[0])).not.toContain('chave-secreta');

    // Gasto do mês pelos tokens: 1M de entrada a R$ 1,00 e 500 mil de saída a R$ 4,00 = R$ 3,00.
    const mes = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit' }).format(t.relogio.agora());
    await registrarUsoIaRadar(t.db, mes, 1_000_000, 500_000, t.relogio.agora());
    expect((await t.chamar('superIaRadar', { cookie: sup.cookie })).json()).toMatchObject({ gastoMesCentavos: 300, chamadasMes: 1, tokensEntradaMes: 1_000_000 });

    // Sem mandar a chave, ela fica; com removerChave, sai.
    const mantem = await t.chamar('superIaRadarSalvar', { cookie: sup.cookie, corpo: { ...corpo, apiKey: undefined, tetoMensalCentavos: 100, confirmacao: conf() } });
    expect(mantem.json()).toMatchObject({ origem: 'painel', chaveFinal: '1234', tetoMensalCentavos: 100 });
    const remove = await t.chamar('superIaRadarSalvar', { cookie: sup.cookie, corpo: { ...corpo, apiKey: undefined, removerChave: true, confirmacao: conf() } });
    expect(remove.json()).toMatchObject({ origem: 'nenhuma', chaveFinal: null });
    const os2 = await t.chamar('superIaRadarSalvar', { cookie: sup.cookie, corpo: { ...corpo, removerChave: true, confirmacao: conf() } });
    expect(os2.statusCode).toBe(400);
    const http = await t.chamar('superIaRadarSalvar', { cookie: sup.cookie, corpo: { ...corpo, baseUrl: 'http://ia.exemplo/v1', confirmacao: conf() } });
    expect(http.statusCode).toBe(400);
  });

  it('a IA do MCP lê o radar, mas não muda nada nem vê a chave', () => {
    expect(grupoDaRotaIa('superRadar', ROTAS.superRadar)).toBe('leitura');
    expect(grupoDaRotaIa('superRadarStatus', ROTAS.superRadarStatus)).toBeNull();
    expect(grupoDaRotaIa('superRadarFontesImportar', ROTAS.superRadarFontesImportar)).toBeNull();
    expect(grupoDaRotaIa('superIaRadar', ROTAS.superIaRadar)).toBeNull();
    expect(grupoDaRotaIa('superIaRadarSalvar', ROTAS.superIaRadarSalvar)).toBeNull();
  });
});
