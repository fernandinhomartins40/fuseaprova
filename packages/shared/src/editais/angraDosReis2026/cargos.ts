/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/angra-dos-reis-rj-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_ANGRA_DOS_REIS = {
  medio: {
    portugues: {
      questoes: 10,
      peso: 0.125,
    },
    matematica: {
      questoes: 5,
      peso: 0.125,
    },
    gerais: {
      questoes: 25,
      peso: 0.125,
    },
    especificos: {
      questoes: 20,
      peso: 0.25,
    },
  },
} as const;

export const CARGOS_ANGRA_DOS_REIS: readonly CargoDoEdital<keyof typeof PROVAS_ANGRA_DOS_REIS>[] = [
  {
    codigo: 1300,
    nome: 'Guarda Civil Municipal',
    area: 'social_juridico',
    profissoes: ['guarda_municipal'],
    escolaridade: 'medio',
    vagas: 200,
    prova: 'medio',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_ANGRA_DOS_REIS). */
export const COMUNS_DO_CARGO_ANGRA_DOS_REIS: Readonly<Record<number, string>> = {
  '1300': 'medio',
};
