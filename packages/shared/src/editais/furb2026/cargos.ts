/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/furb-sc-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_FURB = {
  superior: {
    portugues: {
      questoes: 5,
      peso: 0.5,
    },
    especificos: {
      questoes: 15,
      peso: 0.5,
    },
  },
} as const;

export const CARGOS_FURB: readonly CargoDoEdital<keyof typeof PROVAS_FURB>[] = [
  {
    codigo: 1,
    nome: 'Instrutor de Idiomas – Inglês',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 2,
    nome: 'Instrutor de Idiomas – Italiano',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 3,
    nome: 'Contador',
    area: 'administrativo',
    profissoes: ['contabilidade'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_FURB). */
export const COMUNS_DO_CARGO_FURB: Readonly<Record<number, string>> = {
  '1': 'idiomas',
  '2': 'idiomas',
  '3': 'contador',
};
