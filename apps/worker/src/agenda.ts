/**
 * Agendamento dos jobs (PRD 8.7 + D13), separado das funções para que elas sejam testáveis.
 * Todos os horários em America/Sao_Paulo. Os horários vêm de `JOBS_WORKER` (@fuse/shared),
 * a mesma lista que o painel /super/sistema mostra. Cada execução fica em `jobs_execucoes`.
 */
import { lt } from 'drizzle-orm';
import { recalcularIncidencia, resolverIaRadar, schema, sincronizarFontesRadar, type BancoDados } from '@fuse/db';
import { JOBS_WORKER, LIMITES_SISTEMA, type NomeJobWorker } from '@fuse/shared/api';
import {
  enviarComunicacoes,
  registrarSinal,
  temComunicacaoNaFila,
  verificarAlertas,
  enviarEmailsVolta,
  enviarLembretes,
  enviarPushIntensivo,
  executarBackup,
  expirarPix,
  fecharLiga,
  semanaAFechar,
  limparSessoes,
  limpezaLegal,
  resetarVidas,
  verificarOfensivas,
  criarExtratorFusai,
  executarRadar,
  lerArquivoFontesRadar,
  type BuscarPaginaRadar,
  type ConfigIaRadar,
  type EnviadorEmail,
  type ExtratorRadar,
  type EnviadorPush,
} from './jobs/index.js';
import { executarRegistrado, type Log } from './util.js';

export const FUSO = 'America/Sao_Paulo';
/** Execuções guardadas por 30 dias (a fila de comunicação roda a cada minuto). */
const DIAS_EXECUCOES = 30;

export interface DependenciasWorker {
  db: BancoDados;
  push: EnviadorPush | null;
  log: Log;
  agora?: () => Date;
  backupScript?: string | undefined;
  /** D13: e-mail da comunicação (null sem SMTP). */
  email?: EnviadorEmail | null;
  appUrl?: string;
  /** S-09: pasta dos backups (ULTIMO_BACKUP) e dos arquivos (disco), para os alertas. */
  backupDir?: string | undefined;
  arquivosDir?: string | undefined;
  /** Versão da imagem do worker (APP_VERSION), mostrada no /super/sistema. */
  versao?: string | null;
  /** D61/D62: radar de concursos (null/ausente: o job registra que está desligado). */
  radar?: {
    buscar: BuscarPaginaRadar;
    /** SESSION_SECRET: decifra a chave da IA salva no painel (D62). */
    segredoSessao: string;
    /** FUSAI_* do .env: a chave usada quando o painel não tem uma. */
    ambienteIa?: { fusaiApiKey?: string | undefined; fusaiBaseUrl?: string | undefined; fusaiModelo?: string | undefined };
    /** Nos testes, uma IA falsa. Padrão: a Fusai (formato OpenAI). */
    criarExtrator?: (cfg: ConfigIaRadar) => ExtratorRadar;
    /** RADAR_FONTES_ARQUIVO: o fontes.json do acervo, carregado a cada rodada. */
    arquivoFontes?: string | undefined;
    maxExtracoes?: number | undefined;
  } | null;
}

export interface DefinicaoJob {
  nome: string;
  /** Expressão cron (minuto hora dia mês dia-da-semana), no fuso de São Paulo. */
  cron: string;
  executar: () => Promise<unknown>;
}

const CRON = Object.fromEntries(JOBS_WORKER.map((j) => [j.nome, j.cron])) as Record<NomeJobWorker, string>;

