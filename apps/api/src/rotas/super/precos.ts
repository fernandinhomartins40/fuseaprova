/**
 * /super/precos e /super/cupons (D23): o superadmin muda os preços e cria cupons pelo painel.
 * O Asaas não guarda preço: cada Pix é criado com o valor calculado no servidor. Ao salvar, os
 * Pix pendentes com o valor antigo são cancelados no Asaas (`sincronizarPixPendentes`).
 */
import { and, asc, count, desc, eq, inArray, ne } from 'drizzle-orm';
import { schema } from '@fuse/db';
import { diaSP, precoVigenteConcurso } from '@fuse/shared';
import { RE_GRUPO_WHATSAPP, type CupomItem, type CupomSalvarEntrada, type PrecoConcursoItem, type PrecosResposta } from '@fuse/shared/api';
import type { Config } from '../../config.js';
import { existe, falha } from '../../http/erros.js';
import type { Registrador } from '../../http/registrar.js';
import { reconfirmar } from '../../servicos/doisfatores.js';
import { lerPrecos, precosPadrao, salvarPrecos, sincronizarPixPendentes, usosDosCupons, type Cupom } from '../../servicos/precos.js';
import { grupoDoConcurso } from '../../servicos/vitrine.js';
import { iso, isoOuNull, type Db } from '../../util.js';
import { auditarSuper } from './comum.js';

const { concursos, cupons, pedidos, usuarios } = schema;

async function respostaPrecos(db: Db, config: Config): Promise<PrecosResposta> {
  const l = await lerPrecos(db, config, { semCache: true });
  const [autor] = l.atualizadoPor ? await db.select({ id: usuarios.id, nome: usuarios.nome }).from(usuarios).where(eq(usuarios.id, l.atualizadoPor)) : [];
  const [pend] = await db
    .select({ n: count() })
    .from(pedidos)
    .where(and(eq(pedidos.status, 'pendente'), eq(pedidos.metodo, 'asaas'), eq(pedidos.produto, 'concurso')));
  const padrao = precosPadrao(config);
  return {
    valores: l.valores,
    padrao: { precoCentavos: padrao.precoCentavos, precoAdicionalCentavos: padrao.precoAdicionalCentavos },
    atualizadoEm: isoOuNull(l.atualizadoEm),
    atualizadoPor: autor ?? null,
    pixPendentes: Number(pend?.n ?? 0),
  };
}

/* ------------------------------------------- preço próprio por concurso (D85) */

type Concurso = typeof concursos.$inferSelect;

async function itensPrecoConcurso(db: Db, config: Config, lista: Concurso[], agora: Date): Promise<PrecoConcursoItem[]> {
  const { valores } = await lerPrecos(db, config, { semCache: true });
  const ids = lista.map((c) => c.id);
  const pend = ids.length
    ? await db
        .select({ id: pedidos.concursoId, n: count() })
        .from(pedidos)
        .where(and(eq(pedidos.status, 'pendente'), eq(pedidos.metodo, 'asaas'), eq(pedidos.produto, 'concurso'), inArray(pedidos.concursoId, ids)))
        .groupBy(pedidos.concursoId)
    : [];
  return lista.map((c) => ({
    id: c.id,
    slug: c.slug,
    nome: c.nome,
    venda: c.venda,
    precoCentavos: c.precoCentavos,
    precoDeCentavos: c.precoDeCentavos,
    promoCentavos: c.promoCentavos,
    promoAte: c.promoAte,
    cartaoCentavos: c.cartaoCentavos,
    cartaoParcelas: c.cartaoParcelas,
    vigente: precoVigenteConcurso({ global: valores, concurso: c, agora }),
    grupoUrl: grupoDoConcurso(c.links),
    pixPendentes: Number(pend.find((p) => p.id === c.id)?.n ?? 0),
  }));
}

async function concursoPorSlug(db: Db, slug: string): Promise<Concurso> {
  const [c] = await db.select().from(concursos).where(eq(concursos.slug, slug));
  return existe(c, 'Concurso não encontrado.');
}

