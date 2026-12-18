/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/piranguinho-mg-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_PIRANGUINHO = {
  medio: {
    portugues: {
      questoes: 10,
      peso: 0.4,
    },
    gerais: {
      questoes: 10,
      peso: 0.3,
    },
    matematica: {
      questoes: 10,
      peso: 0.3,
    },
  },
} as const;

export const CARGOS_PIRANGUINHO: readonly CargoDoEdital<keyof typeof PROVAS_PIRANGUINHO>[] = [
  {
    codigo: 1,
    nome: 'Agente Epidemiológico',
    area: 'saude_medio',
    profissoes: ['endemias'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'medio',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_PIRANGUINHO). */
export const COMUNS_DO_CARGO_PIRANGUINHO: Readonly<Record<number, string>> = {
  '1': 'medio',
};
