/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/defensoria-df-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_DEFENSORIA_DF = {
  superior: {
    portugues: {
      questoes: 5,
      peso: 0.084034,
    },
    gerais: {
      questoes: 16,
      peso: 0.084034,
    },
    especificos: {
      questoes: 49,
      peso: 0.168067,
    },
  },
} as const;

export const CARGOS_DEFENSORIA_DF: readonly CargoDoEdital<keyof typeof PROVAS_DEFENSORIA_DF>[] = [
  {
    codigo: 1,
    nome: 'Analista de Apoio à Assistência Judiciária – Direito e Legislação',
    area: 'social_juridico',
    profissoes: ['direito'],
    escolaridade: 'superior',
    vagas: 3,
    prova: 'superior',
  },
  {
    codigo: 2,
    nome: 'Analista de Apoio à Assistência Judiciária – Contabilidade',
    area: 'administrativo',
    profissoes: ['contabilidade'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 3,
    nome: 'Analista de Apoio à Assistência Judiciária – Informática: Banco de Dados',
    area: 'administrativo',
    profissoes: ['ti'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 4,
    nome: 'Analista de Apoio à Assistência Judiciária – Informática: Desenvolvimento de Sistemas',
    area: 'administrativo',
    profissoes: ['ti'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 5,
    nome: 'Analista de Apoio à Assistência Judiciária – Informática: Redes',
    area: 'administrativo',
    profissoes: ['ti'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_DEFENSORIA_DF). */
export const COMUNS_DO_CARGO_DEFENSORIA_DF: Readonly<Record<number, string>> = {
  '1': 'superior',
  '2': 'superior',
  '3': 'superior',
  '4': 'superior',
  '5': 'superior',
};
