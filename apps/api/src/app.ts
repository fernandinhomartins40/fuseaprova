/**
 * @fuse/api — `criarApp(opcoes)` monta o Fastify com dependências injetáveis
 * (banco, cliente Asaas, mailer, relógio), para produção, testes e E2E.
 *
 *   const app = await criarApp({ db, asaas: criarAsaasFalso(), mailer: criarMailerMemoria(), relogio });
 *   await app.inject({ method: 'GET', url: '/api/saude' });
 */
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import cookie from '@fastify/cookie';
import helmet from '@fastify/helmet';
import multipart from '@fastify/multipart';
import rateLimit from '@fastify/rate-limit';
import Fastify, { type FastifyInstance, type FastifyServerOptions } from 'fastify';
import { sql } from 'drizzle-orm';
import type { BancoDados } from '@fuse/db';
import { podeEstudar, podeGerirConteudo, rngPadrao, temAcessoAoEstudo, type Rng } from '@fuse/shared';
import {
  arquivoApostila,
  HEADER_SEGUNDO_PLANO,
  NOME_COOKIE_APOSTILA,
  PREFIXO_API,
  NOME_COOKIE_SESSAO,
  nomeDownloadApostila,
  SlugVideoaula,
  VOLUMES_APOSTILA,
  erroApi,
  instalarMensagensPtBr,
} from '@fuse/shared/api';
import { lerConfig, type Config } from './config.js';
import { relogioSistema, type Deps, type Relogio, type UsuarioSessao } from './contexto.js';
import { definirCookieSessao } from './http/cookies.js';
import { ErroHttp } from './http/erros.js';
import { ehErroDeBanco, instalarOperacao } from './http/operacao.js';
import {
  conferirRegistro,
  criarRegistrador,
  exigirConteudo,
  exigirSuperadmin,
} from './http/registrar.js';
import { criarClienteAsaasHttp, type ClienteAsaas } from './integracoes/asaas.js';
import { criarMailerPadrao, type Mailer, type MensagemEmail } from './integracoes/email.js';
import { rotasAdminConteudo } from './rotas/admin/conteudo.js';
import { rotasAdminGestao } from './rotas/admin/gestao.js';
import { rotasAuth } from './rotas/auth.js';
import { rotasConteudo } from './rotas/conteudo.js';
import { rotasAnotacoes } from './rotas/anotacoes.js';
import { rotasApostilas } from './rotas/apostilas.js';
import { rotasApostilaOnline } from './rotas/apostila.js';
import { rotasApostilaPainel } from './rotas/apostilaPainel.js';
import { rotasEdital } from './rotas/edital.js';
import { RE_BRASAO } from './servicos/vitrine.js';
import { rotasPublico } from './rotas/publico.js';
import { rotasRedacao } from './rotas/redacao.js';
import { rotasLembretes } from './rotas/lembretes.js';
import { rotasEstudo } from './rotas/estudo.js';
import { rotasMe } from './rotas/me.js';
import { rotasOffline } from './rotas/offline.js';
import { rotasPagamento } from './rotas/pagamento.js';
import { rotasSimulados } from './rotas/simulados.js';
import { rotasIntensivo } from './rotas/intensivo.js';
import { rotasSocial } from './rotas/social.js';
import { rotasSuper } from './rotas/super/index.js';
import { registrarDownload } from './servicos/apostilas.js';
import { carregarSessao } from './servicos/sessoes.js';
import { carregarChaveIa } from './servicos/chavesIa.js';
import { registrarFuseAdmin } from './http/fuseAdmin.js';
import { registrarMcp } from './http/mcp.js';

declare module 'fastify' {
  interface FastifyRequest {
    usuario: UsuarioSessao | null;
  }
  interface FastifyInstance {
    deps: Deps;
  }
}

export interface OpcoesApp {
  db: BancoDados;
  config?: Config;
  asaas?: ClienteAsaas;
  mailer?: Mailer;
  relogio?: Relogio;
  rng?: Rng;
  /** Rate limit do PRD 8.2 (padrão: ligado). Os testes de integração desligam. */
  rateLimit?: boolean;
  logger?: FastifyServerOptions['logger'];
}

