/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/itaguaje-pr-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_ITAGUAJE = {
  "fundamental": {
    "portugues": {
      "questoes": 5,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.4
    }
  },
  "medio": {
    "portugues": {
      "questoes": 5,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.4
    }
  },
  "superior": {
    "portugues": {
      "questoes": 5,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.4
    }
  },
  "c8": {
    "portugues": {
      "questoes": 5,
      "peso": 0.166667
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.166667
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.166667
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.444444
    }
  }
} as const;

export const CARGOS_ITAGUAJE: readonly CargoDoEdital<keyof typeof PROVAS_ITAGUAJE>[] = [
  {"codigo": 1, "nome": "Agente de Veículos Automotores", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 2, "nome": "Agente Operador de Máquinas Pesadas", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 3, "nome": "Agente de Construção e Manutenção / Lavador de Autos", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 4, "nome": "Agente Oficial Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 5, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 6, "nome": "Educador Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 7, "nome": "Monitor Escolar", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 8, "nome": "Professor", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "c8"},
  {"codigo": 9, "nome": "Psicólogo 40 horas", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 10, "nome": "Psicólogo 20 horas", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_ITAGUAJE). */
export const COMUNS_DO_CARGO_ITAGUAJE: Readonly<Record<number, string>> = {
  "1": "fundamental",
  "2": "fundamental",
  "3": "fundamental",
  "4": "medio",
  "5": "superior",
  "6": "medio",
  "7": "medio",
  "8": "superior",
  "9": "superior",
  "10": "superior"
};
