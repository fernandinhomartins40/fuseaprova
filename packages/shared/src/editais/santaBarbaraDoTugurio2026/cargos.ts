/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/santa-barbara-do-tugurio-mg-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_SANTA_BARBARA_DO_TUGURIO = {
  superior: {
    portugues: {
      questoes: 10,
      peso: 0.2,
    },
    gerais: {
      questoes: 20,
      peso: 0.25,
    },
    especificos: {
      questoes: 10,
      peso: 0.3,
    },
  },
  c6: {
    portugues: {
      questoes: 10,
      peso: 0.2,
    },
    gerais: {
      questoes: 10,
      peso: 0.2,
    },
    especificos: {
      questoes: 20,
      peso: 0.3,
    },
  },
  c7: {
    portugues: {
      questoes: 10,
      peso: 0.2,
    },
    gerais: {
      questoes: 10,
      peso: 0.2,
    },
    especificos: {
      questoes: 20,
      peso: 0.3,
    },
  },
  c8: {
    portugues: {
      questoes: 10,
      peso: 0.2,
    },
    gerais: {
      questoes: 10,
      peso: 0.2,
    },
    especificos: {
      questoes: 20,
      peso: 0.3,
    },
  },
  c9: {
    portugues: {
      questoes: 10,
      peso: 0.2,
    },
    gerais: {
      questoes: 10,
      peso: 0.2,
    },
    especificos: {
      questoes: 20,
      peso: 0.3,
    },
  },
  medio: {
    portugues: {
      questoes: 10,
      peso: 0.3,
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
      questoes: 10,
      peso: 0.3,
    },
  },
  tecnico: {
    portugues: {
      questoes: 10,
      peso: 0.3,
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
      questoes: 10,
      peso: 0.3,
    },
  },
  fundamental: {
    portugues: {
      questoes: 10,
      peso: 0.3,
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
      questoes: 10,
      peso: 0.3,
    },
  },
  c21: {
    portugues: {
      questoes: 10,
      peso: 0.3,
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
      questoes: 10,
      peso: 0.3,
    },
  },
  c22: {
    portugues: {
      questoes: 10,
      peso: 0.3,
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
      questoes: 10,
      peso: 0.3,
    },
  },
  c23: {
    portugues: {
      questoes: 10,
      peso: 0.3,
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
      questoes: 10,
      peso: 0.3,
    },
  },
  c24: {
    portugues: {
      questoes: 10,
      peso: 0.3,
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
      questoes: 10,
      peso: 0.3,
    },
  },
} as const;

export const CARGOS_SANTA_BARBARA_DO_TUGURIO: readonly CargoDoEdital<
  keyof typeof PROVAS_SANTA_BARBARA_DO_TUGURIO
