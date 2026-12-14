/**
 * /super/sorteio (D51): posts do Instagram e comentários do post escolhido, pela API da Meta.
 */
import type { Registrador } from '../../http/registrar.js';
import { comentariosDoSorteio, postsDoSorteio } from '../../servicos/sorteioInstagram.js';

export function rotasSuperSorteio(r: Registrador): void {
  r.rota('superSorteioPosts', async ({ deps }) => ({ itens: await postsDoSorteio(deps.config.campanhas) }));
  r.rota('superSorteioComentarios', async ({ deps, params }) => comentariosDoSorteio(deps.config.campanhas, params.post));
}
