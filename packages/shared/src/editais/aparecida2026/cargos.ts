/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/aparecida-sp-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_APARECIDA = {
  medio: {
    portugues: {
      questoes: 10,
      peso: 0.25,
    },
    matematica: {
      questoes: 5,
      peso: 0.25,
    },
    gerais: {
      questoes: 5,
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
      questoes: 5,
      peso: 0.25,
    },
    gerais: {
      questoes: 5,
      peso: 0.25,
    },
    especificos: {
      questoes: 20,
      peso: 0.25,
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
} as const;

export const CARGOS_APARECIDA: readonly CargoDoEdital<keyof typeof PROVAS_APARECIDA>[] = [
  {
    codigo: 1,
    nome: 'Agente Sanitário',
    area: 'saude_medio',
    profissoes: ['vigilancia_saude'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'medio',
  },
  {
    codigo: 2,
    nome: 'Auxiliar de Creche',
    area: 'educacao',
    profissoes: ['apoio_escolar'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'medio',
  },
  {
    codigo: 3,
    nome: 'Inspetor de Alunos',
    area: 'educacao',
    profissoes: ['apoio_escolar'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'medio',
  },
  {
    codigo: 4,
    nome: 'Monitor de Transporte Escolar',
    area: 'educacao',
    profissoes: ['apoio_escolar'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'medio',
  },
  {
    codigo: 5,
    nome: 'Técnico de Enfermagem',
    area: 'saude_medio',
    profissoes: ['tecnico_enfermagem'],
    escolaridade: 'tecnico',
    vagas: 1,
    prova: 'tecnico',
  },
  {
    codigo: 6,
    nome: 'Assistente Social Educacional',
    area: 'social_juridico',
    profissoes: ['servico_social'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 7,
    nome: 'Médico',
    area: 'saude_superior',
    profissoes: ['medicina'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 8,
    nome: 'Médico Endocrinologista',
    area: 'saude_superior',
    profissoes: ['medicina_especialidade'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 9,
    nome: 'Médico Pediatra',
    area: 'saude_superior',
    profissoes: ['pediatria'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 10,
    nome: 'Médico Psiquiatra',
    area: 'saude_superior',
    profissoes: ['medicina_especialidade'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 11,
    nome: 'Médico Urologista',
    area: 'saude_superior',
    profissoes: ['medicina_especialidade'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 12,
    nome: 'Médico Veterinário',
    area: 'saude_superior',
    profissoes: ['veterinaria'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 13,
    nome: 'Professor III - Arte',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_APARECIDA). */
export const COMUNS_DO_CARGO_APARECIDA: Readonly<Record<number, string>> = {
  '1': 'medio',
  '2': 'medio',
  '3': 'medio',
  '4': 'medio',
  '5': 'tecnico',
  '6': 'superior',
  '7': 'superior',
  '8': 'superior',
  '9': 'superior',
  '10': 'superior',
  '11': 'superior',
  '12': 'superior',
  '13': 'superior',
};
