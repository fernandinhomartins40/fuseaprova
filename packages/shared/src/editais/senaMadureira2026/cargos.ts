/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/sena-madureira-ac-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_SENA_MADUREIRA = {
  medio: {
    portugues: {
      questoes: 11,
      peso: 0.2,
    },
    matematica: {
      questoes: 10,
      peso: 0.2,
    },
    gerais: {
      questoes: 10,
      peso: 0.2,
    },
    especificos: {
      questoes: 19,
      peso: 0.2,
    },
  },
  superior: {
    portugues: {
      questoes: 11,
      peso: 0.2,
    },
    matematica: {
      questoes: 10,
      peso: 0.2,
    },
    gerais: {
      questoes: 10,
      peso: 0.2,
    },
    especificos: {
      questoes: 19,
      peso: 0.2,
    },
  },
} as const;

export const CARGOS_SENA_MADUREIRA: readonly CargoDoEdital<keyof typeof PROVAS_SENA_MADUREIRA>[] = [
  {
    codigo: 101,
    nome: 'Assistente de Sala (Assistente de Creche)',
    area: 'educacao',
    profissoes: ['apoio_escolar'],
    escolaridade: 'medio',
    vagas: 15,
    prova: 'medio',
  },
  {
    codigo: 102,
    nome: 'Cuidador - Assistente Educacional - Ensino Especial',
    area: 'educacao',
    profissoes: ['apoio_escolar'],
    escolaridade: 'medio',
    vagas: 227,
    prova: 'medio',
  },
  {
    codigo: 201,
    nome: 'Professor de Educação Infantil - Creche',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 24,
    prova: 'superior',
  },
  {
    codigo: 202,
    nome: 'Professor de Educação Infantil - Pré-Escola',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 37,
    prova: 'superior',
  },
  {
    codigo: 204,
    nome: 'Professor de Ensino Fundamental I (1º ao 5º ano)',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 125,
    prova: 'superior',
  },
  {
    codigo: 206,
    nome: 'Professor Mediador',
    area: 'educacao',
    profissoes: ['professor', 'apoio_escolar'],
    escolaridade: 'superior',
    vagas: 37,
    prova: 'superior',
  },
  {
    codigo: 208,
    nome: 'Professor de AEE',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 29,
    prova: 'superior',
  },
  {
    codigo: 210,
    nome: 'Professor de Ciências Humanas (6º ao 9º ano)',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 10,
    prova: 'superior',
  },
  {
    codigo: 211,
    nome: 'Professor de Matemática e Ciências da Natureza (6º ao 9º ano)',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 15,
    prova: 'superior',
  },
  {
    codigo: 212,
    nome: 'Professor de Linguagens e Códigos I (6º ao 9º ano)',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 13,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_SENA_MADUREIRA). */
export const COMUNS_DO_CARGO_SENA_MADUREIRA: Readonly<Record<number, string>> = {
  '101': 'medio',
  '102': 'medio',
  '201': 'superior',
  '202': 'superior',
  '204': 'superior',
  '206': 'superior',
  '208': 'superior',
  '210': 'superior',
  '211': 'superior',
  '212': 'superior',
};
