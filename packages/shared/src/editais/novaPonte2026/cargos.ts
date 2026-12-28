/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/nova-ponte-mg-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_NOVA_PONTE = {
  superior: {
    portugues: {
      questoes: 10,
      peso: 0.25,
    },
    especificos: {
      questoes: 30,
      peso: 0.25,
    },
  },
} as const;

export const CARGOS_NOVA_PONTE: readonly CargoDoEdital<keyof typeof PROVAS_NOVA_PONTE>[] = [
  {
    codigo: 1,
    nome: 'Docente',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 77,
    prova: 'superior',
  },
  {
    codigo: 2,
    nome: 'Docente Língua Portuguesa',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 4,
    prova: 'superior',
  },
  {
    codigo: 3,
    nome: 'Docente Matemática',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 2,
    prova: 'superior',
  },
  {
    codigo: 4,
    nome: 'Docente História',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 2,
    prova: 'superior',
  },
  {
    codigo: 5,
    nome: 'Docente Geografia',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 6,
    nome: 'Docente Ciências',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 7,
    nome: 'Docente Educação Física',
    area: 'educacao',
    profissoes: ['educacao_fisica'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 8,
    nome: 'Docente Língua Inglesa',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_NOVA_PONTE). */
export const COMUNS_DO_CARGO_NOVA_PONTE: Readonly<Record<number, string>> = {
  '1': 'superior',
  '2': 'superior',
  '3': 'superior',
  '4': 'superior',
  '5': 'superior',
  '6': 'superior',
  '7': 'superior',
  '8': 'superior',
};
