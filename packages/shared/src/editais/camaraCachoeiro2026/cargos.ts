/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/camara-cachoeiro-de-itapemirim-es-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CAMARA_CACHOEIRO = {
  superior: {
    portugues: {
      questoes: 8,
      peso: 0.2,
    },
    gerais: {
      questoes: 13,
      peso: 0.2,
    },
    matematica: {
      questoes: 4,
      peso: 0.2,
    },
    especificos: {
      questoes: 25,
      peso: 0.2,
    },
  },
} as const;

export const CARGOS_CAMARA_CACHOEIRO: readonly CargoDoEdital<
  keyof typeof PROVAS_CAMARA_CACHOEIRO
>[] = [
  {
    codigo: 1,
    nome: 'Procurador Legislativo',
    area: 'social_juridico',
    profissoes: ['direito'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 2,
    nome: 'Auditor Interno Público',
    area: 'administrativo',
    profissoes: ['controle_interno', 'contabilidade'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 3,
    nome: 'Analista Legislativo – Especialista Contabilidade',
    area: 'administrativo',
    profissoes: ['contabilidade'],
    escolaridade: 'superior',
    vagas: 2,
    prova: 'superior',
  },
  {
    codigo: 4,
    nome: 'Analista Legislativo – Especialista Financeiro',
    area: 'administrativo',
    profissoes: ['contabilidade', 'administracao'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 5,
    nome: 'Analista Legislativo – Especialista Recursos Humanos',
    area: 'administrativo',
    profissoes: ['administracao'],
    escolaridade: 'superior',
    vagas: 2,
    prova: 'superior',
  },
  {
    codigo: 6,
    nome: 'Analista Legislativo – Especialista Comunicação',
    area: 'administrativo',
    profissoes: ['jornalismo'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 7,
    nome: 'Analista Legislativo – Especialista Direito',
    area: 'social_juridico',
    profissoes: ['direito'],
    escolaridade: 'superior',
    vagas: 2,
    prova: 'superior',
  },
  {
    codigo: 8,
    nome: 'Analista Legislativo – Geral',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'superior',
    vagas: 5,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CAMARA_CACHOEIRO). */
export const COMUNS_DO_CARGO_CAMARA_CACHOEIRO: Readonly<Record<number, string>> = {
  '1': 'superior',
  '2': 'superior',
  '3': 'superior',
  '4': 'superior',
  '5': 'superior',
  '6': 'superior',
  '7': 'superior',
  '8': 'superior',
};
