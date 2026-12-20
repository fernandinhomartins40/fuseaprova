/**
 * API de teste do E2E: a API real (`criarApp`) sobre um banco PGlite NOVO em memória
 * (migrações + seed com as autorais publicadas, SEED_DEV_PUBLICAR), Asaas falso (sem rede),
 * e-mail em memória, relógio controlável e sorteio com semente.
 *
 *   pnpm --filter @fuse/e2e servidor      (o Playwright sobe sozinho; veja playwright.config.ts)
 *
 * Rotas de controle só deste servidor, fora de /api (o proxy do Vite não as expõe):
 *   GET  /__e2e/agora                         → { agora }
 *   POST /__e2e/relogio { definir?, avancarMs? }
 *   POST /__e2e/semente { semente }           → reinicia o sorteio (rng)
 *   GET  /__e2e/pagamento?email=              → { pedidoId, paymentId } do último pedido
 *   GET  /__e2e/gabarito?enunciado=           → { id, gabarito } da questão com esse enunciado
 *   POST /__e2e/admin { email, senha, nome }  → cria um admin (como a CLI admin:criar)
 *   GET  /__e2e/emails                        → assuntos e destinatários enviados
 *   POST /__e2e/vidas { email, vidas }         → ajusta as vidas (cenário "sem vidas")
 *   POST /__e2e/superadmin { email, senha, nome } → cria um superadmin sem 2FA (D13)
 *   POST /__e2e/prova { dataProva, intensivoLigado? } → data da prova do concurso ativo (Intensivão)
 *   POST /__e2e/totp { segredo }              → código TOTP do instante do relógio da API
 * O pagamento é confirmado pelo webhook REAL (POST /api/webhooks/asaas) com o token de teste.
 */
import { desc, eq } from 'drizzle-orm';
import {
  configTeste,
  criarApp,
  criarAsaasFalso,
  criarMailerMemoria,
  gerarCodigoTotp,
  gerarHashSenha,
} from '@fuse/api';
import { schema } from '@fuse/db';
import { criarBancoTeste } from '@fuse/db/teste';
import { criarRng } from '@fuse/shared';

process.env.TZ = 'America/Sao_Paulo';

const PORTA = Number(process.env.E2E_API_PORTA ?? 3100);
const INICIO = process.env.E2E_INICIO ?? '2026-10-20T09:00:00-03:00';
export const TOKEN_WEBHOOK_E2E = 'token-webhook-e2e';

/** Relógio que anda junto com o tempo real a partir de um instante definido pelo teste. */
let base = new Date(INICIO).getTime();
let referenciaReal = Date.now();
const relogio = {
  agora: () => new Date(base + (Date.now() - referenciaReal)),
  definir(d: Date | string) {
    base = new Date(d).getTime();
    referenciaReal = Date.now();
  },
  avancar(ms: number) {
    base += ms;
  },
};

const banco = await criarBancoTeste({ seed: { publicarAutorais: true } });
const asaas = criarAsaasFalso({ relogio: relogio.agora });
const mailer = criarMailerMemoria();
const config = configTeste({
  appUrl: process.env.E2E_APP_URL ?? 'http://localhost:4173',
  cookieSeguro: false,
  asaas: {
    apiKey: 'chave-e2e',
    baseUrl: 'http://asaas.invalido/v3',
    webhookToken: TOKEN_WEBHOOK_E2E,
  },
});
const app = await criarApp({
  db: banco.db,
  config,
  asaas,
  mailer,
  relogio,
  rng: criarRng('e2e'),
  rateLimit: false,
  logger: { level: process.env.E2E_LOG ?? 'warn' },
});

const db = banco.db;

/**
 * O navegador vence o cookie pela data REAL, e a API calcula o `Expires` pelo relógio simulado. Com a
 * data simulada mais de 60 dias atrás (DIAS_SESSAO), a sessão já nascia vencida e tudo dava 401. Aqui o
 * `Expires` mantém a mesma duração, contada da data real; cookie apagado (no passado) segue no passado.
 */
const comValidadeReal = (cookie: string): string =>
  cookie.replace(/(;\s*Expires=)([^;]+)/i, (_, chave: string, data: string) => {
    const restante = new Date(data).getTime() - relogio.agora().getTime();
    return chave + new Date(Date.now() + restante).toUTCString();
  });

