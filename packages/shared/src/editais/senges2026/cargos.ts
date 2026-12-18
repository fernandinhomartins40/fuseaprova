/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/senges-pr-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_SENGES = {
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.165
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.163
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.162
    },
    "especificos": {
      "questoes": 30,
      "peso": 0.17
    }
  }
} as const;

export const CARGOS_SENGES: readonly CargoDoEdital<keyof typeof PROVAS_SENGES>[] = [
  {"codigo": 1, "nome": "Guarda Civil Municipal", "area": "social_juridico", "profissoes": ["guarda_municipal"], "escolaridade": "medio", "vagas": 13, "prova": "medio"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_SENGES). */
export const COMUNS_DO_CARGO_SENGES: Readonly<Record<number, string>> = {
  "1": "medio"
};
