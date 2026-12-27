/**
 * D23: preços editáveis pelo superadmin e cupons de desconto.
 *
 * - Os preços ficam em `configuracoes` (chave `precos`). Enquanto ninguém salvar pelo painel,
 *   valem PRICE_CENTS e PRICE_ADICIONAL_CENTS do .env.
 * - O valor de cada Pix é calculado aqui, no servidor: preço do concurso (cheio ou adicional) e,
 *   se houver, o cupom (`aplicarCupom`, nunca abaixo do mínimo nem de graça).
 * - Ao mudar um preço ou um cupom, os Pix pendentes cujo valor deixou de ser o certo são
 *   cancelados no Asaas (DELETE /payments/{id}) e marcados vencidos aqui: o aluno gera outro, já
 *   com o valor novo, na próxima vez que abrir o pagamento. Um Pix antigo nunca fica pagável.
 */
import { and, count, eq, inArray, isNotNull, isNull, sql } from 'drizzle-orm';
import { schema } from '@fuse/db';
import { aplicarCupom, descreverCupom, formatarReais, normalizarCodigoCupom, precoParaAluno, precoVigenteConcurso } from '@fuse/shared';
import { PrecosProduto } from '@fuse/shared/api';
import type { Config } from '../config.js';
import type { Deps } from '../contexto.js';
import { falha } from '../http/erros.js';
import { ErroAsaas, removerCobrancaAsaas } from '../integracoes/asaas.js';
import { dataSql, type Db } from '../util.js';

const { concursos, configuracoes, cupons, pedidos, usuarios } = schema;
export const CHAVE_PRECOS = 'precos';
const CACHE_MS = 10_000;

export type Cupom = typeof cupons.$inferSelect;
type Pedido = typeof pedidos.$inferSelect;

interface LinhaPrecos {
  valores: PrecosProduto;
  atualizadoEm: Date | null;
  atualizadoPor: string | null;
}

let cache: { em: number; db: Db; linha: LinhaPrecos } | null = null;

export function limparCachePrecos(): void {
  cache = null;
}

export function precosPadrao(config: Config): PrecosProduto {
  return { precoCentavos: config.precoCentavos, precoAdicionalCentavos: config.precoAdicionalCentavos, precoDeCentavos: null };
}

/** Preços vigentes: os salvos pelo superadmin ou, sem nada salvo, os do .env. */
export async function lerPrecos(db: Db, config: Config, opcoes: { semCache?: boolean } = {}): Promise<LinhaPrecos> {
  const agora = Date.now();
  if (!opcoes.semCache && cache && cache.db === db && agora - cache.em < CACHE_MS) return cache.linha;
  const [l] = await db.select().from(configuracoes).where(eq(configuracoes.chave, CHAVE_PRECOS));
  const padrao = precosPadrao(config);
  let valores = padrao;
  if (l) {
    const r = PrecosProduto.safeParse({ ...padrao, ...(l.valor as Partial<PrecosProduto>) });
    valores = r.success ? r.data : padrao;
  }
  const linha: LinhaPrecos = { valores, atualizadoEm: l?.atualizadoEm ?? null, atualizadoPor: l?.atualizadoPor ?? null };
  cache = { em: agora, db, linha };
  return linha;
}

export async function salvarPrecos(db: Db, valores: PrecosProduto, porId: string, agora: Date): Promise<void> {
  await db
    .insert(configuracoes)
    .values({ chave: CHAVE_PRECOS, valor: valores, atualizadoEm: agora, atualizadoPor: porId })
    .onConflictDoUpdate({ target: configuracoes.chave, set: { valor: valores, atualizadoEm: agora, atualizadoPor: porId } });
  limparCachePrecos();
}

/* ------------------------------------------------------------------ cupons */

/**
 * Pagos (`usos`), Pix pendentes e reservas de cada cupom. S-12 (C8): a reserva = pagos + Pix
 * pendentes que ainda não expiraram; é ela que conta para o limite de usos.
 */
