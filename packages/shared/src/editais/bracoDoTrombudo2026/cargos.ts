/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/braco-do-trombudo-sc-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_BRACO_DO_TROMBUDO = {
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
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
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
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
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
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
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.3
    }
  }
} as const;

export const CARGOS_BRACO_DO_TROMBUDO: readonly CargoDoEdital<keyof typeof PROVAS_BRACO_DO_TROMBUDO>[] = [
  {"codigo": 1, "nome": "Odontólogo", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 2, "nome": "Professor de Artes", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 3, "nome": "Professor de Ciências", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 4, "nome": "Professor de Educação Infantil e Séries Iniciais", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 5, "nome": "Professor de Ensino Religioso", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 6, "nome": "Professor de Matemática", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 7, "nome": "Fiscal de Obras e Posturas", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "tecnico", "vagas": null, "prova": "tecnico"},
  {"codigo": 8, "nome": "Auxiliar de Serviços Gerais (Trabalhador Braçal)", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 9, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 10, "nome": "Operador de Estação de Tratamento de Água (ETA)", "area": "operacional", "profissoes": ["saneamento"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 11, "nome": "Operador de Máquinas", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 12, "nome": "Operador de Trator Agrícola", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 13, "nome": "Vigia Noturno", "area": "servicos_gerais", "profissoes": ["vigia"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 14, "nome": "Agente Comunitário de Saúde - Microárea 05 – Serril", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 15, "nome": "Agente Comunitário de Saúde - Microárea 09 – Tamandaré e Adjacências", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 16, "nome": "Agente Comunitário de Saúde - Microárea Ribeirão Vitória", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_BRACO_DO_TROMBUDO). */
export const COMUNS_DO_CARGO_BRACO_DO_TROMBUDO: Readonly<Record<number, string>> = {
  "1": "superior",
  "2": "superior",
  "3": "superior",
  "4": "superior",
  "5": "superior",
  "6": "superior",
  "7": "tecnico",
  "8": "fundamental",
  "9": "fundamental",
  "10": "fundamental",
  "11": "fundamental",
  "12": "fundamental",
  "13": "fundamental",
  "14": "medio",
  "15": "medio",
  "16": "medio"
};
