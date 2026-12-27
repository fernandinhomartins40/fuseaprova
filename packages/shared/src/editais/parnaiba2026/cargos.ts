/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/parnaiba-pi-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_PARNAIBA = {
  medio: {
    portugues: {
      questoes: 10,
      peso: 0.15,
    },
    matematica: {
      questoes: 5,
      peso: 0.1,
    },
    gerais: {
      questoes: 15,
      peso: 0.1,
    },
    especificos: {
      questoes: 30,
      peso: 0.216667,
    },
  },
} as const;

export const CARGOS_PARNAIBA: readonly CargoDoEdital<keyof typeof PROVAS_PARNAIBA>[] = [
  {
    codigo: 1,
    nome: 'Guarda Civil Municipal',
    area: 'social_juridico',
    profissoes: ['guarda_municipal'],
    escolaridade: 'medio',
    vagas: 25,
    prova: 'medio',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_PARNAIBA). */
export const COMUNS_DO_CARGO_PARNAIBA: Readonly<Record<number, string>> = {
  '1': 'medio',
};
