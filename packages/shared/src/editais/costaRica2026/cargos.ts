/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/costa-rica-ms-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_COSTA_RICA = {
  "medio": {
    "portugues": {
      "questoes": 5,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.25
    }
  }
} as const;

export const CARGOS_COSTA_RICA: readonly CargoDoEdital<keyof typeof PROVAS_COSTA_RICA>[] = [
  {"codigo": 1, "nome": "Guarda Civil Municipal", "area": "social_juridico", "profissoes": ["guarda_municipal"], "escolaridade": "medio", "vagas": 20, "prova": "medio"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_COSTA_RICA). */
export const COMUNS_DO_CARGO_COSTA_RICA: Readonly<Record<number, string>> = {
  "1": "medio"
};
