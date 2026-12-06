/**
 * D51: lê os comentários de um post do Instagram da marca pela API oficial (Instagram API with
 * Instagram Login, permissões instagram_business_basic e instagram_business_manage_comments).
 * Só funciona para posts da conta dona do token (INSTAGRAM_TOKEN); não raspa a página nem faz login.
 */
import { falha } from '../http/erros.js';

const BASE = 'https://graph.instagram.com';
const MAX_PAGINAS = 40; // 40 × 50: até 2.000 posts no perfil e 2.000 comentários por post

type Pagina<T> = { data?: T[]; paging?: { next?: string } };
type Comentario = { username?: string; text?: string; replies?: { data?: Comentario[] } };

export function codigoDoLink(link: string): string | null {
  return /instagram\.com\/(?:[\w.]+\/)?(?:p|reel|tv)\/([\w-]+)/i.exec(link)?.[1] ?? null;
}

async function todas<T>(primeira: string, f: typeof fetch, parar?: (item: T) => boolean): Promise<T[]> {
  const saida: T[] = [];
  let url: string | undefined = primeira;
  for (let i = 0; url && i < MAX_PAGINAS; i++) {
    let r: Response;
    try {
      r = await f(url, { signal: AbortSignal.timeout(20_000) });
    } catch {
      throw falha('instagram_indisponivel');
    }
    if (!r.ok) {
      const status = r.status;
      throw falha(
        'instagram_indisponivel',
        status === 400 || status === 401 || status === 403
          ? 'O Instagram recusou o token. Gere um token novo da conta da marca e troque o INSTAGRAM_TOKEN.'
          : undefined,
      );
    }
    const p = (await r.json()) as Pagina<T>;
    for (const item of p.data ?? []) {
      saida.push(item);
      if (parar?.(item)) return saida;
    }
    url = p.paging?.next;
  }
  return saida;
}

/** Devolve os comentários como "usuario: texto", uma linha cada, no formato que a apuração já lê. */
export async function comentariosDoPost(
  token: string,
  link: string,
  f: typeof fetch = fetch,
): Promise<{ texto: string; comentarios: number }> {
  if (!token) throw falha('instagram_indisponivel', 'Falta configurar o INSTAGRAM_TOKEN no servidor.');
  const codigo = codigoDoLink(link);
  if (!codigo) throw falha('validacao', 'Cole o link de uma publicação do Instagram.');
  const tk = encodeURIComponent(token);

  const posts = await todas<{ id: string; shortcode?: string }>(
    `${BASE}/me/media?fields=id,shortcode&limit=50&access_token=${tk}`,
    f,
    (m) => m.shortcode === codigo,
  );
  const post = posts.find((m) => m.shortcode === codigo);
  if (!post) throw falha('nao_encontrado', 'Esse post não está no perfil conectado ao token do Instagram.');

  // shortcut: só a 1ª página de respostas de cada comentário (até 50); paginar se um fio passar disso.
  const lista = await todas<Comentario>(
    `${BASE}/${post.id}/comments?fields=username,text,replies{username,text}&limit=50&access_token=${tk}`,
    f,
  );
  const linhas = lista
    .flatMap((c) => [c, ...(c.replies?.data ?? [])])
    .filter((c) => c.username && c.text)
    .map((c) => `${c.username}: ${c.text!.replace(/\s+/g, ' ').trim()}`);
  return { texto: linhas.join('\n'), comentarios: linhas.length };
}
