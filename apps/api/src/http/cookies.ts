import type { FastifyReply } from 'fastify';
import { NOME_COOKIE_SESSAO } from '@fuse/shared/api';
import type { Config } from '../config.js';

/** Cookie da sessão: httpOnly; Secure; SameSite=Lax (PRD 8.2). */
/** `nome`: o cookie da marca (NOME_COOKIE_APOSTILA na apostila online). */
export function definirCookieSessao(reply: FastifyReply, config: Config, token: string, expiraEm: Date, nome = NOME_COOKIE_SESSAO): void {
  reply.setCookie(nome, token, {
    httpOnly: true,
    secure: config.cookieSeguro,
    sameSite: 'lax',
    path: '/',
    // COOKIE_DOMAIN é do Fuse Aprova; o cookie da apostila fica sempre no domínio dela (D68).
    domain: nome === NOME_COOKIE_SESSAO ? config.cookieDominio : undefined,
    expires: expiraEm,
  });
}

export function limparCookieSessao(reply: FastifyReply, config: Config, nome = NOME_COOKIE_SESSAO): void {
  reply.clearCookie(nome, {
    httpOnly: true,
    secure: config.cookieSeguro,
    sameSite: 'lax',
    path: '/',
    // COOKIE_DOMAIN é do Fuse Aprova; o cookie da apostila fica sempre no domínio dela (D68).
    domain: nome === NOME_COOKIE_SESSAO ? config.cookieDominio : undefined,
  });
}
