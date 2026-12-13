/**
 * Worker do Fuse Aprova: jobs agendados com node-cron no fuso America/Sao_Paulo.
 *   node dist/index.js            # agenda e fica rodando
 *   node dist/index.js <job>      # roda um job uma vez (ex.: fechar-liga) e sai
 */
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import cron from 'node-cron';
import { conectar, migrar } from '@fuse/db';
import { definirJobs, FUSO } from './agenda.js';
import { URL_VELOMAIL_PADRAO } from '@fuse/shared';
import { ClienteHttp, INTERVALO_MINIMO_MS, userAgentPadrao } from '@fuse/crawler';
import { criarEnviadorSmtp, criarEnviadorVelomailWorker, criarEnviadorWebPush } from './jobs/index.js';
import { logConsole } from './util.js';

const env = fileURLToPath(new URL('../../../.env', import.meta.url));
if (existsSync(env)) process.loadEnvFile(env);
process.env.TZ ??= FUSO;

const conexao = conectar(process.env.DATABASE_URL, { max: 3 });
if (conexao.tipo === 'pglite') await migrar(conexao);
const { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT } = process.env;
const push =
  VAPID_PUBLIC_KEY && VAPID_PRIVATE_KEY
    ? criarEnviadorWebPush({ publica: VAPID_PUBLIC_KEY, privada: VAPID_PRIVATE_KEY, assunto: VAPID_SUBJECT || 'mailto:contato@localhost' })
    : null;
if (!push) logConsole.warn({}, 'VAPID não configurado: lembretes desligados');
// D13: e-mail da comunicação do superadmin (o mesmo do .env da API: Velomail, D37, ou SMTP).
const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, VELOMAIL_API_KEY, VELOMAIL_URL } = process.env;
const email = VELOMAIL_API_KEY
  ? criarEnviadorVelomailWorker({
      apiKey: VELOMAIL_API_KEY,
      url: VELOMAIL_URL || URL_VELOMAIL_PADRAO,
      remetente: SMTP_FROM || 'Fuse Aprova <nao-responda@localhost>',
    })
  : SMTP_HOST
  ? criarEnviadorSmtp({
      host: SMTP_HOST,
      porta: Number(SMTP_PORT) || 587,
      usuario: SMTP_USER ?? '',
      senha: SMTP_PASS ?? '',
      remetente: SMTP_FROM || 'Fuse Aprova <nao-responda@localhost>',
    })
  : null;

// D61: radar de concursos. Busca com o cliente do coletor (UA identificado, robots.txt, 2 s por host).
const clienteRadar = new ClienteHttp({
  userAgent: process.env.CRAWLER_USER_AGENT?.trim() || userAgentPadrao(process.env),
  intervaloMs: Math.max(INTERVALO_MINIMO_MS, Number(process.env.CRAWLER_INTERVALO_MS) || INTERVALO_MINIMO_MS),
  timeoutMs: 30_000,
  maxBytes: 5 * 1024 * 1024,
});
const radar = {
  buscar: async (url: string) => {
    const r = await clienteRadar.obterTexto(url);
    return { url: r.url, corpo: r.corpo };
  },
  // O mesmo padrão da API (config.ts) em desenvolvimento; em produção os dois leem o SESSION_SECRET do .env.
  segredoSessao: process.env.SESSION_SECRET || 'segredo-de-desenvolvimento-nao-use-em-producao',
  ambienteIa: {
    fusaiApiKey: process.env.FUSAI_API_KEY || undefined,
    fusaiBaseUrl: process.env.FUSAI_BASE_URL || undefined,
    fusaiModelo: process.env.FUSAI_MODELO || undefined,
  },
  arquivoFontes: process.env.RADAR_FONTES_ARQUIVO?.trim() || undefined,
  maxExtracoes: Number(process.env.RADAR_MAX_EXTRACOES) || undefined,
};

const jobs = definirJobs({
  db: conexao.db,
  push,
  log: logConsole,
  backupScript: process.env.BACKUP_SCRIPT ?? '/app/infra/backup/backup.sh',
  email,
  appUrl: (process.env.APP_URL ?? 'http://localhost:5173').replace(/\/+$/, ''),
  backupDir: process.env.BACKUP_DIR,
  arquivosDir: process.env.ARQUIVOS_DIR,
  versao: process.env.APP_VERSION || process.env.DEPLOY_COMMIT || null,
  radar,
});

const unico = process.argv[2];
if (unico) {
  const j = jobs.find((x) => x.nome === unico);
  if (!j) {
    console.error(`Job desconhecido: ${unico}. Jobs: ${jobs.map((x) => x.nome).join(', ')}`);
    process.exitCode = 1;
  } else await j.executar();
  await conexao.fechar();
} else {
  const tarefas = jobs.map((j) => cron.schedule(j.cron, () => void j.executar(), { timezone: FUSO, name: j.nome }));
  logConsole.info({ jobs: jobs.map((j) => `${j.nome} (${j.cron})`) }, 'worker iniciado');
  const encerrar = async () => {
    for (const t of tarefas) await t.stop();
    await conexao.fechar();
    process.exit(0);
  };
  process.on('SIGTERM', () => void encerrar());
  process.on('SIGINT', () => void encerrar());
}
