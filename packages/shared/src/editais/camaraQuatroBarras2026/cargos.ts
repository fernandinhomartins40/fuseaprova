/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/camara-quatro-barras-pr-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CAMARA_QUATRO_BARRAS = {
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.25
    }
  },
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.25
    }
  }
} as const;

export const CARGOS_CAMARA_QUATRO_BARRAS: readonly CargoDoEdital<keyof typeof PROVAS_CAMARA_QUATRO_BARRAS>[] = [
  {"codigo": 1, "nome": "Advogado", "area": "social_juridico", "profissoes": ["direito"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 2, "nome": "Assistente de Recursos Humanos", "area": "administrativo", "profissoes": ["administracao"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 3, "nome": "Assistente Legislativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 4, "nome": "Auxiliar Legislativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 6, "prova": "medio"},
  {"codigo": 5, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 6, "nome": "Secretário da Mesa Diretiva", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CAMARA_QUATRO_BARRAS). */
export const COMUNS_DO_CARGO_CAMARA_QUATRO_BARRAS: Readonly<Record<number, string>> = {
  "1": "superior",
  "2": "superior",
  "3": "medio",
  "4": "medio",
  "5": "superior",
  "6": "superior"
};
