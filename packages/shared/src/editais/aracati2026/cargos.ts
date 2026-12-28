/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/aracati-ce-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_ARACATI = {
  medio: {
    portugues: {
      questoes: 10,
      peso: 0.166667,
    },
    gerais: {
      questoes: 20,
      peso: 0.083333,
    },
    especificos: {
      questoes: 20,
      peso: 0.333333,
    },
  },
  tecnico: {
    portugues: {
      questoes: 10,
      peso: 0.166667,
    },
    gerais: {
      questoes: 20,
      peso: 0.083333,
    },
    especificos: {
      questoes: 20,
      peso: 0.333333,
    },
  },
} as const;

export const CARGOS_ARACATI: readonly CargoDoEdital<keyof typeof PROVAS_ARACATI>[] = [
  {
    codigo: 1,
    nome: 'Agente Comunitário de Saúde',
    area: 'saude_medio',
    profissoes: ['acs'],
    escolaridade: 'medio',
    vagas: 58,
    prova: 'medio',
  },
  {
    codigo: 2,
    nome: 'Tradutor e Intérprete de Libras',
    area: 'educacao',
    profissoes: ['libras'],
    escolaridade: 'tecnico',
    vagas: 2,
    prova: 'tecnico',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_ARACATI). */
export const COMUNS_DO_CARGO_ARACATI: Readonly<Record<number, string>> = {
  '1': 'medio',
  '2': 'tecnico',
};
