/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/camara-aguas-frias-sc-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CAMARA_AGUAS_FRIAS = {
  "medio": {
    "portugues": {
      "questoes": 5,
      "peso": 0.3
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.3
    },
    "gerais": {
      "questoes": 5,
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
      "peso": 0.3
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.3
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.4
    }
  }
} as const;

export const CARGOS_CAMARA_AGUAS_FRIAS: readonly CargoDoEdital<keyof typeof PROVAS_CAMARA_AGUAS_FRIAS>[] = [
  {"codigo": 1, "nome": "Tesoureiro", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 2, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 3, "nome": "Controle Interno", "area": "administrativo", "profissoes": ["controle_interno"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CAMARA_AGUAS_FRIAS). */
export const COMUNS_DO_CARGO_CAMARA_AGUAS_FRIAS: Readonly<Record<number, string>> = {
  "1": "medio",
  "2": "superior",
  "3": "superior"
};