/** Logs sem senha, token, cookie, CPF ou payload Pix (PRD 8.8). */
export function opcoesLogger(nivel: string): FastifyServerOptions['logger'] {
  return {
    level: nivel,
    redact: {
      paths: [
        'req.headers.cookie',
        'req.headers.authorization',
        'req.headers["asaas-access-token"]',
        'res.headers["set-cookie"]',
        '*.senha',
        '*.token',
        '*.cpf',
        '*.pixPayload',
        '*.payload',
      ],
      censor: '[oculto]',
    },
  };
}

export async function criarApp(opcoes: OpcoesApp): Promise<FastifyInstance> {
  const config = opcoes.config ?? lerConfig();
  // Mensagens padrão do Zod em português (as próprias dos schemas continuam valendo).
  instalarMensagensPtBr();
  const app = Fastify({
    trustProxy: true,
    bodyLimit: 2 * 1024 * 1024,
    logger: opcoes.logger ?? opcoesLogger(config.nivelLog),
    disableRequestLogging: config.ambiente === 'test',
  });

  const tarefas = new Set<Promise<unknown>>();
  const deps: Deps = {
    db: opcoes.db,
    config,
    asaas:
      opcoes.asaas ??
      criarClienteAsaasHttp({ baseUrl: config.asaas.baseUrl, apiKey: config.asaas.apiKey }),
    mailer: opcoes.mailer ?? criarMailerPadrao(config),
    relogio: opcoes.relogio ?? relogioSistema,
    rng: opcoes.rng ?? rngPadrao,
    log: app.log,
    enviarEmail(m: MensagemEmail) {
      const p = deps.mailer
        .enviar(m)
        .catch((e: Error) =>
          app.log.error({ assunto: m.assunto, erro: e.message }, 'falha ao enviar e-mail'),
        )
        .finally(() => tarefas.delete(p));
      tarefas.add(p);
    },
    async aguardarTarefas() {
      while (tarefas.size) await Promise.all([...tarefas]);
    },
  };
  app.decorate('deps', deps);
  app.decorateRequest('usuario', null);

  await app.register(helmet, {
    // A API só responde JSON (e imagens de upload); a CSP da PWA fica no Caddy.
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'none'"],
        imgSrc: ["'self'", 'data:'],
        frameAncestors: ["'none'"],
      },
    },
    crossOriginResourcePolicy: { policy: 'same-origin' },
  });
  await app.register(cookie);
  await app.register(rateLimit, {
    global: false,
    hook: 'preHandler',
    errorResponseBuilder: () => ({ statusCode: 429, ...erroApi('limite_requisicoes') }),
  });
  await app.register(multipart, { limits: { fileSize: 2 * 1024 * 1024, files: 1 } });

  // Corpo JSON vazio é aceito (POST sem corpo com Content-Type: application/json).
  app.removeContentTypeParser('application/json');
  app.addContentTypeParser('application/json', { parseAs: 'string' }, (_req, corpo, feito) => {
    const texto = String(corpo ?? '');
    if (!texto.trim()) return feito(null, undefined);
    try {
      feito(null, JSON.parse(texto));
    } catch {
      feito(new ErroHttp('validacao', 'O corpo da requisição não é um JSON válido.'), undefined);
    }
  });
  // O HTTP nativo do app (CapacitorHttp no Android) manda POST sem corpo com
  // Content-Type: application/x-www-form-urlencoded. Vazio vale como "sem corpo";
  // com conteúdo continua 415, porque a API só fala JSON.
  app.addContentTypeParser(
    'application/x-www-form-urlencoded',
    { parseAs: 'string' },
    (_req, corpo, feito) => {
      if (!String(corpo ?? '').trim()) return feito(null, undefined);
      const erro = new Error('Content-Type não suportado.') as Error & { statusCode: number };
      erro.statusCode = 415;
      feito(erro, undefined);
    },
  );

  // Sessão: carrega o usuário pelo cookie em toda requisição e renova o prazo.
  // S-15: requisição automática (x-fuse-segundo-plano: 1) não renova a sessão.
  // S-09: banco fora do ar responde 503 banco_indisponivel, não um 500 genérico.
  app.addHook('onRequest', async (req, reply) => {
    // 2ª marca: as rotas /apostila/* leem só o cookie da apostila, e as demais só o do Fuse Aprova.
    const nomeCookie = req.url.startsWith(`${PREFIXO_API}/apostila/`) ? NOME_COOKIE_APOSTILA : NOME_COOKIE_SESSAO;
    const token = req.cookies[nomeCookie];
    if (!token) {
      // MCP: a IA manda a chave no Authorization, sem cookie (o registrador confere o grupo da rota).
      const auth = req.headers.authorization;
      if (auth?.startsWith('Bearer ')) {
        try {
          req.usuario = await carregarChaveIa(deps.db, auth.slice(7).trim(), deps.relogio.agora());
        } catch (e) {
          if (ehErroDeBanco(e)) throw new ErroHttp('banco_indisponivel');
          throw e;
        }
      }
      return;
    }
    const segundoPlano = req.headers[HEADER_SEGUNDO_PLANO] === '1';
    let s;
    try {
      s = await carregarSessao(deps.db, config.segredoSessao, token, deps.relogio.agora(), {
        segundoPlano,
      });
    } catch (e) {
      if (ehErroDeBanco(e)) throw new ErroHttp('banco_indisponivel');
      throw e;
    }
    if (!s) return;
    req.usuario = s.usuario;
    if (s.renovada) definirCookieSessao(reply, config, token, s.expiraEm, nomeCookie);
  });

  app.setErrorHandler((erro, req, reply) => {
    if (erro instanceof ErroHttp) return reply.status(erro.status).send(erro.corpo());
    const e = erro as { statusCode?: number; code?: string; message: string };
    if (e.statusCode === 429) return reply.status(429).send(erroApi('limite_requisicoes'));
    if (e.code === 'FST_REQ_FILE_TOO_LARGE')
      return reply.status(400).send(erroApi('validacao', 'A imagem pode ter no máximo 2 MB.'));
    if (e.statusCode && e.statusCode >= 400 && e.statusCode < 500) {
      return reply.status(e.statusCode).send(erroApi('validacao', 'Requisição inválida.'));
    }
    if (ehErroDeBanco(erro)) {
      req.log.error({ err: erro }, 'banco indisponível');
      return reply.status(503).send(erroApi('banco_indisponivel'));
    }
    req.log.error({ err: erro }, 'erro interno');
    return reply.status(500).send(erroApi('interno'));
  });
  app.setNotFoundHandler((_req, reply) => reply.status(404).send(erroApi('nao_encontrado')));

  /* ---------------------------------------------- rotas fora do registro */
  app.get('/api/saude', async (_req, reply) => {
    try {
      await deps.db.execute(sql`select 1`);
      return { ok: true, banco: 'ok' };
    } catch {
      return reply.status(503).send({ ok: false, banco: 'indisponivel' });
    }
  });

  // Imagens dos enunciados (upload do admin). D24/D51: para o aluno (com acesso ou na amostra) e para a equipe de
  // conteúdo (admin, ou superadmin com 2FA), que precisa vê-las na curadoria.
  app.get<{ Params: { nome: string } }>('/api/arquivos/uploads/:nome', async (req, reply) => {
    const u = req.usuario;
    if (!u) throw new ErroHttp('nao_autenticado');
    if (podeGerirConteudo(u.papel)) exigirConteudo(u);
    else if (!podeEstudar(u.papel)) throw new ErroHttp('proibido');
    const nome = req.params.nome;
    if (!/^[0-9a-f-]{36}\.(png|jpg|webp|gif)$/.test(nome)) throw new ErroHttp('nao_encontrado');
    try {
      const dados = await readFile(join(config.arquivosDir, 'uploads', nome));
      const tipo = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif' }[
        nome.split('.').pop()!
      ]!;
      return reply.header('Cache-Control', 'private, max-age=86400').type(tipo).send(dados);
    } catch {
      throw new ErroHttp('nao_encontrado');
    }
  });

  // D77: brasão do município, público (vitrine, página do concurso e faixa do concurso).
  app.get<{ Params: { nome: string } }>('/api/publico/brasoes/:nome', async (req, reply) => {
    const nome = req.params.nome;
    if (!RE_BRASAO.test(nome)) throw new ErroHttp('nao_encontrado');
    try {
      const dados = await readFile(join(config.arquivosDir, 'brasoes', nome));
      const tipo = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml' }[
        nome.split('.').pop()!
      ]!;
      return reply
        .header('Cache-Control', 'public, max-age=86400')
        // SVG aberto direto no navegador não roda script.
        .header('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; sandbox")
        .type(tipo)
        .send(dados);
    } catch {
      throw new ErroHttp('nao_encontrado');
    }
  });

  // D41: videoaulas dos temas, com a mesma guarda das imagens. Aceita Range: o <video> do navegador
  // pede o arquivo em pedaços para começar logo e para o aluno avançar ou voltar.
  app.get<{ Params: { slug: string } }>('/api/videoaulas/:slug', async (req, reply) => {
    const u = req.usuario;
    if (!u) throw new ErroHttp('nao_autenticado');
    if (podeGerirConteudo(u.papel)) exigirConteudo(u);
    else if (!podeEstudar(u.papel)) throw new ErroHttp('proibido');
    // D51: a amostra grátis não inclui as videoaulas.
    else if (!temAcessoAoEstudo(u, deps.relogio.agora())) throw new ErroHttp('sem_acesso');
    const slug = req.params.slug;
    if (!SlugVideoaula.safeParse(slug).success) throw new ErroHttp('nao_encontrado');
    const caminho = join(config.arquivosDir, 'videoaulas', `${slug}.mp4`);
    let tamanho: number;
    try {
      tamanho = (await stat(caminho)).size;
    } catch {
      throw new ErroHttp('nao_encontrado', 'Esta videoaula ainda não está disponível.');
    }
    // Vídeo regravado ganha slug novo (-v2), então o cache longo nunca fica com a versão velha.
    reply.header('Content-Type', 'video/mp4').header('Cache-Control', 'private, max-age=2592000');
    if (config.videoaulasXAccel) return reply.header('X-Accel-Redirect', `/_videoaulas/${slug}.mp4`).send();
    reply.header('Accept-Ranges', 'bytes');
    const faixa = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '');
    if (!faixa || (faixa[1] === '' && faixa[2] === '')) {
      return reply.header('Content-Length', String(tamanho)).send(createReadStream(caminho));
    }
    // "bytes=-N" pede os N últimos bytes.
    const inicio = faixa[1] === '' ? Math.max(0, tamanho - Number(faixa[2])) : Number(faixa[1]);
    const fim = faixa[1] !== '' && faixa[2] !== '' ? Math.min(Number(faixa[2]), tamanho - 1) : tamanho - 1;
    if (inicio > fim || inicio >= tamanho) {
      return reply.status(416).header('Content-Range', `bytes */${tamanho}`).send();
    }
    return reply
      .status(206)
      .header('Content-Range', `bytes ${inicio}-${fim}/${tamanho}`)
      .header('Content-Length', String(fim - inicio + 1))
      .send(createReadStream(caminho, { start: inicio, end: fim }));
  });

  // D34: as apostilas em PDF, para o aluno que comprou. Stream (cada volume tem ~45 MB) e cada
  // download fica registrado (controle de compartilhamento), com limite diário.
  app.get<{ Params: { volume: string } }>('/api/apostilas/:volume/pdf', async (req, reply) => {
    const u = req.usuario;
    if (!u) throw new ErroHttp('nao_autenticado');
    if (!podeEstudar(u.papel)) throw new ErroHttp('proibido', 'As apostilas são baixadas pela conta de aluno.');
    const volume = Number(req.params.volume);
    if (!VOLUMES_APOSTILA.some((v) => v.volume === volume)) throw new ErroHttp('nao_encontrado', 'Volume não encontrado.');
    const caminho = join(config.arquivosDir, 'apostilas', arquivoApostila(volume));
    let tamanho: number;
    try {
      tamanho = (await stat(caminho)).size;
    } catch {
      throw new ErroHttp('nao_encontrado', 'Este volume ainda não está disponível. Tente de novo mais tarde.');
    }
    await registrarDownload(deps.db, u, volume, req.ip ?? null, deps.relogio.agora());
    const nome = nomeDownloadApostila(volume);
    const ascii = nome.normalize('NFD').replace(/[^ -~]/g, '').replace(/"/g, '');
    return reply
      .header('Content-Type', 'application/pdf')
      .header('Content-Length', String(tamanho))
      .header('Content-Disposition', `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(nome)}`)
      .header('Cache-Control', 'private, no-store')
      .send(createReadStream(caminho));
  });

  // D13: comprovantes da aprovação manual, só para o superadmin (com 2FA).
  app.get<{ Params: { nome: string } }>('/api/super/comprovantes/:nome', async (req, reply) => {
    exigirSuperadmin(req.usuario);
    const nome = req.params.nome;
    if (!/^[0-9a-f-]{36}\.(png|jpg|webp|pdf)$/.test(nome)) throw new ErroHttp('nao_encontrado');
    try {
      const dados = await readFile(join(config.arquivosDir, 'comprovantes', nome));
      const ext = nome.split('.').pop()!;
      const tipo = {
        png: 'image/png',
        jpg: 'image/jpeg',
        webp: 'image/webp',
        pdf: 'application/pdf',
      }[ext]!;
      return reply
        .header('Cache-Control', 'private, no-store')
        .header('Content-Disposition', `inline; filename="${nome}"`)
        .type(tipo)
        .send(dados);
    } catch {
      throw new ErroHttp('nao_encontrado');
    }
  });

  /* ------------------------------------------------- rotas do registro */
  // Lote 2: 5xx em erros_api (S-09) e limite persistente por usuário no /super (S-16).
  instalarOperacao(app, deps, { rateLimit: opcoes.rateLimit ?? true });
  const r = criarRegistrador(app, deps, { rateLimit: opcoes.rateLimit ?? true });
  rotasAuth(r);
  rotasMe(r);
  rotasPagamento(r);
  rotasApostilas(r);
  rotasApostilaOnline(r);
  rotasApostilaPainel(r);
  rotasEdital(r);
  rotasPublico(r);
  rotasConteudo(r);
  rotasEstudo(r);
  rotasAnotacoes(r);
  rotasRedacao(r);
  rotasLembretes(r);
  rotasOffline(r);
  rotasSimulados(r);
  rotasIntensivo(r);
  rotasSocial(r);
  rotasAdminConteudo(r);
  rotasAdminGestao(r);
  rotasSuper(r);
  conferirRegistro(r.registradas);
  registrarMcp(app, deps);
  registrarFuseAdmin(app, deps);

  app.addHook('onClose', async () => {
    await deps.aguardarTarefas();
  });
  return app;
}

export { lerConfig, configTeste, type Config } from './config.js';
export {
  criarRelogioTeste,
  relogioSistema,
  type Relogio,
  type RelogioTeste,
  type Deps,
} from './contexto.js';
export {
  criarAsaasFalso,
  criarClienteAsaasHttp,
  type AsaasFalso,
  type ClienteAsaas,
} from './integracoes/asaas.js';
export {
  criarMailerMemoria,
  criarMailerSmtp,
  type Mailer,
  type MailerMemoria,
  type MensagemEmail,
} from './integracoes/email.js';
export { entregarExpirados } from './servicos/simulado.js';
export { gerarHashSenha } from './servicos/senhas.js';
export { gerarCodigoTotp } from './servicos/totp.js';
