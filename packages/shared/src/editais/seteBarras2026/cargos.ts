/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/sete-barras-sp-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_SETE_BARRAS = {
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
  advogado: {
    portugues: {
      questoes: 15,
      peso: 0.2,
    },
    especificos: {
      questoes: 35,
      peso: 0.2,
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

export const CARGOS_SETE_BARRAS: readonly CargoDoEdital<keyof typeof PROVAS_SETE_BARRAS>[] = [
  {
    codigo: 1,
    nome: 'Monitor de Apoio Escolar',
    area: 'educacao',
    profissoes: ['apoio_escolar'],
    escolaridade: 'medio',
    vagas: 6,
    prova: 'medio',
  },
  {
    codigo: 2,
    nome: 'Advogado',
    area: 'social_juridico',
    profissoes: ['direito'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'advogado',
  },
  {
    codigo: 3,
    nome: 'Assistente Social',
    area: 'social_juridico',
    profissoes: ['servico_social'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 4,
    nome: 'Contador',
    area: 'administrativo',
    profissoes: ['contabilidade'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 5,
    nome: 'Psicólogo (Educação)',
    area: 'saude_superior',
    profissoes: ['psicologia'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 6,
    nome: 'Professor Auxiliar',
    area: 'educacao',
    profissoes: ['professor', 'apoio_escolar'],
    escolaridade: 'superior',
    vagas: 5,
    prova: 'superior',
  },
  {
    codigo: 7,
    nome: 'Professor Auxiliar Braile',
    area: 'educacao',
    profissoes: ['professor', 'apoio_escolar'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 8,
    nome: 'Professor Auxiliar Libras',
    area: 'educacao',
    profissoes: ['libras'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 9,
    nome: 'Professor de Educação Básica I',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 8,
    prova: 'superior',
  },
  {
    codigo: 10,
    nome: 'Professor de Educação Básica II',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 21,
    prova: 'superior',
  },
  {
    codigo: 11,
    nome: 'Professor de Educação Básica III - Ciências',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 12,
    nome: 'Professor de Educação Básica III - Geografia',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 13,
    nome: 'Professor de Educação Básica III - História',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 14,
    nome: 'Professor de Educação Básica III – Língua Portuguesa',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_SETE_BARRAS). */
export const COMUNS_DO_CARGO_SETE_BARRAS: Readonly<Record<number, string>> = {
  '1': 'medio',
  '2': 'advogado',
  '3': 'superior',
  '4': 'superior',
  '5': 'superior',
  '6': 'superior',
  '7': 'superior',
  '8': 'superior',
  '9': 'superior',
  '10': 'superior',
  '11': 'superior',
  '12': 'superior',
  '13': 'superior',
  '14': 'superior',
};
