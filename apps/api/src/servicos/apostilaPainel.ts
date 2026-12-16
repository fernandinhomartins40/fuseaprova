/**
 * Painel do dono da Apostila Certa (D70): números, alunos e pagamentos só da marca apostila.
 * Conta de teste = pedido `apostila_online` pago com valor 0 (CLI apostila:aluno-teste); não entra na receita.
 */
import { createHash } from 'node:crypto';
import { and, desc, eq, gt, gte, ilike, inArray, isNull, or, sql } from 'drizzle-orm';
import { schema } from '@fuse/db';
import {
  CATALOGO_EXTRAS_APOSTILA,
  ehExtraApostila,
  PRODUTOS_EXTRAS_APOSTILA,
  type PainelAluno,
  type PainelAlunoFicha,
  type PainelPagamentosQuery,
  type PainelResumoResposta,
} from '@fuse/shared/api';
import { creditosDeSimulado } from './apostilaLoja.js';
import { filtroPagamentos } from './apostilaPainelAcoes.js';
import { lerLimite } from './limitador.js';
import { TROCAS_DE_CARGO } from './apostilaOnline.js';
import { falha } from '../http/erros.js';
import { dataSql, type Db } from '../util.js';
import { gerarHashSenha } from './senhas.js';

const { usuarios, pedidos, apostilaRespostas, cargos, questoes, disciplinas, redefinicoesSenha, sessoes, simulados } = schema;
const DIA_MS = 86_400_000;
const PRODUTO = 'apostila_online' as const;
/** A apostila e os extras vendidos dentro dela (D72): o que entra na receita, nos pagamentos e na ficha. */
const DA_MARCA = inArray(pedidos.produto, [PRODUTO, ...PRODUTOS_EXTRAS_APOSTILA]);
const nomeProduto = (p: string) => (ehExtraApostila(p) ? CATALOGO_EXTRAS_APOSTILA[p].nome : 'Apostila');
const doAluno = and(eq(usuarios.marca, 'apostila'), eq(usuarios.papel, 'aluno'), isNull(usuarios.excluidoEm));
const n = sql<number>`count(*)::int`;
const iso = (d: Date | null) => (d ? d.toISOString() : null);
const diaSP = (d: Date) => d.toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });

type PedidoAluno = { status: string; valorCentavos: number; pagoEm: Date | null };
export function situacaoDe(ps: PedidoAluno[]): Pick<PainelAluno, 'situacao' | 'pagoEm'> {
  const pago = ps.find((p) => p.status === 'pago' && p.valorCentavos > 0);
  if (pago) return { situacao: 'pago', pagoEm: iso(pago.pagoEm) };
  const teste = ps.find((p) => p.status === 'pago');
  if (teste) return { situacao: 'teste', pagoEm: iso(teste.pagoEm) };
  if (ps.some((p) => p.status === 'estornado')) return { situacao: 'estornado', pagoEm: null };
  if (ps.some((p) => p.status === 'pendente')) return { situacao: 'pix_pendente', pagoEm: null };
  return { situacao: 'sem_pagamento', pagoEm: null };
}

