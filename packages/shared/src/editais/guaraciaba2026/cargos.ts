/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/guaraciaba-sc-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_GUARACIABA = {
  superior: {
    especificos: {
      questoes: 20,
      peso: 0.35,
    },
    portugues: {
      questoes: 10,
      peso: 0.2,
    },
    gerais: {
      questoes: 5,
      peso: 0.2,
    },
  },
  titulos: {
    especificos: {
      questoes: 20,
      peso: 0.285714,
    },
    portugues: {
      questoes: 10,
      peso: 0.285714,
    },
    gerais: {
      questoes: 5,
      peso: 0.285714,
    },
  },
} as const;

export const CARGOS_GUARACIABA: readonly CargoDoEdital<keyof typeof PROVAS_GUARACIABA>[] = [
  {
    codigo: 1,
    nome: 'Assistente Técnico Contábil',
    area: 'administrativo',
    profissoes: ['contabilidade'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 2,
    nome: 'Auditor Fiscal de Tributos',
    area: 'administrativo',
    profissoes: ['fiscal_tributos'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 3,
    nome: 'Engenheiro Civil',
    area: 'administrativo',
    profissoes: ['engenharia_civil'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'titulos',
  },
  {
    codigo: 4,
    nome: 'Professor I (Educação Infantil)',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'titulos',
  },
  {
    codigo: 5,
    nome: 'Psicólogo - SED (Secretaria de Educação)',
    area: 'saude_superior',
    profissoes: ['psicologia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_GUARACIABA). */
export const COMUNS_DO_CARGO_GUARACIABA: Readonly<Record<number, string>> = {
  '1': 'superior',
  '2': 'superior',
  '3': 'superior',
  '4': 'superior',
  '5': 'superior',
};
