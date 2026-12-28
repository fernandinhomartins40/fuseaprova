/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/camara-taboao-da-serra-sp-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CAMARA_TABOAO_DA_SERRA = {
  fundamental: {
    portugues: {
      questoes: 15,
      peso: 0.25,
    },
    matematica: {
      questoes: 10,
      peso: 0.25,
    },
    gerais: {
      questoes: 5,
      peso: 0.25,
    },
    especificos: {
      questoes: 10,
      peso: 0.25,
    },
  },
  medio: {
    portugues: {
      questoes: 20,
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
      questoes: 10,
      peso: 0.2,
    },
  },
  tecnico: {
    portugues: {
      questoes: 20,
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
      questoes: 10,
      peso: 0.2,
    },
  },
  superior: {
    portugues: {
      questoes: 25,
      peso: 0.166667,
    },
    matematica: {
      questoes: 10,
      peso: 0.166667,
    },
    gerais: {
      questoes: 10,
      peso: 0.166667,
    },
    especificos: {
      questoes: 15,
      peso: 0.166667,
    },
  },
} as const;

export const CARGOS_CAMARA_TABOAO_DA_SERRA: readonly CargoDoEdital<
  keyof typeof PROVAS_CAMARA_TABOAO_DA_SERRA
>[] = [
  {
    codigo: 1,
    nome: 'Auxiliar de Serviços Gerais',
    area: 'servicos_gerais',
    profissoes: ['servicos_gerais'],
    escolaridade: 'fundamental',
    vagas: 4,
    prova: 'fundamental',
  },
  {
    codigo: 2,
    nome: 'Almoxarife',
    area: 'administrativo',
    profissoes: ['almoxarife'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'medio',
  },
  {
    codigo: 3,
    nome: 'Auxiliar de Administração',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: 6,
    prova: 'medio',
  },
  {
    codigo: 4,
    nome: 'Recepcionista',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: 5,
    prova: 'medio',
  },
  {
    codigo: 5,
    nome: 'Técnico de Manutenção',
    area: 'operacional',
    profissoes: ['eletricista'],
    escolaridade: 'tecnico',
    vagas: 1,
    prova: 'tecnico',
  },
  {
    codigo: 6,
    nome: 'Vigia',
    area: 'operacional',
    profissoes: ['vigia'],
    escolaridade: 'medio',
    vagas: 2,
    prova: 'medio',
  },
  {
    codigo: 7,
    nome: 'Controlador Interno',
    area: 'administrativo',
    profissoes: ['controle_interno'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 8,
    nome: 'Ouvidor',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CAMARA_TABOAO_DA_SERRA). */
export const COMUNS_DO_CARGO_CAMARA_TABOAO_DA_SERRA: Readonly<Record<number, string>> = {
  '1': 'fundamental',
  '2': 'medio',
  '3': 'medio',
  '4': 'medio',
  '5': 'tecnico',
  '6': 'medio',
  '7': 'superior',
  '8': 'superior',
};