async function itemPorSlug(db: Db, config: Config, slug: string, agora: Date): Promise<PrecoConcursoItem> {
  return (await itensPrecoConcurso(db, config, [await concursoPorSlug(db, slug)], agora))[0]!;
}

const TITULO_GRUPO = 'Grupo de estudos (WhatsApp)';

async function itensCupons(db: Db, appUrl: string, agora: Date, onde?: ReturnType<typeof eq>): Promise<CupomItem[]> {
  const linhas = await db
    .select({ c: cupons, concursoNome: concursos.nome })
    .from(cupons)
    .leftJoin(concursos, eq(concursos.id, cupons.concursoId))
    .where(onde)
    .orderBy(asc(cupons.criadoEm));
  const usos = await usosDosCupons(db, linhas.map((l) => l.c.id), agora);
  const pagos = linhas.length
    ? await db
        .select({
          cupomId: pedidos.cupomId,
          usuarioId: usuarios.id,
          nome: usuarios.nome,
          email: usuarios.email,
          pagoEm: pedidos.pagoEm,
          valorCentavos: pedidos.valorCentavos,
          parcelas: pedidos.parcelas,
        })
        .from(pedidos)
        .innerJoin(usuarios, eq(usuarios.id, pedidos.usuarioId))
        .where(and(inArray(pedidos.cupomId, linhas.map((l) => l.c.id)), eq(pedidos.status, 'pago')))
        .orderBy(desc(pedidos.pagoEm))
    : [];
  return linhas.map(({ c, concursoNome }) => ({
    id: c.id,
    codigo: c.codigo,
    descricao: c.descricao,
    tipo: c.tipo,
    valor: c.valor,
    validoDe: isoOuNull(c.validoDe),
    validoAte: isoOuNull(c.validoAte),
    limiteUsos: c.limiteUsos,
    umPorAluno: c.umPorAluno,
    valePix: c.valePix,
    valeCartao: c.valeCartao,
    valorCartao: c.valorCartao,
    emails: c.emails,
    celular: c.celular,
    cpf: c.cpf,
    parcelasMax: c.parcelasMax,
    concursoId: c.concursoId,
    concursoNome: concursoNome ?? null,
    ativo: c.ativo,
    usadoPor: pagos
      .filter((p) => p.cupomId === c.id && p.pagoEm)
      .slice(0, 100)
      .map((p) => ({ usuarioId: p.usuarioId, nome: p.nome, email: p.email, pagoEm: iso(p.pagoEm!), valorCentavos: p.valorCentavos, cartao: p.parcelas !== null })),
    link: `${appUrl}/pagamento?cupom=${encodeURIComponent(c.codigo)}`,
    usos: usos.get(c.id)?.usos ?? 0,
    pendentes: usos.get(c.id)?.pendentes ?? 0,
    reservados: usos.get(c.id)?.reservados ?? 0,
    criadoEm: iso(c.criadoEm),
    atualizadoEm: iso(c.atualizadoEm),
  }));
}

async function cupomItem(db: Db, appUrl: string, id: string, agora: Date): Promise<CupomItem> {
  const [item] = await itensCupons(db, appUrl, agora, eq(cupons.id, id));
  if (!item) throw falha('nao_encontrado', 'Cupom não encontrado.');
  return item;
}

/** Campos do cupom como vão para o banco (o código já vem normalizado pelo Zod). */
function dadosCupom(c: Omit<CupomSalvarEntrada, 'motivo' | 'confirmacao'> & { codigo: string }) {
  return {
    codigo: c.codigo,
    descricao: c.descricao ?? '',
    tipo: c.tipo,
    valor: c.valor,
    validoDe: c.validoDe ? new Date(c.validoDe) : null,
    validoAte: c.validoAte ? new Date(c.validoAte) : null,
    limiteUsos: c.limiteUsos,
    umPorAluno: c.umPorAluno ?? false,
    valePix: c.valePix ?? true,
    valeCartao: c.valeCartao ?? true,
    valorCartao: c.valorCartao ?? null,
    emails: c.emails?.length ? [...new Set(c.emails)] : null,
    celular: c.celular ?? null,
    cpf: c.cpf ?? null,
    parcelasMax: c.parcelasMax ?? null,
    concursoId: c.concursoId,
    ativo: c.ativo,
  };
}

