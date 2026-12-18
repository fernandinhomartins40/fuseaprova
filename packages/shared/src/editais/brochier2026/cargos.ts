/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/brochier-rs-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_BROCHIER = {
  "professor": {
    "portugues": {
      "questoes": 10,
      "peso": 0.194444
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.180556
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.444444
    }
  }
} as const;

export const CARGOS_BROCHIER: readonly CargoDoEdital<keyof typeof PROVAS_BROCHIER>[] = [
  {"codigo": 201, "nome": "Professor de Educação Infantil e de Ensino Fundamental - Anos Iniciais", "area": "educacao", "profissoes": ["professor"], "escolaridade": "medio", "vagas": 10, "prova": "professor"},
  {"codigo": 101, "nome": "Professor de Ensino Fundamental - Anos Finais - Artes", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "professor"},
  {"codigo": 102, "nome": "Professor de Ensino Fundamental - Anos Finais - Ciências", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "professor"},
  {"codigo": 103, "nome": "Professor de Ensino Fundamental - Anos Finais - Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 1, "prova": "professor"},
  {"codigo": 104, "nome": "Professor de Ensino Fundamental - Anos Finais - Geografia", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "professor"},
  {"codigo": 105, "nome": "Professor de Ensino Fundamental - Anos Finais - História", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "professor"},
  {"codigo": 106, "nome": "Professor de Ensino Fundamental - Anos Finais - Matemática", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "professor"},
  {"codigo": 107, "nome": "Professor de Ensino Fundamental - Anos Finais - Português/Inglês", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "professor"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_BROCHIER). */
export const COMUNS_DO_CARGO_BROCHIER: Readonly<Record<number, string>> = {
  "201": "professor",
  "101": "professor",
  "102": "professor",
  "103": "professor",
  "104": "professor",
  "105": "professor",
  "106": "professor",
  "107": "professor"
};
