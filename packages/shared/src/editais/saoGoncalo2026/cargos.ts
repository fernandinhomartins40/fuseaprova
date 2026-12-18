/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/sao-goncalo-rj-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_SAO_GONCALO = {
  medio: {
    portugues: {
      questoes: 15,
      peso: 0.1,
    },
    gerais: {
      questoes: 45,
      peso: 0.1,
    },
    especificos: {
      questoes: 20,
      peso: 0.2,
    },
  },
} as const;

export const CARGOS_SAO_GONCALO: readonly CargoDoEdital<keyof typeof PROVAS_SAO_GONCALO>[] = [
  {
    codigo: 1,
    nome: 'Guarda Municipal Nível II',
    area: 'social_juridico',
    profissoes: ['guarda_municipal'],
    escolaridade: 'medio',
    vagas: 100,
    prova: 'medio',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_SAO_GONCALO). */
export const COMUNS_DO_CARGO_SAO_GONCALO: Readonly<Record<number, string>> = {
  '1': 'medio',
};
