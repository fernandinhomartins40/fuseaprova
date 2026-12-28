/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/sao-jose-do-divino-mg-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_SAO_JOSE_DO_DIVINO = {
  medio: {
    portugues: {
      questoes: 10,
      peso: 0.3,
    },
    gerais: {
      questoes: 20,
      peso: 0.1,
    },
    especificos: {
      questoes: 10,
      peso: 0.5,
    },
  },
  c2: {
    portugues: {
      questoes: 10,
      peso: 0.3,
    },
    gerais: {
      questoes: 20,
      peso: 0.1,
    },
    especificos: {
      questoes: 10,
      peso: 0.5,
    },
  },
  c3: {
    portugues: {
      questoes: 10,
      peso: 0.3,
    },
    gerais: {
      questoes: 20,
      peso: 0.1,
    },
    especificos: {
      questoes: 10,
      peso: 0.5,
    },
  },
  superior: {
    portugues: {
      questoes: 10,
      peso: 0.3,
    },
    gerais: {
      questoes: 20,
      peso: 0.1,
    },
    especificos: {
      questoes: 10,
      peso: 0.5,
    },
  },
  c7: {
    portugues: {
      questoes: 10,
      peso: 0.3,
    },
    gerais: {
      questoes: 20,
      peso: 0.1,
    },
    especificos: {
      questoes: 10,
      peso: 0.5,
    },
  },
  c8: {
    portugues: {
      questoes: 20,
      peso: 0.3,
    },
    matematica: {
      questoes: 20,
      peso: 0.2,
    },
  },
  c10: {
    portugues: {
      questoes: 10,
      peso: 0.3,
    },
    gerais: {
      questoes: 20,
      peso: 0.1,
    },
    especificos: {
      questoes: 10,
      peso: 0.5,
    },
  },
  c12: {
    portugues: {
      questoes: 10,
      peso: 0.3,
    },
    gerais: {
      questoes: 20,
      peso: 0.1,
    },
    especificos: {
      questoes: 10,
      peso: 0.5,
    },
  },
  c13: {
    portugues: {
      questoes: 10,
      peso: 0.3,
    },
    gerais: {
      questoes: 20,
      peso: 0.1,
    },
    especificos: {
      questoes: 10,
      peso: 0.5,
    },
  },
  c14: {
    portugues: {
      questoes: 20,
      peso: 0.3,
    },
    matematica: {
      questoes: 20,
      peso: 0.2,
    },
  },
  c15: {
    portugues: {
      questoes: 10,
      peso: 0.3,
    },
    gerais: {
      questoes: 20,
      peso: 0.1,
    },
    especificos: {
      questoes: 10,
      peso: 0.5,
    },
  },
  fundamental: {
    portugues: {
      questoes: 20,
      peso: 0.15,
    },
    matematica: {
      questoes: 10,
      peso: 0.2,
    },
    especificos: {
      questoes: 10,
      peso: 0.5,
    },
  },
  c19: {
    portugues: {
      questoes: 10,
      peso: 0.3,
    },
    gerais: {
      questoes: 20,
      peso: 0.1,
    },
    especificos: {
      questoes: 10,
      peso: 0.5,
    },
  },
  c22: {
    portugues: {
      questoes: 10,
      peso: 0.3,
    },
    gerais: {
      questoes: 10,
      peso: 0.1,
    },
    especificos: {
      questoes: 20,
      peso: 0.3,
    },
  },
  c23: {
    portugues: {
      questoes: 10,
      peso: 0.3,
    },
    gerais: {
      questoes: 10,
      peso: 0.1,
    },
    especificos: {
      questoes: 20,
      peso: 0.3,
    },
  },
  c24: {
    portugues: {
      questoes: 10,
      peso: 0.3,
    },
    gerais: {
      questoes: 10,
      peso: 0.1,
    },
    especificos: {
      questoes: 20,
      peso: 0.3,
    },
  },
  c25: {
    portugues: {
      questoes: 10,
      peso: 0.3,
    },
    gerais: {
      questoes: 20,
      peso: 0.1,
    },
    especificos: {
      questoes: 10,
      peso: 0.5,
    },
  },
  tecnico: {
    portugues: {
      questoes: 10,
      peso: 0.3,
    },
    gerais: {
      questoes: 20,
      peso: 0.1,
    },
    especificos: {
      questoes: 10,
      peso: 0.5,
    },
  },
  c28: {
    portugues: {
      questoes: 10,
      peso: 0.3,
    },
    gerais: {
      questoes: 20,
      peso: 0.1,
    },
    especificos: {
      questoes: 10,
      peso: 0.5,
    },
  },
  c29: {
    portugues: {
      questoes: 20,
      peso: 0.3,
    },
    matematica: {
      questoes: 20,
      peso: 0.2,
    },
  },
} as const;

