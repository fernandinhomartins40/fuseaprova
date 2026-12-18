/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/pinhais-2026-edital-003/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_PINHAIS_003 = {
  fundamental: {
    portugues: {
      questoes: 10,
      peso: 0.15,
    },
    matematica: {
      questoes: 10,
      peso: 0.15,
    },
    gerais: {
      questoes: 10,
      peso: 0.1,
    },
    especificos: {
      questoes: 30,
      peso: 0.2,
    },
  },
  medio: {
    portugues: {
      questoes: 10,
      peso: 0.15,
    },
    matematica: {
      questoes: 10,
      peso: 0.15,
    },
    gerais: {
      questoes: 10,
      peso: 0.1,
    },
    especificos: {
      questoes: 30,
      peso: 0.2,
    },
  },
  superior: {
    portugues: {
      questoes: 10,
      peso: 0.15,
    },
    matematica: {
      questoes: 10,
      peso: 0.15,
    },
    gerais: {
      questoes: 10,
      peso: 0.1,
    },
    especificos: {
      questoes: 30,
      peso: 0.2,
    },
  },
  procurador: {
    portugues: {
      questoes: 10,
      peso: 0.1,
    },
    gerais: {
      questoes: 10,
      peso: 0.1,
    },
    especificos: {
      questoes: 40,
      peso: 0.2,
    },
  },
} as const;

export const CARGOS_PINHAIS_003: readonly CargoDoEdital<keyof typeof PROVAS_PINHAIS_003>[] = [
  {
    codigo: 1,
    nome: 'Auxiliar Operacional',
    area: 'servicos_gerais',
    profissoes: ['servicos_gerais'],
    escolaridade: 'fundamental',
    vagas: 10,
    prova: 'fundamental',
  },
  {
    codigo: 2,
    nome: 'Cuidador I',
    area: 'social_juridico',
    profissoes: ['educador_social'],
    escolaridade: 'fundamental',
    vagas: 3,
    prova: 'fundamental',
  },
  {
    codigo: 3,
    nome: 'Assistente Administrativo',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: 10,
    prova: 'medio',
  },
  {
    codigo: 4,
    nome: 'Pedagogo',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 5,
    prova: 'superior',
  },
  {
    codigo: 5,
    nome: 'Pedagogo da Educação Especial',
    area: 'educacao',
    profissoes: ['professor', 'apoio_escolar'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 6,
    nome: 'Procurador',
    area: 'social_juridico',
    profissoes: ['direito'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'procurador',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_PINHAIS_003). */
export const COMUNS_DO_CARGO_PINHAIS_003: Readonly<Record<number, string>> = {
  '1': 'fundamental',
  '2': 'fundamental',
  '3': 'medio',
  '4': 'pedagogo',
  '5': 'pedagogo',
  '6': 'procurador',
};
