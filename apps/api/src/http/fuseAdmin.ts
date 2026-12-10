/**
 * Conector Fuse Admin v1 em /api/fuse-admin/v1, para o super painel (Fuse Control).
 * Cada chamada vem assinada: X-Fuse-Timestamp (ms) e X-Fuse-Signature =
 * hex(HMAC-SHA256(FUSE_ADMIN_KEY, ts + "\n" + MÉTODO + "\n" + caminho com query + "\n" + corpo cru)),
 * com o caminho a partir de /fuse-admin/v1. Sem FUSE_ADMIN_KEY as rotas nem existem (404).
 * As ações valem só para alunos (contas da equipe ficam no /super, com 2FA) e reaproveitam os
 * mesmos serviços do /super, com auditoria marcada "via fuse-control".
 */
import { createHmac, timingSafeEqual } from 'node:crypto';
import { and, desc, eq, isNull, or, sql, type SQL } from 'drizzle-orm';
import type { FastifyInstance, FastifyRequest } from 'fastify';
import { schema } from '@fuse/db';
import { diaSP, MS_DIA, somenteDigitos } from '@fuse/shared';
import { PREFIXO_API } from '@fuse/shared/api';
import type { Deps, Usuario } from '../contexto.js';
import { auditar } from '../rotas/admin/comum.js';
import { bloquearConta, desbloquearConta, enviarLinkSenha } from '../servicos/contaUsuario.js';
import { consultar, contar, contem, dataSql, iso, type Db } from '../util.js';

const { usuarios } = schema;

const PREFIXO = '/fuse-admin/v1';
const JANELA_MS = 5 * 60_000;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const FEATURES = ['health', 'metrics', 'users', 'actions'] as const;

class ErroConector extends Error {
  constructor(
    readonly status: number,
    mensagem: string,
  ) {
    super(mensagem);
  }
}

export function assinar(
  chave: string,
  ts: string,
  metodo: string,
  caminho: string,
  corpo: string,
): string {
  return createHmac('sha256', chave).update(`${ts}\n${metodo}\n${caminho}\n${corpo}`).digest('hex');
}

const colunas = {
  id: usuarios.id,
  nome: usuarios.nome,
  email: usuarios.email,
  celular: usuarios.celular,
  acesso: usuarios.acesso,
  testeAte: usuarios.testeAte,
  bloqueadoEm: usuarios.bloqueadoEm,
  criadoEm: usuarios.criadoEm,
};
type Linha = Pick<
  Usuario,
  'id' | 'nome' | 'email' | 'celular' | 'acesso' | 'testeAte' | 'bloqueadoEm' | 'criadoEm'
>;

function mapUsuario(u: Linha, agora: Date) {
  return {
    id: u.id,
    name: u.nome,
    email: u.email,
    phone: u.celular ?? null,
    plan: u.acesso ? 'pago' : u.testeAte && u.testeAte > agora ? 'teste' : null,
    status: u.bloqueadoEm ? ('blocked' as const) : ('active' as const),
    created_at: iso(u.criadoEm),
  };
}

const soAlunos = and(eq(usuarios.papel, 'aluno'), isNull(usuarios.excluidoEm));

async function alunoPorId(db: Db, id: string): Promise<Usuario> {
  if (!UUID.test(id)) throw new ErroConector(404, 'Usuário não encontrado.');
  const [u] = await db
    .select()
    .from(usuarios)
    .where(and(eq(usuarios.id, id), soAlunos));
  if (!u) throw new ErroConector(404, 'Usuário não encontrado.');
  return u;
}

function data(v: unknown, padrao: Date): Date {
  if (v === undefined || v === '') return padrao;
  const d = new Date(String(v));
  if (Number.isNaN(d.getTime())) throw new ErroConector(400, `Data inválida: ${String(v)}`);
  return d;
}

function texto(v: unknown, campo: string, max: number): string {
  const t = typeof v === 'string' ? v.trim() : '';
  if (!t) throw new ErroConector(400, `Campo obrigatório: ${campo}.`);
  return t.slice(0, max);
}

