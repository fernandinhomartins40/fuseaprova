/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/claudio-mg-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CLAUDIO = {
  "fundamental_incompleto": {
    "portugues": {
      "questoes": 10,
      "peso": 0.6
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.4
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.2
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
      "questoes": 10,
      "peso": 0.2
    }
  },
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.5
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.1
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 5,
      "peso": 0.5
    }
  },
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.4
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.1
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.1
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.4
    }
  },
  "guarda": {
    "portugues": {
      "questoes": 5,
      "peso": 0.4
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.3
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.4
    }
  }
} as const;

export const CARGOS_CLAUDIO: readonly CargoDoEdital<keyof typeof PROVAS_CLAUDIO>[] = [
  {"codigo": 101, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 10, "prova": "fundamental_incompleto"},
  {"codigo": 201, "nome": "Auxiliar de Odontologia", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "fundamental", "vagas": 4, "prova": "fundamental"},
  {"codigo": 301, "nome": "Agente Comunitário de Saúde - ESF I - Conego Manuel da Cruz Libânio", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 302, "nome": "Agente Comunitário de Saúde - ESF II - Dr. Lincoln Barbosa", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 303, "nome": "Agente Comunitário de Saúde - ESF III - Dr. Antônio Starling Renna", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 304, "nome": "Agente Comunitário de Saúde - ESF IV - Maria Salomé de Oliveira", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 305, "nome": "Agente Comunitário de Saúde - ESF V - Santa Cruz", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 306, "nome": "Agente Comunitário de Saúde - ESF VI - Monsenhor João Alexandre", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 307, "nome": "Agente Comunitário de Saúde - ESF VII - Eolo Torre", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 308, "nome": "Agente Comunitário de Saúde - ESF VIII - Maria Auxiliadora Vilaça Alves", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 3, "prova": "medio"},
  {"codigo": 309, "nome": "Agente Comunitário de Saúde - ESF IX - Cecília Rezende de Oliveira", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 310, "nome": "Agente Comunitário de Saúde - ESF X - João Evangelista de França", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 3, "prova": "medio"},
  {"codigo": 311, "nome": "Agente de Vigilância Epidemiológica", "area": "saude_medio", "profissoes": ["endemias", "vigilancia_saude"], "escolaridade": "medio", "vagas": 7, "prova": "medio"},
  {"codigo": 312, "nome": "Atendente de ESF", "area": "saude_medio", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 313, "nome": "Auxiliar Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 10, "prova": "medio"},
  {"codigo": 314, "nome": "Fiscal Municipal de Obras", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 315, "nome": "Fiscal Municipal de Posturas", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 316, "nome": "Fiscal Municipal de Tributação", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 317, "nome": "Orientador Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 318, "nome": "Técnico Desportivo", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 401, "nome": "Projetista", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 402, "nome": "Técnico de Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 7, "prova": "medio"},
  {"codigo": 403, "nome": "Técnico em Informática", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "tecnico", "vagas": null, "prova": "medio"},
  {"codigo": 404, "nome": "Técnico em Meio Ambiente", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 501, "nome": "Arquiteto e Urbanista", "area": "administrativo", "profissoes": ["arquitetura"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 502, "nome": "Assistente Social (Assistência)", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 503, "nome": "Assistente Social (Saúde)", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 504, "nome": "Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 505, "nome": "Enfermeiro de ESF", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 506, "nome": "Engenheiro Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 507, "nome": "Engenheiro Civil", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 508, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 509, "nome": "Fiscal Municipal de Meio Ambiente", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 510, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 511, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 512, "nome": "Médico de ESF", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 6, "prova": "superior"},
  {"codigo": 513, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 514, "nome": "Odontólogo de ESF", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 515, "nome": "Profissional de Educação Física da Saúde", "area": "saude_superior", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 516, "nome": "Profissional de Educação Física de Esportes", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 517, "nome": "Psicólogo (Assistência)", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 518, "nome": "Psicólogo (Saúde)", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 519, "nome": "Psicólogo da Educação", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 520, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 521, "nome": "Veterinário", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 1301, "nome": "Guarda Civil Municipal", "area": "social_juridico", "profissoes": ["guarda_municipal"], "escolaridade": "medio", "vagas": 10, "prova": "guarda"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CLAUDIO). */
export const COMUNS_DO_CARGO_CLAUDIO: Readonly<Record<number, string>> = {
  "101": "fundamental_incompleto",
  "201": "fundamental",
  "301": "medio",
  "302": "medio",
  "303": "medio",
  "304": "medio",
  "305": "medio",
  "306": "medio",
  "307": "medio",
  "308": "medio",
  "309": "medio",
  "310": "medio",
  "311": "medio",
  "312": "medio",
  "313": "medio",
  "314": "medio",
  "315": "medio",
  "316": "medio",
  "317": "medio",
  "318": "medio",
  "401": "medio",
  "402": "medio",
  "403": "medio",
  "404": "medio",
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
  "515": "superior",
  "516": "superior",
  "517": "superior",
  "518": "superior",
  "519": "superior",
  "520": "superior",
  "521": "superior",
  "1301": "guarda"
};
