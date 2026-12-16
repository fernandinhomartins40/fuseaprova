/**
 * Painel da Apostila Certa, onda 1 (16/12/2026): as ações do dono, com as mesmas regras do /super
 * do Fuse Aprova, mas presas à marca apostila (aluno da marca, pedido de produto da apostila).
 * Toda ação fica na auditoria com o IP e o motivo.
 */
import { createHash } from 'node:crypto';
import { and, desc, eq, ilike, inArray, isNull, or, type SQL } from 'drizzle-orm';
import { schema } from '@fuse/db';
import {
  CATALOGO_EXTRAS_APOSTILA,
  gerarCsv,
  PRODUTOS_PAINEL,
  VALIDADE_LINK_SENHA_MS,
  type AcaoAuditoria,
  type PainelPagamentosQuery,
  type PainelPrecosResposta,
  type ProdutoPainel,
} from '@fuse/shared/api';
import type { Deps, Usuario, UsuarioSessao } from '../contexto.js';
import { existe, falha } from '../http/erros.js';
import { emailApostilaRecuperacao } from '../integracoes/emailApostila.js';
import { ErroAsaas, removerCobrancaAsaas } from '../integracoes/asaas.js';
import { auditar } from '../rotas/admin/comum.js';
import type { Db } from '../util.js';
import { chavePrecoApostila, precoDoProduto } from './apostilas.js';
import { EXTRAS_A_VENDA } from './apostilaLoja.js';
import { conciliarPedido } from './conciliacao.js';
import { bloquearConta, desbloquearConta } from './contaUsuario.js';
import { anonimizarUsuario, exportarDadosUsuario } from './lgpd.js';
import { zerarLimite } from './limitador.js';
import { enviarEmailConfirmacao, type Pedido } from './pagamento.js';
import { resumoPedido } from './pagamentoManual.js';
import { estornarPeloAsaas } from './reembolso.js';
import { encerrarSessoesDoUsuario, gerarToken } from './sessoes.js';

const { usuarios, pedidos, redefinicoesSenha, configuracoes, auditoria } = schema;
const DA_MARCA = inArray(pedidos.produto, [...PRODUTOS_PAINEL]);
const nomeDe = (p: string) => (p === 'apostila_online' ? 'Apostila' : (CATALOGO_EXTRAS_APOSTILA as Record<string, { nome: string }>)[p]?.nome ?? p);
const hashToken = (t: string) => createHash('sha256').update(t).digest('hex');

/** Quem faz, quando e de onde: o que toda ação precisa para auditar. */
export interface AutorPainel {
  deps: Deps;
  usuario: UsuarioSessao;
  agora: Date;
  ip: string;
}

function registrar(
  a: AutorPainel,
  acao: AcaoAuditoria,
  alvo: string,
  e: { motivo?: string | null; antes?: Record<string, unknown> | null; depois?: Record<string, unknown> | null; detalhes?: Record<string, unknown> | null } = {},
  db: Db = a.deps.db,
): Promise<void> {
  return auditar(db, a.usuario.id, acao, alvo, e.detalhes ?? null, a.agora, { ip: a.ip, motivo: e.motivo ?? null, antes: e.antes ?? null, depois: e.depois ?? null });
}

/** Aluno da marca apostila (nunca da equipe, nunca do Fuse Aprova). */
export async function alunoDaApostila(db: Db, id: string, opcoes: { permitirExcluido?: boolean } = {}): Promise<Usuario> {
  const [u] = await db
    .select()
    .from(usuarios)
    .where(and(eq(usuarios.id, id), eq(usuarios.marca, 'apostila'), eq(usuarios.papel, 'aluno')));
  const aluno = existe(u, 'Aluno não encontrado.');
  if (aluno.excluidoEm && !opcoes.permitirExcluido) throw falha('conflito', 'Esta conta foi excluída.');
  return aluno;
}

/** Pedido de um produto da apostila, de um aluno da marca. */
export async function pedidoDaApostila(db: Db, id: string): Promise<Pedido> {
  const [r] = await db
    .select({ p: pedidos })
    .from(pedidos)
    .innerJoin(usuarios, eq(usuarios.id, pedidos.usuarioId))
    .where(and(eq(pedidos.id, id), DA_MARCA, eq(usuarios.marca, 'apostila')));
  return existe(r, 'Pagamento não encontrado.').p;
}