export async function usosDosCupons(
  db: Db,
  ids: string[],
  agora: Date = new Date(),
): Promise<Map<string, { usos: number; pendentes: number; reservados: number }>> {
  const mapa = new Map(ids.map((id) => [id, { usos: 0, pendentes: 0, reservados: 0 }]));
  if (!ids.length) return mapa;
  const linhas = await db
    .select({
      id: pedidos.cupomId,
      usos: sql<number>`(count(*) filter (where ${pedidos.status} = 'pago'))::int`,
      pendentes: sql<number>`(count(*) filter (where ${pedidos.status} = 'pendente'))::int`,
      vivos: sql<number>`(count(*) filter (where ${pedidos.status} = 'pendente' and ${pedidos.pixExpiraEm} > ${dataSql(agora)}))::int`,
    })
    .from(pedidos)
    .where(and(inArray(pedidos.cupomId, ids), inArray(pedidos.status, ['pago', 'pendente'])))
    .groupBy(pedidos.cupomId);
  for (const l of linhas) {
    const m = l.id ? mapa.get(l.id) : undefined;
    if (!m) continue;
    m.usos = Number(l.usos);
    m.pendentes = Number(l.pendentes);
    m.reservados = m.usos + Number(l.vivos);
  }
  return mapa;
}

/**
 * Reservas do cupom que vêm ANTES de um pedido (ou de um Pix novo, sem `pedido`): todos os pagos
 * e os pendentes não expirados criados antes dele. Sem `pedido`, os pendentes do próprio aluno
 * não contam (ele está trocando o Pix, não pegando outro uso).
 */
async function reservasAntes(
  db: Db,
  cupomId: string,
  agora: Date,
  o: { usuarioId?: string | undefined; pedido?: Pick<Pedido, 'id' | 'criadoEm'> | undefined },
): Promise<number> {
  const antesDoPedido = o.pedido
    ? sql`and (${pedidos.criadoEm}, ${pedidos.id}) < (${dataSql(o.pedido.criadoEm)}, ${o.pedido.id}::uuid)`
    : sql``;
  const doAluno = o.usuarioId && !o.pedido ? sql`and ${pedidos.usuarioId} <> ${o.usuarioId}::uuid` : sql``;
  const semEle = o.pedido ? sql`${pedidos.id} <> ${o.pedido.id}::uuid` : sql`true`;
  const [r] = await db
    .select({ n: count() })
    .from(pedidos)
    .where(
      sql`${pedidos.cupomId} = ${cupomId}::uuid and ${semEle} and (
            ${pedidos.status} = 'pago'
            or (${pedidos.status} = 'pendente' and ${pedidos.pixExpiraEm} > ${dataSql(agora)} ${antesDoPedido} ${doAluno})
          )`,
    );
  return Number(r?.n ?? 0);
}

/**
 * Motivo pelo qual o cupom não vale para este concurso agora (null = vale). Com `pedido`, confere se
 * aquele Pix pendente ainda cabe no limite (os anteriores e os pagos vêm na frente).
 */
export async function motivoCupomInvalido(
  db: Db,
  cupom: Cupom | undefined,
  concursoId: string,
  agora: Date,
  o: {
    usuarioId?: string | undefined;
    forma?: FormaCupom | undefined;
    pedido?: Pick<Pedido, 'id' | 'criadoEm'> | undefined;
  } = {},
): Promise<string | null> {
  if (!cupom || !cupom.ativo) return 'Cupom não encontrado ou desativado.';
  if (cupom.validoDe && cupom.validoDe > agora) return 'Este cupom ainda não começou a valer.';
  if (cupom.validoAte && cupom.validoAte <= agora) return 'Este cupom já expirou.';
  if (cupom.concursoId && cupom.concursoId !== concursoId) return 'Este cupom não vale para este concurso.';
  if (o.forma === 'pix' && !cupom.valePix) return 'Este cupom vale só no cartão.';
  if (o.forma === 'cartao' && !cupom.valeCartao) return 'Este cupom vale só no Pix.';
  if (cupom.emails && o.usuarioId) {
    const [u] = await db.select({ email: usuarios.email }).from(usuarios).where(eq(usuarios.id, o.usuarioId));
    if (!u || !cupom.emails.includes(u.email.toLowerCase())) return 'Este cupom não vale para a sua conta.';
  }
  // D96: convite pessoal. O CPF manda; sem CPF ainda, vale o celular que recebeu o convite.
  if ((cupom.cpf || cupom.celular) && o.usuarioId) {
    const [u] = await db.select({ cpf: usuarios.cpf, celular: usuarios.celular }).from(usuarios).where(eq(usuarios.id, o.usuarioId));
    if (cupom.cpf ? u?.cpf !== cupom.cpf : !mesmoCelular(u?.celular, cupom.celular)) return MENSAGEM_CUPOM_PESSOAL;
  }
  if (cupom.umPorAluno && o.usuarioId) {
    const [ja] = await db
      .select({ id: pedidos.id })
      .from(pedidos)
      .where(and(eq(pedidos.cupomId, cupom.id), eq(pedidos.usuarioId, o.usuarioId), eq(pedidos.status, 'pago')))
      .limit(1);
    if (ja) return 'Você já usou este cupom.';
  }
  if (cupom.limiteUsos !== null && (await reservasAntes(db, cupom.id, agora, o)) >= cupom.limiteUsos) {
    return MENSAGEM_LIMITE_CUPOM;
  }
  return null;
}

