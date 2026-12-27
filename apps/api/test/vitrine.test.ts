/**
 * D77: vitrine pública, venda só com `vendendo` até o fim do dia da prova e os campos novos do
 * concurso (venda, brasão e edital) só pelo superadmin.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '@fuse/db';
import { EDITAL_PUBLICO_PALMITAL } from '@fuse/shared/palmital2026';
import { criarAmbienteTeste, type AmbienteTeste } from '../src/teste/index.js';
import { tituloDoConcurso } from '../src/servicos/vitrine.js';

let t: AmbienteTeste;
let palmitalId: string;
let outroId: string;

beforeAll(async () => {
  t = await criarAmbienteTeste();
  const [c] = await t.db
    .select()
    .from(schema.concursos)
    .orderBy(schema.concursos.criadoEm)
    .limit(1);
  palmitalId = c!.id;
  await t.db
    .update(schema.concursos)
    .set({ dataProva: '2027-02-21', brasao: 'palmital-pr.png' })
    .where(eq(schema.concursos.id, palmitalId));
  const [o] = await t.db
    .insert(schema.concursos)
    .values({
      nome: 'Concurso da Prefeitura de Exemplo-SC 2026',
      slug: 'exemplo-sc-2026',
      banca: 'FURB',
      orgao: 'Prefeitura Municipal de Exemplo',
      municipio: 'Exemplo',
      uf: 'SC',
      ano: 2026,
      dataProva: '2027-03-01',
      ativo: true,
      edital: {
        ...EDITAL_PUBLICO_PALMITAL,
        orgao: 'Prefeitura Municipal de Exemplo',
        banca: 'FURB',
      },
    })
    .returning();
  outroId = o!.id;
}, 120_000);
afterAll(() => t?.fechar());

const vitrine = async () =>
  (await t.chamar('publicoConcursos')).json().concursos as { slug: string; venda: string }[];

describe('título do concurso', () => {
  const de = (orgao: string, nome: string) =>
    tituloDoConcurso({ orgao, nome, municipio: 'Exemplo', uf: 'SC' });
  it('prefeitura e câmara pelo município; os outros órgãos pelo nome do concurso', () => {
    expect(de('Prefeitura Municipal de Exemplo', 'x')).toBe(
      'Concurso da Prefeitura de Exemplo – SC',
    );
    expect(de('Câmara Municipal de Exemplo', 'x')).toBe('Concurso da Câmara de Exemplo – SC');
    expect(de('Prefeitura e Câmara Municipal de Exemplo', 'x')).toBe(
      'Concurso da Prefeitura e Câmara de Exemplo – SC',
    );
    expect(
      de('Defensoria Pública do Distrito Federal', 'Concurso da Defensoria Pública do DF 2026/27'),
    ).toBe('Concurso da Defensoria Pública do DF');
    expect(
      de(
        'Consórcio Intermunicipal (CIM)',
        'Processo Seletivo do Consórcio CIM (Itajaí-SC) 2026/27',
      ),
    ).toBe('Processo Seletivo do Consórcio CIM (Itajaí-SC)');
  });
});

describe('vitrine pública (D77)', () => {
  it('sem login, com cache curto: Palmital à venda e o outro em preparação', async () => {
    const r = await t.chamar('publicoConcursos');
    expect(r.statusCode).toBe(200);
    expect(r.headers['cache-control']).toBe('public, max-age=300');
    const lista = r.json().concursos;
    expect(lista.map((c: { slug: string }) => c.slug)).toEqual([
      'palmital-pr-2026',
      'exemplo-sc-2026',
    ]);
    expect(lista[0]).toMatchObject({
      titulo: 'Concurso da Prefeitura de Palmital – PR',
      venda: 'vendendo',
      brasaoUrl: '/api/publico/brasoes/palmital-pr.png',
      cargos: EDITAL_PUBLICO_PALMITAL.cargos.length,
      inscricoes: { inicio: '2026-11-25', fim: '2026-12-27' },
    });
    expect(lista[1].venda).toBe('em_preparacao');
    expect(lista[1].cargosAbertos).toBe(0);
  });

  it('conta só os cargos abertos e avisa quando as inscrições acabaram', async () => {
    const pagina = async () =>
      (await t.chamar('publicoConcurso', { params: { slug: 'palmital-pr-2026' } })).json();
    const antes = await pagina();
    expect(antes.inscricoesEncerradas).toBe(false);
    const nomes = EDITAL_PUBLICO_PALMITAL.cargos.slice(0, 2).map((c) => c.nome);
    for (const [i, nome] of nomes.entries()) {
      await t.db
        .insert(schema.cargos)
        .values({
          concursoId: palmitalId,
          nome,
          area: 'saude_superior',
          generico: false,
          ativo: i === 0,
        })
        .onConflictDoUpdate({
          target: [schema.cargos.concursoId, schema.cargos.nome],
          set: { ativo: i === 0, generico: false },
        });
    }
    const p = await pagina();
    const aberto = (n: string) => p.preparatorio.find((x: { nome: string }) => x.nome === n).aberto;
    expect([aberto(nomes[0]!), aberto(nomes[1]!)]).toEqual([true, false]);
    expect(p.cargosAbertos).toBe(
      p.preparatorio.filter((x: { aberto: boolean }) => x.aberto).length,
    );
    expect(p.cargos).toBe(EDITAL_PUBLICO_PALMITAL.cargos.length);

    const agora = t.relogio.agora();
    t.relogio.definir(new Date('2026-12-28T00:30:00-03:00'));
    expect((await pagina()).inscricoesEncerradas).toBe(true);
    t.relogio.definir(agora);
  });

  it('a página do concurso traz o edital; concurso sem edital público ou encerrado não aparece', async () => {
    const r = await t.chamar('publicoConcurso', { params: { slug: 'palmital-pr-2026' } });
    expect(r.statusCode).toBe(200);
    expect(r.json().edital.numero).toBe('Concurso Público nº 01/2026');
    await t.db
      .update(schema.concursos)
      .set({ edital: null })
      .where(eq(schema.concursos.id, outroId));
    expect((await vitrine()).map((c) => c.slug)).toEqual(['palmital-pr-2026']);
    expect(
      (await t.chamar('publicoConcurso', { params: { slug: 'exemplo-sc-2026' } })).statusCode,
    ).toBe(404);
    expect((await t.chamar('publicoConcurso', { params: { slug: 'Nao Existe' } })).statusCode).toBe(
      400,
    );
  });

  it('o brasão é servido sem login e só com nome válido', async () => {
    const dir = join(t.config.arquivosDir, 'brasoes');
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, 'palmital-pr.png'), Buffer.from([0x89, 0x50, 0x4e, 0x47]));
    const r = await t.app.inject({ method: 'GET', url: '/api/publico/brasoes/palmital-pr.png' });
    expect(r.statusCode).toBe(200);
    expect(r.headers['content-type']).toBe('image/png');
    const ruim = await t.app.inject({
      method: 'GET',
      url: '/api/publico/brasoes/..%2Fsegredo.png',
    });
    expect(ruim.statusCode).toBe(404);
  });
});

describe('venda até o dia da prova (D77)', () => {
  it('em preparação não gera Pix nem aparece em "disponíveis"; vendendo, sim', async () => {
    const a = await t.alunoPago();
    const meus = async () => (await t.chamar('meusConcursos', { cookie: a.cookie })).json();
    expect((await meus()).disponiveis.map((c: { id: string }) => c.id)).not.toContain(outroId);
    const pix = () =>
      t.chamar('pagamentoPix', { cookie: a.cookie, corpo: { concursoId: outroId } });
    expect((await pix()).statusCode).toBe(404);
    await t.db
      .update(schema.concursos)
      .set({ venda: 'vendendo' })
      .where(eq(schema.concursos.id, outroId));
    const disp = (await meus()).disponiveis.find((c: { id: string }) => c.id === outroId);
    expect(disp).toMatchObject({
      venda: 'vendendo',
      titulo: 'Concurso da Prefeitura de Exemplo – SC',
    });
    expect((await pix()).statusCode).toBe(200);
  });

  it('no dia seguinte ao da prova a venda fecha sozinha', async () => {
    const a = await t.alunoPago();
    const pix = () =>
      t.chamar('pagamentoPix', { cookie: a.cookie, corpo: { concursoId: outroId } });
    const prova = (d: string) =>
      t.db.update(schema.concursos).set({ dataProva: d }).where(eq(schema.concursos.id, outroId));
    // O relógio do teste está em 20/10/2026: prova hoje ainda vende; prova ontem, não.
    await prova('2026-10-20');
    expect((await pix()).statusCode).toBe(200);
    await prova('2026-10-19');
    const r = await pix();
    expect(r.statusCode).toBe(404);
    expect(r.json().erro).toMatch(/vendas/);
    await prova('2027-03-01');
  });

  it('Meus concursos mostra a validade do acesso', async () => {
    const a = await t.alunoPago();
    const lista = (await t.chamar('meusConcursos', { cookie: a.cookie })).json();
    const ativo = lista.seguidos.find((c: { ativo: boolean }) => c.ativo);
    expect(ativo.acessoAte).toMatch(/^2028-10-20/);
  });
});

describe('/super: venda, brasão e edital (D77)', () => {
  it('só o superadmin muda; o admin de conteúdo recebe 403', async () => {
    const adm = await t.admin();
    const negado = await t.chamar('adminConcursoAtualizar', {
      cookie: adm.cookie,
      params: { id: outroId },
      corpo: { venda: 'vendas_encerradas' },
    });
    expect(negado.statusCode).toBe(403);
    const sup = await t.superadmin();
    const ok = await t.chamar('adminConcursoAtualizar', {
      cookie: sup.cookie,
      params: { id: outroId },
      corpo: {
        venda: 'vendas_encerradas',
        brasao: 'exemplo-sc.webp',
        edital: EDITAL_PUBLICO_PALMITAL,
      },
    });
    expect(ok.statusCode, ok.body).toBe(200);
    expect(ok.json()).toMatchObject({ venda: 'vendas_encerradas', brasao: 'exemplo-sc.webp' });
    expect(ok.json().edital.numero).toBe(EDITAL_PUBLICO_PALMITAL.numero);
    const ruim = await t.chamar('adminConcursoAtualizar', {
      cookie: sup.cookie,
      params: { id: outroId },
      corpo: { brasao: '../x.png' },
    });
    expect(ruim.statusCode).toBe(400);
  });
});

describe('/super: transferir a compra para outro concurso (D77)', () => {
  it('até 7 dias, sem estorno: revoga o antigo, libera o novo e audita', async () => {
    await t.db
      .update(schema.concursos)
      .set({ venda: 'vendendo', ativo: true })
      .where(eq(schema.concursos.id, outroId));
    const a = await t.cadastrar();
    const pix = await t.chamar('pagamentoPix', { cookie: a.cookie, corpo: {} });
    expect(pix.statusCode, pix.body).toBe(200);
    const pedidoId = pix.json().pedidoId as string;
    const [p] = await t.db.select().from(schema.pedidos).where(eq(schema.pedidos.id, pedidoId));
    expect(p!.concursoId).toBe(palmitalId);
    await t.webhook('PAYMENT_RECEIVED', p!.asaasPaymentId!);
    await t.app.deps.aguardarTarefas();

    const sup = await t.superadmin();
    const corpo = {
      concursoId: outroId,
      motivo: 'Comprou o concurso errado',
      confirmacao: { senha: sup.senha },
    };
    const adm = await t.admin();
    expect(
      (
        await t.chamar('superPagamentoTransferir', {
          cookie: adm.cookie,
          params: { id: pedidoId },
          corpo,
        })
      ).statusCode,
    ).toBe(403);
    const r = await t.chamar('superPagamentoTransferir', {
      cookie: sup.cookie,
      params: { id: pedidoId },
      corpo,
    });
    expect(r.statusCode, r.body).toBe(200);
    const linhas = await t.db
      .select()
      .from(schema.usuariosConcursos)
      .where(eq(schema.usuariosConcursos.usuarioId, a.id));
    const acesso = Object.fromEntries(linhas.map((l) => [l.concursoId, l.acesso]));
    expect(acesso).toMatchObject({ [palmitalId]: false, [outroId]: true });
    const [depois] = await t.db
      .select()
      .from(schema.pedidos)
      .where(eq(schema.pedidos.id, pedidoId));
    expect(depois).toMatchObject({ concursoId: outroId, status: 'pago' });
    const aud = (
      await t.chamar('superAuditoria', {
        cookie: sup.cookie,
        query: { alvo: `pedido:${pedidoId}`, acao: 'pedido.transferir' },
      })
    ).json();
    expect(aud.total).toBe(1);

    // De volta para o mesmo: recusa (já tem acesso) e, depois de 7 dias, recusa pelo prazo.
    const volta = { ...corpo, concursoId: palmitalId };
    await t.db
      .update(schema.pedidos)
      .set({ pagoEm: new Date(t.relogio.agora().getTime() - 8 * 24 * 3_600_000) })
      .where(eq(schema.pedidos.id, pedidoId));
    const tarde = await t.chamar('superPagamentoTransferir', {
      cookie: sup.cookie,
      params: { id: pedidoId },
      corpo: volta,
    });
    expect(tarde.statusCode).toBe(409);
    expect(tarde.json().erro).toMatch(/7 dias/);
  });
});

describe('questão da Quest sem explicação (D77, plano §8)', () => {
  it('o aluno vê o gabarito oficial e a dica do assunto', async () => {
    const { carregarQuestoes } = await import('../src/servicos/questoes.js');
    const [q] = await t.db
      .select({ id: schema.questoes.id, assuntoId: schema.questoes.assuntoId })
      .from(schema.questoes)
      .where(eq(schema.questoes.status, 'publicada'))
      .limit(1);
    await t.db
      .update(schema.questoes)
      .set({ explicacao: null, dica: null, dicaBolso: null, gabarito: 'B' })
      .where(eq(schema.questoes.id, q!.id));
    await t.db
      .update(schema.assuntos)
      .set({ dicaTexto: 'Dica do assunto D77.' })
      .where(eq(schema.assuntos.id, q!.assuntoId));
    const c = (await carregarQuestoes(t.db, [q!.id])).get(q!.id)!;
    expect(c.explicacao).toBe('Gabarito oficial: B. Dica do assunto D77.');
    expect(c.dica).toBe('Dica do assunto D77.');
  });
});