function erroAsaas(deps: Deps, e: unknown, pedidoId: string): never {
  if (e instanceof ErroAsaas) {
    deps.log.error({ pedidoId, erro: e.message }, 'falha no Asaas (painel da apostila)');
    throw falha('asaas_indisponivel', `O Asaas não aceitou a operação agora. ${e.status === 404 ? 'A cobrança não existe mais no Asaas.' : 'Tente de novo em alguns minutos.'}`);
  }
  throw e;
}

/* ------------------------------------------------------------ pagamentos */

export function filtroPagamentos(q: PainelPagamentosQuery): SQL | undefined {
  const busca = q.busca?.trim();
  return and(
    DA_MARCA,
    eq(usuarios.marca, 'apostila'),
    q.status ? eq(pedidos.status, q.status) : undefined,
    busca ? or(ilike(usuarios.nome, `%${busca}%`), ilike(usuarios.email, `%${busca}%`), eq(pedidos.asaasPaymentId, busca)) : undefined,
  );
}

/** Estorno: Pix pago vai ao Asaas (o acesso cai no webhook); cortesia (manual) é desfeita na hora. */
export async function estornarApostila(a: AutorPainel, pedidoId: string, foraDoPrazo: boolean): Promise<string> {
  const p = await pedidoDaApostila(a.deps.db, pedidoId);
  await alunoDaApostila(a.deps.db, p.usuarioId, { permitirExcluido: true });
  if (p.metodo === 'asaas') {
    await estornarPeloAsaas(a.deps, a.usuario.id, p.id, { foraDoPrazo }, a.agora, (tx, d) =>
      registrar(a, 'pedido.reembolso', d.alvo, { antes: d.antes, depois: d.depois, detalhes: d.detalhes ?? null }, tx),
    );
    return 'Reembolso pedido ao Asaas. O acesso sai da conta do aluno quando o Asaas confirmar o estorno.';
  }
  const [depois] = await a.deps.db
    .update(pedidos)
    .set({ status: 'estornado', estornadoEm: a.agora })
    .where(and(eq(pedidos.id, p.id), eq(pedidos.status, 'pago')))
    .returning();
  if (!depois) throw falha('conflito', 'Só é possível estornar um pedido pago.');
  await registrar(a, 'pedido.desfazer_manual', `pedido:${p.id}`, { antes: resumoPedido(p), depois: resumoPedido(depois) });
  return 'Cortesia desfeita: o acesso saiu da conta do aluno.';
}

export async function conciliarApostila(a: AutorPainel, pedidoId: string): Promise<string> {
  const p = await pedidoDaApostila(a.deps.db, pedidoId);
  const [u] = await a.deps.db.select({ nome: usuarios.nome }).from(usuarios).where(eq(usuarios.id, p.usuarioId));
  let item;
  try {
    item = await conciliarPedido(a.deps, p, u?.nome ?? '', a.agora, { corrigir: true });
  } catch (e) {
    erroAsaas(a.deps, e, p.id);
  }
  await registrar(a, 'pedido.conciliar', `pedido:${p.id}`, {
    antes: { status: item.statusLocalAntes },
    depois: { status: item.statusLocalDepois },
    detalhes: { statusAsaas: item.statusAsaas, divergente: item.divergente, corrigido: item.corrigido },
  });
  return item.mensagem;
}

export async function cancelarPixApostila(a: AutorPainel, pedidoId: string): Promise<string> {
  const p = await pedidoDaApostila(a.deps.db, pedidoId);
  if (!p.asaasPaymentId || p.canceladoEm || p.status !== 'pendente') throw falha('conflito', 'Só é possível cancelar um Pix que ainda está aberto.');
  try {
    await removerCobrancaAsaas(a.deps.asaas, p.asaasPaymentId, p.parcelas);
  } catch (e) {
    // Já removida no Asaas: segue e marca aqui.
    if (!(e instanceof ErroAsaas && e.status === 404)) erroAsaas(a.deps, e, p.id);
  }
  const [depois] = await a.deps.db.update(pedidos).set({ canceladoEm: a.agora, status: 'vencido' }).where(eq(pedidos.id, p.id)).returning();
  await registrar(a, 'pedido.cancelar_pix', `pedido:${p.id}`, { antes: resumoPedido(p), depois: resumoPedido(depois!) });
  return 'Pix cancelado.';
}

export async function reenviarEmailApostila(a: AutorPainel, pedidoId: string): Promise<string> {
  const p = await pedidoDaApostila(a.deps.db, pedidoId);
  if (p.status !== 'pago') throw falha('conflito', 'Só há e-mail de confirmação para um pagamento pago.');
  const aluno = await alunoDaApostila(a.deps.db, p.usuarioId);
  enviarEmailConfirmacao(a.deps, p, aluno);
  await registrar(a, 'pedido.reenviar_email', `pedido:${p.id}`, { detalhes: { para: aluno.email } });
  return `E-mail reenviado para ${aluno.email}.`;
}

