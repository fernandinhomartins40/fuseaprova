/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/guiratinga-mt-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_GUIRATINGA = {
  "superior_educacao": {
    "portugues": {
      "questoes": 5,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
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
  },
  "medio_educacao": {
    "portugues": {
      "questoes": 5,
      "peso": 0.4
    },
    "matematica": {
      "questoes": 3,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 7,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.4
    }
  },
  "fundamental_educacao": {
    "portugues": {
      "questoes": 10,
      "peso": 0.6
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.4
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.4
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.6
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.4
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.4
    }
  },
  "medio": {
    "portugues": {
      "questoes": 8,
      "peso": 0.4
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 7,
      "peso": 0.257143
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.4
    }
  },
  "superior": {
    "portugues": {
      "questoes": 5,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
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

export const CARGOS_GUIRATINGA: readonly CargoDoEdital<keyof typeof PROVAS_GUIRATINGA>[] = [
  {"codigo": 101, "nome": "Professor de Educação Básica Nível II", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior_educacao"},
  {"codigo": 102, "nome": "Professor de Língua Portuguesa", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior_educacao"},
  {"codigo": 103, "nome": "Professor de Matemática", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior_educacao"},
  {"codigo": 104, "nome": "Professor de Ciências", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior_educacao"},
  {"codigo": 105, "nome": "Professor de Geografia", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior_educacao"},
  {"codigo": 106, "nome": "Professor de História", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior_educacao"},
  {"codigo": 107, "nome": "Professor de Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 1, "prova": "superior_educacao"},
  {"codigo": 201, "nome": "Professor de Educação Básica Nível I", "area": "educacao", "profissoes": ["professor"], "escolaridade": "medio", "vagas": 1, "prova": "medio_educacao"},
  {"codigo": 301, "nome": "Auxiliar de Creche", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental_educacao"},
  {"codigo": 302, "nome": "Auxiliar de Cozinha", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental_educacao"},
  {"codigo": 303, "nome": "Auxiliar de Serviços Gerais - Educação", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental_educacao"},
  {"codigo": 304, "nome": "Merendeira", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental_educacao"},
  {"codigo": 305, "nome": "Agente de Serviços de Esgoto", "area": "operacional", "profissoes": ["saneamento", "encanador"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 306, "nome": "Auxiliar de Serviços Gerais - Demais Secretarias", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 307, "nome": "Auxiliar de Encanador", "area": "operacional", "profissoes": ["encanador"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 308, "nome": "Encanador", "area": "operacional", "profissoes": ["encanador"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 309, "nome": "Gari", "area": "servicos_gerais", "profissoes": ["coletor", "servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 310, "nome": "Jardineiro", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 311, "nome": "Operador de Máquina Pesada", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 312, "nome": "Eletricista Predial", "area": "operacional", "profissoes": ["eletricista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 313, "nome": "Fiscal de Consumo", "area": "administrativo", "profissoes": ["saneamento"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 314, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 202, "nome": "Auxiliar de Laboratório", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 203, "nome": "Técnico Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 204, "nome": "Fiscal Tributário Municipal", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 205, "nome": "Fiscal de Obras e Postura", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 206, "nome": "Fiscal Sanitário", "area": "saude_medio", "profissoes": ["vigilancia_saude"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 207, "nome": "Técnico em Informática", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 208, "nome": "Técnico em Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 209, "nome": "Técnico em Contabilidade", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 210, "nome": "Técnico em Radiologia", "area": "saude_medio", "profissoes": ["radiologia"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 108, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 109, "nome": "Auditor Público Interno", "area": "administrativo", "profissoes": ["controle_interno"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 110, "nome": "Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 111, "nome": "Engenheiro Civil", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 112, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 113, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 114, "nome": "Procurador Jurídico", "area": "social_juridico", "profissoes": ["direito"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 115, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 116, "nome": "Químico", "area": "administrativo", "profissoes": ["saneamento"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 117, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 118, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 119, "nome": "Analista de Sistemas", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 120, "nome": "Analista Fiscal de Tributos Municipal", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 121, "nome": "Médico Veterinário", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_GUIRATINGA). */
export const COMUNS_DO_CARGO_GUIRATINGA: Readonly<Record<number, string>> = {
  "101": "superior_educacao",
  "102": "superior_educacao",
  "103": "superior_educacao",
  "104": "superior_educacao",
  "105": "superior_educacao",
  "106": "superior_educacao",
  "107": "superior_educacao",
  "201": "medio_educacao",
  "301": "fundamental_educacao",
  "302": "fundamental_educacao",
  "303": "fundamental_educacao",
  "304": "fundamental_educacao",
  "305": "fundamental",
  "306": "fundamental",
  "307": "fundamental",
  "308": "fundamental",
  "309": "fundamental",
  "310": "fundamental",
  "311": "fundamental",
  "312": "fundamental",
  "313": "fundamental",
  "314": "fundamental",
  "202": "medio",
  "203": "medio",
  "204": "medio",
  "205": "medio",
  "206": "medio",
  "207": "medio",
  "208": "medio",
  "209": "medio",
  "210": "medio",
  "108": "superior",
  "109": "superior",
  "110": "superior",
  "111": "superior",
  "112": "superior",
  "113": "superior",
  "114": "superior",
  "115": "superior",
  "116": "superior",
  "117": "superior",
  "118": "superior",
  "119": "superior",
  "120": "superior",
  "121": "superior"
};