export const MENSAGEM_CUPOM_PESSOAL =
  'Este presente é pessoal: só vale na conta com o CPF e o WhatsApp de quem recebeu o convite.';

/** Mesmo DDD e mesmos 8 últimos dígitos (o nono dígito varia entre o WhatsApp e o cadastro). */
function mesmoCelular(a: string | null | undefined, b: string | null | undefined): boolean {
  const chave = (n: string) => n.slice(0, 2) + n.slice(-8);
  return !!a && !!b && chave(a) === chave(b);
}

/** D96: a primeira cobrança prende o convite pessoal ao CPF do aluno; outro CPF não usa mais. */
export async function prenderCupomAoCpf(db: Db, cupom: Cupom, cpf: string): Promise<void> {
  if (!cupom.celular || cupom.cpf) return;
  await db.update(cupons).set({ cpf }).where(and(eq(cupons.id, cupom.id), isNull(cupons.cpf)));
  const [c] = await db.select({ cpf: cupons.cpf }).from(cupons).where(eq(cupons.id, cupom.id));
  if (c?.cpf !== cpf) throw falha('validacao', MENSAGEM_CUPOM_PESSOAL, { cupom: MENSAGEM_CUPOM_PESSOAL });
}

export type FormaCupom = 'pix' | 'cartao';

/**
 * GET /pagamento/meu-cupom: o cupom mais recente feito só para este aluno (pelo e-mail), que vale agora
 * e que ele ainda não usou. A tela de pagamento já abre com ele aplicado.
 */
export async function meuCupom(db: Db, usuarioId: string, email: string, agora: Date): Promise<string | null> {
  const candidatos = await db
    .select()
    .from(cupons)
    .where(and(eq(cupons.ativo, true), sql`${cupons.emails} @> array[${email.toLowerCase()}]::text[]`))
    .orderBy(sql`${cupons.criadoEm} desc`);
  for (const c of candidatos) {
    const [ja] = await db
      .select({ id: pedidos.id })
      .from(pedidos)
      .where(and(eq(pedidos.cupomId, c.id), eq(pedidos.usuarioId, usuarioId), eq(pedidos.status, 'pago')))
      .limit(1);
    if (ja) continue;
    if ((c.validoDe && c.validoDe > agora) || (c.validoAte && c.validoAte <= agora)) continue;
    return c.codigo;
  }
  return null;
}

export const MENSAGEM_LIMITE_CUPOM =
  'Este cupom já atingiu o limite de usos (contando os Pix gerados com ele que ainda podem ser pagos).';

/** Cupom digitado pelo aluno, já conferido. Inválido = 400 com `campos.cupom`. */
export async function cupomValido(
  db: Db,
  codigoBruto: string,
  concursoId: string,
  agora: Date,
  usuarioId?: string,
  forma?: FormaCupom,
): Promise<Cupom> {
  const codigo = normalizarCodigoCupom(codigoBruto);
  const [cupom] = codigo ? await db.select().from(cupons).where(eq(cupons.codigo, codigo)) : [];
  const motivo = await motivoCupomInvalido(db, cupom, concursoId, agora, { usuarioId, forma });
  if (motivo) throw falha('validacao', motivo, { cupom: motivo });
  return cupom!;
}

