/**
 * /apostila/* (plano da 2ª marca, M1): conta, Pix e conteúdo da apostila online. A sessão fica no
 * cookie `apostila_sessao`; a conta é da marca 'apostila' e não entra em nenhuma rota do Fuse Aprova.
 */
import { and, eq, isNull, or } from 'drizzle-orm';
import { schema } from '@fuse/db';
import { MENSAGENS_CADASTRO, NOME_COOKIE_APOSTILA, type ApostilaSessaoResposta } from '@fuse/shared/api';
import type { Usuario } from '../contexto.js';
import { limparCookieSessao } from '../http/cookies.js';
import { ehViolacaoUnica, falha } from '../http/erros.js';
import type { Registrador } from '../http/registrar.js';
import { comprouApostilas, gerarPixApostilas, statusApostilas } from '../servicos/apostilas.js';
import {
  amostraDaApostila,
  apostilaMe,
  cargosDaApostila,
  materiaDaApostila,
  materiasDaApostila,
  responderAmostra,
  responderApostila,
  trocarCargoApostila,
} from '../servicos/apostilaOnline.js';
import { conferirSenha, gerarHashSenha } from '../servicos/senhas.js';
import { encerrarSessao } from '../servicos/sessoes.js';
import { concursoAtivo } from '../servicos/usuario.js';
import { iniciarSessao } from './auth.js';

const { usuarios } = schema;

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
      const msg = MENSAGENS_CADASTRO.contaExistente;
      return falha('conta_existente', msg, { email: msg, cpf: msg });
    };
    const [existente] = await db
      .select({ id: usuarios.id })
      .from(usuarios)
      .where(and(eq(usuarios.marca, 'apostila'), or(eq(usuarios.email, corpo.email), eq(usuarios.cpf, corpo.cpf))))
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
          cpf: corpo.cpf,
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

  r.rota('apostilaSair', async ({ usuario, deps, reply }) => {
    await encerrarSessao(deps.db, usuario.sessaoId);
    limparCookieSessao(reply, deps.config, NOME_COOKIE_APOSTILA);
    return { ok: true as const };
  });

  r.rota('apostilaMe', async ({ usuario, deps }) => apostilaMe(deps.db, usuario));

  r.rota('apostilaMeAtualizar', async ({ usuario, corpo, deps }) =>
    apostilaMe(deps.db, await trocarCargoApostila(deps.db, usuario, corpo.cargoId)),
  );

  r.rota('apostilaCargos', async ({ deps }) => ({ cargos: await cargosDaApostila(deps.db) }));

  r.rota('apostilaPix', async ({ usuario, deps, agora }) => gerarPixApostilas(deps, usuario, agora, 'apostila_online'));

  r.rota('apostilaStatus', async ({ usuario, deps, agora }) => statusApostilas(deps, usuario, agora, 'apostila_online'));

  r.rota('apostilaAmostra', async ({ deps }) => semMarcaFuse(await amostraDaApostila(deps.db)));

  r.rota('apostilaAmostraResponder', async ({ corpo, deps }) => semMarcaFuse(await responderAmostra(deps.db, corpo.questaoId, corpo.letra)));

  r.rota('apostilaMaterias', async ({ usuario, deps }) => semMarcaFuse(await materiasDaApostila(deps.db, usuario)));

  r.rota('apostilaMateria', async ({ usuario, params, deps }) => semMarcaFuse(await materiaDaApostila(deps.db, usuario, params.id)));

  r.rota('apostilaResponder', async ({ usuario, corpo, deps, agora }) =>
    semMarcaFuse(await responderApostila(deps.db, usuario, corpo.questaoId, corpo.letra, agora)),
  );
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
