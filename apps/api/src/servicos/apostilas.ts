/**
 * D34: as 4 apostilas em PDF por R$ 47, no Pix via Asaas. O pedido é de `produto = 'apostilas'`, sem
 * concurso: pago, abre o download; estornado, fecha. Não libera o app nem mexe no teste grátis.
 *
 * 2ª marca: a apostila online (`produto = 'apostila_online'`) usa o mesmo Pix, com o preço da
 * configuração `preco_apostila_online` (editável no superadmin; padrão R$ 97).
 */
import { and, count, desc, eq, gte, isNotNull, isNull } from 'drizzle-orm';
import { schema } from '@fuse/db';
import { centavosParaReais, diaSP, MS_DIA, MS_HORA, ocultarCpf, somarDias } from '@fuse/shared';
import {
  CONSULTA_ASAAS_APOS_MS,
  descricaoCobrancaApostilaOnline,
  descricaoCobrancaApostilas,
  PRECO_APOSTILA_ONLINE_CENTAVOS,
  PRECO_APOSTILAS_CENTAVOS,
  referenciaExterna,
  STATUS_ASAAS_PAGO,
  CATALOGO_EXTRAS_APOSTILA,
  descricaoCobrancaExtraApostila,
  ehExtraApostila,
  produtoRepetivel,
  type ProdutoExtraApostila,
  type ApostilasPixResposta,
  type ApostilasStatusResposta,
  type CartaoResposta,
} from '@fuse/shared/api';
import type { Deps, Usuario } from '../contexto.js';
import { ErroHttp, falha } from '../http/erros.js';
import { lerDataAsaas, removerCobrancaAsaas } from '../integracoes/asaas.js';
import { confirmarPagamento, umPorAluno, type Pedido } from './pagamento.js';
import { iso, isoOuNull, type Db } from '../util.js';

const { pedidos, usuarios, apostilasDownloads, configuracoes } = schema;

/** Os produtos vendidos por este Pix (sem concurso). */
export type ProdutoApostila = 'apostilas' | 'apostila_online' | ProdutoExtraApostila;

/** Chave da tabela `configuracoes` com o preço da apostila online (centavos). */
export const CHAVE_PRECO_APOSTILA_ONLINE = 'preco_apostila_online';

/** Chave do preço editável de cada produto da apostila online (D72: `preco_<produto>`). */
export const chavePrecoApostila = (p: Exclude<ProdutoApostila, 'apostilas'>): string =>
  p === 'apostila_online' ? CHAVE_PRECO_APOSTILA_ONLINE : `preco_${p}`;

/** Preço do produto: o das apostilas em PDF é fixo; os da apostila online vêm da configuração. */
export async function precoDoProduto(db: Db, produto: ProdutoApostila): Promise<number> {
  if (produto === 'apostilas') return PRECO_APOSTILAS_CENTAVOS;
  const [c] = await db.select({ valor: configuracoes.valor }).from(configuracoes).where(eq(configuracoes.chave, chavePrecoApostila(produto)));
  const v = c?.valor;
  if (typeof v === 'number' && Number.isInteger(v) && v > 0) return v;
  return produto === 'apostila_online' ? PRECO_APOSTILA_ONLINE_CENTAVOS : CATALOGO_EXTRAS_APOSTILA[produto].precoPadrao;
}

/** Downloads por aluno em 24 h (4 volumes, com folga para baixar de novo em outro aparelho). */
export const LIMITE_DOWNLOADS_DIA = 30;

function respostaPix(p: Pedido): ApostilasPixResposta {
  return {
    pedidoId: p.id,
    valorCentavos: p.valorCentavos,
    imagem: p.pixImagem ?? '',
    payload: p.pixPayload ?? '',
    expiraEm: iso(p.pixExpiraEm ?? p.criadoEm),
    status: p.status,
  };
}

/** O aluno tem pedido do produto pago (e não estornado)? */
export async function comprouApostilas(db: Db, usuarioId: string, produto: ProdutoApostila = 'apostilas'): Promise<boolean> {
  const [p] = await db
    .select({ id: pedidos.id })
    .from(pedidos)
    .where(and(eq(pedidos.usuarioId, usuarioId), eq(pedidos.produto, produto), eq(pedidos.status, 'pago')))
    .limit(1);
  return p !== undefined;
}