export function registrarFuseAdmin(app: FastifyInstance, deps: Deps): void {
  const chave = deps.config.fuseAdminKey;
  if (!chave) return;
  const corposCrus = new WeakMap<FastifyRequest, string>();

  void app.register(
    async (inst) => {
      // A assinatura cobre o corpo exatamente como chegou: guarda o texto antes do parse.
      inst.removeContentTypeParser('application/json');
      inst.addContentTypeParser('application/json', { parseAs: 'string' }, (req, corpo, feito) => {
        const cru = String(corpo ?? '');
        corposCrus.set(req, cru);
        if (!cru.trim()) return feito(null, undefined);
        try {
          feito(null, JSON.parse(cru));
        } catch {
          feito(new ErroConector(400, 'Corpo não é JSON válido.'), undefined);
        }
      });

      inst.setErrorHandler((erro, req, reply) => {
        if (erro instanceof ErroConector)
          return reply.status(erro.status).send({ error: erro.message });
        req.log.error({ err: erro }, 'fuse-admin: erro interno');
        return reply.status(500).send({ error: 'Erro interno.' });
      });

      inst.addHook('preHandler', async (req) => {
        const ts = String(req.headers['x-fuse-timestamp'] ?? '');
        const recebida = String(req.headers['x-fuse-signature'] ?? '');
        const agoraMs = deps.relogio.agora().getTime();
        if (!/^\d{13}$/.test(ts) || Math.abs(agoraMs - Number(ts)) > JANELA_MS)
          throw new ErroConector(401, 'Assinatura expirada ou ausente.');
        const esperada = assinar(
          chave,
          ts,
          req.method,
          req.url.slice(PREFIXO_API.length),
          corposCrus.get(req) ?? '',
        );
        const a = Buffer.from(recebida);
        const b = Buffer.from(esperada);
        if (a.length !== b.length || !timingSafeEqual(a, b))
          throw new ErroConector(401, 'Assinatura inválida.');
      });

      inst.get('/capabilities', async () => ({
        version: '1',
        app: 'fuseaprova',
        features: FEATURES,
      }));

      inst.get('/health', async () => {
        let db: 'ok' | 'fail' = 'ok';
        try {
          await consultar(deps.db, sql`select 1`);
        } catch {
          db = 'fail';
        }
        return { ok: db === 'ok', version: deps.config.versao, checks: { db } };
      });

      inst.get('/metrics/summary', async (req) => {
        const q = req.query as Record<string, string | undefined>;
        const agora = deps.relogio.agora();
        const ate = data(q.to, agora);
        const de = data(q.from, new Date(ate.getTime() - 30 * MS_DIA));
        if (de >= ate) throw new ErroConector(400, '"from" precisa ser antes de "to".');
        if (ate.getTime() - de.getTime() > 731 * MS_DIA)
          throw new ErroConector(400, 'Período máximo: 2 anos.');
        const n = async (query: SQL) =>
          contar((await consultar<{ n: number }>(deps.db, query))[0]?.n);
        // shortcut: ativos pelo último dia de estudo (coluna do usuário), exato só quando "to" é hoje; trocar por tentativas se precisar de histórico.
        const diaAte = diaSP(ate);
        const dia30 = diaSP(new Date(ate.getTime() - 29 * MS_DIA));
        return {
          signups: await n(
            sql`select count(*)::int n from usuarios where papel = 'aluno' and criado_em >= ${dataSql(de)} and criado_em < ${dataSql(ate)}`,
          ),
          active_daily: await n(
            sql`select count(*)::int n from usuarios where papel = 'aluno' and ultimo_dia_estudo = ${diaAte}`,
          ),
          active_monthly: await n(
            sql`select count(*)::int n from usuarios where papel = 'aluno' and ultimo_dia_estudo >= ${dia30} and ultimo_dia_estudo <= ${diaAte}`,
          ),
          paying: await n(
            sql`select count(*)::int n from usuarios where papel = 'aluno' and acesso = true and excluido_em is null`,
          ),
          revenue_cents: await n(
            sql`select coalesce(sum(valor_centavos), 0)::int n from pedidos where status = 'pago' and pago_em >= ${dataSql(de)} and pago_em < ${dataSql(ate)}`,
          ),
          currency: 'BRL',
        };
      });

      inst.get('/users', async (req) => {
        const q = req.query as Record<string, string | undefined>;
        const pagina = Math.max(1, Math.floor(Number(q.page) || 1));
        const porPagina = Math.min(200, Math.max(1, Math.floor(Number(q.per_page) || 50)));
        const termo = q.q?.trim();
        const dig = termo ? somenteDigitos(termo) : '';
        const onde = and(
          soAlunos,
          termo
            ? or(
                contem(usuarios.nome, termo),
                contem(usuarios.email, termo),
                dig.length >= 4 ? sql`${usuarios.celular} like ${`%${dig}%`}` : undefined,
              )
            : undefined,
          q.status === 'blocked'
            ? sql`${usuarios.bloqueadoEm} is not null`
            : q.status === 'active'
              ? isNull(usuarios.bloqueadoEm)
              : q.status === 'pending'
                ? sql`false`
                : undefined,
        );
        const [{ total } = { total: 0 }] = await deps.db
          .select({ total: sql<number>`count(*)::int` })
          .from(usuarios)
          .where(onde);
        const linhas = await deps.db
          .select(colunas)
          .from(usuarios)
          .where(onde)
          .orderBy(desc(usuarios.criadoEm))
          .limit(porPagina)
          .offset((pagina - 1) * porPagina);
        const agora = deps.relogio.agora();
        return {
          total: contar(total),
          page: pagina,
          users: linhas.map((u) => mapUsuario(u, agora)),
        };
      });

      inst.get('/users/:id', async (req) => {
        const u = await alunoPorId(deps.db, (req.params as { id: string }).id);
        return {
          user: mapUsuario(u, deps.relogio.agora()),
          extra: {
            xp_total: u.xpTotal,
            ofensiva: u.ofensiva,
            ultimo_dia_estudo: u.ultimoDiaEstudo ?? null,
          },
        };
      });

      inst.post('/users/:id/actions', async (req) => {
        const corpo = (req.body ?? {}) as Record<string, unknown>;
        const acao = String(corpo.action ?? '');
        if (!['block', 'unblock', 'reset_access'].includes(acao))
          throw new ErroConector(400, `Ação não suportada neste app: ${acao || '(vazia)'}.`);
        const motivo = texto(corpo.reason, 'reason', 500);
        const ator = texto(corpo.actor, 'actor', 200);
        const u = await alunoPorId(deps.db, (req.params as { id: string }).id);
        const agora = deps.relogio.agora();
        const alvo = `usuario:${u.id}`;
        const via = { via: 'fuse-control', ator };
        if (acao === 'block') {
          if (u.bloqueadoEm) throw new ErroConector(409, 'A conta já está bloqueada.');
          const revogadas = await bloquearConta(deps.db, u, motivo, agora);
          await auditar(deps.db, null, 'usuario.bloquear', alvo, { ...via, revogadas }, agora, {
            ip: req.ip,
            motivo,
            antes: { bloqueado: false },
            depois: { bloqueado: true },
          });
        } else if (acao === 'unblock') {
          if (!u.bloqueadoEm) throw new ErroConector(409, 'A conta não está bloqueada.');
          await desbloquearConta(deps.db, u.id);
          await auditar(deps.db, null, 'usuario.desbloquear', alvo, via, agora, {
            ip: req.ip,
            motivo,
            antes: { bloqueado: true, motivo: u.bloqueioMotivo },
            depois: { bloqueado: false },
          });
        } else {
          const revogadas = await enviarLinkSenha(deps, u, agora, true);
          await auditar(
            deps.db,
            null,
            'usuario.forcar_senha',
            alvo,
            { ...via, para: u.email, revogadas },
            agora,
            { ip: req.ip, motivo },
          );
        }
        return { ok: true, user: mapUsuario(await alunoPorId(deps.db, u.id), agora) };
      });
    },
    { prefix: `${PREFIXO_API}${PREFIXO}` },
  );
}
