/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/piratini-rs-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_PIRATINI = {
  fundamental: {
    portugues: {
      questoes: 8,
      peso: 0.3,
    },
    matematica: {
      questoes: 8,
      peso: 0.3,
    },
    gerais: {
      questoes: 6,
      peso: 0.2,
    },
    especificos: {
      questoes: 8,
      peso: 0.5,
    },
  },
} as const;

export const CARGOS_PIRATINI: readonly CargoDoEdital<keyof typeof PROVAS_PIRATINI>[] = [
  {
    codigo: 1,
    nome: 'Mecânico',
    area: 'operacional',
    profissoes: ['mecanico'],
    escolaridade: 'fundamental',
    vagas: 2,
    prova: 'fundamental',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_PIRATINI). */
export const COMUNS_DO_CARGO_PIRATINI: Readonly<Record<number, string>> = {
  '1': 'fundamental',
};
