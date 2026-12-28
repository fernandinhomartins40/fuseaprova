/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/sao-miguel-arcanjo-sp-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_SAO_MIGUEL_ARCANJO = {
  fundamental: {
    portugues: {
      questoes: 20,
      peso: 0.25,
    },
    matematica: {
      questoes: 20,
      peso: 0.25,
    },
  },
  medio: {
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
  tecnico: {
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
  superior: {
    portugues: {
      questoes: 10,
      peso: 0.2,
    },
    matematica: {
      questoes: 10,
      peso: 0.2,
    },
    gerais: {
      questoes: 5,
      peso: 0.2,
    },
    especificos: {
      questoes: 25,
      peso: 0.2,
    },
  },
} as const;

export const CARGOS_SAO_MIGUEL_ARCANJO: readonly CargoDoEdital<
  keyof typeof PROVAS_SAO_MIGUEL_ARCANJO
>[] = [
  {
    codigo: 1,
    nome: 'Auxiliar de Serviços Diversos',
    area: 'servicos_gerais',
    profissoes: ['servicos_gerais'],
    escolaridade: 'fundamental',
    vagas: 1,
    prova: 'fundamental',
  },
  {
    codigo: 2,
    nome: 'Trabalhador Braçal',
    area: 'servicos_gerais',
    profissoes: ['servicos_gerais'],
    escolaridade: 'fundamental',
    vagas: null,
    prova: 'fundamental',
  },
  {
    codigo: 3,
    nome: 'Agente de Apoio Escolar',
    area: 'educacao',
    profissoes: ['apoio_escolar'],
    escolaridade: 'medio',
    vagas: 5,
    prova: 'medio',
  },
  {
    codigo: 4,
    nome: 'Auxiliar de Farmácia',
    area: 'saude_medio',
    profissoes: ['farmacia_tecnico'],
    escolaridade: 'tecnico',
    vagas: null,
    prova: 'tecnico',
  },
  {
    codigo: 5,
    nome: 'Técnico em Edificações',
    area: 'administrativo',
    profissoes: ['engenharia_civil'],
    escolaridade: 'tecnico',
    vagas: 1,
    prova: 'tecnico',
  },
  {
    codigo: 6,
    nome: 'Coordenador Pedagógico',
    area: 'educacao',
    profissoes: ['gestao_escolar'],
    escolaridade: 'superior',
    vagas: 5,
    prova: 'superior',
  },
  {
    codigo: 7,
    nome: 'Fonoaudiólogo',
    area: 'saude_superior',
    profissoes: ['fonoaudiologia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 8,
    nome: 'Médico Ginecologista',
    area: 'saude_superior',
    profissoes: ['ginecologia'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
  {
    codigo: 9,
    nome: 'Médico Psiquiatra',
    area: 'saude_superior',
    profissoes: ['medicina_especialidade'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 10,
    nome: 'Médico Ultrassonografista',
    area: 'saude_superior',
    profissoes: ['medicina_especialidade'],
    escolaridade: 'superior',
    vagas: null,
    prova: 'superior',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_SAO_MIGUEL_ARCANJO). */
export const COMUNS_DO_CARGO_SAO_MIGUEL_ARCANJO: Readonly<Record<number, string>> = {
  '1': 'fundamental',
  '2': 'fundamental',
  '3': 'medio',
  '4': 'tecnico',
  '5': 'tecnico',
  '6': 'superior',
  '7': 'superior',
  '8': 'superior',
  '9': 'superior',
  '10': 'superior',
};
