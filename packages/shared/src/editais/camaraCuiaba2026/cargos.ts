/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/camara-cuiaba-mt-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CAMARA_CUIABA = {
  medio: {
    portugues: {
      questoes: 5,
      peso: 0.1,
    },
    matematica: {
      questoes: 4,
      peso: 0.1,
    },
    gerais: {
      questoes: 21,
      peso: 0.1,
    },
    especificos: {
      questoes: 40,
      peso: 0.175,
    },
  },
  superior: {
    portugues: {
      questoes: 5,
      peso: 0.1,
    },
    matematica: {
      questoes: 5,
      peso: 0.1,
    },
    gerais: {
      questoes: 20,
      peso: 0.1,
    },
    especificos: {
      questoes: 40,
      peso: 0.175,
    },
  },
} as const;

export const CARGOS_CAMARA_CUIABA: readonly CargoDoEdital<keyof typeof PROVAS_CAMARA_CUIABA>[] = [
  {
    codigo: 1,
    nome: 'Técnico Legislativo',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: 11,
    prova: 'medio',
  },
  {
    codigo: 2,
    nome: 'Técnico Legislativo - Sonorização',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: 2,
    prova: 'medio',
  },
  {
    codigo: 3,
    nome: 'Técnico Legislativo - Cerimonial',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: 2,
    prova: 'medio',
  },
  {
    codigo: 4,
    nome: 'Analista Legislativo',
    area: 'administrativo',
    profissoes: ['administracao', 'administrativo'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 5,
    nome: 'Analista Legislativo - Tecnologia da Informação',
    area: 'administrativo',
    profissoes: ['ti'],
    escolaridade: 'superior',
    vagas: 5,
    prova: 'superior',
  },
  {
    codigo: 6,
    nome: 'Analista Legislativo - Segurança do Trabalho',
    area: 'administrativo',
    profissoes: ['engenharia_civil'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 7,
    nome: 'Analista Legislativo - Psicólogo',
    area: 'saude_superior',
    profissoes: ['psicologia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 8,
    nome: 'Analista Legislativo - Assistente Social',
    area: 'social_juridico',
    profissoes: ['servico_social'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 9,
    nome: 'Analista Legislativo - Jornalismo',
    area: 'administrativo',
    profissoes: ['jornalismo'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 10,
    nome: 'Contador',
    area: 'administrativo',
    profissoes: ['contabilidade'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 11,
    nome: 'Controlador Interno',
    area: 'administrativo',
    profissoes: ['controle_interno', 'contabilidade'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CAMARA_CUIABA). */
export const COMUNS_DO_CARGO_CAMARA_CUIABA: Readonly<Record<number, string>> = {
  '1': 'medio',
  '2': 'medio',
  '3': 'medio',
  '4': 'superior',
  '5': 'superior',
  '6': 'superior',
  '7': 'superior',
  '8': 'superior',
  '9': 'superior',
  '10': 'superior',
  '11': 'superior',
};
