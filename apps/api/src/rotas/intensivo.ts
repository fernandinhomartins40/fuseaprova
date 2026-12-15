import type { Registrador } from '../http/registrar.js';
import { hoje, iniciar } from '../servicos/intensivo.js';
import { lerConfiguracoes } from '../servicos/configuracoes.js';

export function rotasIntensivo(r: Registrador): void {
  r.rota('intensivoHoje', async ({ usuario, deps, agora }) => hoje(deps, usuario, agora));
  r.rota('intensivoIniciar', async ({ usuario, corpo, deps, agora }) => iniciar(deps, usuario, corpo.bloco, agora));
  // Versões editadas pelo superadmin em /super/configuracoes; 0.0.0 = ninguém é obrigado a atualizar.
  r.rota('appVersao', async ({ deps }) => {
    const { valores } = await lerConfiguracoes(deps.db, deps.config);
    return { minima: valores.appVersaoMinima, atual: valores.appVersaoAtual };
  });
}
