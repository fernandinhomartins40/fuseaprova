/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/riqueza-sc-2026-ps/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_RIQUEZA_PS = {
  medio: {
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

export const CARGOS_RIQUEZA_PS: readonly CargoDoEdital<keyof typeof PROVAS_RIQUEZA_PS>[] = [
  {
    codigo: 1,
    nome: 'Técnico em Enfermagem',
    area: 'saude_medio',
    profissoes: ['tecnico_enfermagem'],
    escolaridade: 'tecnico',
    vagas: null,
    prova: 'medio',
  },
  {
    codigo: 2,
    nome: 'Enfermeira de Sobreaviso (20h)',
    area: 'saude_superior',
    profissoes: ['enfermagem'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 3,
    nome: 'Enfermeira de Sobreaviso (40h)',
    area: 'saude_superior',
    profissoes: ['enfermagem'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 4,
    nome: 'Professor de Artes',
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
  {
    codigo: 6,
    nome: 'Professor de Ensino Fundamental',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 7,
    nome: 'Professor de Ensino Infantil',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 8,
    nome: 'Professor de Inglês',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_RIQUEZA_PS). */
export const COMUNS_DO_CARGO_RIQUEZA_PS: Readonly<Record<number, string>> = {
  '1': 'medio',
  '2': 'superior',
  '3': 'superior',
  '4': 'magisterio',
  '5': 'magisterio',
  '6': 'magisterio',
  '7': 'magisterio',
  '8': 'magisterio',
};
