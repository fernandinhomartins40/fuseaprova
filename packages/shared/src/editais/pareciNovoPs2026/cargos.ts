/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/pareci-novo-rs-2026-ps/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_PARECI_NOVO_PS = {
  medio: {
    portugues: {
      questoes: 10,
      peso: 0.2,
    },
    matematica: {
      questoes: 8,
      peso: 0.2,
    },
    gerais: {
      questoes: 12,
      peso: 0.2,
    },
    especificos: {
      questoes: 10,
      peso: 0.4,
    },
  },
} as const;

export const CARGOS_PARECI_NOVO_PS: readonly CargoDoEdital<keyof typeof PROVAS_PARECI_NOVO_PS>[] = [
  {
    codigo: 1,
    nome: 'Agente Comunitário de Saúde – Área I: Centro',
    area: 'saude_medio',
    profissoes: ['acs'],
    escolaridade: 'medio',
    vagas: null,
    prova: 'medio',
  },
  {
    codigo: 2,
    nome: 'Agente de Combate às Endemias',
    area: 'saude_medio',
    profissoes: ['endemias'],
    escolaridade: 'medio',
    vagas: null,
    prova: 'medio',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_PARECI_NOVO_PS). */
export const COMUNS_DO_CARGO_PARECI_NOVO_PS: Readonly<Record<number, string>> = {
  '1': 'medio',
  '2': 'medio',
};
