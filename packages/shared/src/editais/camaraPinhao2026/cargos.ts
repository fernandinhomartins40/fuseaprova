/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/camara-pinhao-pr-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CAMARA_PINHAO = {
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.25
    }
  },
  "medio": {
    "portugues": {
      "questoes": 15,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.25
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 15,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.25
    }
  }
} as const;

export const CARGOS_CAMARA_PINHAO: readonly CargoDoEdital<keyof typeof PROVAS_CAMARA_PINHAO>[] = [
  {"codigo": 101, "nome": "Advogado", "area": "social_juridico", "profissoes": ["direito"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 102, "nome": "Agente Legislativo de Comunicação", "area": "administrativo", "profissoes": ["jornalismo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 103, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 201, "nome": "Agente de Contratação", "area": "administrativo", "profissoes": ["licitacao", "administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 301, "nome": "Auxiliar Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 302, "nome": "Guardião", "area": "servicos_gerais", "profissoes": ["vigia"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 303, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 304, "nome": "Servente", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CAMARA_PINHAO). */
export const COMUNS_DO_CARGO_CAMARA_PINHAO: Readonly<Record<number, string>> = {
  "101": "superior",
  "102": "superior",
  "103": "superior",
  "201": "medio",
  "301": "fundamental",
  "302": "fundamental",
  "303": "fundamental",
  "304": "fundamental"
};
