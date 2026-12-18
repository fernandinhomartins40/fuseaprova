/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/cim-amfri-sc-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CIM_AMFRI = {
  superior: {
    portugues: {
      questoes: 10,
      peso: 0.25,
    },
    matematica: {
      questoes: 5,
      peso: 0.25,
    },
    gerais: {
      questoes: 5,
      peso: 0.25,
    },
    especificos: {
      questoes: 20,
      peso: 0.25,
    },
  },
} as const;

export const CARGOS_CIM_AMFRI: readonly CargoDoEdital<keyof typeof PROVAS_CIM_AMFRI>[] = [
  {
    codigo: 1,
    nome: 'Contador',
    area: 'administrativo',
    profissoes: ['contabilidade'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 2,
    nome: 'Médico(a) Veterinário(a)',
    area: 'saude_superior',
    profissoes: ['veterinaria'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CIM_AMFRI). */
export const COMUNS_DO_CARGO_CIM_AMFRI: Readonly<Record<number, string>> = {
  '1': 'superior',
  '2': 'superior',
};
