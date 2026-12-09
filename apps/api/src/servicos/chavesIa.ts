/**
 * Chaves do MCP (/api/mcp). A chave inteira só aparece ao criar; o banco guarda o sha256.
 * Com a chave, a IA age como o superadmin que a criou (2FA dele já exigido na criação),
 * só nas rotas dos grupos permitidos (`grupoDaRotaIa`).
 */
import { createHash, randomBytes } from 'node:crypto';
import { and, desc, eq, isNull } from 'drizzle-orm';
import { schema } from '@fuse/db';
import type { ChaveIaItem, GrupoIa } from '@fuse/shared/api';
import type { UsuarioSessao } from '../contexto.js';
import { iso, isoOuNull, type Db } from '../util.js';

const { chavesIa, usuarios } = schema;
export const PREFIXO_CHAVE_IA = 'fap_ia_';

const hashDe = (token: string) => createHash('sha256').update(token).digest('hex');

export async function listarChavesIa(db: Db): Promise<ChaveIaItem[]> {
  const linhas = await db
    .select({ c: chavesIa, autor: usuarios.nome })
    .from(chavesIa)
    .innerJoin(usuarios, eq(usuarios.id, chavesIa.criadoPor))
    .orderBy(desc(chavesIa.criadoEm));
  return linhas.map(({ c, autor }) => ({
    id: c.id,
    nome: c.nome,
    prefixo: c.prefixo,
    permissoes: c.permissoes as GrupoIa[],
    criadoPor: autor,
    criadoEm: iso(c.criadoEm),
    ultimoUsoEm: isoOuNull(c.ultimoUsoEm),
    revogadaEm: isoOuNull(c.revogadaEm),
  }));
}

export async function criarChaveIa(db: Db, nome: string, permissoes: GrupoIa[], criadoPor: string, agora: Date) {
  const token = PREFIXO_CHAVE_IA + randomBytes(24).toString('base64url');
  const [c] = await db
    .insert(chavesIa)
    .values({ nome, prefixo: token.slice(0, 12), hash: hashDe(token), permissoes: [...new Set(permissoes)], criadoPor, criadoEm: agora })
    .returning();
  return { id: c!.id, token };
}

export async function revogarChaveIa(db: Db, id: string, agora: Date): Promise<boolean> {
  const r = await db
    .update(chavesIa)
    .set({ revogadaEm: agora })
    .where(and(eq(chavesIa.id, id), isNull(chavesIa.revogadaEm)))
    .returning({ id: chavesIa.id });
  return r.length > 0;
}

/**
 * Usuário da requisição feita com a chave: o superadmin criador, ainda superadmin, ativo e com o
 * 2FA ligado. Chave revogada, desconhecida ou criador rebaixado = null (a requisição fica sem login).
 */
export async function carregarChaveIa(db: Db, token: string, agora: Date): Promise<UsuarioSessao | null> {
  if (!token.startsWith(PREFIXO_CHAVE_IA)) return null;
  const [l] = await db
    .select({ c: chavesIa, u: usuarios })
    .from(chavesIa)
    .innerJoin(usuarios, eq(usuarios.id, chavesIa.criadoPor))
    .where(and(eq(chavesIa.hash, hashDe(token)), isNull(chavesIa.revogadaEm), isNull(usuarios.excluidoEm), isNull(usuarios.bloqueadoEm)))
    .limit(1);
  if (!l || l.u.papel !== 'superadmin' || !l.u.totpAtivadoEm) return null;
  if (!l.c.ultimoUsoEm || agora.getTime() - l.c.ultimoUsoEm.getTime() > 60_000) {
    await db.update(chavesIa).set({ ultimoUsoEm: agora }).where(eq(chavesIa.id, l.c.id));
  }
  return {
    ...l.u,
    // O id da chave no lugar da sessão: não coincide com nenhuma sessão real.
    sessaoId: l.c.id,
    sessaoDoisFatoresEm: agora,
    chaveIa: { id: l.c.id, nome: l.c.nome, permissoes: l.c.permissoes as GrupoIa[] },
  };
}
