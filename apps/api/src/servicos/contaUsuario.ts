/**
 * Ações sobre a conta de um usuário, compartilhadas pelo /super e pelo conector Fuse Admin
 * (super painel). Quem chama confere permissão, motivo e auditoria; aqui ficam só os efeitos.
 */
import { createHash } from 'node:crypto';
import { eq, or, sql } from 'drizzle-orm';
import { schema } from '@fuse/db';
import { VALIDADE_LINK_SENHA_MS } from '@fuse/shared/api';
import type { Deps, Usuario } from '../contexto.js';
import { emailRecuperacao } from '../integracoes/email.js';
import { garantirOutroSuperadmin } from '../rotas/super/comum.js';
import type { Db } from '../util.js';
import { gerarHashSenha } from './senhas.js';
import { encerrarSessoesDoUsuario, gerarToken } from './sessoes.js';

const { usuarios, redefinicoesSenha, limitesContagem } = schema;

const hashSimples = (t: string) => createHash('sha256').update(t).digest('hex');

/**
 * Link de senha (a mesma tabela da recuperação). D24: o convite da equipe tem página própria
 * (`/convite/:token`); `/recuperar/:token` continua aceitando o token de convite já enviado.
 */
export async function criarLinkSenha(
  deps: Deps,
  usuarioId: string,
  agora: Date,
  validadeMs: number,
  pagina: 'recuperar' | 'convite' = 'recuperar',
): Promise<{ link: string; expiraEm: Date }> {
  const token = gerarToken();
  const expiraEm = new Date(agora.getTime() + validadeMs);
  await deps.db
    .insert(redefinicoesSenha)
    .values({ usuarioId, tokenHash: hashSimples(token), expiraEm, criadoEm: agora });
  return { link: `${deps.config.appUrl}/${pagina}/${token}`, expiraEm };
}

/** Bloqueia a conta e derruba as sessões abertas. Devolve quantas sessões caíram. */
export function bloquearConta(
  db: Db,
  u: Pick<Usuario, 'id' | 'papel'>,
  motivo: string,
  agora: Date,
): Promise<number> {
  return db.transaction(async (tx) => {
    await garantirOutroSuperadmin(tx, u);
    await tx
      .update(usuarios)
      .set({ bloqueadoEm: agora, bloqueioMotivo: motivo })
      .where(eq(usuarios.id, u.id));
    return encerrarSessoesDoUsuario(tx, u.id);
  });
}

export async function desbloquearConta(db: Db, usuarioId: string): Promise<void> {
  await db
    .update(usuarios)
    .set({ bloqueadoEm: null, bloqueioMotivo: null })
    .where(eq(usuarios.id, usuarioId));
}

/**
 * D103: grava a senha nova, invalida os links pendentes, derruba as sessões e zera o limite de
 * tentativas de login do e-mail (quem errou demais entra na hora). Devolve quantas sessões caíram.
 */
export async function definirSenha(
  db: Db,
  u: Pick<Usuario, 'id' | 'email'>,
  senha: string,
): Promise<number> {
  const senhaHash = await gerarHashSenha(senha);
  return db.transaction(async (tx) => {
    await tx.update(usuarios).set({ senhaHash }).where(eq(usuarios.id, u.id));
    await tx.delete(redefinicoesSenha).where(eq(redefinicoesSenha.usuarioId, u.id));
    await tx
      .delete(limitesContagem)
      .where(
        or(
          eq(limitesContagem.chave, `login:email:${u.email}`),
          sql`starts_with(${limitesContagem.chave}, ${`login:email-ip:${u.email}:`})`,
        ),
      );
    return encerrarSessoesDoUsuario(tx, u.id);
  });
}

/** Manda por e-mail o link para definir uma senha nova; opcionalmente derruba as sessões. */
export async function enviarLinkSenha(
  deps: Deps,
  u: Pick<Usuario, 'id' | 'nome' | 'email'>,
  agora: Date,
  revogarSessoes: boolean,
): Promise<number> {
  const { link } = await criarLinkSenha(deps, u.id, agora, VALIDADE_LINK_SENHA_MS);
  deps.enviarEmail(
    emailRecuperacao({ nome: u.nome, email: u.email, link, appUrl: deps.config.appUrl }),
  );
  return revogarSessoes ? encerrarSessoesDoUsuario(deps.db, u.id) : 0;
}
