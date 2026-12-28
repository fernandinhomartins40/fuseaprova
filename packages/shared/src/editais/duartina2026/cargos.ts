/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/duartina-sp-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_DUARTINA = {
  superior: {
    especificos: {
      questoes: 60,
      peso: 0.166667,
    },
  },
  c17: {
    portugues: {
      questoes: 20,
      peso: 0.1,
    },
    matematica: {
      questoes: 15,
      peso: 0.1,
    },
    gerais: {
      questoes: 15,
      peso: 0.166667,
    },
    especificos: {
      questoes: 20,
      peso: 0.2,
    },
  },
  c18: {
    portugues: {
      questoes: 20,
      peso: 0.1,
    },
    matematica: {
      questoes: 15,
      peso: 0.1,
    },
    gerais: {
      questoes: 15,
      peso: 0.166667,
    },
    especificos: {
      questoes: 20,
      peso: 0.2,
    },
  },
  c19: {
    portugues: {
      questoes: 15,
      peso: 0.1,
    },
    matematica: {
      questoes: 15,
      peso: 0.1,
    },
    gerais: {
      questoes: 30,
      peso: 0.166667,
    },
    especificos: {
      questoes: 10,
      peso: 0.2,
    },
  },
  c20: {
    portugues: {
      questoes: 15,
      peso: 0.1,
    },
    matematica: {
      questoes: 15,
      peso: 0.1,
    },
    gerais: {
      questoes: 20,
      peso: 0.15,
    },
    especificos: {
      questoes: 20,
      peso: 0.2,
    },
  },
  c21: {
    portugues: {
      questoes: 10,
      peso: 0.1,
    },
    matematica: {
      questoes: 15,
      peso: 0.1,
    },
    gerais: {
      questoes: 25,
      peso: 0.14,
    },
    especificos: {
      questoes: 20,
      peso: 0.2,
    },
  },
  c22: {
    portugues: {
      questoes: 15,
      peso: 0.1,
    },
    matematica: {
      questoes: 15,
      peso: 0.1,
    },
    gerais: {
      questoes: 30,
      peso: 0.166667,
    },
    especificos: {
      questoes: 10,
      peso: 0.2,
    },
  },
  c23: {
    portugues: {
      questoes: 15,
      peso: 0.1,
    },
    matematica: {
      questoes: 10,
      peso: 0.1,
    },
    gerais: {
      questoes: 35,
      peso: 0.157143,
    },
    especificos: {
      questoes: 10,
      peso: 0.2,
    },
  },
  c24: {
    portugues: {
      questoes: 10,
      peso: 0.1,
    },
    matematica: {
      questoes: 10,
      peso: 0.1,
    },
    gerais: {
      questoes: 20,
      peso: 0.1,
    },
    especificos: {
      questoes: 30,
      peso: 0.2,
    },
  },
  c25: {
    portugues: {
      questoes: 10,
      peso: 0.1,
    },
    matematica: {
      questoes: 10,
      peso: 0.1,
    },
    gerais: {
      questoes: 20,
      peso: 0.1,
    },
    especificos: {
      questoes: 30,
      peso: 0.2,
    },
  },
  c26: {
    portugues: {
      questoes: 10,
      peso: 0.1,
    },
    matematica: {
      questoes: 10,
      peso: 0.1,
    },
    gerais: {
      questoes: 20,
      peso: 0.1,
    },
    especificos: {
      questoes: 30,
      peso: 0.2,
    },
  },
  c27: {
    portugues: {
      questoes: 10,
      peso: 0.2,
    },
    matematica: {
      questoes: 20,
      peso: 0.2,
    },
    gerais: {
      questoes: 20,
      peso: 0.2,
    },
  },
  c28: {
    portugues: {
      questoes: 10,
      peso: 0.2,
    },
    matematica: {
      questoes: 20,
      peso: 0.2,
    },
    gerais: {
      questoes: 20,
      peso: 0.2,
    },
  },
  c29: {
    portugues: {
      questoes: 10,
      peso: 0.2,
    },
    matematica: {
      questoes: 20,
      peso: 0.2,
    },
    gerais: {
      questoes: 20,
      peso: 0.2,
    },
  },
  c30: {
    portugues: {
      questoes: 10,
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
      questoes: 20,
      peso: 0.2,
    },
  },
  c31: {
    portugues: {
      questoes: 10,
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
      questoes: 20,
      peso: 0.2,
    },
  },
  c32: {
    portugues: {
      questoes: 15,
      peso: 0.2,
    },
    matematica: {
      questoes: 15,
      peso: 0.2,
    },
    gerais: {
      questoes: 20,
      peso: 0.2,
    },
  },
} as const;

