/**
 * D84 e D92: avisa a central de vendas do painel de campanhas (Fuse Agência) a cada cadastro e compra.
 * O painel guarda o evento e repassa ao Meta pela API de Conversões, que assim aprende quem compra.
 * Usa a mesma chave do MCP do painel (CAMPANHAS_MCP_CHAVE). Sem chave, não faz nada. Nunca
 * bloqueia nem derruba o cadastro ou o pagamento: falha vai só para o log.
 */
import type { FastifyBaseLogger } from 'fastify';
import type { Config } from '../config.js';

export interface EventoVenda {
  /** D92: cada marca tem o seu pixel no painel; uma nunca alimenta o da outra. */
  origem: 'fuseaprova' | 'apostilacerta';
  /** 'parar' (D96): pagou por fora; sai dos lembretes do WhatsApp, sem contar como venda na Meta. */
  evento: 'cadastro' | 'compra' | 'parar';
  /** O mesmo id não conta duas vezes no painel nem na Meta. */
  event_id: string;
  cliente_id: string;
  email?: string | null;
  telefone?: string | null;
  valor?: number;
  url?: string;
  ip?: string;
  navegador?: string;
  fbc?: string;
  campanha?: string;
}

export const urlVendas = (mcpUrl: string) => mcpUrl.replace(/\/mcp\/?$/, '') + '/api/vendas/evento';

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function avisarVenda(
  cfg: Config['campanhas'],
  log: Pick<FastifyBaseLogger, 'warn'>,
  e: EventoVenda,
  opcoes: { fetch?: typeof fetch; pausaMs?: number } = {},
): Promise<boolean> {
  if (!cfg.chave) return false;
  const f = opcoes.fetch ?? fetch;
  const corpo = JSON.stringify({ ...e, moeda: 'BRL' });
  let erro = '';
  for (let tentativa = 0; tentativa < 3; tentativa++) {
    if (tentativa) await espera((opcoes.pausaMs ?? 5000) * tentativa);
    try {
      const r = await f(urlVendas(cfg.url), {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${cfg.chave}` },
        body: corpo,
        signal: AbortSignal.timeout(15000),
      });
      if (r.ok) return true;
      erro = `HTTP ${r.status}`;
      if (r.status >= 400 && r.status < 500) break; // dado ou chave errada: tentar de novo não ajuda
    } catch (err) {
      erro = (err as Error).message;
    }
  }
  log.warn(
    { evento: e.evento, eventId: e.event_id, erro },
    'central de vendas do painel não recebeu o evento',
  );
  return false;
}
