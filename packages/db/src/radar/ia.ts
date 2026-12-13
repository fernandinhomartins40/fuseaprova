/**
 * IA do radar de concursos (D62): a chave salva no painel (criptografada com o SESSION_SECRET,
 * AES-256-GCM), o modelo, o teto de gasto por mês e o uso do mês. Lida pela API (painel) e
 * pelo worker (job do radar), que por isso precisam do mesmo SESSION_SECRET no `.env`.
 */
import { createCipheriv, createDecipheriv, hkdfSync, randomBytes } from 'node:crypto';
import { eq, sql } from 'drizzle-orm';
import { custoIaCentavos, IA_RADAR_PADRAO } from '@fuse/shared';
import type { BancoDados, Transacao } from '../cliente.js';
import { configuracoes, estadoSistema } from '../schema/index.js';

type Db = BancoDados | Transacao;

export const CHAVE_CONFIG_IA_RADAR = 'radar_ia';

/** O que fica em `configuracoes` (a chave só cifrada). */
export interface ConfigIaRadarGravada {
  apiKeyCifrada: string | null;
  /** Últimos 4 caracteres, para o painel mostrar sem decifrar. */
  chaveFinal: string | null;
  baseUrl: string;
  modelo: string;
  tetoMensalCentavos: number;
  entradaPorMilhaoCentavos: number;
  saidaPorMilhaoCentavos: number;
}

export const CONFIG_IA_RADAR_PADRAO: ConfigIaRadarGravada = {
  apiKeyCifrada: null,
  chaveFinal: null,
  baseUrl: IA_RADAR_PADRAO.baseUrl,
  modelo: IA_RADAR_PADRAO.modelo,
  tetoMensalCentavos: IA_RADAR_PADRAO.tetoMensalCentavos,
  entradaPorMilhaoCentavos: IA_RADAR_PADRAO.entradaPorMilhaoCentavos,
  saidaPorMilhaoCentavos: IA_RADAR_PADRAO.saidaPorMilhaoCentavos,
};

/* ------------------------------------------------------------------------------ cifra */

function chaveCifra(segredoSessao: string): Buffer {
  return Buffer.from(hkdfSync('sha256', segredoSessao, 'fuse-aprova', 'radar-ia-chave-v1', 32));
}

/** "v1.<iv>.<tag>.<dados>" em base64url. */
export function cifrarChaveIaRadar(segredoSessao: string, texto: string): string {
  if (!segredoSessao) throw new Error('SESSION_SECRET vazio: a chave da IA não pode ser guardada.');
  const iv = randomBytes(12);
  const c = createCipheriv('aes-256-gcm', chaveCifra(segredoSessao), iv);
  const dados = Buffer.concat([c.update(texto, 'utf8'), c.final()]);
  return ['v1', iv.toString('base64url'), c.getAuthTag().toString('base64url'), dados.toString('base64url')].join('.');
}

/** null se o texto não é desta cifra ou o segredo é outro. */
export function decifrarChaveIaRadar(segredoSessao: string, cifrado: string): string | null {
  const [v, iv, tag, dados] = cifrado.split('.');
  if (v !== 'v1' || !iv || !tag || !dados || !segredoSessao) return null;
  try {
    const d = createDecipheriv('aes-256-gcm', chaveCifra(segredoSessao), Buffer.from(iv, 'base64url'));
    d.setAuthTag(Buffer.from(tag, 'base64url'));
    return Buffer.concat([d.update(Buffer.from(dados, 'base64url')), d.final()]).toString('utf8');
  } catch {
    return null;
  }
}

/* --------------------------------------------------------------------------- config */

export async function lerConfigIaRadar(db: Db): Promise<ConfigIaRadarGravada> {
  const [l] = await db.select().from(configuracoes).where(eq(configuracoes.chave, CHAVE_CONFIG_IA_RADAR));
  return { ...CONFIG_IA_RADAR_PADRAO, ...((l?.valor ?? {}) as Partial<ConfigIaRadarGravada>) };
}

export async function gravarConfigIaRadar(db: Db, cfg: ConfigIaRadarGravada, porQuem: string | null, agora: Date): Promise<void> {
  await db
    .insert(configuracoes)
    .values({ chave: CHAVE_CONFIG_IA_RADAR, valor: cfg, atualizadoEm: agora, atualizadoPor: porQuem })
    .onConflictDoUpdate({ target: configuracoes.chave, set: { valor: cfg, atualizadoEm: agora, atualizadoPor: porQuem } });
}

