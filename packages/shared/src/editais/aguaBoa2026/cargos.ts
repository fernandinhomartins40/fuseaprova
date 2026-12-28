/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/agua-boa-mg-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_AGUA_BOA = {
  "incompleto": {
    "portugues": {
      "questoes": 5,
      "peso": 0.5
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.5
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.5
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 5,
      "peso": 0.5
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.5
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.5
    }
  },
  "medio": {
    "portugues": {
      "questoes": 5,
      "peso": 0.4
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.4
    }
  },
  "tecnico": {
    "portugues": {
      "questoes": 5,
      "peso": 0.4
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 15,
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
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.4
    }
  }
} as const;

export const CARGOS_AGUA_BOA: readonly CargoDoEdital<keyof typeof PROVAS_AGUA_BOA>[] = [
  {"codigo": 101, "nome": "Condutor de Máquinas II", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 3, "prova": "incompleto"},
  {"codigo": 102, "nome": "Condutor de Veículos I", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 5, "prova": "incompleto"},
  {"codigo": 103, "nome": "Condutor de Veículos II", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 7, "prova": "incompleto"},
  {"codigo": 104, "nome": "Oficial de Serviços Públicos - Eletricista", "area": "operacional", "profissoes": ["eletricista"], "escolaridade": "fundamental", "vagas": 1, "prova": "incompleto"},
  {"codigo": 105, "nome": "Oficial de Serviços Públicos - Pedreiro", "area": "operacional", "profissoes": ["pedreiro"], "escolaridade": "fundamental", "vagas": 2, "prova": "incompleto"},
  {"codigo": 106, "nome": "Servente Escolar", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 10, "prova": "incompleto"},
  {"codigo": 201, "nome": "Agente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 202, "nome": "Assistente de Apoio ao Ensino", "area": "educacao", "profissoes": ["apoio_escolar", "servicos_gerais"], "escolaridade": "fundamental", "vagas": 4, "prova": "fundamental"},
  {"codigo": 203, "nome": "Auxiliar Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "fundamental", "vagas": 4, "prova": "fundamental"},
  {"codigo": 204, "nome": "Fiscal de Obras e Posturas", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 301, "nome": "Assistente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 4, "prova": "medio"},
  {"codigo": 302, "nome": "Assistente Educacional", "area": "educacao", "profissoes": ["apoio_escolar", "administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 303, "nome": "Fiscal de Rendas", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 304, "nome": "Professor PI", "area": "educacao", "profissoes": ["professor"], "escolaridade": "medio", "vagas": 10, "prova": "medio"},
  {"codigo": 305, "nome": "Técnico Administrativo - Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 401, "nome": "Técnico Administrativo - Contabilidade", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 402, "nome": "Técnico em Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 10, "prova": "tecnico"},
  {"codigo": 501, "nome": "Médico", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 502, "nome": "Médico PSF", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 503, "nome": "Odontólogo 20h", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 504, "nome": "Odontólogo PSF", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 505, "nome": "Pedagogo", "area": "educacao", "profissoes": ["gestao_escolar", "professor"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
  {"codigo": 506, "nome": "Professor PII", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 6, "prova": "superior"},
  {"codigo": 507, "nome": "Psicólogo (CRAS/Saúde/CAPS)", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 508, "nome": "Assistente Social (Técnico de Nível Superior)", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 509, "nome": "Enfermeiro (Técnico de Nível Superior)", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 510, "nome": "Enfermeiro PSF (Técnico de Nível Superior)", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_AGUA_BOA). */
export const COMUNS_DO_CARGO_AGUA_BOA: Readonly<Record<number, string>> = {
  "101": "incompleto",
  "102": "incompleto",
  "103": "incompleto",
  "104": "incompleto",
  "105": "incompleto",
  "106": "incompleto",
  "201": "fundamental",
  "202": "fundamental",
  "203": "fundamental",
  "204": "fundamental",
  "301": "medio",
  "302": "medio",
  "303": "medio",
  "304": "medio",
  "305": "medio",
  "401": "tecnico",
  "402": "tecnico",
  "501": "superior",
  "502": "superior",
  "503": "superior",
  "504": "superior",
  "505": "superior",
  "506": "superior",
  "507": "superior",
  "508": "superior",
  "509": "superior",
  "510": "superior"
};
