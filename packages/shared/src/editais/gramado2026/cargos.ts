/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/gramado-rs-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_GRAMADO = {
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.166667
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.166667
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.166667
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.333333
    }
  },
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.166667
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.166667
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.277778
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.333333
    }
  }
} as const;

export const CARGOS_GRAMADO: readonly CargoDoEdital<keyof typeof PROVAS_GRAMADO>[] = [
  {"codigo": 1, "nome": "Orientador Educacional", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": 6, "prova": "superior"},
  {"codigo": 2, "nome": "Professor de Artes", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 3, "nome": "Professor de Atendimento Educacional Especializado (AEE)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 8, "prova": "superior"},
  {"codigo": 4, "nome": "Professor de Ciências", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 5, "nome": "Professor de Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 6, "nome": "Professor de Educação Infantil", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 30, "prova": "superior"},
  {"codigo": 7, "nome": "Professor de Espanhol", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 8, "nome": "Professor de Geografia", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 9, "nome": "Professor de História", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 10, "nome": "Professor de Inglês", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 6, "prova": "superior"},
  {"codigo": 11, "nome": "Professor de Matemática", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 12, "nome": "Professor de Música", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 13, "nome": "Professor de Português", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 14, "nome": "Professor de Séries Iniciais", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 20, "prova": "superior"},
  {"codigo": 15, "nome": "Psicopedagogo", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 16, "nome": "Supervisor Pedagógico", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": 6, "prova": "superior"},
  {"codigo": 17, "nome": "Monitor de Educação", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 50, "prova": "medio"},
  {"codigo": 18, "nome": "Monitor de Educação I", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 50, "prova": "medio"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_GRAMADO). */
export const COMUNS_DO_CARGO_GRAMADO: Readonly<Record<number, string>> = {
  "1": "superior",
  "2": "superior",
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
  "17": "medio",
  "18": "medio"
};
