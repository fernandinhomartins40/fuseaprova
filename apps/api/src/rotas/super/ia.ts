/**
 * /super/ia/chaves: chaves do MCP da IA (criar com reconfirmação, listar, revogar).
 */
import type { Registrador } from '../../http/registrar.js';
import { falha } from '../../http/erros.js';
import { criarChaveIa, listarChavesIa, revogarChaveIa } from '../../servicos/chavesIa.js';
import { reconfirmar } from '../../servicos/doisfatores.js';
import { auditarSuper } from './comum.js';

export function rotasSuperIa(r: Registrador): void {
  r.rota('superIaChaves', async ({ deps }) => ({ itens: await listarChavesIa(deps.db), endereco: `${deps.config.appUrl}/api/mcp` }));

  r.rota('superIaChaveCriar', async (ctx) => {
    const { deps, corpo, usuario, agora } = ctx;
    await reconfirmar(deps, usuario, corpo.confirmacao, agora);
    const { id, token } = await criarChaveIa(deps.db, corpo.nome, corpo.permissoes, usuario.id, agora);
    await auditarSuper(ctx, 'ia.chave_criar', `chave_ia:${id}`, { depois: { nome: corpo.nome, permissoes: corpo.permissoes } });
    const chave = (await listarChavesIa(deps.db)).find((c) => c.id === id)!;
    return { chave, token, endereco: `${deps.config.appUrl}/api/mcp` };
  });

  r.rota('superIaChaveRevogar', async (ctx) => {
    const { deps, params, agora } = ctx;
    if (!(await revogarChaveIa(deps.db, params.id, agora))) throw falha('nao_encontrado', 'Chave não encontrada ou já revogada.');
    await auditarSuper(ctx, 'ia.chave_revogar', `chave_ia:${params.id}`);
    return (await listarChavesIa(deps.db)).find((c) => c.id === params.id)!;
  });
}