export function definirJobs(d: DependenciasWorker): DefinicaoJob[] {
  const agora = d.agora ?? (() => new Date());
  const job = (nome: NomeJobWorker, fn: () => Promise<unknown>): DefinicaoJob => ({
    nome,
    cron: CRON[nome],
    executar: () => executarRegistrado(d.db, nome, fn, d.log, agora),
  });
  return [
    job('fechar-liga', () => fecharLiga(d.db, agora(), semanaAFechar(agora()))),
    job('resetar-vidas', () => resetarVidas(d.db, agora())),
    job('verificar-ofensivas', () => verificarOfensivas(d.db, agora())),
    job('enviar-lembretes', async () =>
      d.push ? enviarLembretes(d.db, d.push, agora(), d.log) : { desligado: 'VAPID não configurado' },
    ),
    job('expirar-pix', () => expirarPix(d.db, agora())),
    job('limpar-sessoes', async () => {
      const r = await limparSessoes(d.db, agora());
      const limite = new Date(agora().getTime() - DIAS_EXECUCOES * 86_400_000);
      const ex = await d.db.delete(schema.jobsExecucoes).where(lt(schema.jobsExecucoes.iniciadoEm, limite)).returning({ id: schema.jobsExecucoes.id });
      // Lote 2: 5xx guardados por LIMITES_SISTEMA.retencaoErrosDias e baldes de limite vencidos.
      const corteErros = new Date(agora().getTime() - LIMITES_SISTEMA.retencaoErrosDias * 86_400_000);
      const er = await d.db.delete(schema.errosApi).where(lt(schema.errosApi.criadoEm, corteErros)).returning({ id: schema.errosApi.id });
      const li = await d.db.delete(schema.limitesContagem).where(lt(schema.limitesContagem.janelaFim, agora())).returning({ c: schema.limitesContagem.chave });
      // D26: prazos legais de guarda (registros de acesso, auditoria e eventos do Asaas).
      const legal = await limpezaLegal(d.db, agora());
      return { ...r, execucoes: ex.length, errosApi: er.length, limites: li.length, ...legal };
    }),
    job('backup', () => executarBackup(d.backupScript, d.log)),
    {
      // S-26: o sinal de vida vai a cada minuto (o painel detecta o worker parado), mas a execução
      // só é registrada em jobs_execucoes quando há comunicação na fila (antes: 76% da tabela).
      nome: 'enviar-comunicacoes',
      cron: CRON['enviar-comunicacoes'],
      executar: async () => {
        try {
          await registrarSinal(d.db, agora(), d.versao ?? null);
        } catch (e) {
          d.log.warn({ erro: (e as Error).message }, 'não foi possível gravar o sinal do worker');
        }
        if (!(await temComunicacaoNaFila(d.db))) return null;
        return executarRegistrado(
          d.db,
          'enviar-comunicacoes',
          () => enviarComunicacoes(d.db, { email: d.email ?? null, push: d.push, appUrl: d.appUrl ?? 'http://localhost:5173', log: d.log }, agora()),
          d.log,
          agora,
        );
      },
    },
    job('intensivo-manha', async () =>
      d.push ? enviarPushIntensivo(d.db, d.push, 'manha', agora(), d.log) : { desligado: 'VAPID não configurado' },
    ),
    job('intensivo-noite', async () =>
      d.push ? enviarPushIntensivo(d.db, d.push, 'noite', agora(), d.log) : { desligado: 'VAPID não configurado' },
    ),
    job('email-volta', () =>
      enviarEmailsVolta(d.db, { email: d.email ?? null, appUrl: d.appUrl ?? 'http://localhost:5173', log: d.log }, agora()),
    ),
    job('alertas', () =>
      verificarAlertas(
        d.db,
        { email: d.email ?? null, appUrl: d.appUrl ?? 'http://localhost:5173', backupDir: d.backupDir, arquivosDir: d.arquivosDir, log: d.log },
        agora(),
      ),
    ),
    job('radar', async () => {
      const rd = d.radar;
      if (!rd) return { desligado: 'radar não configurado' };
      const fontes = rd.arquivoFontes
        ? await sincronizarFontesRadar(d.db, await lerArquivoFontesRadar(rd.arquivoFontes), agora())
        : null;
      const ia = await resolverIaRadar(d.db, { segredoSessao: rd.segredoSessao, ...rd.ambienteIa });
      const criar = rd.criarExtrator ?? ((c: ConfigIaRadar) => criarExtratorFusai(c, fetch, d.log));
      const extrair = ia.apiKey ? criar({ apiKey: ia.apiKey, baseUrl: ia.baseUrl, modelo: ia.modelo }) : null;
      const r = await executarRadar(
        d.db,
        { buscar: rd.buscar, extrair, maxExtracoes: rd.maxExtracoes, teto: ia, log: d.log },
        agora(),
      );
      return { ...r, origemIa: ia.origem, arquivoFontes: fontes };
    }),
    job('incidencia', () => recalcularIncidencia(d.db)),
  ];
}
