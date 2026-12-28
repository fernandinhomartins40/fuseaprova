/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/osasco-sp-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_OSASCO = {
  medio: {
    portugues: {
      questoes: 10,
      peso: 0.25,
    },
    matematica: {
      questoes: 10,
      peso: 0.25,
    },
    especificos: {
      questoes: 20,
      peso: 0.25,
    },
  },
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
  superior: {
    portugues: {
      questoes: 10,
      peso: 0.2,
    },
    matematica: {
      questoes: 10,
      peso: 0.2,
    },
    gerais: {
      questoes: 5,
      peso: 0.2,
    },
    especificos: {
      questoes: 25,
      peso: 0.2,
    },
  },
  superior_medico: {
    portugues: {
      questoes: 10,
      peso: 0.25,
    },
    gerais: {
      questoes: 10,
      peso: 0.25,
    },
    especificos: {
      questoes: 20,
      peso: 0.25,
    },
  },
  tecnico: {
    portugues: {
      questoes: 10,
      peso: 0.25,
    },
    matematica: {
      questoes: 10,
      peso: 0.25,
    },
    especificos: {
      questoes: 20,
      peso: 0.25,
    },
  },
} as const;

export const CARGOS_OSASCO: readonly CargoDoEdital<keyof typeof PROVAS_OSASCO>[] = [
  {
    codigo: 1,
    nome: 'Agente Fiscal de Meio Ambiente - 1ª Classe',
    area: 'administrativo',
    profissoes: ['meio_ambiente'],
    escolaridade: 'medio',
    vagas: 2,
    prova: 'medio',
  },
  {
    codigo: 2,
    nome: 'Auxiliar de Necropsia',
    area: 'saude_medio',
    profissoes: ['tecnico_enfermagem'],
    escolaridade: 'fundamental',
    vagas: 4,
    prova: 'fundamental',
  },
  {
    codigo: 3,
    nome: 'Bibliotecário',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'superior',
    vagas: 2,
    prova: 'superior',
  },
  {
    codigo: 4,
    nome: 'Fiscal Tributário - 1ª Classe',
    area: 'administrativo',
    profissoes: ['fiscal_tributos'],
    escolaridade: 'superior',
    vagas: 8,
    prova: 'superior',
  },
  {
    codigo: 5,
    nome: 'Inspetor de Alunos',
    area: 'educacao',
    profissoes: ['apoio_escolar'],
    escolaridade: 'medio',
    vagas: 50,
    prova: 'medio',
  },
  {
    codigo: 6,
    nome: 'Médico Cardiologista Plantonista',
    area: 'saude_superior',
    profissoes: ['medicina_especialidade', 'medicina'],
    escolaridade: 'superior',
    vagas: 3,
    prova: 'superior_medico',
  },
  {
    codigo: 7,
    nome: 'Médico Ginecologista Plantonista',
    area: 'saude_superior',
    profissoes: ['ginecologia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior_medico',
  },
  {
    codigo: 8,
    nome: 'Médico Neurologista Plantonista',
    area: 'saude_superior',
    profissoes: ['medicina_especialidade', 'medicina'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior_medico',
  },
  {
    codigo: 9,
    nome: 'Médico Psiquiatra Infantil Plantonista',
    area: 'saude_superior',
    profissoes: ['medicina_especialidade', 'medicina'],
    escolaridade: 'superior',
    vagas: 2,
    prova: 'superior_medico',
  },
  {
    codigo: 10,
    nome: 'Médico Veterinário',
    area: 'saude_superior',
    profissoes: ['veterinaria'],
    escolaridade: 'superior',
    vagas: 2,
    prova: 'superior',
  },
  {
    codigo: 11,
    nome: 'Técnico em Farmácia',
    area: 'saude_medio',
    profissoes: ['farmacia_tecnico'],
    escolaridade: 'tecnico',
    vagas: 32,
    prova: 'tecnico',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_OSASCO). */
export const COMUNS_DO_CARGO_OSASCO: Readonly<Record<number, string>> = {
  '1': 'medio',
  '2': 'fundamental',
  '3': 'superior',
  '4': 'superior',
  '5': 'medio',
  '6': 'superior_medico',
  '7': 'superior_medico',
  '8': 'superior_medico',
  '9': 'superior_medico',
  '10': 'superior',
  '11': 'tecnico',
};
