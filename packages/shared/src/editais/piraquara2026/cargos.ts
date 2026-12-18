/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/piraquara-pr-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_PIRAQUARA = {
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.142857
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.142857
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.142857
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.357143
    }
  }
} as const;

export const CARGOS_PIRAQUARA: readonly CargoDoEdital<keyof typeof PROVAS_PIRAQUARA>[] = [
  {"codigo": 1.01, "nome": "Professor", "area": "educacao", "profissoes": ["professor"], "escolaridade": "medio", "vagas": 50, "prova": "medio"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_PIRAQUARA). */
export const COMUNS_DO_CARGO_PIRAQUARA: Readonly<Record<number, string>> = {
  "1.01": "medio"
};