async function codigoLivre(db: Db, codigo: string, exceto?: string): Promise<void> {
  const [outro] = await db
    .select({ id: cupons.id })
    .from(cupons)
    .where(and(eq(cupons.codigo, codigo), exceto ? ne(cupons.id, exceto) : undefined));
  if (outro) throw falha('conflito', 'Já existe um cupom com este código.', { codigo: 'Já existe um cupom com este código.' });
}

async function concursoExiste(db: Db, id: string | null): Promise<void> {
  if (!id) return;
  const [c] = await db.select({ id: concursos.id }).from(concursos).where(eq(concursos.id, id));
  if (!c) throw falha('validacao', 'Concurso não encontrado.', { concursoId: 'Concurso não encontrado.' });
}

function resumoCupom(c: Cupom) {
  return {
    codigo: c.codigo,
    tipo: c.tipo,
    valor: c.valor,
    valorCartao: c.valorCartao,
    valePix: c.valePix,
    valeCartao: c.valeCartao,
    validoDe: isoOuNull(c.validoDe),
    validoAte: isoOuNull(c.validoAte),
    limiteUsos: c.limiteUsos,
    umPorAluno: c.umPorAluno,
    emails: c.emails?.length ?? null,
    pessoal: !!(c.celular || c.cpf),
    parcelasMax: c.parcelasMax,
    concursoId: c.concursoId,
    ativo: c.ativo,
  };
}

