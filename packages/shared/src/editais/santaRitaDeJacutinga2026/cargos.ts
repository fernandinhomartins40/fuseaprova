/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/santa-rita-de-jacutinga-mg-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_SANTA_RITA_DE_JACUTINGA = {
  "incompleto": {
    "portugues": {
      "questoes": 10,
      "peso": 0.5
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.5
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.5
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.5
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.5
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.5
    }
  },
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.4
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 5,
      "peso": 0.5
    }
  },
  "tecnico": {
    "portugues": {
      "questoes": 10,
      "peso": 0.4
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 5,
      "peso": 0.5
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
      "questoes": 15,
      "peso": 0.233333
    },
    "especificos": {
      "questoes": 5,
      "peso": 0.5
    }
  }
} as const;

export const CARGOS_SANTA_RITA_DE_JACUTINGA: readonly CargoDoEdital<keyof typeof PROVAS_SANTA_RITA_DE_JACUTINGA>[] = [
  {"codigo": 101, "nome": "Auxiliar de Serviços Gerais", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 5, "prova": "incompleto"},
  {"codigo": 102, "nome": "Bombeiro Hidráulico", "area": "operacional", "profissoes": ["encanador"], "escolaridade": "fundamental", "vagas": 1, "prova": "incompleto"},
  {"codigo": 103, "nome": "Gari", "area": "servicos_gerais", "profissoes": ["coletor", "servicos_gerais"], "escolaridade": "fundamental", "vagas": 2, "prova": "incompleto"},
  {"codigo": 104, "nome": "Jardineiro", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "incompleto"},
  {"codigo": 105, "nome": "Operário Braçal", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 5, "prova": "incompleto"},
  {"codigo": 106, "nome": "Pedreiro", "area": "operacional", "profissoes": ["pedreiro"], "escolaridade": "fundamental", "vagas": 1, "prova": "incompleto"},
  {"codigo": 107, "nome": "Pintor", "area": "operacional", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "incompleto"},
  {"codigo": 201, "nome": "Calceteiro", "area": "operacional", "profissoes": ["pedreiro"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 202, "nome": "Operador de Máquina Pesada", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 203, "nome": "Operador de Trator Agrícola", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 301, "nome": "Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 303, "nome": "Auxiliar de Odontologia", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 304, "nome": "Fiscal de Posturas", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 305, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "medio", "vagas": 5, "prova": "medio"},
  {"codigo": 306, "nome": "Motorista de Ambulância", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "medio", "vagas": 8, "prova": "medio"},
  {"codigo": 307, "nome": "Motorista de Caminhão", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 401, "nome": "Eletricista", "area": "operacional", "profissoes": ["eletricista"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 402, "nome": "Técnico de Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 3, "prova": "tecnico"},
  {"codigo": 403, "nome": "Técnico de Enfermagem - Ambulância", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 4, "prova": "tecnico"},
  {"codigo": 404, "nome": "Técnico em Radiologia Odontológica", "area": "saude_medio", "profissoes": ["radiologia"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 501, "nome": "Assistente Social - CRAS", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 502, "nome": "Assistente Social - Saúde", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 503, "nome": "Biólogo", "area": "saude_superior", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 504, "nome": "Enfermeiro - Ambulância", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 505, "nome": "Engenheiro Civil", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 506, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 507, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 508, "nome": "Médico Clínico Geral", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 509, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 510, "nome": "Odontólogo", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 511, "nome": "Psicólogo - CRAS", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 512, "nome": "Psicólogo - Saúde", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 601, "nome": "Epidemiologista", "area": "saude_superior", "profissoes": ["vigilancia_saude"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 602, "nome": "Veterinário - Animais de Grande Porte", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_SANTA_RITA_DE_JACUTINGA). */
export const COMUNS_DO_CARGO_SANTA_RITA_DE_JACUTINGA: Readonly<Record<number, string>> = {
  "101": "incompleto",
  "102": "incompleto",
  "103": "incompleto",
  "104": "incompleto",
  "105": "incompleto",
  "106": "incompleto",
  "107": "incompleto",
  "201": "fundamental",
  "202": "fundamental",
  "203": "fundamental",
  "301": "medio",
  "303": "medio",
  "304": "medio",
  "305": "medio",
  "306": "medio",
  "307": "medio",
  "401": "tecnico",
  "402": "tecnico",
  "403": "tecnico",
  "404": "tecnico",
  "501": "superior",
  "502": "superior",
  "503": "superior",
  "504": "superior",
  "505": "superior",
  "506": "superior",
  "507": "superior",
  "508": "superior",
  "509": "superior",
  "510": "superior",
  "511": "superior",
  "512": "superior",
  "601": "superior",
  "602": "superior"
};
