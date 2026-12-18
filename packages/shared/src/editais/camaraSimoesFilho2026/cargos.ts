/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/simoes-filho-ba-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CAMARA_SIMOES_FILHO = {
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.166667
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.166667
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.166667
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.25
    }
  },
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.166667
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.166667
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.333333
    }
  }
} as const;

export const CARGOS_CAMARA_SIMOES_FILHO: readonly CargoDoEdital<keyof typeof PROVAS_CAMARA_SIMOES_FILHO>[] = [
  {"codigo": 101, "nome": "Analista Legislativo – Área Compras e Licitação", "area": "administrativo", "profissoes": ["licitacao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 102, "nome": "Auditor de Controle Interno", "area": "administrativo", "profissoes": ["controle_interno", "contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 201, "nome": "Assistente Legislativo – Área Administrativa", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CAMARA_SIMOES_FILHO). */
export const COMUNS_DO_CARGO_CAMARA_SIMOES_FILHO: Readonly<Record<number, string>> = {
  "101": "superior",
  "102": "superior",
  "201": "medio"
};