/* ------------------------------------------------------------------ aluno */

/** Cortesia = pedido pago de R$ 0, como a conta de teste da CLI: libera sem entrar na receita. */
export async function cortesiaApostila(a: AutorPainel, alunoId: string, produto: ProdutoPainel, motivo: string): Promise<string> {
  const aluno = await alunoDaApostila(a.deps.db, alunoId);
  if (produto !== 'apostila_online' && !(EXTRAS_A_VENDA as readonly string[]).includes(produto)) {
    throw falha('conflito', 'Este produto ainda não está disponível na apostila.');
  }
  if (produto === 'apostila_online') {
    const [ja] = await a.deps.db
      .select({ id: pedidos.id })
      .from(pedidos)
      .where(and(eq(pedidos.usuarioId, aluno.id), eq(pedidos.produto, 'apostila_online'), eq(pedidos.status, 'pago')));
    if (ja) throw falha('conflito', 'Este aluno já tem a apostila liberada.');
  }
  const [p] = await a.deps.db
    .insert(pedidos)
    .values({
      usuarioId: aluno.id,
      produto,
      valorCentavos: 0,
      status: 'pago',
      metodo: 'manual',
      manualForma: 'outro',
      manualObservacao: `Cortesia: ${motivo}`,
      aprovadoPor: a.usuario.id,
      pagoEm: a.agora,
      criadoEm: a.agora,
    })
    .returning({ id: pedidos.id });
  await registrar(a, 'apostila.cortesia', `usuario:${aluno.id}`, { motivo, detalhes: { produto, pedidoId: p!.id } });
  return `${nomeDe(produto)} liberado de cortesia.`;
}

export async function bloquearApostila(a: AutorPainel, alunoId: string, motivo: string): Promise<string> {
  const u = await alunoDaApostila(a.deps.db, alunoId);
  if (u.bloqueadoEm) throw falha('conflito', 'A conta já está bloqueada.');
  const revogadas = await bloquearConta(a.deps.db, u, motivo, a.agora);
  await registrar(a, 'usuario.bloquear', `usuario:${u.id}`, { motivo, antes: { bloqueado: false }, depois: { bloqueado: true }, detalhes: { revogadas } });
  return 'Conta bloqueada. O aluno saiu de todos os aparelhos.';
}

export async function desbloquearApostila(a: AutorPainel, alunoId: string): Promise<string> {
  const u = await alunoDaApostila(a.deps.db, alunoId);
  if (!u.bloqueadoEm) throw falha('conflito', 'A conta não está bloqueada.');
  await desbloquearConta(a.deps.db, u.id);
  await registrar(a, 'usuario.desbloquear', `usuario:${u.id}`, { antes: { bloqueado: true, motivo: u.bloqueioMotivo }, depois: { bloqueado: false } });
  return 'Conta desbloqueada.';
}

/** O mesmo link da "Esqueci a senha" da apostila (1 hora, página /redefinir). */
export async function linkSenhaApostila(a: AutorPainel, alunoId: string, enviarEmail: boolean) {
  const u = await alunoDaApostila(a.deps.db, alunoId);
  if (u.bloqueadoEm) throw falha('conflito', 'Desbloqueie a conta antes de mandar o link de senha.');
  const token = gerarToken();
  const expiraEm = new Date(a.agora.getTime() + VALIDADE_LINK_SENHA_MS);
  await a.deps.db.insert(redefinicoesSenha).values({ usuarioId: u.id, tokenHash: hashToken(token), expiraEm, criadoEm: a.agora });
  if (enviarEmail) a.deps.enviarEmail(emailApostilaRecuperacao(a.deps.config, { nome: u.nome, email: u.email, token }));
  await registrar(a, 'usuario.forcar_senha', `usuario:${u.id}`, { detalhes: { emailEnviado: enviarEmail } });
  return { link: `${a.deps.config.apostila.url}/redefinir/${token}`, expiraEm: expiraEm.toISOString(), emailEnviado: enviarEmail };
}

export async function encerrarSessoesApostila(a: AutorPainel, alunoId: string): Promise<string> {
  const u = await alunoDaApostila(a.deps.db, alunoId);
  const n = await encerrarSessoesDoUsuario(a.deps.db, u.id);
  await registrar(a, 'usuario.revogar_sessoes', `usuario:${u.id}`, { detalhes: { encerradas: n } });
  return n ? `${n} ${n === 1 ? 'sessão encerrada' : 'sessões encerradas'}.` : 'O aluno não tinha sessões abertas.';
}

