/**
 * /apostila/painel/* (D70): o painel do dono da Apostila Certa, no cookie da apostila. Só a conta
 * superadmin da marca apostila entra, e só com o 2FA (TOTP) confirmado nesta sessão.
 */
import { and, eq, isNull } from 'drizzle-orm';
import { schema } from '@fuse/db';
import { NOME_COOKIE_APOSTILA } from '@fuse/shared/api';
import { falha } from '../http/erros.js';
import type { Registrador } from '../http/registrar.js';
import { ativarDoisFatores, iniciarDoisFatores, statusDoisFatores, verificarDoisFatores } from '../servicos/doisfatores.js';
import { aceitarConvitePainel, alunosPainel, fichaPainel, pagamentosPainel, resumoPainel } from '../servicos/apostilaPainel.js';
import { auditar } from './admin/comum.js';
import { conferirSenha } from '../servicos/senhas.js';
import { encerrarSessao } from '../servicos/sessoes.js';
import { limparCookieSessao } from '../http/cookies.js';
import { iniciarSessao } from './auth.js';

const { usuarios } = schema;

export function rotasApostilaPainel(r: Registrador): void {
  r.rota('apostilaPainelEntrar', async (ctx) => {
    const { corpo, deps, req, reply, agora } = ctx;
    await ctx.limitar(`painel-apostila:email:${corpo.email}`, 20, 15 * 60_000);
    const [u] = await deps.db
      .select()
      .from(usuarios)
      .where(and(eq(usuarios.marca, 'apostila'), eq(usuarios.email, corpo.email), isNull(usuarios.excluidoEm)))
      .limit(1);
    const ok = await conferirSenha(u?.senhaHash, corpo.senha);
    if (!u || !ok || u.papel !== 'superadmin') throw falha('credenciais_invalidas');
    if (u.bloqueadoEm) throw falha('conta_bloqueada');
    await iniciarSessao(deps, req, reply, u.id, agora, { superadmin: true, cookie: NOME_COOKIE_APOSTILA });
    return { proximo: u.totpAtivadoEm ? ('confirmar_2fa' as const) : ('configurar_2fa' as const) };
  });

  r.rota('apostilaPainelConvite', async ({ corpo, deps, agora }) => {
    await aceitarConvitePainel(deps.db, corpo, agora);
    return { ok: true as const };
  });

  r.rota('apostilaPainelSair', async ({ usuario, deps, reply }) => {
    await encerrarSessao(deps.db, usuario.sessaoId);
    limparCookieSessao(reply, deps.config, NOME_COOKIE_APOSTILA);
    return { ok: true as const };
  });

  r.rota('apostilaPainelEu', async ({ usuario, deps }) => {
    const s = await statusDoisFatores(deps.db, usuario);
    return { nome: usuario.nome, email: usuario.email, doisFatoresConfigurado: s.configurado, doisFatoresVerificado: s.verificadoNestaSessao };
  });

  r.rota('apostilaPainel2faIniciar', async ({ usuario, deps }) => iniciarDoisFatores(deps, usuario, 'Apostila Certa'));

  r.rota('apostilaPainel2faAtivar', async ({ usuario, deps, corpo, agora, req }) => {
    const codigos = await ativarDoisFatores(deps, usuario, corpo.codigo, agora);
    await auditar(deps.db, usuario.id, '2fa.ativar', `usuario:${usuario.id}`, {}, agora, { ip: req.ip });
    return { codigos };
  });

  r.rota('apostilaPainel2faVerificar', async ({ usuario, deps, corpo, agora, req }) => {
    await verificarDoisFatores(deps, usuario, corpo, agora, req.ip);
    return statusDoisFatores(deps.db, { ...usuario, sessaoDoisFatoresEm: agora });
  });

  r.rota('apostilaPainelResumo', async ({ deps, agora }) => resumoPainel(deps.db, agora));
  r.rota('apostilaPainelAlunos', async ({ deps, query }) => alunosPainel(deps.db, query));
  r.rota('apostilaPainelAluno', async ({ deps, params }) => fichaPainel(deps.db, params.id));
  r.rota('apostilaPainelPagamentos', async ({ deps }) => pagamentosPainel(deps.db));
}