/** O cliente do aluno no Asaas; cria na primeira compra. Na 2ª marca, sem os avisos do Asaas. */
async function clienteAsaas({ db, asaas }: Deps, u: Usuario, produto: ProdutoApostila): Promise<string> {
  if (u.asaasCustomerId) return u.asaasCustomerId;
  const c = await asaas.criarCliente({
    name: u.nome,
    cpfCnpj: u.cpf!,
    email: u.email,
    mobilePhone: u.celular!,
    externalReference: referenciaExterna(u.id),
    ...(produto !== 'apostilas' ? { notificationDisabled: true } : {}),
  });
  await db.update(usuarios).set({ asaasCustomerId: c.id }).where(eq(usuarios.id, u.id));
  return c.id;
}

/**
 * POST /apostilas/pix: reaproveita o Pix pendente não expirado das apostilas; senão cria no Asaas.
 * Mesma fila por aluno do Pix do concurso (dois cliques não geram duas cobranças).
 */
export async function gerarPixApostilas(
  deps: Deps,
  usuario: Usuario,
  agora: Date,
  produto: ProdutoApostila = 'apostilas',
): Promise<ApostilasPixResposta> {
  const { db, asaas } = deps;
  const preco = await precoDoProduto(db, produto);
  const resultado = await umPorAluno(usuario.id, async () => {
    const [u] = await db.select().from(usuarios).where(eq(usuarios.id, usuario.id));
    if (!u) throw falha('nao_autenticado');
    // D72: pacote de simulados pode ser comprado de novo (os créditos somam).
    const repete = ehExtraApostila(produto) && produtoRepetivel(produto);
    if (!repete && (await comprouApostilas(db, u.id, produto))) {
      throw falha('conflito', ehExtraApostila(produto) ? 'Você já comprou este produto.' : 'Suas apostilas já estão liberadas.');
    }
    const [pendente] = await db
      .select()
      .from(pedidos)
      .where(and(eq(pedidos.usuarioId, u.id), eq(pedidos.produto, produto), eq(pedidos.status, 'pendente'), isNull(pedidos.parcelas)))
      .orderBy(desc(pedidos.criadoEm))
      .limit(1);
    if (
      pendente &&
      pendente.valorCentavos === preco &&
      pendente.pixExpiraEm &&
      pendente.pixExpiraEm > agora &&
      pendente.pixPayload
    ) {
      return respostaPix(pendente);
    }
    if (pendente) {
      // Só um pedido AINDA pendente vira vencido: se o webhook pagou no meio, ele continua pago.
      const substituido = await db
        .update(pedidos)
        .set({ status: 'vencido' })
        .where(and(eq(pedidos.id, pendente.id), eq(pedidos.status, 'pendente')))
        .returning({ id: pedidos.id });
      if (substituido.length !== 1) throw falha('conflito', 'Este Pix acabou de ser pago. Atualize a página.');
      if (pendente.asaasPaymentId) {
        await asaas.removerCobranca(pendente.asaasPaymentId).catch((e: Error) => {
          deps.log.warn({ pedidoId: pendente.id, erro: e.message }, 'pix das apostilas substituído não foi removido no asaas');
        });
        const [agoraPedido] = await db.select({ status: pedidos.status }).from(pedidos).where(eq(pedidos.id, pendente.id));
        if (agoraPedido?.status === 'pago') throw falha('conflito', 'Este Pix acabou de ser pago. Atualize a página.');
      }
    }
    if (!u.cpf || !u.celular) throw falha('pix_indisponivel');

    const ref = referenciaExterna(u.id);
    try {
      const customerId = await clienteAsaas(deps, u, produto);
      const cobranca = await asaas.criarCobranca({
        customer: customerId,
        billingType: 'PIX',
        value: centavosParaReais(preco),
        dueDate: somarDias(diaSP(agora), 1),
        description:
          produto === 'apostilas'
            ? descricaoCobrancaApostilas()
            : produto === 'apostila_online'
              ? descricaoCobrancaApostilaOnline()
              : descricaoCobrancaExtraApostila(produto),
        externalReference: ref,
      });
      const qr = await asaas.qrCodePix(cobranca.id);
      const expira = lerDataAsaas(qr.expirationDate) ?? new Date(agora.getTime() + 24 * MS_HORA);
      const [p] = await db
        .insert(pedidos)
        .values({
          usuarioId: u.id,
          concursoId: null,
          produto,
          asaasCustomerId: customerId,
          asaasPaymentId: cobranca.id,
          valorCentavos: preco,
          status: 'pendente',
          pixPayload: qr.payload,
          pixImagem: qr.encodedImage,
          pixExpiraEm: expira,
          criadoEm: agora,
        })
        .returning();
      deps.log.info({ pedidoId: p!.id, usuarioId: u.id, produto, cpf: ocultarCpf(u.cpf) }, 'pix das apostilas gerado');
      return respostaPix(p!);
    } catch (e) {
      if (e instanceof ErroHttp) throw e;
      deps.log.error({ usuarioId: u.id, erro: (e as Error).message }, 'falha ao gerar pix das apostilas');
      return null;
    }
  });
  if (!resultado) throw falha('pix_indisponivel');
  return resultado;
}

