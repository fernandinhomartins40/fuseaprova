/**
 * /super/sorteio/comentarios (D51): busca os comentários do post do sorteio pelo link.
 */
import type { Registrador } from '../../http/registrar.js';
import { comentariosDoPost } from '../../servicos/instagram.js';

export function rotasSuperSorteio(r: Registrador): void {
  r.rota('superSorteioComentarios', async ({ corpo, deps }) => comentariosDoPost(deps.config.instagramToken, corpo.link));
}