export const CARGOS_DUARTINA: readonly CargoDoEdital<keyof typeof PROVAS_DUARTINA>[] = [
  {
    codigo: 1,
    nome: 'Procurador Jurídico',
    area: 'social_juridico',
    profissoes: ['direito'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 2,
    nome: 'Controlador Interno',
    area: 'administrativo',
    profissoes: ['controle_interno'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 3,
    nome: 'Enfermeiro PSF',
    area: 'saude_superior',
    profissoes: ['enfermagem'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 4,
    nome: 'Médico PSF',
    area: 'saude_superior',
    profissoes: ['medicina'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 5,
    nome: 'Engenheiro Civil',
    area: 'administrativo',
    profissoes: ['engenharia_civil'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 6,
    nome: 'Farmacêutico',
    area: 'saude_superior',
    profissoes: ['farmacia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 7,
    nome: 'Assistente Social',
    area: 'social_juridico',
    profissoes: ['servico_social'],
    escolaridade: 'superior',
    vagas: 2,
    prova: 'superior',
  },
  {
    codigo: 8,
    nome: 'Nutricionista',
    area: 'saude_superior',
    profissoes: ['nutricao'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 9,
    nome: 'Psicólogo',
    area: 'saude_superior',
    profissoes: ['psicologia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 10,
    nome: 'Fonoaudiólogo',
    area: 'saude_superior',
    profissoes: ['fonoaudiologia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 11,
    nome: 'Professor de Educação Básica',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 8,
    prova: 'superior',
  },
  {
    codigo: 12,
    nome: 'Professor de Atendimento Especializado',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 13,
    nome: 'Professor de Educação Física',
    area: 'educacao',
    profissoes: ['educacao_fisica'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 14,
    nome: 'Professor de Língua Inglesa',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 15,
    nome: 'Engenheiro Agrônomo',
    area: 'administrativo',
    profissoes: ['agronomia'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 16,
    nome: 'Médico Veterinário',
    area: 'saude_superior',
    profissoes: ['veterinaria'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 17,
    nome: 'Agente de Endemias',
    area: 'saude_medio',
    profissoes: ['endemias'],
    escolaridade: 'medio',
    vagas: 3,
    prova: 'c17',
  },
  {
    codigo: 18,
    nome: 'Agente Comunitário de Saúde',
    area: 'saude_medio',
    profissoes: ['acs'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'c18',
  },
  {
    codigo: 19,
    nome: 'Apoio Administrativo',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: null,
    prova: 'c19',
  },
  {
    codigo: 20,
    nome: 'Assistente de Saúde Bucal',
    area: 'saude_medio',
    profissoes: ['saude_bucal'],
    escolaridade: 'medio',
    vagas: 3,
    prova: 'c20',
  },
  {
    codigo: 21,
    nome: 'Fiscal Tributário',
    area: 'administrativo',
    profissoes: ['fiscal_tributos'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'c21',
  },
  {
    codigo: 22,
    nome: 'Fiscal de Posturas',
    area: 'administrativo',
    profissoes: ['fiscal_obras'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'c22',
  },
  {
    codigo: 23,
    nome: 'Oficial de Gabinete',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: null,
    prova: 'c23',
  },
  {
    codigo: 24,
    nome: 'Técnico de Enfermagem PSF',
    area: 'saude_medio',
    profissoes: ['tecnico_enfermagem'],
    escolaridade: 'tecnico',
    vagas: 3,
    prova: 'c24',
  },
  {
    codigo: 25,
    nome: 'Técnico de Segurança do Trabalho',
    area: 'administrativo',
    profissoes: ['engenharia_civil'],
    escolaridade: 'tecnico',
    vagas: 1,
    prova: 'c25',
  },
  {
    codigo: 26,
    nome: 'Técnico em Processamento de Dados',
    area: 'administrativo',
    profissoes: ['ti'],
    escolaridade: 'tecnico',
    vagas: null,
    prova: 'c26',
  },
  {
    codigo: 27,
    nome: 'Auxiliar Operacional',
    area: 'servicos_gerais',
    profissoes: ['servicos_gerais'],
    escolaridade: 'fundamental',
    vagas: 13,
    prova: 'c27',
  },
  {
    codigo: 28,
    nome: 'Eletricista',
    area: 'operacional',
    profissoes: ['eletricista'],
    escolaridade: 'fundamental',
    vagas: 2,
    prova: 'c28',
  },
  {
    codigo: 29,
    nome: 'Merendeira',
    area: 'servicos_gerais',
    profissoes: ['merenda'],
    escolaridade: 'fundamental',
    vagas: 2,
    prova: 'c29',
  },
  {
    codigo: 30,
    nome: 'Motorista',
    area: 'operacional',
    profissoes: ['motorista'],
    escolaridade: 'medio',
    vagas: 2,
    prova: 'c30',
  },
  {
    codigo: 31,
    nome: 'Operador de Máquinas',
    area: 'operacional',
    profissoes: ['operador_maquinas'],
    escolaridade: 'fundamental',
    vagas: 2,
    prova: 'c31',
  },
  {
    codigo: 32,
    nome: 'Pedreiro',
    area: 'operacional',
    profissoes: ['pedreiro'],
    escolaridade: 'fundamental',
    vagas: 5,
    prova: 'c32',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_DUARTINA). */
export const COMUNS_DO_CARGO_DUARTINA: Readonly<Record<number, string>> = {
  '1': 'superior',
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
  '14': 'superior',
  '15': 'superior',
  '16': 'superior',
  '17': 'medio',
  '18': 'medio',
  '19': 'medio',
  '20': 'medio',
  '21': 'medio',
  '22': 'medio',
  '23': 'medio',
  '24': 'tecnico',
  '25': 'tecnico',
  '26': 'tecnico',
  '27': 'fundamental',
  '28': 'fundamental',
  '29': 'fundamental',
  '30': 'medio_operacional',
  '31': 'fundamental',
  '32': 'fundamental',
};