app.server.prependListener('request', (_req, res) => {
  const original = res.writeHead.bind(res) as (status: number, ...resto: unknown[]) => typeof res;
  res.writeHead = ((status: number, ...resto: unknown[]) => {
    const cabecalhos = resto.at(-1) as Record<string, unknown> | undefined;
    const cookie = cabecalhos?.['set-cookie'];
    if (cabecalhos && cookie) {
      cabecalhos['set-cookie'] = Array.isArray(cookie)
        ? cookie.map((c) => comValidadeReal(String(c)))
        : comValidadeReal(String(cookie));
    }
    return original(status, ...resto);
  }) as typeof res.writeHead;
});

app.get('/__e2e/agora', async () => ({ agora: relogio.agora().toISOString() }));

app.post<{ Body: { definir?: string; avancarMs?: number } }>('/__e2e/relogio', async (req) => {
  const b = req.body ?? {};
  if (b.definir) relogio.definir(b.definir);
  if (b.avancarMs) relogio.avancar(b.avancarMs);
  return { agora: relogio.agora().toISOString() };
});

app.post<{ Body: { semente: string } }>('/__e2e/semente', async (req) => {
  app.deps.rng = criarRng(req.body?.semente ?? 'e2e');
  return { ok: true };
});

app.get<{ Querystring: { email: string } }>('/__e2e/pagamento', async (req, reply) => {
  const [u] = await db
    .select()
    .from(schema.usuarios)
    .where(eq(schema.usuarios.email, req.query.email));
  if (!u) return reply.status(404).send({ erro: 'usuário não encontrado' });
  const [p] = await db
    .select()
    .from(schema.pedidos)
    .where(eq(schema.pedidos.usuarioId, u.id))
    .orderBy(desc(schema.pedidos.criadoEm))
    .limit(1);
  if (!p) return reply.status(404).send({ erro: 'pedido não encontrado' });
  return { pedidoId: p.id, paymentId: p.asaasPaymentId, status: p.status };
});

app.get<{ Querystring: { enunciado: string } }>('/__e2e/gabarito', async (req, reply) => {
  const qs = await db
    .select({
      id: schema.questoes.id,
      gabarito: schema.questoes.gabarito,
      explicacao: schema.questoes.explicacao,
    })
    .from(schema.questoes)
    .where(eq(schema.questoes.enunciado, req.query.enunciado));
  if (qs.length !== 1) return reply.status(404).send({ erro: `encontradas ${qs.length} questões` });
  return qs[0];
});

app.post<{ Body: { email: string; senha: string; nome: string } }>('/__e2e/admin', async (req) => {
  const { email, senha, nome } = req.body;
  await db
    .insert(schema.usuarios)
    .values({ nome, email, senhaHash: await gerarHashSenha(senha), papel: 'admin', acesso: true })
    .onConflictDoNothing();
  return { ok: true };
});

app.post<{ Body: { email: string; senha: string; nome: string } }>('/__e2e/superadmin', async (req) => {
  const { email, senha, nome } = req.body;
  await db
    .insert(schema.usuarios)
    .values({ nome, email, senhaHash: await gerarHashSenha(senha), papel: 'superadmin', acesso: true })
    .onConflictDoNothing();
  return { ok: true };
});

app.post<{ Body: { segredo: string } }>('/__e2e/totp', async (req) => ({
  codigo: gerarCodigoTotp(req.body.segredo.replace(/\s+/g, ''), relogio.agora()),
}));

app.post<{ Body: { email: string; vidas: number } }>('/__e2e/vidas', async (req) => {
  await db
    .update(schema.usuarios)
    .set({ vidas: req.body.vidas, vidasAtualizadoEm: relogio.agora() })
    .where(eq(schema.usuarios.email, req.body.email));
  return { ok: true };
});

app.post<{ Body: { dataProva: string | null; intensivoLigado?: boolean } }>('/__e2e/prova', async (req) => {
  await db
    .update(schema.concursos)
    .set({ dataProva: req.body.dataProva, intensivoLigado: req.body.intensivoLigado ?? true })
    .where(eq(schema.concursos.ativo, true));
  return { ok: true };
});

app.get('/__e2e/emails', async () =>
  mailer.enviados.map((m) => ({ para: m.para, assunto: m.assunto })),
);

const encerrar = async () => {
  await app.close();
  await banco.fechar();
  process.exit(0);
};
process.on('SIGTERM', () => void encerrar());
process.on('SIGINT', () => void encerrar());

await app.listen({ host: '127.0.0.1', port: PORTA });
console.info(`API E2E em http://127.0.0.1:${PORTA} (relógio: ${relogio.agora().toISOString()})`);
