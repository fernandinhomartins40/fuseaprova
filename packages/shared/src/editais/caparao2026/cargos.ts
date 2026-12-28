/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/caparao-mg-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CAPARAO = {
  "incompleto": {
    "portugues": {
      "questoes": 10,
      "peso": 0.4
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.4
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
  "medio": {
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
      "peso": 0.2
    },
    "especificos": {
      "questoes": 5,
      "peso": 0.6
    }
  },
  "tecnico": {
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
      "peso": 0.2
    },
    "especificos": {
      "questoes": 5,
      "peso": 0.6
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

export const CARGOS_CAPARAO: readonly CargoDoEdital<keyof typeof PROVAS_CAPARAO>[] = [
  {"codigo": 101, "nome": "Coletor de Lixo", "area": "servicos_gerais", "profissoes": ["coletor", "servicos_gerais"], "escolaridade": "fundamental", "vagas": 8, "prova": "incompleto"},
  {"codigo": 102, "nome": "Condutor de Ambulância", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 4, "prova": "incompleto"},
  {"codigo": 103, "nome": "Coveiro", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "incompleto"},
  {"codigo": 104, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 6, "prova": "incompleto"},
  {"codigo": 105, "nome": "Operador de Máquinas", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 2, "prova": "incompleto"},
  {"codigo": 106, "nome": "Trabalhador Braçal", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 10, "prova": "incompleto"},
  {"codigo": 107, "nome": "Vigia", "area": "servicos_gerais", "profissoes": ["vigia"], "escolaridade": "fundamental", "vagas": 2, "prova": "incompleto"},
  {"codigo": 201, "nome": "Auxiliar de Serviços Gerais", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 10, "prova": "fundamental"},
  {"codigo": 301, "nome": "Auxiliar Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 3, "prova": "medio"},
  {"codigo": 302, "nome": "Eletricista", "area": "operacional", "profissoes": ["eletricista"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 303, "nome": "Fiscal Sanitário", "area": "saude_medio", "profissoes": ["vigilancia_saude"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 304, "nome": "Oficial Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 305, "nome": "Professor de Educação Básica", "area": "educacao", "profissoes": ["professor"], "escolaridade": "medio", "vagas": 9, "prova": "medio"},
  {"codigo": 306, "nome": "Recepcionista/Telefonista", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 5, "prova": "medio"},
  {"codigo": 307, "nome": "Secretário Escolar", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 401, "nome": "Técnico de Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 402, "nome": "Técnico em Informática", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 501, "nome": "Advogado", "area": "social_juridico", "profissoes": ["direito"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 502, "nome": "Analista de Controle Interno", "area": "administrativo", "profissoes": ["controle_interno"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 503, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 504, "nome": "Educador Físico", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 505, "nome": "Enfermeiro - 20 horas", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 506, "nome": "Enfermeiro - 40 horas", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 507, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 508, "nome": "Fiscal de Tributos", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 509, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 510, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 511, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 512, "nome": "Odontólogo - 40 horas", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 513, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 514, "nome": "Supervisor Pedagógico", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 515, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CAPARAO). */
export const COMUNS_DO_CARGO_CAPARAO: Readonly<Record<number, string>> = {
  "101": "incompleto",
  "102": "incompleto",
  "103": "incompleto",
  "104": "incompleto",
  "105": "incompleto",
  "106": "incompleto",
  "107": "incompleto",
  "201": "fundamental",
  "301": "medio",
  "302": "medio",
  "303": "medio",
  "304": "medio",
  "305": "medio",
  "306": "medio",
  "307": "medio",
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
  "510": "superior",
  "511": "superior",
  "512": "superior",
  "513": "superior",
  "514": "superior",
  "515": "superior"
};
