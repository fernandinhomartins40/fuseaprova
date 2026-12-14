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

export const SorteioPerfisQuery = z.object({
  /** Perfis separados por vírgula (até 10). */
  usuarios: z.string().regex(/^[a-z0-9._]{1,30}(,[a-z0-9._]{1,30}){0,9}$/i, 'Perfis inválidos.'),
});
export const SorteioPerfil = z.object({
  usuario: z.string(),
  nome: z.string().nullable(),
  /** Foto já embutida (data:image/...), para o vídeo poder desenhar sem bloqueio de outro site. */
  foto: z.string().nullable(),
});
export const SorteioPerfisResposta = z.object({ itens: z.array(SorteioPerfil) });
