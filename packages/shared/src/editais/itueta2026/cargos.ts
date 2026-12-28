/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/itueta-mg-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_ITUETA = {
  "incompleto": {
    "portugues": {
      "questoes": 10,
      "peso": 0.4
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.4
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.266667
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.4
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.4
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.266667
    }
  },
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.1
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.4
    }
  }
} as const;

export const CARGOS_ITUETA: readonly CargoDoEdital<keyof typeof PROVAS_ITUETA>[] = [
  {"codigo": 101, "nome": "Auxiliar de Serviços Gerais", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 20, "prova": "incompleto"},
  {"codigo": 102, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 16, "prova": "incompleto"},
  {"codigo": 201, "nome": "Auxiliar Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "fundamental", "vagas": 4, "prova": "fundamental"},
  {"codigo": 501, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 502, "nome": "Professor PI", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 24, "prova": "superior"},
  {"codigo": 503, "nome": "Professor PII - Ciências", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 504, "nome": "Professor PII - Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 505, "nome": "Professor PII - Geografia", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 506, "nome": "Professor PII - História", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 507, "nome": "Professor PII - Inglês", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 508, "nome": "Professor PII - Matemática", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 509, "nome": "Professor PII - Português", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_ITUETA). */
export const COMUNS_DO_CARGO_ITUETA: Readonly<Record<number, string>> = {
  "101": "incompleto",
  "102": "incompleto",
  "201": "fundamental",
  "501": "superior",
  "502": "superior",
  "503": "superior",
  "504": "superior",
  "505": "superior",
  "506": "superior",
  "507": "superior",
  "508": "superior",
  "509": "superior"
};
