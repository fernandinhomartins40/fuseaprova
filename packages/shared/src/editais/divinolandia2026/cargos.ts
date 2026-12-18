/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/divinolandia-sp-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_DIVINOLANDIA = {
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
} as const;

export const CARGOS_DIVINOLANDIA: readonly CargoDoEdital<keyof typeof PROVAS_DIVINOLANDIA>[] = [
  {
    codigo: 1,
    nome: 'Auxiliar de Desenvolvimento Infantil (ADI)',
    area: 'educacao',
    profissoes: ['apoio_escolar'],
    escolaridade: 'medio',
    vagas: 10,
    prova: 'medio',
  },
  {
    codigo: 2,
    nome: 'Contador',
    area: 'administrativo',
    profissoes: ['contabilidade'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 3,
    nome: 'Fonoaudiólogo',
    area: 'saude_superior',
    profissoes: ['fonoaudiologia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 4,
    nome: 'Professor de Educação Básica - PEB I',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 25,
    prova: 'superior',
  },
  {
    codigo: 5,
    nome: 'Professor de Educação Básica - PEB II - Artes',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 6,
    nome: 'Professor de Educação Básica - PEB II - Ciências',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 7,
    nome: 'Professor de Educação Básica - PEB II - Educação Física',
    area: 'educacao',
    profissoes: ['educacao_fisica'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 8,
    nome: 'Professor de Educação Básica - PEB II - Geografia',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 9,
    nome: 'Professor de Educação Básica - PEB II - História',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 10,
    nome: 'Professor de Educação Básica - PEB II - Língua Portuguesa',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 11,
    nome: 'Psicólogo',
    area: 'saude_superior',
    profissoes: ['psicologia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 12,
    nome: 'Psicopedagogo',
    area: 'educacao',
    profissoes: ['gestao_escolar'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 13,
    nome: 'Terapeuta Ocupacional',
    area: 'saude_superior',
    profissoes: ['terapia_ocupacional'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_DIVINOLANDIA). */
export const COMUNS_DO_CARGO_DIVINOLANDIA: Readonly<Record<number, string>> = {
  '1': 'c1',
  '2': 'superior',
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
};
