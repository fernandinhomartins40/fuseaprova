/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/princesa-sc-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_PRINCESA = {
  geral: {
    especificos: {
      questoes: 14,
      peso: 0.5,
    },
    portugues: {
      questoes: 3,
      peso: 0.5,
    },
    gerais: {
      questoes: 3,
      peso: 0.5,
    },
  },
  operacional: {
    especificos: {
      questoes: 14,
      peso: 0.5,
    },
    portugues: {
      questoes: 3,
      peso: 0.5,
    },
    gerais: {
      questoes: 3,
      peso: 0.5,
    },
  },
} as const;

export const CARGOS_PRINCESA: readonly CargoDoEdital<keyof typeof PROVAS_PRINCESA>[] = [
  {
    codigo: 1,
    nome: 'Fisioterapeuta',
    area: 'saude_superior',
    profissoes: ['fisioterapia'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'geral',
  },
  {
    codigo: 2,
    nome: 'Auxiliar de Ensino',
    area: 'educacao',
    profissoes: ['apoio_escolar'],
    escolaridade: 'medio',
    vagas: null,
    prova: 'geral',
  },
  {
    codigo: 3,
    nome: 'Agente de Apoio Operacional (CNH categoria D)',
    area: 'operacional',
    profissoes: ['motorista'],
    escolaridade: 'fundamental',
    vagas: null,
    prova: 'operacional',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_PRINCESA). */
export const COMUNS_DO_CARGO_PRINCESA: Readonly<Record<number, string>> = {
  '1': 'superior',
  '2': 'medio',
  '3': 'fundamental',
};
