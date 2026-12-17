/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/major-gercino-sc-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_MAJOR_GERCINO = {
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.5
    }
  },
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.3
    }
  }
} as const;

export const CARGOS_MAJOR_GERCINO: readonly CargoDoEdital<keyof typeof PROVAS_MAJOR_GERCINO>[] = [
  {"codigo": 201, "nome": "Agente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 101, "nome": "Advogado", "area": "social_juridico", "profissoes": ["direito"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 102, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 103, "nome": "Controlador Interno", "area": "administrativo", "profissoes": ["controle_interno", "contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 104, "nome": "Engenheiro Civil", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 105, "nome": "Fiscal de Tributos", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_MAJOR_GERCINO). */
export const COMUNS_DO_CARGO_MAJOR_GERCINO: Readonly<Record<number, string>> = {
  "201": "medio",
  "101": "superior",
  "102": "superior",
  "103": "superior",
  "104": "superior",
  "105": "superior"
};
