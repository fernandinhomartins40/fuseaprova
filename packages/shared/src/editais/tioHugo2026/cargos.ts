/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/tio-hugo-rs-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_TIO_HUGO = {
  superior: {
    portugues: {
      questoes: 10,
      peso: 0.25,
    },
    gerais: {
      questoes: 18,
      peso: 0.183333,
    },
    especificos: {
      questoes: 12,
      peso: 0.35,
    },
  },
} as const;

export const CARGOS_TIO_HUGO: readonly CargoDoEdital<keyof typeof PROVAS_TIO_HUGO>[] = [
  {
    codigo: 1,
    nome: 'Tesoureiro',
    area: 'administrativo',
    profissoes: ['contabilidade', 'administracao'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_TIO_HUGO). */
export const COMUNS_DO_CARGO_TIO_HUGO: Readonly<Record<number, string>> = {
  '1': 'superior',
};