export async function liberarCargoApostila(a: AutorPainel, alunoId: string): Promise<string> {
  const u = await alunoDaApostila(a.deps.db, alunoId);
  await zerarLimite(a.deps.db, `apostila-cargo:u:${u.id}`);
  await registrar(a, 'apostila.liberar_cargo', `usuario:${u.id}`);
  return 'Pronto: o aluno pode trocar de cargo de novo (até 3 vezes no mês).';
}

export async function exportarApostila(a: AutorPainel, alunoId: string) {
  const u = await alunoDaApostila(a.deps.db, alunoId);
  await registrar(a, 'usuario.exportar', `usuario:${u.id}`);
  return exportarDadosUsuario(a.deps.db, u, a.agora);
}

export async function anonimizarApostila(a: AutorPainel, alunoId: string): Promise<string> {
  const u = await alunoDaApostila(a.deps.db, alunoId);
  await a.deps.db.transaction((tx) => anonimizarUsuario(tx, a.deps.config.segredoSessao, u.id, a.agora));
  await registrar(a, 'usuario.anonimizar', `usuario:${u.id}`, { depois: { excluido: true } });
  return 'Conta excluída: os dados pessoais do aluno foram apagados.';
}

/* ------------------------------------------------------------------ preços */

export async function precosApostila(db: Db): Promise<PainelPrecosResposta> {
  return {
    itens: await Promise.all(
      PRODUTOS_PAINEL.map(async (produto) => ({
        produto,
        nome: nomeDe(produto),
        precoCentavos: await precoDoProduto(db, produto),
        padraoCentavos: produto === 'apostila_online' ? 9700 : CATALOGO_EXTRAS_APOSTILA[produto].precoPadrao,
      })),
    ),
  };
}

export async function salvarPrecosApostila(a: AutorPainel, precos: { produto: ProdutoPainel; precoCentavos: number }[]): Promise<PainelPrecosResposta> {
  const antes = await precosApostila(a.deps.db);
  await a.deps.db.transaction(async (tx) => {
    for (const p of precos) {
      await tx
        .insert(configuracoes)
        .values({ chave: chavePrecoApostila(p.produto), valor: p.precoCentavos, atualizadoEm: a.agora, atualizadoPor: a.usuario.id })
        .onConflictDoUpdate({ target: configuracoes.chave, set: { valor: p.precoCentavos, atualizadoEm: a.agora, atualizadoPor: a.usuario.id } });
    }
    await registrar(
      a,
      'precos.salvar',
      'apostila',
      {
        antes: Object.fromEntries(antes.itens.map((i) => [i.produto, i.precoCentavos])),
        depois: Object.fromEntries(precos.map((p) => [p.produto, p.precoCentavos])),
      },
      tx,
    );
  });
  return precosApostila(a.deps.db);
}

/* -------------------------------------------------------------- auditoria */

/** Só o que as contas da marca apostila fizeram (a equipe do Fuse Aprova não aparece). */
export async function auditoriaApostila(db: Db) {
  const linhas = await db
    .select({ a: auditoria, quem: usuarios.nome })
    .from(auditoria)
    .innerJoin(usuarios, eq(usuarios.id, auditoria.adminId))
    .where(and(eq(usuarios.marca, 'apostila'), isNull(usuarios.excluidoEm)))
    .orderBy(desc(auditoria.criadoEm))
    .limit(300);
  return {
    itens: linhas.map(({ a, quem }) => ({ id: a.id, acao: a.acao, alvo: a.alvo, quem, ip: a.ip, motivo: a.motivo, em: a.criadoEm.toISOString() })),
  };
}

/* -------------------------------------------------------------------- CSV */

const reais = (c: number) => (c / 100).toFixed(2).replace('.', ',');
const dataHora = (d: Date | null) => (d ? d.toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }) : '');

export function csvPagamentos(
  ps: { aluno: string; email: string; produto: string; valorCentavos: number; status: string; metodo: string; criadoEm: Date; pagoEm: Date | null }[],
): string {
  return gerarCsv(
    ['Aluno', 'E-mail', 'Produto', 'Valor (R$)', 'Situação', 'Método', 'Criado em', 'Pago em'],
    ps.map((p) => [p.aluno, p.email, nomeDe(p.produto), reais(p.valorCentavos), p.status, p.metodo === 'manual' ? 'cortesia/manual' : 'Pix', dataHora(p.criadoEm), dataHora(p.pagoEm)]),
  );
}

