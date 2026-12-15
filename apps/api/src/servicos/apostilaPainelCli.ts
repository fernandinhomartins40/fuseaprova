/**
 * CLI do painel da Apostila Certa (D70): o convite do dono e a conta de aluno de teste.
 */
import { createHash, randomBytes } from 'node:crypto';
import { and, eq } from 'drizzle-orm';
import { schema } from '@fuse/db';
import { normalizarEmail, validarEmail } from '@fuse/shared';
import type { Db } from '../util.js';
import { gerarHashSenha } from './senhas.js';

const { usuarios, redefinicoesSenha, pedidos } = schema;
export const VALIDADE_CONVITE_MS = 72 * 3_600_000;

/** Cria a conta superadmin pendente (e-mail provisório) e o link de uso único para o dono preencher. */
export async function criarConvitePainel(db: Db, siteUrl: string, agora = new Date()): Promise<{ link: string; expiraEm: Date }> {
  const token = randomBytes(32).toString('base64url');
  const expiraEm = new Date(agora.getTime() + VALIDADE_CONVITE_MS);
  const [u] = await db
    .insert(usuarios)
    .values({
      marca: 'apostila',
      papel: 'superadmin',
      nome: 'Convite do painel',
      email: `convite-${randomBytes(8).toString('hex')}@apostilacerta.invalid`,
      senhaHash: await gerarHashSenha(randomBytes(32).toString('base64url')),
      criadoEm: agora,
    })
    .returning({ id: usuarios.id });
  await db.insert(redefinicoesSenha).values({
    usuarioId: u!.id,
    tokenHash: createHash('sha256').update(token).digest('hex'),
    expiraEm,
    criadoEm: agora,
  });
  return { link: `${siteUrl.replace(/\/$/, '')}/painel/convite/${token}`, expiraEm };
}

/** Aluno da apostila já liberado por um pedido de teste (valor 0, fora da receita). Senha gerada aqui. */
export async function criarAlunoTeste(db: Db, emailBruto: string, agora = new Date()): Promise<{ email: string; senha: string }> {
  const email = normalizarEmail(emailBruto);
  if (!validarEmail(email)) throw new Error('Informe um e-mail válido com --email.');
  const [existe] = await db.select({ id: usuarios.id }).from(usuarios).where(and(eq(usuarios.marca, 'apostila'), eq(usuarios.email, email)));
  if (existe) throw new Error(`Já existe conta da apostila com o e-mail ${email}.`);
  const senha = randomBytes(9).toString('base64url');
  await db.transaction(async (tx) => {
    const [u] = await tx
      .insert(usuarios)
      .values({ marca: 'apostila', nome: 'Aluno Teste', email, senhaHash: await gerarHashSenha(senha), criadoEm: agora })
      .returning({ id: usuarios.id });
    await tx.insert(pedidos).values({
      usuarioId: u!.id,
      produto: 'apostila_online',
      valorCentavos: 0,
      status: 'pago',
      metodo: 'manual',
      manualForma: 'outro',
      manualObservacao: 'Conta de teste do dono (não é venda).',
      pagoEm: agora,
      criadoEm: agora,
    });
  });
  return { email, senha };
}
