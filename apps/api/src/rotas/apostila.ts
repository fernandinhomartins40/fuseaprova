/**
 * /apostila/* (plano da 2ª marca, M1): conta, Pix e conteúdo da apostila online. A sessão fica no
 * cookie `apostila_sessao`; a conta é da marca 'apostila' e não entra em nenhuma rota do Fuse Aprova.
 */
import { createHash } from 'node:crypto';
import { and, eq, gt, isNull, or } from 'drizzle-orm';
import { schema } from '@fuse/db';
import {
  MENSAGEM_RECUPERAR,
  MENSAGENS_APOSTILA_CONTA,
  NOME_COOKIE_APOSTILA,
  VALIDADE_LINK_SENHA_MS,
  type ApostilaSessaoResposta,
} from '@fuse/shared/api';
import type { Usuario } from '../contexto.js';
import { limparCookieSessao } from '../http/cookies.js';
import { ehViolacaoUnica, falha } from '../http/erros.js';
import type { Registrador } from '../http/registrar.js';
import { emailApostilaBoasVindas, emailApostilaRecuperacao } from '../integracoes/emailApostila.js';
import { comprouApostilas, gerarCartaoApostila, gerarPixApostilas, statusApostilas } from '../servicos/apostilas.js';
import {
  apostilaMe,
  cargosDaApostila,
  materiaDaApostila,
  materiasDaApostila,
  responderApostila,
  trocarCargoApostila,
} from '../servicos/apostilaOnline.js';
import { criarSimuladoApostila, exigirAVenda, lojaApostila } from '../servicos/apostilaLoja.js';
import { anonimizarUsuario, exportarDadosUsuario } from '../servicos/lgpd.js';
import { entregar, historico, obterSimulado, resultado, salvarResposta, sinalSimulado } from '../servicos/simulado.js';
import { conferirSenha, gerarHashSenha } from '../servicos/senhas.js';
import { encerrarSessao, encerrarSessoesDoUsuario, gerarToken } from '../servicos/sessoes.js';
import { concursoAtivo } from '../servicos/usuario.js';
import { avisarVenda } from '../servicos/vendasPainel.js';
import { iniciarSessao } from './auth.js';

const { usuarios, redefinicoesSenha } = schema;

const hashToken = (t: string) => createHash('sha256').update(t).digest('hex');

/** Os mesmos limites do login do Fuse Aprova (V-04), em baldes próprios. */
const LIMITE_EMAIL_IP = { max: 10, janelaMs: 15 * 60_000 };
const LIMITE_EMAIL = { max: 50, janelaMs: 15 * 60_000 };

async function sessaoResposta(db: Parameters<typeof comprouApostilas>[0], u: Usuario): Promise<ApostilaSessaoResposta> {
  return { usuario: { id: u.id, nome: u.nome, email: u.email }, comprado: await comprouApostilas(db, u.id, 'apostila_online') };
}

