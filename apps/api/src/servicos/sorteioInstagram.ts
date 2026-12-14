/**
 * D51: lê os posts e os comentários do Instagram @fuseaprova pelo MCP do painel de campanhas
 * (Fuse Agência), que guarda o token da Meta. Assim o sorteio não depende de copiar e colar.
 */
import { falha } from '../http/erros.js';

export const CONTA_SORTEIO = '@fuseaprova';
type Cfg = { url: string; chave: string };

async function chamar(cfg: Cfg, nome: string, args: object, fetchFn: typeof fetch = fetch): Promise<unknown> {
  if (!cfg.chave) throw falha('ia_indisponivel', 'O painel de campanhas não está ligado (falta CAMPANHAS_MCP_CHAVE no servidor).');
  const res = await fetchFn(cfg.url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${cfg.chave}`, 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: nome, arguments: args } }),
    signal: AbortSignal.timeout(120_000),
  });
  let texto = await res.text();
  if (!texto.trimStart().startsWith('{')) texto = texto.split('data: ')[1] ?? '';
  const corpo = JSON.parse(texto || '{}') as { result?: { content?: { text?: string }[]; isError?: boolean } };
  const saida = (corpo.result?.content ?? []).map((c) => c.text ?? '').join('');
  if (!res.ok || corpo.result?.isError || !saida) throw falha('ia_indisponivel', 'O Instagram não respondeu agora. Tente de novo em instantes.');
  return JSON.parse(saida);
}

type PostMcp = { id: string; data?: string; tipo?: string; legenda?: string; comentarios?: number; link?: string | null };
type ComentarioMcp = { autor: string | null; texto: string | null; quando: string };

export async function postsDoSorteio(cfg: Cfg, fetchFn?: typeof fetch) {
  const posts = (await chamar(cfg, 'metricas_posts', { rede: 'instagram', conta: CONTA_SORTEIO, limite: 30 }, fetchFn)) as PostMcp[];
  return posts.map((p) => ({
    id: p.id,
    data: p.data ?? '',
    tipo: p.tipo ?? '',
    legenda: (p.legenda ?? '').slice(0, 140),
    comentarios: p.comentarios ?? 0,
    link: p.link ?? null,
  }));
}

/** Todos os comentários, do mais antigo ao mais novo, no formato "usuario: texto" da apuração. */
export async function comentariosDoSorteio(cfg: Cfg, post: string, fetchFn?: typeof fetch) {
  const lista = (await chamar(cfg, 'comentarios', { rede: 'instagram', conta: CONTA_SORTEIO, post, limite: 2000 }, fetchFn)) as ComentarioMcp[];
  const linhas = lista
    .filter((c) => c.autor && c.texto)
    .sort((a, b) => a.quando.localeCompare(b.quando))
    .map((c) => `${c.autor}: ${c.texto!.replace(/\s*\n\s*/g, ' ')}`);
  return { texto: linhas.join('\n'), total: linhas.length };
}

type PerfilMcp = { usuario: string; nome: string | null; foto: string | null };
const HOST_FOTO = /(^|\.)(cdninstagram\.com|fbcdn\.net)$/;

/** Baixa a foto do CDN da Meta e devolve embutida; qualquer falha vira null (o vídeo usa as iniciais). */
async function fotoEmbutida(url: string | null, fetchFn: typeof fetch): Promise<string | null> {
  try {
    if (!url || !HOST_FOTO.test(new URL(url).hostname)) return null;
    const res = await fetchFn(url, { signal: AbortSignal.timeout(15_000) });
    const tipo = res.headers.get('content-type') ?? '';
    if (!res.ok || !tipo.startsWith('image/')) return null;
    const bytes = Buffer.from(await res.arrayBuffer());
    if (bytes.length > 2_000_000) return null;
    return `data:${tipo.split(';')[0]};base64,${bytes.toString('base64')}`;
  } catch {
    return null;
  }
}

export async function perfisDoSorteio(cfg: Cfg, usuarios: string[], fetchFn: typeof fetch = fetch) {
  const lista = (await chamar(cfg, 'perfis_instagram', { conta: CONTA_SORTEIO, usuarios }, fetchFn)) as PerfilMcp[];
  return Promise.all(lista.map(async (p) => ({ usuario: p.usuario, nome: p.nome, foto: await fotoEmbutida(p.foto, fetchFn) })));
}
