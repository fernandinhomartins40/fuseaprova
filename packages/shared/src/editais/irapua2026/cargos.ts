/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/irapua-sp-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_IRAPUA = {
  fundamental: {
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

export const CARGOS_IRAPUA: readonly CargoDoEdital<keyof typeof PROVAS_IRAPUA>[] = [
  {
    codigo: 1,
    nome: 'Monitor de Transporte Escolar',
    area: 'servicos_gerais',
    profissoes: ['servicos_gerais'],
    escolaridade: 'fundamental',
    vagas: null,
    prova: 'fundamental',
  },
  {
    codigo: 2,
    nome: 'Educador(a) Social/visitador - Serviço no Domicílio / CRAS',
    area: 'social_juridico',
    profissoes: ['educador_social'],
    escolaridade: 'medio',
    vagas: 2,
    prova: 'medio',
  },
  {
    codigo: 3,
    nome: 'Monitor de Informática',
    area: 'administrativo',
    profissoes: ['ti'],
    escolaridade: 'medio',
    vagas: null,
    prova: 'medio',
  },
  {
    codigo: 4,
    nome: 'Professor de Educação Básica I - Educação Infantil/Ensino Fundamental',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 5,
    nome: 'Professor de Educação Básica II – Artes',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 6,
    nome: 'Professor de Educação Básica II - Ciências',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 7,
    nome: 'Professor de Educação Básica II - Educação Física',
    area: 'educacao',
    profissoes: ['educacao_fisica'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 8,
    nome: 'Professor de Educação Básica II - Inglês',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 9,
    nome: 'Técnico(a) de Referência do Serviço de Proteção Social Básica no Domicílio / CRAS',
    area: 'social_juridico',
    profissoes: ['servico_social', 'psicologia'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_IRAPUA). */
export const COMUNS_DO_CARGO_IRAPUA: Readonly<Record<number, string>> = {
  '1': 'c1',
  '2': 'medio',
  '3': 'medio',
  '4': 'superior',
  '5': 'superior',
  '6': 'superior',
  '7': 'superior',
  '8': 'superior',
  '9': 'superior',
};