>[] = [
  {
    codigo: 1,
    nome: 'Enfermeiro',
    area: 'saude_superior',
    profissoes: ['enfermagem'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 2,
    nome: 'Farmacêutico',
    area: 'saude_superior',
    profissoes: ['farmacia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 3,
    nome: 'Médico Atenção Básica',
    area: 'saude_superior',
    profissoes: ['medicina'],
    escolaridade: 'superior',
    vagas: 2,
    prova: 'superior',
  },
  {
    codigo: 4,
    nome: 'Médico Veterinário',
    area: 'saude_superior',
    profissoes: ['veterinaria'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 5,
    nome: 'Odontólogo',
    area: 'saude_superior',
    profissoes: ['odontologia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 6,
    nome: 'Pedagogo',
    area: 'educacao',
    profissoes: ['gestao_escolar', 'professor'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'c6',
  },
  {
    codigo: 7,
    nome: 'Professor de Apoio',
    area: 'educacao',
    profissoes: ['professor', 'apoio_escolar'],
    escolaridade: 'superior',
    vagas: 4,
    prova: 'c7',
  },
  {
    codigo: 8,
    nome: 'Professor PI',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'c8',
  },
  {
    codigo: 9,
    nome: 'Professor PII',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 3,
    prova: 'c9',
  },
  {
    codigo: 10,
    nome: 'Assistente Administrativo',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: null,
    prova: 'medio',
  },
  {
    codigo: 11,
    nome: 'Assistente Educacional',
    area: 'educacao',
    profissoes: ['apoio_escolar'],
    escolaridade: 'medio',
    vagas: null,
    prova: 'medio',
  },
  {
    codigo: 12,
    nome: 'Auxiliar de Consultório Dentário',
    area: 'saude_medio',
    profissoes: ['saude_bucal'],
    escolaridade: 'tecnico',
    vagas: null,
    prova: 'tecnico',
  },
  {
    codigo: 13,
    nome: 'Auxiliar de Serviços em Saúde',
    area: 'saude_medio',
    profissoes: ['tecnico_enfermagem'],
    escolaridade: 'tecnico',
    vagas: 1,
    prova: 'tecnico',
  },
  {
    codigo: 14,
    nome: 'Fiscal de Tributos, Obras e Posturas',
    area: 'administrativo',
    profissoes: ['fiscal_obras', 'fiscal_tributos'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'medio',
  },
  {
    codigo: 15,
    nome: 'Agente Administrativo',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'fundamental',
    vagas: null,
    prova: 'fundamental',
  },
  {
    codigo: 16,
    nome: 'Condutor de Máquinas Leves',
    area: 'operacional',
    profissoes: ['operador_maquinas'],
    escolaridade: 'fundamental',
    vagas: 1,
    prova: 'fundamental',
  },
  {
    codigo: 17,
    nome: 'Condutor de Máquinas Pesadas',
    area: 'operacional',
    profissoes: ['operador_maquinas'],
    escolaridade: 'fundamental',
    vagas: 1,
    prova: 'fundamental',
  },
  {
    codigo: 18,
    nome: 'Condutor de Veículos',
    area: 'operacional',
    profissoes: ['motorista'],
    escolaridade: 'fundamental',
    vagas: 4,
    prova: 'fundamental',
  },
  {
    codigo: 19,
    nome: 'Oficial de Serviços Públicos',
    area: 'operacional',
    profissoes: ['pedreiro', 'eletricista'],
    escolaridade: 'fundamental',
    vagas: 1,
    prova: 'fundamental',
  },
  {
    codigo: 20,
    nome: 'Servente Escolar',
    area: 'servicos_gerais',
    profissoes: ['servicos_gerais', 'merenda'],
    escolaridade: 'fundamental',
    vagas: 4,
    prova: 'fundamental',
  },
  {
    codigo: 21,
    nome: 'Auxiliar Administrativo',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'fundamental',
    vagas: 4,
    prova: 'c21',
  },
  {
    codigo: 22,
    nome: 'Auxiliar de Serviços Gerais',
    area: 'servicos_gerais',
    profissoes: ['servicos_gerais'],
    escolaridade: 'fundamental',
    vagas: 1,
    prova: 'c22',
  },
  {
    codigo: 23,
    nome: 'Auxiliar de Serviços Públicos',
    area: 'servicos_gerais',
    profissoes: ['servicos_gerais'],
    escolaridade: 'fundamental',
    vagas: 4,
    prova: 'c23',
  },
  {
    codigo: 24,
    nome: 'Gari',
    area: 'operacional',
    profissoes: ['coletor'],
    escolaridade: 'fundamental',
    vagas: 2,
    prova: 'c24',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_SANTA_BARBARA_DO_TUGURIO). */
export const COMUNS_DO_CARGO_SANTA_BARBARA_DO_TUGURIO: Readonly<Record<number, string>> = {
  '1': 'superior',
  '2': 'superior',
  '3': 'superior',
  '4': 'superior',
  '5': 'superior',
  '6': 'superior_educacao',
  '7': 'superior_educacao',
  '8': 'superior_educacao',
  '9': 'superior_educacao',
  '10': 'medio',
  '11': 'medio',
  '12': 'tecnico',
  '13': 'tecnico',
  '14': 'medio',
  '15': 'fundamental',
  '16': 'fundamental',
  '17': 'fundamental',
  '18': 'fundamental',
  '19': 'fundamental',
  '20': 'fundamental',
  '21': 'fundamental_incompleto',
  '22': 'fundamental_incompleto',
  '23': 'fundamental_incompleto',
  '24': 'fundamental_incompleto',
};