const TEXTO_CARTAO_ERRO = 'Não foi possível abrir o pagamento no cartão agora. Tente de novo em alguns minutos ou pague com Pix.';

/**
 * POST /apostila/cartao (D89): a apostila online no cartão em até 3x sem juros, na página do Asaas.
 * O Pix pendente segue aberto; o que for pago primeiro cancela o outro (confirmarPagamento).
 */
export async function gerarCartaoApostila(deps: Deps, usuario: Usuario, agora: Date, parcelas: number): Promise<CartaoResposta> {
  const { db, asaas } = deps;
  const produto = 'apostila_online' as const;
  const preco = await precoDoProduto(db, produto);
  const resultado = await umPorAluno(usuario.id, async () => {
    const [u] = await db.select().from(usuarios).where(eq(usuarios.id, usuario.id));
    if (!u) throw falha('nao_autenticado');
    if (await comprouApostilas(db, u.id, produto)) throw falha('conflito', 'Sua apostila já está liberada.');
    const [pendente] = await db
      .select()
      .from(pedidos)
      .where(and(eq(pedidos.usuarioId, u.id), eq(pedidos.produto, produto), eq(pedidos.status, 'pendente'), isNotNull(pedidos.parcelas)))
      .orderBy(desc(pedidos.criadoEm))
      .limit(1);
    if (
      pendente?.cartaoUrl &&
      pendente.parcelas === parcelas &&
      pendente.valorCentavos === preco &&
      (!pendente.pixExpiraEm || pendente.pixExpiraEm > agora)
    ) {
      return { pedidoId: pendente.id, valorCentavos: preco, parcelas, url: pendente.cartaoUrl };
    }
    if (pendente) {
      // Só um pedido AINDA pendente vira vencido: se o webhook pagou no meio, ele continua pago.
      const substituido = await db
        .update(pedidos)
        .set({ status: 'vencido' })
        .where(and(eq(pedidos.id, pendente.id), eq(pedidos.status, 'pendente')))
        .returning({ id: pedidos.id });
      if (substituido.length !== 1) throw falha('conflito', 'Este pagamento acabou de ser confirmado. Atualize a página.');
      if (pendente.asaasPaymentId) {
        await removerCobrancaAsaas(asaas, pendente.asaasPaymentId, pendente.parcelas).catch((e: Error) => {
          deps.log.warn({ pedidoId: pendente.id, erro: e.message }, 'cartão da apostila substituído não foi removido no asaas');
        });
        // Pago enquanto saía do Asaas (o webhook chegou no meio): não gera outra cobrança.
        const [agoraPedido] = await db.select({ status: pedidos.status }).from(pedidos).where(eq(pedidos.id, pendente.id));
        if (agoraPedido?.status === 'pago') throw falha('conflito', 'Este pagamento acabou de ser confirmado. Atualize a página.');
      }
    }
    if (!u.cpf || !u.celular) throw falha('pix_indisponivel', TEXTO_CARTAO_ERRO);
    try {
      const customerId = await clienteAsaas(deps, u, produto);
      const dueDate = somarDias(diaSP(agora), 1);
      const total = centavosParaReais(preco);
      const cobranca = await asaas.criarCobranca({
        customer: customerId,
        billingType: 'CREDIT_CARD',
        ...(parcelas > 1 ? { installmentCount: parcelas, totalValue: total } : { value: total }),
        dueDate,
        description: descricaoCobrancaApostilaOnline(),
        externalReference: referenciaExterna(u.id),
      });
      if (!cobranca.invoiceUrl) throw new Error('Asaas não devolveu o invoiceUrl.');
      const [p] = await db
        .insert(pedidos)
        .values({
          usuarioId: u.id,
          concursoId: null,
          produto,
          asaasCustomerId: customerId,
          asaasPaymentId: cobranca.id,
          valorCentavos: preco,
          status: 'pendente',
          parcelas,
          cartaoUrl: cobranca.invoiceUrl,
          pixExpiraEm: lerDataAsaas(dueDate),
          criadoEm: agora,
        })
        .returning();
      deps.log.info({ pedidoId: p!.id, usuarioId: u.id, parcelas }, 'cartão da apostila gerado');
      return { pedidoId: p!.id, valorCentavos: preco, parcelas, url: cobranca.invoiceUrl };
    } catch (e) {
      if (e instanceof ErroHttp) throw e;
      deps.log.error({ usuarioId: u.id, erro: (e as Error).message }, 'falha ao gerar cartão da apostila');
      return null;
    }
  });
  if (!resultado) throw falha('pix_indisponivel', TEXTO_CARTAO_ERRO);
  return resultado;
}

