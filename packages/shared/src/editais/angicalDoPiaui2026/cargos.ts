/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/angical-do-piaui-pi-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_ANGICAL_DO_PIAUI = {
  superior: {
    portugues: {
      questoes: 10,
      peso: 0.2,
    },
    matematica: {
      questoes: 5,
      peso: 0.2,
    },
    gerais: {
      questoes: 5,
      peso: 0.2,
    },
    especificos: {
      questoes: 20,
      peso: 0.3,
    },
  },
  tecnico: {
    portugues: {
      questoes: 10,
      peso: 0.2,
    },
    matematica: {
      questoes: 5,
      peso: 0.2,
    },
    gerais: {
      questoes: 5,
      peso: 0.2,
    },
    especificos: {
      questoes: 20,
      peso: 0.3,
    },
  },
  fundamental: {
    portugues: {
      questoes: 10,
      peso: 0.2,
    },
    matematica: {
      questoes: 5,
      peso: 0.2,
    },
    gerais: {
      questoes: 5,
      peso: 0.2,
    },
    especificos: {
      questoes: 20,
      peso: 0.3,
    },
  },
} as const;

export const CARGOS_ANGICAL_DO_PIAUI: readonly CargoDoEdital<
  keyof typeof PROVAS_ANGICAL_DO_PIAUI
>[] = [
  {
    codigo: 1,
    nome: 'Assistente Social',
    area: 'social_juridico',
    profissoes: ['servico_social'],
    escolaridade: 'superior',
    vagas: 2,
    prova: 'superior',
  },
  {
    codigo: 2,
    nome: 'Cirurgião Dentista',
    area: 'saude_superior',
    profissoes: ['odontologia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 3,
    nome: 'Enfermeiro Plantonista',
    area: 'saude_superior',
    profissoes: ['enfermagem'],
    escolaridade: 'superior',
    vagas: 2,
    prova: 'superior',
  },
  {
    codigo: 4,
    nome: 'Farmacêutico',
    area: 'saude_superior',
    profissoes: ['farmacia'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 5,
    nome: 'Fonoaudiólogo',
    area: 'saude_superior',
    profissoes: ['fonoaudiologia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 6,
    nome: 'Médico',
    area: 'saude_superior',
    profissoes: ['medicina'],
    escolaridade: 'superior',
    vagas: 2,
    prova: 'superior',
  },
  {
    codigo: 7,
    nome: 'Psicólogo – 30h',
    area: 'saude_superior',
    profissoes: ['psicologia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 8,
    nome: 'Psicólogo – 40h',
    area: 'saude_superior',
    profissoes: ['psicologia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 9,
    nome: 'Psicopedagogo',
    area: 'educacao',
    profissoes: ['gestao_escolar'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 10,
    nome: 'Técnico em Enfermagem',
    area: 'saude_medio',
    profissoes: ['tecnico_enfermagem'],
    escolaridade: 'tecnico',
    vagas: 5,
    prova: 'tecnico',
  },
  {
    codigo: 11,
    nome: 'Auxiliar de Serviços Gerais',
    area: 'servicos_gerais',
    profissoes: ['servicos_gerais'],
    escolaridade: 'fundamental',
    vagas: 10,
    prova: 'fundamental',
  },
  {
    codigo: 12,
    nome: 'Auxiliar de Vigilância e Zeladoria',
    area: 'operacional',
    profissoes: ['vigia'],
    escolaridade: 'fundamental',
    vagas: 5,
    prova: 'fundamental',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_ANGICAL_DO_PIAUI). */
export const COMUNS_DO_CARGO_ANGICAL_DO_PIAUI: Readonly<Record<number, string>> = {
  '1': 'superior',
  '2': 'superior',
  '3': 'superior',
  '4': 'superior',
  '5': 'superior',
  '6': 'superior',
  '7': 'superior',
  '8': 'superior',
  '9': 'superior',
  '10': 'tecnico',
  '11': 'fundamental',
  '12': 'fundamental',
};