export const CARGOS_SAO_JOSE_DO_DIVINO: readonly CargoDoEdital<
  keyof typeof PROVAS_SAO_JOSE_DO_DIVINO
>[] = [
  {
    codigo: 1,
    nome: 'Agente Administrativo',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'medio',
  },
  {
    codigo: 2,
    nome: 'Agente Comunitário de Saúde',
    area: 'saude_medio',
    profissoes: ['acs'],
    escolaridade: 'medio',
    vagas: 4,
    prova: 'c2',
  },
  {
    codigo: 3,
    nome: 'Agente de Combate a Endemias',
    area: 'saude_medio',
    profissoes: ['endemias'],
    escolaridade: 'medio',
    vagas: 2,
    prova: 'c3',
  },
  {
    codigo: 4,
    nome: 'Almoxarife',
    area: 'administrativo',
    profissoes: ['almoxarife'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'medio',
  },
  {
    codigo: 5,
    nome: 'Assistente Social da Educação',
    area: 'social_juridico',
    profissoes: ['servico_social'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 6,
    nome: 'Auxiliar Administrativo',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'medio',
  },
  {
    codigo: 7,
    nome: 'Auxiliar de Laboratório',
    area: 'saude_medio',
    profissoes: ['farmacia_tecnico'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'c7',
  },
  {
    codigo: 8,
    nome: 'Auxiliar de Serviços Gerais / Agente de Limpeza Urbana / Agente Operacional / Oficial de Serviços',
    area: 'servicos_gerais',
    profissoes: ['servicos_gerais'],
    escolaridade: 'fundamental',
    vagas: 10,
    prova: 'c8',
  },
  {
    codigo: 9,
    nome: 'Eletricista',
    area: 'operacional',
    profissoes: ['eletricista'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'medio',
  },
  {
    codigo: 10,
    nome: 'Enfermeiro Plantonista',
    area: 'saude_superior',
    profissoes: ['enfermagem'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'c10',
  },
  {
    codigo: 11,
    nome: 'Engenheiro Civil',
    area: 'administrativo',
    profissoes: ['engenharia_civil'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 12,
    nome: 'Fiscal Sanitário',
    area: 'saude_medio',
    profissoes: ['vigilancia_saude'],
    escolaridade: 'medio',
    vagas: 3,
    prova: 'c12',
  },
  {
    codigo: 13,
    nome: 'Fisioterapeuta I',
    area: 'saude_superior',
    profissoes: ['fisioterapia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'c13',
  },
  {
    codigo: 14,
    nome: 'Gari',
    area: 'operacional',
    profissoes: ['coletor'],
    escolaridade: 'fundamental',
    vagas: 5,
    prova: 'c14',
  },
  {
    codigo: 15,
    nome: 'Médico Veterinário',
    area: 'saude_superior',
    profissoes: ['veterinaria'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'c15',
  },
  {
    codigo: 16,
    nome: 'Monitor de Biblioteca',
    area: 'administrativo',
    profissoes: ['administrativo'],
    escolaridade: 'medio',
    vagas: 1,
    prova: 'medio',
  },
  {
    codigo: 17,
    nome: 'Monitor Educacional',
    area: 'educacao',
    profissoes: ['apoio_escolar'],
    escolaridade: 'medio',
    vagas: 5,
    prova: 'medio',
  },
  {
    codigo: 18,
    nome: 'Motorista',
    area: 'operacional',
    profissoes: ['motorista'],
    escolaridade: 'fundamental',
    vagas: 3,
    prova: 'fundamental',
  },
  {
    codigo: 19,
    nome: 'Odontólogo',
    area: 'saude_superior',
    profissoes: ['odontologia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'c19',
  },
  {
    codigo: 20,
    nome: 'Operador de Máquinas Leves',
    area: 'operacional',
    profissoes: ['operador_maquinas'],
    escolaridade: 'fundamental',
    vagas: 1,
    prova: 'fundamental',
  },
  {
    codigo: 21,
    nome: 'Operador de Máquinas Pesadas',
    area: 'operacional',
    profissoes: ['operador_maquinas'],
    escolaridade: 'fundamental',
    vagas: 1,
    prova: 'fundamental',
  },
  {
    codigo: 22,
    nome: 'Professor',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 10,
    prova: 'c22',
  },
  {
    codigo: 23,
    nome: 'Professor de Educação Física',
    area: 'educacao',
    profissoes: ['educacao_fisica'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'c23',
  },
  {
    codigo: 24,
    nome: 'Professor de Inglês',
    area: 'educacao',
    profissoes: ['professor'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'c24',
  },
  {
    codigo: 25,
    nome: 'Psicólogo',
    area: 'saude_superior',
    profissoes: ['psicologia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'c25',
  },
  {
    codigo: 26,
    nome: 'Psicólogo da Educação',
    area: 'saude_superior',
    profissoes: ['psicologia'],
    escolaridade: 'superior',
    vagas: 1,
    prova: 'superior',
  },
  {
    codigo: 27,
    nome: 'Técnico em Informática',
    area: 'administrativo',
    profissoes: ['ti'],
    escolaridade: 'tecnico',
    vagas: 1,
    prova: 'tecnico',
  },
  {
    codigo: 28,
    nome: 'Técnico em Enfermagem',
    area: 'saude_medio',
    profissoes: ['tecnico_enfermagem'],
    escolaridade: 'tecnico',
    vagas: 2,
    prova: 'c28',
  },
  {
    codigo: 29,
    nome: 'Vigilante',
    area: 'operacional',
    profissoes: ['vigia'],
    escolaridade: 'fundamental',
    vagas: 1,
    prova: 'c29',
  },
];

/** Conteúdo comum de cada cargo (chave em COMUNS_SAO_JOSE_DO_DIVINO). */
export const COMUNS_DO_CARGO_SAO_JOSE_DO_DIVINO: Readonly<Record<number, string>> = {
  '1': 'medio',
  '2': 'medio_saude',
  '3': 'medio_saude',
  '4': 'medio',
  '5': 'superior',
  '6': 'medio',
  '7': 'medio_saude',
  '8': 'alfabetizado',
  '9': 'medio',
  '10': 'superior_saude',
  '11': 'superior',
  '12': 'medio_saude',
  '13': 'superior_saude',
  '14': 'alfabetizado',
  '15': 'superior_saude',
  '16': 'medio',
  '17': 'medio',
  '18': 'fundamental',
  '19': 'superior_saude',
  '20': 'fundamental',
  '21': 'fundamental',
  '22': 'superior_educacao',
  '23': 'superior_educacao',
  '24': 'superior_educacao',
  '25': 'superior_saude',
  '26': 'superior',
  '27': 'tecnico',
  '28': 'medio_saude',
  '29': 'alfabetizado',
};
