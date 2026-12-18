/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/lajeado-grande-sc-2026-ps/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_LAJEADO_GRANDE_PS = {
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

export const CARGOS_LAJEADO_GRANDE_PS: readonly CargoDoEdital<
  keyof typeof PROVAS_LAJEADO_GRANDE_PS
>[] = [
  {
    codigo: 1,
    nome: 'Professor – Anos Iniciais',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 2,
    nome: 'Professor – Educação Infantil',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 3,
    nome: 'Professor – Educação Especial',
    area: 'educacao',
    profissoes: ['professor', 'apoio_escolar'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 4,
    nome: 'Professor de Arte',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 5,
    nome: 'Professor de Educação Física',
    area: 'educacao',
    profissoes: ['educacao_fisica'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_LAJEADO_GRANDE_PS). */
export const COMUNS_DO_CARGO_LAJEADO_GRANDE_PS: Readonly<Record<number, string>> = {
  '1': 'superior',
  '2': 'superior',
  '3': 'superior',
  '4': 'superior',
  '5': 'superior',
};
