/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/conisca-sp-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CONISCA = {
  fundamental: {
    portugues: {
      questoes: 10,
      peso: 0.333333,
    },
    matematica: {
      questoes: 10,
      peso: 0.333333,
    },
    especificos: {
      questoes: 10,
      peso: 0.333333,
    },
  },
  medio: {
    portugues: {
      questoes: 10,
      peso: 0.333333,
    },
    matematica: {
      questoes: 5,
      peso: 0.333333,
    },
    especificos: {
      questoes: 15,
      peso: 0.333333,
    },
  },
  superior: {
    portugues: {
      questoes: 15,
      peso: 0.25,
    },
    matematica: {
      questoes: 5,
      peso: 0.25,
    },
    especificos: {
      questoes: 20,
      peso: 0.25,
    },
  },
} as const;

export const CARGOS_CONISCA: readonly CargoDoEdital<keyof typeof PROVAS_CONISCA>[] = [
  {
    codigo: 1,
    nome: 'Auxiliar de Serviços Gerais',
    area: 'servicos_gerais',
    profissoes: ['servicos_gerais'],
    escolaridade: 'fundamental',
    vagas: 2,
    prova: 'fundamental',
  },
  {
    codigo: 2,
    nome: 'Auxiliar de Consultório Dentário',
    area: 'saude_medio',
    profissoes: ['saude_bucal'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'medio',
  },
  {
    codigo: 3,
    nome: 'Auxiliar de Escritório',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: 3,
    prova: 'medio',
  },
  {
    codigo: 4,
    nome: 'Auxiliar de Serviços Diversos',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: 2,
    prova: 'medio',
  },
  {
    codigo: 5,
    nome: 'Motorista (36h)',
    area: 'operacional',
    profissoes: ['motorista'],
    escolaridade: 'medio',
    vagas: 4,
    prova: 'medio',
  },
  {
    codigo: 6,
    nome: 'Motorista (40h)',
    area: 'operacional',
    profissoes: ['motorista'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'medio',
  },
  {
    codigo: 7,
    nome: 'Recepcionista',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: 5,
    prova: 'medio',
  },
  {
    codigo: 8,
    nome: 'Técnico de Enfermagem',
    area: 'saude_medio',
    profissoes: ['tecnico_enfermagem'],
    escolaridade: 'medio',
    vagas: 4,
    prova: 'medio',
  },
  {
    codigo: 9,
    nome: 'Enfermeiro',
    area: 'saude_superior',
    profissoes: ['enfermagem'],
    escolaridade: 'superior',
    vagas: 2,
    prova: 'superior',
  },
  {
    codigo: 10,
    nome: 'Farmacêutico',
    area: 'saude_superior',
    profissoes: ['farmacia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CONISCA). */
export const COMUNS_DO_CARGO_CONISCA: Readonly<Record<number, string>> = {
  '1': 'c1',
  '2': 'medio',
  '3': 'medio',
  '4': 'medio',
  '5': 'medio',
  '6': 'medio',
  '7': 'medio',
  '8': 'medio',
  '9': 'superior',
  '10': 'superior',
};