/** A IA que o radar usa agora: a chave do painel, senão a do `.env` (FUSAI_API_KEY), senão nenhuma. */
export interface IaRadarResolvida {
  origem: 'painel' | 'ambiente' | 'nenhuma';
  apiKey: string | null;
  baseUrl: string;
  modelo: string;
  tetoMensalCentavos: number;
  entradaPorMilhaoCentavos: number;
  saidaPorMilhaoCentavos: number;
  chaveFinal: string | null;
}

export async function resolverIaRadar(
  db: Db,
  ambiente: { segredoSessao: string; fusaiApiKey?: string | undefined; fusaiBaseUrl?: string | undefined; fusaiModelo?: string | undefined },
): Promise<IaRadarResolvida> {
  const cfg = await lerConfigIaRadar(db);
  const custo = {
    tetoMensalCentavos: cfg.tetoMensalCentavos,
    entradaPorMilhaoCentavos: cfg.entradaPorMilhaoCentavos,
    saidaPorMilhaoCentavos: cfg.saidaPorMilhaoCentavos,
  };
  const doPainel = cfg.apiKeyCifrada ? decifrarChaveIaRadar(ambiente.segredoSessao, cfg.apiKeyCifrada) : null;
  if (doPainel) return { origem: 'painel', apiKey: doPainel, baseUrl: cfg.baseUrl, modelo: cfg.modelo, chaveFinal: cfg.chaveFinal, ...custo };
  if (ambiente.fusaiApiKey) {
    return {
      origem: 'ambiente',
      apiKey: ambiente.fusaiApiKey,
      baseUrl: ambiente.fusaiBaseUrl || IA_RADAR_PADRAO.baseUrl,
      modelo: ambiente.fusaiModelo || IA_RADAR_PADRAO.modelo,
      chaveFinal: null,
      ...custo,
    };
  }
  return { origem: 'nenhuma', apiKey: null, baseUrl: cfg.baseUrl, modelo: cfg.modelo, chaveFinal: cfg.chaveFinal, ...custo };
}

/* -------------------------------------------------------------------------- uso do mês */

export interface UsoIaRadar {
  chamadas: number;
  tokensEntrada: number;
  tokensSaida: number;
}

const chaveUso = (mes: string) => `radar_ia_uso:${mes}`;

export async function lerUsoIaRadar(db: Db, mes: string): Promise<UsoIaRadar> {
  const [l] = await db.select().from(estadoSistema).where(eq(estadoSistema.chave, chaveUso(mes)));
  const v = (l?.valor ?? {}) as Partial<UsoIaRadar>;
  return { chamadas: Number(v.chamadas ?? 0), tokensEntrada: Number(v.tokensEntrada ?? 0), tokensSaida: Number(v.tokensSaida ?? 0) };
}

/** Soma uma chamada ao uso do mês (atômico no banco). */
export async function registrarUsoIaRadar(db: Db, mes: string, tokensEntrada: number, tokensSaida: number, agora: Date): Promise<void> {
  const e = Math.max(0, Math.round(tokensEntrada));
  const s = Math.max(0, Math.round(tokensSaida));
  await db
    .insert(estadoSistema)
    .values({ chave: chaveUso(mes), valor: { chamadas: 1, tokensEntrada: e, tokensSaida: s }, atualizadoEm: agora })
    .onConflictDoUpdate({
      target: estadoSistema.chave,
      set: {
        valor: sql`jsonb_build_object(
          'chamadas', coalesce((${estadoSistema.valor}->>'chamadas')::bigint, 0) + 1,
          'tokensEntrada', coalesce((${estadoSistema.valor}->>'tokensEntrada')::bigint, 0) + ${e},
          'tokensSaida', coalesce((${estadoSistema.valor}->>'tokensSaida')::bigint, 0) + ${s})`,
        atualizadoEm: agora,
      },
    });
}

/** Gasto estimado do mês, em centavos. */
export function gastoUsoIaRadar(uso: UsoIaRadar, precos: { entradaPorMilhaoCentavos: number; saidaPorMilhaoCentavos: number }): number {
  return custoIaCentavos(uso.tokensEntrada, uso.tokensSaida, precos);
}
