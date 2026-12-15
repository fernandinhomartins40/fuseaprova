import type { Registrador } from '../http/registrar.js';
import { falha } from '../http/erros.js';

// shortcut: rotas provisórias para o contrato do I1 subir sem quebrar o deploy; I2 (versão) e I3 (intensivo) trocam.
export function rotasIntensivo(r: Registrador): void {
  r.rota('intensivoHoje', async () => {
    throw falha('nao_encontrado', 'O Intensivão ainda não começou.');
  });
  r.rota('intensivoIniciar', async () => {
    throw falha('nao_encontrado', 'O Intensivão ainda não começou.');
  });
  // Mínima 0.0.0: ninguém é obrigado a atualizar até o I2 ligar a versão mínima de verdade.
  r.rota('appVersao', async () => ({ minima: '0.0.0', atual: '0.0.0' }));
}
