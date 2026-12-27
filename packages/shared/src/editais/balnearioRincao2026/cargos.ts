/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/balneario-rincao-sc-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_BALNEARIO_RINCAO = {
  superior: {
    portugues: {
      questoes: 8,
      peso: 0.2,
    },
    matematica: {
      questoes: 7,
      peso: 0.2,
    },
    gerais: {
      questoes: 15,
      peso: 0.2,
    },
    especificos: {
      questoes: 10,
      peso: 0.4,
    },
  },
  medio: {
    portugues: {
      questoes: 8,
      peso: 0.2,
    },
    matematica: {
      questoes: 7,
      peso: 0.2,
    },
    gerais: {
      questoes: 15,
      peso: 0.2,
    },
    especificos: {
      questoes: 10,
      peso: 0.4,
    },
  },
  fundamental: {
    portugues: {
      questoes: 8,
      peso: 0.2,
    },
    matematica: {
      questoes: 7,
      peso: 0.2,
    },
    gerais: {
      questoes: 15,
      peso: 0.2,
    },
    especificos: {
      questoes: 10,
      peso: 0.4,
    },
  },
  professor: {
    portugues: {
      questoes: 10,
      peso: 0.194444,
    },
    gerais: {
      questoes: 20,
      peso: 0.180556,
    },
    especificos: {
      questoes: 10,
      peso: 0.444444,
    },
  },
  tecnico: {
    portugues: {
      questoes: 8,
      peso: 0.2,
    },
    matematica: {
      questoes: 7,
      peso: 0.2,
    },
    gerais: {
      questoes: 15,
      peso: 0.2,
    },
    especificos: {
      questoes: 10,
      peso: 0.4,
    },
  },
} as const;

export const CARGOS_BALNEARIO_RINCAO: readonly CargoDoEdital<
  keyof typeof PROVAS_BALNEARIO_RINCAO
>[] = [
  {
    codigo: 1,
    nome: 'Advogado',
    area: 'social_juridico',
    profissoes: ['direito'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 2,
    nome: 'Agente Administrativo',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'medio',
  },
  {
    codigo: 3,
    nome: 'Analista de Licitações',
    area: 'administrativo',
    profissoes: ['licitacao'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 4,
    nome: 'Arquiteto(a)',
    area: 'administrativo',
    profissoes: ['arquitetura'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 5,
    nome: 'Assistente Técnico Pedagógico',
    area: 'educacao',
    profissoes: ['gestao_escolar', 'professor'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 6,
    nome: 'Auditor Fiscal',
    area: 'administrativo',
    profissoes: ['fiscal_tributos'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'medio',
  },
  {
    codigo: 7,
    nome: 'Eletricista',
    area: 'operacional',
    profissoes: ['eletricista'],
    escolaridade: 'fundamental',
    vagas: 1,
    prova: 'fundamental',
  },
  {
    codigo: 8,
    nome: 'Engenheiro Civil',
    area: 'administrativo',
    profissoes: ['engenharia_civil'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 9,
    nome: 'Fiscal Sanitário/Farmacêutico',
    area: 'saude_superior',
    profissoes: ['farmacia', 'vigilancia_saude'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 10,
    nome: 'Fonoaudiólogo(a)',
    area: 'saude_superior',
    profissoes: ['fonoaudiologia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 11,
    nome: 'Monitor(a) de Sistema de Informática',
    area: 'administrativo',
    profissoes: ['ti'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'medio',
  },
  {
    codigo: 12,
    nome: 'Médico(a) Neuropediatra',
    area: 'saude_superior',
    profissoes: ['medicina_especialidade', 'medicina'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 13,
    nome: 'Médico(a) Veterinário(a)',
    area: 'saude_superior',
    profissoes: ['veterinaria'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 14,
    nome: 'Professor(a)',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'professor',
  },
  {
    codigo: 15,
    nome: 'Técnico em Segurança do Trabalho',
    area: 'administrativo',
    profissoes: ['engenharia_civil'],
    escolaridade: 'tecnico',
    vagas: 1,
    prova: 'tecnico',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_BALNEARIO_RINCAO). */
export const COMUNS_DO_CARGO_BALNEARIO_RINCAO: Readonly<Record<number, string>> = {
  '1': 'superior',
  '2': 'medio',
  '3': 'superior',
  '4': 'superior',
  '5': 'superior',
  '6': 'medio',
  '7': 'fundamental',
  '8': 'superior',
  '9': 'superior',
  '10': 'superior',
  '11': 'medio',
  '12': 'superior',
  '13': 'superior',
  '14': 'professor',
  '15': 'tecnico',
};