/**
 * S-12/V-03: depois de criar o Pix com cupom, confere a reserva de novo sob a trava da linha do
 * cupom (`for update`): as conferências de Pix simultâneos ficam em fila, e cada uma conta os
 * outros pedidos já gravados (pagos e Pix pendentes não expirados de outros alunos), sem depender
 * de `criado_em` (que é o início da requisição: a mais lenta não enxergava a outra). Além do
 * limite, este Pix fica vencido na mesma transação, sai do Asaas e o aluno recebe a mensagem do
 * limite (400). Sempre sobra um. Nunca mexe em Pix pago.
 */
export async function garantirReservaCupom(deps: Deps, pedido: Pedido, agora: Date): Promise<void> {
  const cupomId = pedido.cupomId;
  if (!cupomId || !pedido.concursoId) return;
  const alemDoLimite = await deps.db.transaction(async (tx) => {
    const [cupom] = await tx.select().from(cupons).where(eq(cupons.id, cupomId)).for('update');
    if (!cupom || cupom.limiteUsos === null) return false;
    const [r] = await tx
      .select({ n: count() })
      .from(pedidos)
      .where(
        sql`${pedidos.cupomId} = ${cupomId}::uuid and ${pedidos.id} <> ${pedido.id}::uuid and (
              ${pedidos.status} = 'pago'
              or (${pedidos.status} = 'pendente' and ${pedidos.pixExpiraEm} > ${dataSql(agora)} and ${pedidos.usuarioId} <> ${pedido.usuarioId}::uuid)
            )`,
      );
    if (Number(r?.n ?? 0) < cupom.limiteUsos) return false;
    await tx
      .update(pedidos)
      .set({ status: 'vencido', canceladoEm: agora })
      .where(and(eq(pedidos.id, pedido.id), eq(pedidos.status, 'pendente')));
    return true;
  });
  if (!alemDoLimite) return;
  if (pedido.asaasPaymentId) {
    await removerCobrancaAsaas(deps.asaas, pedido.asaasPaymentId, pedido.parcelas).catch((e: Error) => {
      deps.log.warn({ pedidoId: pedido.id, erro: e.message }, 'pix além do limite do cupom não foi removido no asaas');
    });
  }
  throw falha('validacao', MENSAGEM_LIMITE_CUPOM, { cupom: MENSAGEM_LIMITE_CUPOM });
}

/* ------------------------------------------------------------- preço final */

export interface PrecoPedido {
  centavos: number;
  /** Preço antes do cupom (null = sem cupom). */
  originalCentavos: number | null;
  /** Preço de concurso adicional (quem já pagou outro). */
  comDesconto: boolean;
  cupom: Cupom | null;
  /** D97: máximo de parcelas no cartão (do cupom ou do concurso). */
  parcelasMax: number;
}

/** O que o aluno paga, sem cupom, no Pix (`centavos`) e no cartão (D97). */
export interface PrecoBase {
  centavos: number;
  comDesconto: boolean;
  cartaoCentavos: number;
  parcelasMax: number;
}

/** Sem preço próprio (D85): vale o global. */
export const SEM_PRECO_PROPRIO = { precoCentavos: null, precoDeCentavos: null, promoCentavos: null, promoAte: null };

/**
 * Preço base (sem cupom). D85: o vigente do concurso (próprio, com a promoção, ou o global) no
 * 1º concurso; quem já pagou outro paga o menor entre o adicional e o vigente.
 */
export async function precoBase(
  deps: Pick<Deps, 'config'>,
  db: Db,
  usuarioId: string,
  concursoId: string,
  agora: Date,
): Promise<PrecoBase> {
  const { valores } = await lerPrecos(db, deps.config);
  const [c] = await db
    .select({
      precoCentavos: concursos.precoCentavos,
      precoDeCentavos: concursos.precoDeCentavos,
      promoCentavos: concursos.promoCentavos,
      promoAte: concursos.promoAte,
      cartaoCentavos: concursos.cartaoCentavos,
      cartaoParcelas: concursos.cartaoParcelas,
    })
    .from(concursos)
    .where(eq(concursos.id, concursoId));
  const vigente = precoVigenteConcurso({ global: valores, concurso: c ?? SEM_PRECO_PROPRIO, agora });
  const [outro] = await db
    .select({ id: pedidos.id })
    .from(pedidos)
    .where(
      and(
        eq(pedidos.usuarioId, usuarioId),
        eq(pedidos.status, 'pago'),
        // D34: as apostilas não contam como concurso pago (não dão o preço de adicional).
        eq(pedidos.produto, 'concurso'),
        sql`${pedidos.concursoId} is distinct from ${concursoId}`,
      ),
    )
    .limit(1);
  return precoParaAluno(vigente, valores.precoAdicionalCentavos, !!outro);
}

