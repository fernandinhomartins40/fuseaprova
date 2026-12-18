/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/correia-pinto-sc-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CORREIA_PINTO = {
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.195876
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.195876
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.412371
    }
  },
  "medio": {
    "portugues": {
      "questoes": 6,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 6,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 18,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.4
    }
  },
  "c15": {
    "portugues": {
      "questoes": 10,
      "peso": 0.195402
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.195402
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.413793
    }
  }
} as const;

export const CARGOS_CORREIA_PINTO: readonly CargoDoEdital<keyof typeof PROVAS_CORREIA_PINTO>[] = [
  {"codigo": 1, "nome": "Assistente Técnico Pedagógico", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 2, "nome": "Auxiliar de Apoio Escolar “B”", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 5, "prova": "medio"},
  {"codigo": 3, "nome": "Professor de Arte", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 4, "nome": "Professor de Braille", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 5, "nome": "Professor de Ciências", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 6, "nome": "Professor de Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 7, "nome": "Professor de Educação Infantil", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
  {"codigo": 8, "nome": "Professor de Ensino Religioso", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 9, "nome": "Professor de Geografia", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 10, "nome": "Professor de História", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 11, "nome": "Professor de Libras", "area": "educacao", "profissoes": ["libras"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 12, "nome": "Professor de Língua Inglesa", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 13, "nome": "Professor de Língua Portuguesa", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 14, "nome": "Professor de Matemática", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 15, "nome": "Professor de Séries Iniciais para 1º Ano do Ensino Fundamental", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "c15"},
  {"codigo": 16, "nome": "Professor de Séries Iniciais para 2º ao 5º Ano do Ensino Fundamental", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 17, "nome": "Professor do Atendimento Educacional Especializado - AEE", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 18, "nome": "Profissional de Apoio à Inclusão (Segundo Professor)", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CORREIA_PINTO). */
export const COMUNS_DO_CARGO_CORREIA_PINTO: Readonly<Record<number, string>> = {
  "1": "superior",
  "2": "medio",
  "3": "superior",
  "4": "superior",
  "5": "superior",
  "6": "superior",
  "7": "superior",
  "8": "superior",
  "9": "superior",
  "10": "superior",
  "11": "superior",
  "12": "superior",
  "13": "superior",
  "14": "superior",
  "15": "superior",
  "16": "superior",
  "17": "superior",
  "18": "superior"
};