export async function resumoPainel(db: Db, agora: Date): Promise<PainelResumoResposta> {
  const desde7 = new Date(agora.getTime() - 7 * DIA_MS);
  const desde14 = new Date(agora.getTime() - 14 * DIA_MS);
  const [[alunos], [pg], [resp], [ativos], cad14, pag14, extras, [receita]] = await Promise.all([
    db
      .select({ total: n, novos: sql<number>`count(*) filter (where ${usuarios.criadoEm} >= ${dataSql(desde7)})::int` })
      .from(usuarios)
      .where(doAluno),
    db
      .select({
        pagos: sql<number>`count(distinct ${pedidos.usuarioId}) filter (where ${pedidos.status} = 'pago' and ${pedidos.valorCentavos} > 0)::int`,
        teste: sql<number>`count(distinct ${pedidos.usuarioId}) filter (where ${pedidos.status} = 'pago' and ${pedidos.valorCentavos} = 0)::int`,
        receita: sql<number>`coalesce(sum(${pedidos.valorCentavos}) filter (where ${pedidos.status} = 'pago'), 0)::int`,
        pendentes: sql<number>`count(*) filter (where ${pedidos.status} = 'pendente' and ${pedidos.pixExpiraEm} > ${dataSql(agora)})::int`,
        pagos7d: sql<number>`count(*) filter (where ${pedidos.status} = 'pago' and ${pedidos.valorCentavos} > 0 and ${pedidos.pagoEm} >= ${dataSql(desde7)})::int`,
      })
      .from(pedidos)
      .where(eq(pedidos.produto, PRODUTO)),
    db
      .select({ total: n, acertos: sql<number>`count(*) filter (where ${apostilaRespostas.acertou})::int` })
      .from(apostilaRespostas),
    db
      .select({ n: sql<number>`count(distinct ${apostilaRespostas.usuarioId})::int` })
      .from(apostilaRespostas)
      .where(gte(apostilaRespostas.respondidaEm, desde7)),
    db.select({ em: usuarios.criadoEm }).from(usuarios).where(and(doAluno, gte(usuarios.criadoEm, desde14))),
    db
      .select({ em: pedidos.pagoEm })
      .from(pedidos)
      .where(and(eq(pedidos.produto, PRODUTO), eq(pedidos.status, 'pago'), gt(pedidos.valorCentavos, 0), gte(pedidos.pagoEm, desde14))),
    db
      .select({ produto: pedidos.produto, vendas: n, receita: sql<number>`coalesce(sum(${pedidos.valorCentavos}), 0)::int` })
      .from(pedidos)
      // Pedido de R$ 0 é de conta de teste: fora das vendas, como na apostila.
      .where(and(inArray(pedidos.produto, [...PRODUTOS_EXTRAS_APOSTILA]), eq(pedidos.status, 'pago'), gt(pedidos.valorCentavos, 0)))
      .groupBy(pedidos.produto),
    db
      .select({ total: sql<number>`coalesce(sum(${pedidos.valorCentavos}), 0)::int` })
      .from(pedidos)
      .where(and(DA_MARCA, eq(pedidos.status, 'pago'))),
  ]);
  const dias = Array.from({ length: 14 }, (_, i) => ({ dia: diaSP(new Date(agora.getTime() - (13 - i) * DIA_MS)), cadastros: 0, pagos: 0 }));
  const porDia = new Map(dias.map((d) => [d.dia, d]));
  for (const c of cad14) {
    const d = porDia.get(diaSP(c.em));
    if (d) d.cadastros++;
  }
  for (const p of pag14) {
    const d = p.em && porDia.get(diaSP(p.em));
    if (d) d.pagos++;
  }
  return {
    alunos: alunos!.total,
    pagos: pg!.pagos,
    contasTeste: pg!.teste,
    receitaCentavos: receita!.total,
    pixPendentes: pg!.pendentes,
    cadastros7d: alunos!.novos,
    pagos7d: pg!.pagos7d,
    ativos7d: ativos!.n,
    respostas: resp!.total,
    acertos: resp!.acertos,
    extras: PRODUTOS_EXTRAS_APOSTILA.map((p) => {
      const e = extras.find((x) => x.produto === p);
      return { nome: nomeProduto(p), vendas: e?.vendas ?? 0, receitaCentavos: e?.receita ?? 0 };
    }),
    dias,
  };
}