export function rotasApostilaOnline(r: Registrador): void {
  r.rota('apostilaCadastro', async ({ corpo, deps, req, reply, agora }) => {
    const { db } = deps;
    const contaExistente = () => {
      const msg = MENSAGENS_APOSTILA_CONTA.emailExistente;
      return falha('conta_existente', msg, { email: msg });
    };
    const [existente] = await db
      .select({ id: usuarios.id })
      .from(usuarios)
      .where(and(eq(usuarios.marca, 'apostila'), or(eq(usuarios.email, corpo.email), corpo.cpf ? eq(usuarios.cpf, corpo.cpf) : undefined)))
      .limit(1);
    if (existente) throw contaExistente();
    const concurso = await concursoAtivo(db);
    let novo: Usuario;
    try {
      [novo] = (await db
        .insert(usuarios)
        .values({
          marca: 'apostila',
          nome: corpo.nome,
          email: corpo.email,
          cpf: corpo.cpf ?? null,
          celular: corpo.celular,
          senhaHash: await gerarHashSenha(corpo.senha),
          concursoId: concurso?.id ?? null,
          aceiteTermosEm: agora,
          versaoTermos: corpo.versaoTermos,
          vidasAtualizadoEm: agora,
          criadoEm: agora,
        })
        .returning()) as [Usuario];
    } catch (e) {
      if (ehViolacaoUnica(e)) throw contaExistente();
      throw e;
    }
    await iniciarSessao(deps, req, reply, novo.id, agora, { evento: 'cadastro', cookie: NOME_COOKIE_APOSTILA });
    deps.enviarEmail(emailApostilaBoasVindas(deps.config, novo));
    // D92: o painel avisa o Meta no pixel da Apostila Certa (sem esperar: nunca atrasa o cadastro).
    void avisarVenda(deps.config.campanhas, deps.log, {
      origem: 'apostilacerta',
      evento: 'cadastro',
      event_id: `cadastro-${novo.id}`,
      cliente_id: novo.id,
      email: novo.email,
      telefone: novo.celular,
      url: `${deps.config.apostila.url}/cadastro`,
      ip: req.ip,
      navegador: req.headers['user-agent']?.slice(0, 300),
      fbc: corpo.origem?.fbc,
      campanha: corpo.origem?.campanha,
    });
    reply.status(201);
    return sessaoResposta(db, novo);
  });

  /** A senha é conferida sempre; conta de outra marca ou da equipe recebe "credenciais inválidas". */
  r.rota('apostilaLogin', async (ctx) => {
    const { corpo, deps, req, reply, agora } = ctx;
    await ctx.limitar(`login-apostila:email-ip:${corpo.email}:${req.ip}`, LIMITE_EMAIL_IP.max, LIMITE_EMAIL_IP.janelaMs);
    await ctx.limitar(`login-apostila:email:${corpo.email}`, LIMITE_EMAIL.max, LIMITE_EMAIL.janelaMs);
    const [u] = await deps.db
      .select()
      .from(usuarios)
      .where(and(eq(usuarios.marca, 'apostila'), eq(usuarios.email, corpo.email), isNull(usuarios.excluidoEm)))
      .limit(1);
    const ok = await conferirSenha(u?.senhaHash, corpo.senha);
    if (!u || !ok || u.papel !== 'aluno') throw falha('credenciais_invalidas');
    if (u.bloqueadoEm) throw falha('conta_bloqueada');
    await iniciarSessao(deps, req, reply, u.id, agora, { cookie: NOME_COOKIE_APOSTILA });
    return sessaoResposta(deps.db, u);
  });

  /** Como no Fuse Aprova (PRD 5.5): resposta sempre igual, link de 1 hora, só para conta de aluno da apostila. */
  r.rota('apostilaRecuperar', async (ctx) => {
    const { corpo, deps, agora } = ctx;
    await ctx.limitar(`recuperar-apostila:email:${corpo.email}`, 3, 60 * 60_000);
    const [u] = await deps.db
      .select()
      .from(usuarios)
      .where(and(eq(usuarios.marca, 'apostila'), eq(usuarios.email, corpo.email), isNull(usuarios.excluidoEm)))
      .limit(1);
    if (u && u.papel === 'aluno' && !u.bloqueadoEm) {
      const token = gerarToken();
      await deps.db.insert(redefinicoesSenha).values({
        usuarioId: u.id,
        tokenHash: hashToken(token),
        expiraEm: new Date(agora.getTime() + VALIDADE_LINK_SENHA_MS),
        criadoEm: agora,
      });
      deps.enviarEmail(emailApostilaRecuperacao(deps.config, { nome: u.nome, email: u.email, token }));
    }
    return { ok: true as const, mensagem: MENSAGEM_RECUPERAR };
  });

  r.rota('apostilaRedefinir', async ({ corpo, deps, req, reply, agora }) => {
    const u = await deps.db.transaction(async (tx) => {
      const [red] = await tx
        .select()
        .from(redefinicoesSenha)
        .where(and(eq(redefinicoesSenha.tokenHash, hashToken(corpo.token)), isNull(redefinicoesSenha.usadoEm), gt(redefinicoesSenha.expiraEm, agora)))
        .for('update');
      if (!red) throw falha('token_invalido');
      // Só aluno da apostila: o convite do painel (mesma tabela) não vira senha por aqui.
      const [conta] = (await tx
        .update(usuarios)
        .set({ senhaHash: await gerarHashSenha(corpo.senha) })
        .where(
          and(
            eq(usuarios.id, red.usuarioId),
            eq(usuarios.marca, 'apostila'),
            eq(usuarios.papel, 'aluno'),
            isNull(usuarios.excluidoEm),
            isNull(usuarios.bloqueadoEm),
          ),
        )
        .returning()) as [Usuario | undefined];
      if (!conta) throw falha('token_invalido');
      await tx.update(redefinicoesSenha).set({ usadoEm: agora }).where(eq(redefinicoesSenha.usuarioId, conta.id));
      await encerrarSessoesDoUsuario(tx, conta.id);
      return conta;
    });
    await iniciarSessao(deps, req, reply, u.id, agora, { evento: 'redefinicao', cookie: NOME_COOKIE_APOSTILA });
    return sessaoResposta(deps.db, u);
  });

  r.rota('apostilaSenha', async ({ usuario, corpo, deps }) => {
    if (!(await conferirSenha(usuario.senhaHash, corpo.senhaAtual))) {
      throw falha('validacao', 'A senha atual não confere.', { senhaAtual: 'A senha atual não confere.' });
    }
    await deps.db.update(usuarios).set({ senhaHash: await gerarHashSenha(corpo.novaSenha) }).where(eq(usuarios.id, usuario.id));
    await encerrarSessoesDoUsuario(deps.db, usuario.id, usuario.sessaoId);
    return { ok: true as const };
  });

  r.rota('apostilaExportar', async ({ usuario, deps, agora }) => semMarcaFuse(await exportarDadosUsuario(deps.db, usuario, agora)));

  r.rota('apostilaExcluir', async ({ usuario, corpo, deps, reply, agora }) => {
    if (!(await conferirSenha(usuario.senhaHash, corpo.senha))) {
      throw falha('validacao', 'A senha não confere.', { senha: 'A senha não confere.' });
    }
    // LGPD: anonimiza o perfil e mantém os pedidos (obrigação fiscal), como no Fuse Aprova.
    await deps.db.transaction((tx) => anonimizarUsuario(tx, deps.config.segredoSessao, usuario.id, agora));
    limparCookieSessao(reply, deps.config, NOME_COOKIE_APOSTILA);
    return { ok: true as const };
  });

  r.rota('apostilaSair', async ({ usuario, deps, reply }) => {
    await encerrarSessao(deps.db, usuario.sessaoId);
    limparCookieSessao(reply, deps.config, NOME_COOKIE_APOSTILA);
    return { ok: true as const };
  });

  r.rota('apostilaMe', async ({ usuario, deps }) => apostilaMe(deps.db, usuario));

  r.rota('apostilaMeAtualizar', async ({ usuario, corpo, deps, agora }) =>
    apostilaMe(deps.db, await trocarCargoApostila(deps.db, usuario, corpo.cargoId, agora)),
  );

  // D91: o CPF entra uma vez só (a cobrança no Asaas já usa este CPF); corrigir é com o atendimento.
  r.rota('apostilaDados', async ({ usuario, corpo, deps }) => {
    const { nome, cpf } = corpo;
    if (usuario.cpf) {
      if (usuario.cpf === cpf) return apostilaMe(deps.db, usuario);
      const msg = MENSAGENS_APOSTILA_CONTA.cpfJaInformado;
      throw falha('conflito', msg, { cpf: msg });
    }
    try {
      const [u] = (await deps.db
        .update(usuarios)
        .set({ nome, cpf })
        .where(and(eq(usuarios.id, usuario.id), isNull(usuarios.cpf)))
        .returning()) as [Usuario | undefined];
      if (!u) throw falha('conflito', MENSAGENS_APOSTILA_CONTA.cpfJaInformado, { cpf: MENSAGENS_APOSTILA_CONTA.cpfJaInformado });
      return await apostilaMe(deps.db, u);
    } catch (e) {
      const msg = MENSAGENS_APOSTILA_CONTA.cpfExistente;
      if (ehViolacaoUnica(e)) throw falha('conflito', msg, { cpf: msg });
      throw e;
    }
  });

  r.rota('apostilaCargos', async ({ deps }) => ({ cargos: await cargosDaApostila(deps.db) }));

  r.rota('apostilaPix', async ({ usuario, deps, agora }) => gerarPixApostilas(deps, usuario, agora, 'apostila_online'));

  r.rota('apostilaCartao', async ({ usuario, corpo, deps, agora }) => gerarCartaoApostila(deps, usuario, agora, corpo.parcelas));

  r.rota('apostilaStatus', async ({ usuario, deps, agora }) => statusApostilas(deps, usuario, agora, 'apostila_online'));

  r.rota('apostilaMaterias', async ({ usuario, deps }) => semMarcaFuse(await materiasDaApostila(deps.db, usuario)));

  r.rota('apostilaMateria', async ({ usuario, params, deps }) => semMarcaFuse(await materiaDaApostila(deps.db, usuario, params.id)));

  r.rota('apostilaResponder', async ({ usuario, corpo, deps, agora }) =>
    semMarcaFuse(await responderApostila(deps.db, usuario, corpo.questaoId, corpo.letra, agora)),
  );

  // D72: loja de extras e simulados da apostila (o motor é o do app; sem XP, liga nem ofensiva).
  r.rota('apostilaLoja', async ({ usuario, deps }) => lojaApostila(deps.db, usuario));

  r.rota('apostilaLojaPix', async ({ usuario, params, deps, agora }) => {
    exigirAVenda(params.produto);
    return gerarPixApostilas(deps, usuario, agora, params.produto);
  });

  r.rota('apostilaLojaStatus', async ({ usuario, params, deps, agora }) => statusApostilas(deps, usuario, agora, params.produto));

  r.rota('apostilaSimuladoCriar', async ({ usuario, corpo, deps, agora }) =>
    semMarcaFuse(await criarSimuladoApostila(deps, usuario, agora, corpo.modo)),
  );

  r.rota('apostilaSimulados', async ({ usuario, deps, agora }) => historico(deps, usuario, agora));

  r.rota('apostilaSimulado', async ({ usuario, params, deps, agora }) => semMarcaFuse(await obterSimulado(deps, usuario, params.id, agora)));

  r.rota('apostilaSimuladoResposta', async ({ usuario, params, corpo, deps, agora }) =>
    salvarResposta(deps, usuario, params.id, corpo, agora),
  );

  r.rota('apostilaSimuladoEntregar', async ({ usuario, params, deps, agora }) =>
    semMarcaFuse(await resultado(deps.db, await entregar(deps, usuario.id, params.id, agora, false))),
  );

  r.rota('apostilaSimuladoSinal', async ({ usuario, params, deps, agora }) => sinalSimulado(deps, usuario, params.id, agora));
}

/**
 * Segunda marca (D68): o conteúdo vem do banco do Fuse Aprova, e algumas explicações citam a origem
 * ("Questão autoral (Fuse Aprova)"). Nada com o nome Fuse sai pela apostila.
 */
export function semMarcaFuse<T>(dados: T): T {
  const json = JSON.stringify(dados)
    .replace(/\s*\(Fuse Aprova\)/g, '')
    .replace(/Fuse Aprova/gi, 'Apostila Certa')
    .replace(/\bFuse\b/g, 'Apostila Certa');
  return JSON.parse(json) as T;
}
