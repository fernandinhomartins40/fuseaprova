/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/nova-alianca-do-ivai-pr-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_NOVA_ALIANCA_DO_IVAI = {
  medio: {
    portugues: {
      questoes: 5,
      peso: 0.2,
    },
    matematica: {
      questoes: 5,
      peso: 0.2,
    },
    gerais: {
      questoes: 10,
      peso: 0.4,
    },
    especificos: {
      questoes: 10,
      peso: 0.4,
    },
  },
} as const;

export const CARGOS_NOVA_ALIANCA_DO_IVAI: readonly CargoDoEdital<
  keyof typeof PROVAS_NOVA_ALIANCA_DO_IVAI
>[] = [
  {
    codigo: 1,
    nome: 'Agente de Combate às Endemias',
    area: 'saude_medio',
    profissoes: ['endemias'],
    escolaridade: 'medio',
    vagas: null,
    prova: 'medio',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_NOVA_ALIANCA_DO_IVAI). */
export const COMUNS_DO_CARGO_NOVA_ALIANCA_DO_IVAI: Readonly<Record<number, string>> = {
  '1': 'medio',
};