async function montarAlunos(db: Db, lista: (typeof usuarios.$inferSelect)[]): Promise<PainelAluno[]> {
  const ids = lista.map((u) => u.id);
  if (!ids.length) return [];
  const cargoIds = [...new Set(lista.map((u) => u.cargoId).filter((c): c is string => !!c))];
  const [ps, rs, cs] = await Promise.all([
    db
      .select({ usuarioId: pedidos.usuarioId, status: pedidos.status, valorCentavos: pedidos.valorCentavos, pagoEm: pedidos.pagoEm })
      .from(pedidos)
      .where(and(eq(pedidos.produto, PRODUTO), inArray(pedidos.usuarioId, ids))),
    db
      .select({
        usuarioId: apostilaRespostas.usuarioId,
        total: n,
        acertos: sql<number>`count(*) filter (where ${apostilaRespostas.acertou})::int`,
        ultima: sql<string | Date | null>`max(${apostilaRespostas.respondidaEm})`,
      })
      .from(apostilaRespostas)
      .where(inArray(apostilaRespostas.usuarioId, ids))
      .groupBy(apostilaRespostas.usuarioId),
    cargoIds.length ? db.select({ id: cargos.id, nome: cargos.nome }).from(cargos).where(inArray(cargos.id, cargoIds)) : [],
  ]);
  const cargo = new Map(cs.map((c) => [c.id, c.nome]));
  const resp = new Map(rs.map((r) => [r.usuarioId, r]));
  return lista.map((u) => {
    const r = resp.get(u.id);
    return {
      id: u.id,
      nome: u.nome,
      email: u.email,
      celular: u.celular ?? null,
      cargo: (u.cargoId && cargo.get(u.cargoId)) || null,
      criadoEm: u.criadoEm.toISOString(),
      ...situacaoDe(ps.filter((p) => p.usuarioId === u.id)),
      respostas: r?.total ?? 0,
      acertos: r?.acertos ?? 0,
      ultimaRespostaEm: r?.ultima ? new Date(r.ultima).toISOString() : null,
      bloqueado: !!u.bloqueadoEm,
    };
  });
}

export async function alunosPainel(db: Db, q: { busca?: string | undefined; situacao?: PainelAluno['situacao'] | undefined }) {
  const busca = q.busca?.trim();
  const digitos = busca?.replace(/\D/g, '');
  const filtro = busca
    ? or(ilike(usuarios.nome, `%${busca}%`), ilike(usuarios.email, `%${busca}%`), ...(digitos && digitos.length >= 3 ? [ilike(usuarios.cpf, `%${digitos}%`)] : []))
    : undefined;
  // shortcut: lê os 500 mais novos e filtra a situação na memória; trocar por SQL se passar de 500 alunos.
  const lista = await db.select().from(usuarios).where(and(doAluno, filtro)).orderBy(desc(usuarios.criadoEm)).limit(500);
  const todos = await montarAlunos(db, lista);
  const alunos = q.situacao ? todos.filter((a) => a.situacao === q.situacao) : todos;
  return { alunos, total: alunos.length };
}

export async function fichaPainel(db: Db, id: string, agora: Date): Promise<PainelAlunoFicha> {
  const [u] = await db.select().from(usuarios).where(and(doAluno, eq(usuarios.id, id)));
  if (!u) throw falha('nao_encontrado', 'Aluno não encontrado.');
  const [[aluno], ps, ds, cred, [sims], [sess], trocas] = await Promise.all([
    montarAlunos(db, [u]),
    db.select().from(pedidos).where(and(DA_MARCA, eq(pedidos.usuarioId, id))).orderBy(desc(pedidos.criadoEm)),
    db
      .select({ nome: disciplinas.nome, respostas: n, acertos: sql<number>`count(*) filter (where ${apostilaRespostas.acertou})::int` })
      .from(apostilaRespostas)
      .innerJoin(questoes, eq(questoes.id, apostilaRespostas.questaoId))
      .innerJoin(disciplinas, eq(disciplinas.id, questoes.disciplinaId))
      .where(eq(apostilaRespostas.usuarioId, id))
      .groupBy(disciplinas.nome)
      .orderBy(disciplinas.nome),
    creditosDeSimulado(db, id),
    db.select({ n }).from(simulados).where(eq(simulados.usuarioId, id)),
    db.select({ n }).from(sessoes).where(and(eq(sessoes.usuarioId, id), gt(sessoes.expiraEm, agora))),
    lerLimite(db, `apostila-cargo:u:${id}`, agora),
  ]);
  return {
    aluno: aluno!,
    pedidos: ps.map((p) => ({
      id: p.id,
      produto: nomeProduto(p.produto),
      valorCentavos: p.valorCentavos,
      status: p.status,
      metodo: p.metodo,
      criadoEm: p.criadoEm.toISOString(),
      pagoEm: iso(p.pagoEm),
    })),
    disciplinas: ds,
    extras: {
      creditos: cred.creditos,
      simulados: sims?.n ?? 0,
      sessoesAtivas: sess?.n ?? 0,
      bloqueioMotivo: u.bloqueioMotivo ?? null,
      trocasDeCargo: Math.min(trocas?.n ?? 0, TROCAS_DE_CARGO.max),
    },
  };
}

