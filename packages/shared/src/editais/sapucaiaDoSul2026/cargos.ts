/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/sapucaia-do-sul-rs-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_SAPUCAIA_DO_SUL = {
  "medio": {
    "portugues": {
      "questoes": 15,
      "peso": 0.142857
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.142857
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.142857
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.285714
    }
  }
} as const;

export const CARGOS_SAPUCAIA_DO_SUL: readonly CargoDoEdital<keyof typeof PROVAS_SAPUCAIA_DO_SUL>[] = [
  {"codigo": 1, "nome": "Guarda Municipal", "area": "social_juridico", "profissoes": ["guarda_municipal"], "escolaridade": "medio", "vagas": 15, "prova": "medio"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_SAPUCAIA_DO_SUL). */
export const COMUNS_DO_CARGO_SAPUCAIA_DO_SUL: Readonly<Record<number, string>> = {
  "1": "medio"
};
