/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/uniao-do-oeste-sc-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_UNIAO_DO_OESTE = {
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.3
    }
  },
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.3
    }
  },
  "tecnico": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.3
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.3
    }
  }
} as const;

export const CARGOS_UNIAO_DO_OESTE: readonly CargoDoEdital<keyof typeof PROVAS_UNIAO_DO_OESTE>[] = [
  {"codigo": 1, "nome": "Assistente Social para Educação Básica", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 2, "nome": "Professor de Educação Especial", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 3, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 4, "nome": "Psicólogo para Educação Básica", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 5, "nome": "Agente Comunitário de Saúde", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 6, "nome": "Agente de Combate a Endemias", "area": "saude_medio", "profissoes": ["endemias"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 7, "nome": "Agente de Defesa Civil, Patrimonial e Almoxarife", "area": "administrativo", "profissoes": ["almoxarife"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 8, "nome": "Assistente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 9, "nome": "Auxiliar em Saúde Bucal", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 10, "nome": "Monitor Escolar Feminino", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 11, "nome": "Auxiliar de Serviços Gerais Feminino", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 12, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 13, "nome": "Operador de Motoniveladora", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 14, "nome": "Operador de Trator de Esteira", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_UNIAO_DO_OESTE). */
export const COMUNS_DO_CARGO_UNIAO_DO_OESTE: Readonly<Record<number, string>> = {
  "1": "superior",
  "2": "superior",
  "3": "superior",
  "4": "superior",
  "5": "medio",
  "6": "medio",
  "7": "medio",
  "8": "medio",
  "9": "tecnico",
  "10": "medio",
  "11": "fundamental",
  "12": "fundamental",
  "13": "fundamental",
  "14": "fundamental"
};
