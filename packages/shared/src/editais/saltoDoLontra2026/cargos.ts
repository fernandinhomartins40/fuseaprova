/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/salto-do-lontra-pr-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_SALTO_DO_LONTRA = {
  superior: {
    portugues: {
      questoes: 5,
      peso: 0.3,
    },
    matematica: {
      questoes: 5,
      peso: 0.3,
    },
    gerais: {
      questoes: 5,
      peso: 0.2,
    },
    especificos: {
      questoes: 15,
      peso: 0.4,
    },
  },
} as const;

export const CARGOS_SALTO_DO_LONTRA: readonly CargoDoEdital<keyof typeof PROVAS_SALTO_DO_LONTRA>[] =
  [
    {
      codigo: 1,
      nome: 'Médico Clínico Geral',
      area: 'saude_superior',
      profissoes: ['medicina'],
      escolaridade: 'superior',
      vagas: 1,
      prova: 'superior',
    },
    {
      codigo: 2,
      nome: 'Médico Ginecologista/Obstetra',
      area: 'saude_superior',
      profissoes: ['ginecologia'],
      escolaridade: 'superior',
      vagas: 1,
      prova: 'superior',
    },
    {
      codigo: 3,
      nome: 'Médico Plantonista',
      area: 'saude_superior',
      profissoes: ['medicina'],
      escolaridade: 'superior',
      vagas: 1,
      prova: 'superior',
    },
  ];

/** Conteúdo comum de cada cargo (chave em COMUNS_SALTO_DO_LONTRA). */
export const COMUNS_DO_CARGO_SALTO_DO_LONTRA: Readonly<Record<number, string>> = {
  '1': 'superior',
  '2': 'superior',
  '3': 'superior',
};
