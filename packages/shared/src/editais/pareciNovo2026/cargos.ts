/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/pareci-novo-rs-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_PARECI_NOVO = {
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 8,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 12,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.4
    }
  },
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 14,
      "peso": 0.171429
    },
    "especificos": {
      "questoes": 16,
      "peso": 0.35
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 8,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 12,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.4
    }
  },
  "c14": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 14,
      "peso": 0.171429
    },
    "especificos": {
      "questoes": 16,
      "peso": 0.35
    }
  }
} as const;

export const CARGOS_PARECI_NOVO: readonly CargoDoEdital<keyof typeof PROVAS_PARECI_NOVO>[] = [
  {"codigo": 1, "nome": "Agente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 2, "nome": "Atendente de Creche", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 21, "prova": "medio"},
  {"codigo": 3, "nome": "Enfermeiro Padrão", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 4, "nome": "Especialista em Educação - Orientador Escolar", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 5, "nome": "Especialista em Educação - Supervisor Escolar", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 6, "nome": "Fiscal de Obras e Tributos Municipais", "area": "administrativo", "profissoes": ["fiscal_obras", "fiscal_tributos"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 7, "nome": "Médico", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 8, "nome": "Médico ESF", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 9, "nome": "Médico Ginecologista", "area": "saude_superior", "profissoes": ["ginecologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 10, "nome": "Médico Pediatra", "area": "saude_superior", "profissoes": ["pediatria"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 11, "nome": "Merendeiro", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": 5, "prova": "fundamental"},
  {"codigo": 12, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 13, "nome": "Operador de Equipamento Rodoviário", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 14, "nome": "Professor - Área I: Séries Iniciais", "area": "educacao", "profissoes": ["professor"], "escolaridade": "medio", "vagas": 1, "prova": "c14"},
  {"codigo": 15, "nome": "Professor - Área II: Ciências", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 16, "nome": "Professor - Área II: Educação Artística", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 17, "nome": "Professor - Área II: Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 18, "nome": "Professor - Área II: Geografia", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 19, "nome": "Professor - Área II: Língua Inglesa", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 20, "nome": "Professor de Atendimento Educacional Especializado (AEE)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_PARECI_NOVO). */
export const COMUNS_DO_CARGO_PARECI_NOVO: Readonly<Record<number, string>> = {
  "1": "medio",
  "2": "medio",
  "3": "superior",
  "4": "superior",
  "5": "superior",
  "6": "superior",
  "7": "superior",
  "8": "superior",
  "9": "superior",
  "10": "superior",
  "11": "fundamental",
  "12": "fundamental",
  "13": "fundamental",
  "14": "medio",
  "15": "superior",
  "16": "superior",
  "17": "superior",
  "18": "superior",
  "19": "superior",
  "20": "superior"
};
