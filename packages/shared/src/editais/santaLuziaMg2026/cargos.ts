/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/santa-luzia-mg-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_SANTA_LUZIA_MG = {
  "superior": {
    "especificos": {
      "questoes": 15,
      "peso": 0.333333
    },
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.166667
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.166667
    }
  },
  "superior_sistemas": {
    "especificos": {
      "questoes": 15,
      "peso": 0.333333
    },
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.166667
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.166667
    }
  },
  "medio": {
    "portugues": {
      "questoes": 15,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.083333
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.291667
    }
  },
  "medio_legislacao": {
    "especificos": {
      "questoes": 15,
      "peso": 0.333333
    },
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.166667
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.416667
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.166667
    }
  },
  "tecnico": {
    "especificos": {
      "questoes": 20,
      "peso": 0.333333
    },
    "portugues": {
      "questoes": 5,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.138889
    }
  },
  "tecnico_informatica": {
    "especificos": {
      "questoes": 15,
      "peso": 0.333333
    },
    "portugues": {
      "questoes": 5,
      "peso": 0.166667
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.333333
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.083333
    }
  },
  "procurador": {
    "especificos": {
      "questoes": 30,
      "peso": 0.285714
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.142857
    }
  }
} as const;

export const CARGOS_SANTA_LUZIA_MG: readonly CargoDoEdital<keyof typeof PROVAS_SANTA_LUZIA_MG>[] = [
  {"codigo": 1, "nome": "Analista Administrativo", "area": "administrativo", "profissoes": ["administracao"], "escolaridade": "superior", "vagas": 24, "prova": "superior"},
  {"codigo": 2, "nome": "Analista de Sistemas", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "superior", "vagas": 1, "prova": "superior_sistemas"},
  {"codigo": 3, "nome": "Arqueólogo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 4, "nome": "Arquiteto/Arquiteto e Urbanista", "area": "administrativo", "profissoes": ["arquitetura"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 5, "nome": "Arquivista", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 6, "nome": "Assistente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 32, "prova": "medio"},
  {"codigo": 7, "nome": "Assistente da Procuradoria", "area": "social_juridico", "profissoes": ["direito", "administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio_legislacao"},
  {"codigo": 8, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 9, "prova": "superior"},
  {"codigo": 9, "nome": "Auditor", "area": "administrativo", "profissoes": ["controle_interno", "contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 10, "nome": "Auxiliar de Secretaria", "area": "educacao", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 14, "prova": "medio"},
  {"codigo": 11, "nome": "Auxiliar de Serviço Educacional", "area": "educacao", "profissoes": ["apoio_escolar", "servicos_gerais"], "escolaridade": "fundamental", "vagas": 9, "prova": "fundamental"},
  {"codigo": 12, "nome": "Bibliotecário", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 13, "nome": "Biólogo", "area": "saude_superior", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 14, "nome": "Cerimonialista", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 15, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 16, "nome": "Controlador Interno", "area": "administrativo", "profissoes": ["controle_interno"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 17, "nome": "Coveiro", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 18, "nome": "Dentista", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 17, "prova": "superior"},
  {"codigo": 19, "nome": "Economista", "area": "administrativo", "profissoes": ["administracao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 20, "nome": "Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 50, "prova": "superior"},
  {"codigo": 21, "nome": "Engenheiro Civil", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 9, "prova": "superior"},
  {"codigo": 22, "nome": "Engenheiro Agrimensor", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 23, "nome": "Engenheiro Agrônomo", "area": "administrativo", "profissoes": ["agronomia"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 24, "nome": "Engenheiro Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 25, "nome": "Engenheiro de Segurança no Trabalho", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 26, "nome": "Engenheiro de Trânsito", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 27, "nome": "Engenheiro Eletricista", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 28, "nome": "Engenheiro Florestal", "area": "administrativo", "profissoes": ["agronomia", "meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 29, "nome": "Engenheiro Sanitário", "area": "administrativo", "profissoes": ["saneamento", "engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 30, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 31, "nome": "Fiscal Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 32, "nome": "Fiscal de Posturas", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 33, "nome": "Fiscal de Tributos", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 34, "nome": "Fiscal Sanitário II", "area": "saude_superior", "profissoes": ["vigilancia_saude"], "escolaridade": "superior", "vagas": 8, "prova": "superior"},
  {"codigo": 35, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": 12, "prova": "superior"},
  {"codigo": 36, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 6, "prova": "superior"},
  {"codigo": 37, "nome": "Geógrafo", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 38, "nome": "Geólogo", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 39, "nome": "Historiador", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 40, "nome": "Jornalista", "area": "administrativo", "profissoes": ["jornalismo"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 41, "nome": "Médico do Trabalho", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 42, "nome": "Médico Generalista", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 43, "nome": "Médico Veterinário", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 44, "nome": "Museólogo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 45, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 9, "prova": "superior"},
  {"codigo": 46, "nome": "Oficial Fazendário", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 47, "nome": "Pregoeiro", "area": "administrativo", "profissoes": ["licitacao"], "escolaridade": "medio", "vagas": null, "prova": "medio_legislacao"},
  {"codigo": 48, "nome": "Professor de Educação Básica - PEB II", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 156, "prova": "superior"},
  {"codigo": 49, "nome": "Professor de Educação Básica - PEB III - ARTE", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 50, "nome": "Professor de Educação Básica - PEB III - CIÊNCIAS", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 51, "nome": "Professor de Educação Básica - PEB III - EDUCAÇÃO FÍSICA", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 52, "nome": "Professor de Educação Básica - PEB III - ENSINO RELIGIOSO", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 53, "nome": "Professor de Educação Básica - PEB III - GEOGRAFIA", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 54, "nome": "Professor de Educação Básica - PEB III - HISTÓRIA", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 55, "nome": "Professor de Educação Básica - PEB III - INGLÊS", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 56, "nome": "Professor de Educação Básica - PEB III - LÍNGUA PORTUGUESA", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 57, "nome": "Professor de Educação Básica - PEB III - MATEMÁTICA", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 7, "prova": "superior"},
  {"codigo": 58, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 12, "prova": "superior"},
  {"codigo": 59, "nome": "Supervisor Pedagógico", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 60, "nome": "Técnico Agrícola", "area": "administrativo", "profissoes": ["tecnico_agricola"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 61, "nome": "Técnico Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "tecnico", "vagas": null, "prova": "tecnico"},
  {"codigo": 62, "nome": "Técnico em Saúde Bucal", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "tecnico", "vagas": 12, "prova": "tecnico"},
  {"codigo": 63, "nome": "Técnico em Edificações", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "tecnico", "vagas": 8, "prova": "tecnico"},
  {"codigo": 64, "nome": "Técnico em Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": null, "prova": "tecnico"},
  {"codigo": 65, "nome": "Técnico em Geoprocessamento", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 66, "nome": "Técnico em Informática", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "tecnico", "vagas": 2, "prova": "tecnico_informatica"},
  {"codigo": 67, "nome": "Técnico em Paisagismo", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "tecnico", "vagas": null, "prova": "tecnico"},
  {"codigo": 68, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 69, "nome": "Tesoureiro", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 70, "nome": "Topógrafo", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "tecnico", "vagas": 3, "prova": "tecnico"},
  {"codigo": 71, "nome": "Turismólogo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 72, "nome": "Procurador Municipal", "area": "social_juridico", "profissoes": ["direito"], "escolaridade": "superior", "vagas": 3, "prova": "procurador"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_SANTA_LUZIA_MG). */
export const COMUNS_DO_CARGO_SANTA_LUZIA_MG: Readonly<Record<number, string>> = {
  "1": "grupo6",
  "2": "grupo5",
  "3": "grupo6",
  "4": "grupo6",
  "5": "grupo6",
  "6": "grupo2",
  "7": "grupo3",
  "8": "grupo6",
  "9": "grupo6",
  "10": "grupo2",
  "11": "grupo1",
  "12": "grupo6",
  "13": "grupo6",
  "14": "grupo2",
  "15": "grupo6",
  "16": "grupo6",
  "17": "grupo1",
  "18": "grupo6",
  "19": "grupo6",
  "20": "grupo6",
  "21": "grupo6",
  "22": "grupo6",
  "23": "grupo6",
  "24": "grupo6",
  "25": "grupo6",
  "26": "grupo6",
  "27": "grupo6",
  "28": "grupo6",
  "29": "grupo6",
  "30": "grupo6",
  "31": "grupo6",
  "32": "grupo6",
  "33": "grupo6",
  "34": "grupo6",
  "35": "grupo6",
  "36": "grupo6",
  "37": "grupo6",
  "38": "grupo6",
  "39": "grupo6",
  "40": "grupo6",
  "41": "grupo6",
  "42": "grupo6",
  "43": "grupo6",
  "44": "grupo6",
  "45": "grupo6",
  "46": "grupo6",
  "47": "grupo3",
  "48": "grupo6",
  "49": "grupo6",
  "50": "grupo6",
  "51": "grupo6",
  "52": "grupo6",
  "53": "grupo6",
  "54": "grupo6",
  "55": "grupo6",
  "56": "grupo6",
  "57": "grupo6",
  "58": "grupo6",
  "59": "grupo6",
  "60": "grupo3",
  "61": "grupo3",
  "62": "grupo3",
  "63": "grupo3",
  "64": "grupo3",
  "65": "grupo3",
  "66": "grupo4",
  "67": "grupo3",
  "68": "grupo6",
  "69": "grupo6",
  "70": "grupo3",
  "71": "grupo6",
  "72": "grupo7"
};
