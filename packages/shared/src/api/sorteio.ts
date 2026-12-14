/**
 * D51: sorteio do Instagram ligado à API oficial da Meta (pelo painel de campanhas da Fuse Agência).
 * O superadmin escolhe o post e os comentários chegam sozinhos, todos, com a paginação.
 */
import { z } from 'zod';

export const SorteioPost = z.object({
  id: z.string(),
  data: z.string(),
  tipo: z.string(),
  legenda: z.string(),
  comentarios: z.number().int(),
  link: z.string().nullable(),
});
export type SorteioPost = z.infer<typeof SorteioPost>;

export const SorteioPostsResposta = z.object({ itens: z.array(SorteioPost) });

export const SorteioPostParams = z.object({ post: z.string().regex(/^\d{5,30}$/, 'Post inválido.') });

export const SorteioComentariosResposta = z.object({
  /** Um comentário por linha, "usuario: texto", do mais antigo ao mais novo (o formato da apuração). */
  texto: z.string(),
  total: z.number().int(),
});
