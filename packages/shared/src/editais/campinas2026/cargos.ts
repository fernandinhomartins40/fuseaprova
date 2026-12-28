/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/campinas-sp-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CAMPINAS = {
  medio: {
    portugues: {
      questoes: 12,
      peso: 0.2,
    },
    matematica: {
      questoes: 6,
      peso: 0.2,
    },
    gerais: {
      questoes: 2,
      peso: 0.2,
    },
    especificos: {
      questoes: 30,
      peso: 0.2,
    },
  },
} as const;

export const CARGOS_CAMPINAS: readonly CargoDoEdital<keyof typeof PROVAS_CAMPINAS>[] = [
  {
    codigo: 91952,
    nome: 'Guarda Municipal - 3ª Classe',
    area: 'social_juridico',
    profissoes: ['guarda_municipal'],
    escolaridade: 'medio',
    vagas: 100,
    prova: 'medio',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CAMPINAS). */
export const COMUNS_DO_CARGO_CAMPINAS: Readonly<Record<number, string>> = {
  '91952': 'medio',
};