const ultimaConsulta = new Map<string, number>();
const INTERVALO_CONSULTA_MS = 15_000;

/** GET /apostilas/status, com consulta direta ao Asaas depois de 60 s pendente (atraso de webhook). */
export async function statusApostilas(
  deps: Deps,
  u: Usuario,
  agora: Date,
  produto: ProdutoApostila = 'apostilas',
): Promise<ApostilasStatusResposta> {
  const { db } = deps;
  const doAluno = and(eq(pedidos.usuarioId, u.id), eq(pedidos.produto, produto));
  let [p] = await db.select().from(pedidos).where(doAluno).orderBy(desc(pedidos.criadoEm)).limit(1);
  if (p && p.status === 'pendente' && p.asaasPaymentId && agora.getTime() - p.criadoEm.getTime() > CONSULTA_ASAAS_APOS_MS) {
    const ultima = ultimaConsulta.get(p.id) ?? 0;
    if (agora.getTime() - ultima >= INTERVALO_CONSULTA_MS) {
      const pedidoId = p.id;
      ultimaConsulta.set(pedidoId, agora.getTime());
      try {
        const c = await deps.asaas.obterCobranca(p.asaasPaymentId);
        if ((STATUS_ASAAS_PAGO as readonly string[]).includes(c.status)) {
          await confirmarPagamento(deps, p.asaasPaymentId, agora, {
            valorPagoCentavos: typeof c.value === 'number' ? Math.round(c.value * 100) : null,
          });
          [p] = await db.select().from(pedidos).where(eq(pedidos.id, pedidoId));
        }
      } catch (e) {
        deps.log.warn({ pedidoId, erro: (e as Error).message }, 'consulta ao Asaas falhou (apostilas)');
      }
    }
  }
  const comprado = await comprouApostilas(db, u.id, produto);
  const preco = await precoDoProduto(db, produto);
  if (!p) {
    return { comprado, status: 'nenhum', pedidoId: null, expiraEm: null, pagoEm: null, expirado: false, valorCentavos: preco };
  }
  const expirado = p.status === 'vencido' || (p.status === 'pendente' && p.pixExpiraEm !== null && p.pixExpiraEm <= agora);
  return {
    comprado,
    status: p.status,
    pedidoId: p.id,
    expiraEm: isoOuNull(p.pixExpiraEm),
    pagoEm: isoOuNull(p.pagoEm),
    expirado,
    valorCentavos: p.status === 'pago' ? p.valorCentavos : preco,
  };
}

/**
 * Antes de servir um volume: o aluno comprou e está dentro do limite diário? Grava o download (o
 * controle do dono sobre quem baixa, D34). Lança o erro pronto para o usuário.
 */
export async function registrarDownload(db: Db, u: Usuario, volume: number, ip: string | null, agora: Date): Promise<void> {
  if (!(await comprouApostilas(db, u.id))) {
    throw falha('proibido', 'As apostilas ainda não foram compradas nesta conta. Faça o Pix de R$ 47 na página das apostilas.');
  }
  const [r] = await db
    .select({ n: count() })
    .from(apostilasDownloads)
    .where(and(eq(apostilasDownloads.usuarioId, u.id), gte(apostilasDownloads.criadoEm, new Date(agora.getTime() - MS_DIA))));
  if (Number(r?.n ?? 0) >= LIMITE_DOWNLOADS_DIA) {
    throw falha('limite_requisicoes', 'Você atingiu o limite de downloads de hoje. Tente de novo amanhã.');
  }
  await db.insert(apostilasDownloads).values({ usuarioId: u.id, volume, ip, criadoEm: agora });
}
