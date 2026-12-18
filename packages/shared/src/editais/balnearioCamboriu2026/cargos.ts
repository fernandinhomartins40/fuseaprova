/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/balneario-camboriu-sc-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_BALNEARIO_CAMBORIU = {
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.1
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.183333
    },
    "especificos": {
      "questoes": 25,
      "peso": 0.25
    }
  }
} as const;

export const CARGOS_BALNEARIO_CAMBORIU: readonly CargoDoEdital<keyof typeof PROVAS_BALNEARIO_CAMBORIU>[] = [
  {"codigo": 1, "nome": "Guarda Municipal", "area": "social_juridico", "profissoes": ["guarda_municipal"], "escolaridade": "medio", "vagas": 90, "prova": "medio"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_BALNEARIO_CAMBORIU). */
export const COMUNS_DO_CARGO_BALNEARIO_CAMBORIU: Readonly<Record<number, string>> = {
  "1": "medio"
};