export function rotasSuperPrecos(r: Registrador): void {
  r.rota('superPrecos', async ({ deps }) => respostaPrecos(deps.db, deps.config));

  r.rota('superPrecosSalvar', async (ctx) => {
    const { deps, corpo, usuario, agora } = ctx;
    await reconfirmar(deps, usuario, corpo.confirmacao, agora);
    const antes = (await lerPrecos(deps.db, deps.config, { semCache: true })).valores;
    const { motivo, confirmacao: _c, ...valores } = corpo;
    await salvarPrecos(deps.db, valores, usuario.id, agora);
    const cobrancasCanceladas = await sincronizarPixPendentes(deps, agora);
    await auditarSuper(ctx, 'precos.salvar', 'configuracoes:precos', {
      motivo,
      antes: { ...antes },
      depois: { ...valores },
      detalhes: { cobrancasCanceladas },
    });
    return { ...(await respostaPrecos(deps.db, deps.config)), cobrancasCanceladas };
  });

  r.rota('superConcursosPrecos', async ({ deps, agora }) => {
    const lista = await deps.db
      .select()
      .from(concursos)
      .where(inArray(concursos.venda, ['vendendo', 'em_preparacao']))
      .orderBy(desc(concursos.venda), asc(concursos.nome));
    return { itens: await itensPrecoConcurso(deps.db, deps.config, lista, agora) };
  });

  r.rota('superConcursoPreco', async ({ deps, params, agora }) => itemPorSlug(deps.db, deps.config, params.slug, agora));

  r.rota('superConcursoPrecoSalvar', async (ctx) => {
    const { deps, corpo, params, usuario, agora } = ctx;
    await reconfirmar(deps, usuario, corpo.confirmacao, agora);
    const { motivo, confirmacao: _c, ...valores } = corpo;
    if (valores.promoAte !== null && valores.promoAte < diaSP(agora)) {
      throw falha('validacao', 'O último dia da promoção já passou.', { promoAte: 'O último dia da promoção já passou.' });
    }
    const c = await concursoPorSlug(deps.db, params.slug);
    await deps.db.update(concursos).set({ ...valores, atualizadoEm: agora }).where(eq(concursos.id, c.id));
    const cobrancasCanceladas = await sincronizarPixPendentes(deps, agora, { concursoId: c.id });
    await auditarSuper(ctx, 'concurso.preco', `concurso:${c.id}`, {
      motivo,
      antes: { precoCentavos: c.precoCentavos, precoDeCentavos: c.precoDeCentavos, promoCentavos: c.promoCentavos, promoAte: c.promoAte, cartaoCentavos: c.cartaoCentavos, cartaoParcelas: c.cartaoParcelas },
      depois: { ...valores },
      detalhes: { slug: c.slug, cobrancasCanceladas },
    });
    return { item: await itemPorSlug(deps.db, deps.config, c.slug, agora), cobrancasCanceladas };
  });

  r.rota('superConcursoGrupoSalvar', async (ctx) => {
    const { deps, corpo, params, agora } = ctx;
    const c = await concursoPorSlug(deps.db, params.slug);
    const antes = grupoDoConcurso(c.links);
    const links = c.links.filter((l) => !RE_GRUPO_WHATSAPP.test(l.url));
    if (corpo.url) links.push({ titulo: TITULO_GRUPO, url: corpo.url });
    await deps.db.update(concursos).set({ links, atualizadoEm: agora }).where(eq(concursos.id, c.id));
    await auditarSuper(ctx, 'concurso.grupo', `concurso:${c.id}`, {
      motivo: corpo.motivo,
      antes: { grupoUrl: antes },
      depois: { grupoUrl: corpo.url },
      detalhes: { slug: c.slug },
    });
    return itemPorSlug(deps.db, deps.config, c.slug, agora);
  });

  r.rota('superCupons', async ({ deps, agora }) => ({ itens: await itensCupons(deps.db, deps.config.appUrl, agora) }));

  r.rota('superCupomCriar', async (ctx) => {
    const { deps, corpo, usuario, agora } = ctx;
    // S-12: um cupom muda o preço na prática; pede a mesma reconfirmação do preço (D23).
    await reconfirmar(deps, usuario, corpo.confirmacao, agora);
    const { motivo, confirmacao: _c, ...dados } = corpo;
    await codigoLivre(deps.db, dados.codigo);
    await concursoExiste(deps.db, dados.concursoId);
    const [novo] = await deps.db
      .insert(cupons)
      .values({ ...dadosCupom(dados), criadoPor: usuario.id, criadoEm: agora, atualizadoEm: agora })
      .returning();
    await auditarSuper(ctx, 'cupom.criar', `cupom:${novo!.id}`, { motivo, depois: resumoCupom(novo!) });
    return { cupom: await cupomItem(deps.db, deps.config.appUrl, novo!.id, agora), cobrancasCanceladas: 0 };
  });

  r.rota('superCupomAtualizar', async (ctx) => {
    const { deps, corpo, params, usuario, agora } = ctx;
    await reconfirmar(deps, usuario, corpo.confirmacao, agora);
    const [antes] = await deps.db.select().from(cupons).where(eq(cupons.id, params.id));
    if (!antes) throw falha('nao_encontrado', 'Cupom não encontrado.');
    const { motivo, confirmacao: _c, ...dados } = corpo;
    await codigoLivre(deps.db, dados.codigo, antes.id);
    await concursoExiste(deps.db, dados.concursoId);
    const [depois] = await deps.db
      .update(cupons)
      .set({ ...dadosCupom(dados), atualizadoEm: agora })
      .where(eq(cupons.id, antes.id))
      .returning();
    // Pix gerados com o cupom antigo (outro desconto, desativado, vencido) saem do Asaas.
    const cobrancasCanceladas = await sincronizarPixPendentes(deps, agora, { cupomId: antes.id });
    await auditarSuper(ctx, 'cupom.atualizar', `cupom:${antes.id}`, {
      motivo,
      antes: resumoCupom(antes),
      depois: resumoCupom(depois!),
      detalhes: { cobrancasCanceladas },
    });
    return { cupom: await cupomItem(deps.db, deps.config.appUrl, antes.id, agora), cobrancasCanceladas };
  });
}
