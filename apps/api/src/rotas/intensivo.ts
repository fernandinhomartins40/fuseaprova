import type { Registrador } from '../http/registrar.js';
import { falha } from '../http/erros.js';
import { lerConfiguracoes } from '../servicos/configuracoes.js';

// shortcut: rotas provisórias para o contrato do I1 subir sem quebrar o deploy; I2 (versão) e I3 (intensivo) trocam.
export function rotasIntensivo(r: Registrador): void {
  r.rota('intensivoHoje', async () => {
    throw falha('nao_encontrado', 'O Intensivão ainda não começou.');
  });
  r.rota('intensivoIniciar', async () => {
    throw falha('nao_encontrado', 'O Intensivão ainda não começou.');
  });
  // Versões editadas pelo superadmin em /super/configuracoes; 0.0.0 = ninguém é obrigado a atualizar.
  r.rota('appVersao', async ({ deps }) => {
    const { valores } = await lerConfiguracoes(deps.db, deps.config);
    return { minima: valores.appVersaoMinima, atual: valores.appVersaoAtual };
  });
}