export async function listaPagamentos(db: Db, q: PainelPagamentosQuery) {
  return db
    .select({
      id: pedidos.id,
      alunoId: pedidos.usuarioId,
      aluno: usuarios.nome,
      email: usuarios.email,
      produto: pedidos.produto,
      valorCentavos: pedidos.valorCentavos,
      status: pedidos.status,
      metodo: pedidos.metodo,
      criadoEm: pedidos.criadoEm,
      pagoEm: pedidos.pagoEm,
      estornadoEm: pedidos.estornadoEm,
      reembolsoSolicitadoEm: pedidos.reembolsoSolicitadoEm,
    })
    .from(pedidos)
    .innerJoin(usuarios, eq(usuarios.id, pedidos.usuarioId))
    .where(filtroPagamentos(q))
    .orderBy(desc(pedidos.criadoEm))
    .limit(500);
}

export async function pagamentosPainel(db: Db, q: PainelPagamentosQuery = {}) {
  const ps = await listaPagamentos(db, q);
  return {
    pagamentos: ps.map((p) => ({
      ...p,
      produto: nomeProduto(p.produto),
      produtoCodigo: p.produto,
      criadoEm: p.criadoEm.toISOString(),
      pagoEm: iso(p.pagoEm),
      estornadoEm: iso(p.estornadoEm),
      reembolsoSolicitadoEm: iso(p.reembolsoSolicitadoEm),
    })),
  };
}

const hashToken = (t: string) => createHash('sha256').update(t).digest('hex');
/** E-mail provisório da conta do convite, até o dono escolher o dele. */
export const EMAIL_CONVITE = /^convite-[a-f0-9]{16}@apostilacerta\.invalid$/;

/** POST /apostila/painel/convite: o token da CLI vira a conta do dono (uso único). */
export async function aceitarConvitePainel(
  db: Db,
  c: { token: string; nome: string; email: string; senha: string },
  agora: Date,
): Promise<void> {
  const invalido = () => falha('token_invalido', 'Este link de convite não vale mais. Peça um novo.');
  const [r] = await db
    .select({ id: redefinicoesSenha.id, usuarioId: redefinicoesSenha.usuarioId })
    .from(redefinicoesSenha)
    .innerJoin(usuarios, eq(usuarios.id, redefinicoesSenha.usuarioId))
    .where(
      and(
        eq(redefinicoesSenha.tokenHash, hashToken(c.token)),
        isNull(redefinicoesSenha.usadoEm),
        gt(redefinicoesSenha.expiraEm, agora),
        eq(usuarios.marca, 'apostila'),
        eq(usuarios.papel, 'superadmin'),
      ),
    );
  if (!r) throw invalido();
  const [ocupado] = await db
    .select({ id: usuarios.id })
    .from(usuarios)
    .where(and(eq(usuarios.marca, 'apostila'), eq(usuarios.email, c.email)));
  if (ocupado && ocupado.id !== r.usuarioId) {
    throw falha('conta_existente', 'Já existe uma conta com este e-mail na Apostila Certa.', { email: 'Use outro e-mail.' });
  }
  const senhaHash = await gerarHashSenha(c.senha);
  await db.transaction(async (tx) => {
    await tx.update(usuarios).set({ nome: c.nome, email: c.email, senhaHash }).where(eq(usuarios.id, r.usuarioId));
    await tx.update(redefinicoesSenha).set({ usadoEm: agora }).where(eq(redefinicoesSenha.usuarioId, r.usuarioId));
  });
}