export function precoComCupom(base: PrecoBase, cupom: Cupom | null, forma: FormaCupom = 'pix'): PrecoPedido {
  const cheio = forma === 'cartao' ? base.cartaoCentavos : base.centavos;
  if (!cupom) return { centavos: cheio, originalCentavos: null, comDesconto: base.comDesconto, cupom: null, parcelasMax: base.parcelasMax };
  const regra = forma === 'cartao' && cupom.valorCartao !== null ? { tipo: cupom.tipo, valor: cupom.valorCartao } : cupom;
  const { centavos, descontoCentavos } = aplicarCupom(cheio, regra);
  return { centavos, originalCentavos: descontoCentavos ? cheio : null, comDesconto: base.comDesconto, cupom, parcelasMax: cupom.parcelasMax ?? base.parcelasMax };
}

export function descricaoCupom(cupom: Cupom): string {
  return descreverCupom(cupom, formatarReais);
}

/* ------------------------------------------------- sincronização com o Asaas */

/**
 * Cancela no Asaas os Pix pendentes cujo valor não é mais o certo (preço ou cupom mudou) e os
 * marca vencidos. Com `cupomId`, olha só os Pix daquele cupom; com `concursoId` (D85), só os
 * daquele concurso. Devolve quantos cancelou.
 * Se o Asaas recusar o cancelamento, o pedido continua pendente (para não liberar um Pix que
 * ainda pode ser pago sem registro aqui) e entra no log.
 */
export async function sincronizarPixPendentes(deps: Deps, agora: Date, filtro: { cupomId?: string; concursoId?: string } = {}): Promise<number> {
  const { db } = deps;
  const pendentes = await db
    .select()
    .from(pedidos)
    .where(
      and(
        eq(pedidos.status, 'pendente'),
        eq(pedidos.metodo, 'asaas'),
        eq(pedidos.produto, 'concurso'),
        isNotNull(pedidos.asaasPaymentId),
        isNotNull(pedidos.concursoId),
        filtro.cupomId ? eq(pedidos.cupomId, filtro.cupomId) : undefined,
        filtro.concursoId ? eq(pedidos.concursoId, filtro.concursoId) : undefined,
      ),
    );
  let cancelados = 0;
  for (const p of pendentes) {
    const forma: FormaCupom = p.parcelas !== null ? 'cartao' : 'pix';
    const base = await precoBase(deps, db, p.usuarioId, p.concursoId!, agora);
    let cupom: Cupom | null = null;
    let cupomOk = true;
    if (p.cupomId) {
      const [c] = await db.select().from(cupons).where(eq(cupons.id, p.cupomId));
      cupomOk = (await motivoCupomInvalido(db, c, p.concursoId!, agora, { pedido: p, usuarioId: p.usuarioId, forma })) === null;
      cupom = c ?? null;
    }
    const certo = precoComCupom(base, cupom, forma).centavos;
    if (cupomOk && certo === p.valorCentavos) continue;
    try {
      await removerCobrancaAsaas(deps.asaas, p.asaasPaymentId!, p.parcelas);
    } catch (e) {
      if (!(e instanceof ErroAsaas && e.status === 404)) {
        deps.log.error({ pedidoId: p.id, erro: (e as Error).message }, 'falha ao cancelar pix com preço antigo');
        continue;
      }
    }
    await db.update(pedidos).set({ status: 'vencido', canceladoEm: agora }).where(and(eq(pedidos.id, p.id), eq(pedidos.status, 'pendente')));
    cancelados++;
  }
  if (cancelados) deps.log.info({ cancelados, ...filtro }, 'pix com preço antigo cancelados no asaas');
  return cancelados;
}
