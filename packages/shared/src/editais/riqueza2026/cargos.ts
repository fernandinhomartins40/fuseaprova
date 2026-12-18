/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/riqueza-sc-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_RIQUEZA = {
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.4
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.3
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.3
    }
  },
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

export const CARGOS_RIQUEZA: readonly CargoDoEdital<keyof typeof PROVAS_RIQUEZA>[] = [
  {"codigo": 301, "nome": "Auxiliar de Serviços Gerais", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 201, "nome": "Fiscal de Postura", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 202, "nome": "Instrutor", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 203, "nome": "Técnico em Saúde Bucal", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 101, "nome": "Auditor Fiscal", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 102, "nome": "Psicopedagogo", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_RIQUEZA). */
export const COMUNS_DO_CARGO_RIQUEZA: Readonly<Record<number, string>> = {
  "301": "fundamental",
  "201": "medio",
  "202": "medio",
  "203": "medio",
  "101": "superior",
  "102": "superior"
};
