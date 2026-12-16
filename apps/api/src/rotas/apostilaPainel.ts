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
import { aceitarConvitePainel, alunosPainel, fichaPainel, listaPagamentos, pagamentosPainel, resumoPainel } from '../servicos/apostilaPainel.js';
import * as acoes from '../servicos/apostilaPainelAcoes.js';
import { reconfirmar } from '../servicos/doisfatores.js';
import { gerarCsv } from '@fuse/shared/api';
import type { Contexto } from '../http/registrar.js';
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
  r.rota('apostilaPainelAluno', async ({ deps, params, agora }) => fichaPainel(deps.db, params.id, agora));
  r.rota('apostilaPainelPagamentos', async ({ deps, query }) => pagamentosPainel(deps.db, query));

  /* ------------------------------------------- onda 1: gestão (16/12/2026) */
  const autor = (ctx: Pick<Contexto<'apostilaPainelResumo'>, 'deps' | 'usuario' | 'agora' | 'req'>): acoes.AutorPainel => ({
    deps: ctx.deps,
    usuario: ctx.usuario,
    agora: ctx.agora,
    ip: ctx.req.ip,
  });
  const dia = (agora: Date) => agora.toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });

  r.rota('apostilaPainelPagamentosCsv', async (ctx) => {
    const ps = await listaPagamentos(ctx.deps.db, ctx.query);
    await auditar(ctx.deps.db, ctx.usuario.id, 'exportar.csv', 'apostila:pagamentos', { linhas: ps.length, ...ctx.query }, ctx.agora, { ip: ctx.req.ip });
    return { nomeArquivo: `apostila-pagamentos-${dia(ctx.agora)}.csv`, conteudo: acoes.csvPagamentos(ps), linhas: ps.length, aviso: ps.length >= 500 ? 'Saíram os 500 mais recentes: filtre para ver o resto.' : null };
  });
  r.rota('apostilaPainelEstornar', async (ctx) => {
    await reconfirmar(ctx.deps, ctx.usuario, ctx.corpo.reconfirmacao, ctx.agora);
    return { mensagem: await acoes.estornarApostila(autor(ctx), ctx.params.id, ctx.corpo.foraDoPrazo) };
  });
  r.rota('apostilaPainelConciliar', async (ctx) => ({ mensagem: await acoes.conciliarApostila(autor(ctx), ctx.params.id) }));
  r.rota('apostilaPainelCancelarPix', async (ctx) => ({ mensagem: await acoes.cancelarPixApostila(autor(ctx), ctx.params.id) }));
  r.rota('apostilaPainelReenviarEmail', async (ctx) => ({ mensagem: await acoes.reenviarEmailApostila(autor(ctx), ctx.params.id) }));

  r.rota('apostilaPainelAlunosCsv', async (ctx) => {
    const { alunos } = await alunosPainel(ctx.deps.db, ctx.query);
    await auditar(ctx.deps.db, ctx.usuario.id, 'exportar.csv', 'apostila:alunos', { linhas: alunos.length, ...ctx.query }, ctx.agora, { ip: ctx.req.ip });
    const conteudo = gerarCsv(
      ['Nome', 'E-mail', 'Celular', 'Cargo', 'Situação', 'Cadastro', 'Respostas', 'Acertos', 'Bloqueado'],
      alunos.map((a) => [a.nome, a.email, a.celular ?? '', a.cargo ?? '', a.situacao, a.criadoEm.slice(0, 10), a.respostas, a.acertos, a.bloqueado ? 'sim' : 'não']),
    );
    return { nomeArquivo: `apostila-alunos-${dia(ctx.agora)}.csv`, conteudo, linhas: alunos.length, aviso: alunos.length >= 500 ? 'Saíram os 500 mais novos: filtre para ver o resto.' : null };
  });
  r.rota('apostilaPainelCortesia', async (ctx) => ({ mensagem: await acoes.cortesiaApostila(autor(ctx), ctx.params.id, ctx.corpo.produto, ctx.corpo.motivo) }));
  r.rota('apostilaPainelBloquear', async (ctx) => ({ mensagem: await acoes.bloquearApostila(autor(ctx), ctx.params.id, ctx.corpo.motivo) }));
  r.rota('apostilaPainelDesbloquear', async (ctx) => ({ mensagem: await acoes.desbloquearApostila(autor(ctx), ctx.params.id) }));
  r.rota('apostilaPainelLinkSenha', async (ctx) => acoes.linkSenhaApostila(autor(ctx), ctx.params.id, ctx.corpo.enviarEmail));
  r.rota('apostilaPainelEncerrarSessoes', async (ctx) => ({ mensagem: await acoes.encerrarSessoesApostila(autor(ctx), ctx.params.id) }));
  r.rota('apostilaPainelLiberarCargo', async (ctx) => ({ mensagem: await acoes.liberarCargoApostila(autor(ctx), ctx.params.id) }));
  r.rota('apostilaPainelExportar', async (ctx) => {
    await reconfirmar(ctx.deps, ctx.usuario, ctx.corpo.reconfirmacao, ctx.agora);
    return acoes.exportarApostila(autor(ctx), ctx.params.id);
  });
  r.rota('apostilaPainelAnonimizar', async (ctx) => {
    await reconfirmar(ctx.deps, ctx.usuario, ctx.corpo.reconfirmacao, ctx.agora);
    return { mensagem: await acoes.anonimizarApostila(autor(ctx), ctx.params.id) };
  });

  r.rota('apostilaPainelPrecos', async ({ deps }) => acoes.precosApostila(deps.db));
  r.rota('apostilaPainelPrecosSalvar', async (ctx) => {
    await reconfirmar(ctx.deps, ctx.usuario, ctx.corpo.reconfirmacao, ctx.agora);
    return acoes.salvarPrecosApostila(autor(ctx), ctx.corpo.precos);
  });
  r.rota('apostilaPainelAuditoria', async ({ deps }) => acoes.auditoriaApostila(deps.db));
}
