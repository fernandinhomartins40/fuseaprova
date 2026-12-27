/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/gloria-do-goita-pe-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_GLORIA_DO_GOITA = {
  medio: {
    portugues: {
      questoes: 5,
      peso: 0.15,
    },
    matematica: {
      questoes: 5,
      peso: 0.1,
    },
    gerais: {
      questoes: 5,
      peso: 0.11,
    },
    especificos: {
      questoes: 35,
      peso: 0.234286,
    },
  },
} as const;

export const CARGOS_GLORIA_DO_GOITA: readonly CargoDoEdital<keyof typeof PROVAS_GLORIA_DO_GOITA>[] =
  [
    {
      codigo: 1,
      nome: 'Guarda Municipal',
      area: 'social_juridico',
      profissoes: ['guarda_municipal'],
      escolaridade: 'medio',
      vagas: 16,
      prova: 'medio',
    },
  ];

/** Conteúdo comum de cada cargo (chave em COMUNS_GLORIA_DO_GOITA). */
export const COMUNS_DO_CARGO_GLORIA_DO_GOITA: Readonly<Record<number, string>> = {
  '1': 'medio',
};
