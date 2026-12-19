/** /publico/concursos (D77): vitrine e página do concurso, sem login e com cache curto. */
import type { Registrador } from '../http/registrar.js';
import { existe } from '../http/erros.js';
import { concursoPublico, vitrine } from '../servicos/vitrine.js';

const CACHE = 'public, max-age=300';

export function rotasPublico(r: Registrador): void {
  r.rota('publicoConcursos', async ({ deps, agora, reply }) => {
    reply.header('Cache-Control', CACHE);
    return { concursos: await vitrine(deps.db, deps.config, agora) };
  });

  r.rota('publicoConcurso', async ({ params, deps, agora, reply }) => {
    const c = existe(
      await concursoPublico(deps.db, deps.config, params.slug, agora),
      'Concurso não encontrado.',
    );
    reply.header('Cache-Control', CACHE);
    return c;
  });
}
