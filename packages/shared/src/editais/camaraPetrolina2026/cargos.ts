/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/camara-petrolina-pe-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CAMARA_PETROLINA = {
  superior: {
    portugues: {
      questoes: 10,
      peso: 0.166667,
    },
    gerais: {
      questoes: 10,
      peso: 0.166667,
    },
    especificos: {
      questoes: 20,
      peso: 0.333333,
    },
  },
  c6: {
    portugues: {
      questoes: 10,
      peso: 0.125,
    },
    gerais: {
      questoes: 10,
      peso: 0.125,
    },
    especificos: {
      questoes: 30,
      peso: 0.25,
    },
  },
  medio: {
    portugues: {
      questoes: 10,
      peso: 0.166667,
    },
    matematica: {
      questoes: 5,
      peso: 0.166667,
    },
    gerais: {
      questoes: 5,
      peso: 0.166667,
    },
    especificos: {
      questoes: 20,
      peso: 0.333333,
    },
  },
} as const;

export const CARGOS_CAMARA_PETROLINA: readonly CargoDoEdital<
  keyof typeof PROVAS_CAMARA_PETROLINA
>[] = [
  {
    codigo: 1,
    nome: 'Analista Legislativo: Produtor Multimídia',
    area: 'administrativo',
    profissoes: ['jornalismo'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 2,
    nome: 'Analista Legislativo: Redator de Atas e Termos',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 3,
    nome: 'Analista Legislativo: Revisor de Textos',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 4,
    nome: 'Analista Legislativo: Tecnologia da Informação',
    area: 'administrativo',
    profissoes: ['ti'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 5,
    nome: 'Analista Legislativo: Tradutor e Intérprete de Libras',
    area: 'educacao',
    profissoes: ['libras'],
    escolaridade: 'superior',
    vagas: 2,
    prova: 'superior',
  },
  {
    codigo: 6,
    nome: 'Procurador',
    area: 'social_juridico',
    profissoes: ['direito'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'c6',
  },
  {
    codigo: 7,
    nome: 'Técnico Legislativo: Administrativa',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: 5,
    prova: 'medio',
  },
  {
    codigo: 8,
    nome: 'Técnico Legislativo: Legislativa',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: 5,
    prova: 'medio',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CAMARA_PETROLINA). */
export const COMUNS_DO_CARGO_CAMARA_PETROLINA: Readonly<Record<number, string>> = {
  '1': 'superior',
  '2': 'superior',
  '3': 'superior',
  '4': 'superior',
  '5': 'superior',
  '6': 'superior',
  '7': 'medio',
  '8': 'medio',
};
