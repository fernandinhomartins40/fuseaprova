/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/paraiso-sp-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_PARAISO = {
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.5
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.3
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.2
    }
  },
  "c4": {
    "portugues": {
      "questoes": 10,
      "peso": 0.3
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.5
    }
  },
  "c5": {
    "portugues": {
      "questoes": 10,
      "peso": 0.3
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.5
    }
  },
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.3
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.5
    }
  },
  "tecnico": {
    "portugues": {
      "questoes": 10,
      "peso": 0.3
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.5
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
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.4
    }
  },
  "c38": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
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

export const CARGOS_PARAISO: readonly CargoDoEdital<keyof typeof PROVAS_PARAISO>[] = [
  {"codigo": 1, "nome": "Auxiliar de Serviços Diversos", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 2, "nome": "Braçal", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 3, "nome": "Coveiro", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 4, "nome": "Pedreiro", "area": "operacional", "profissoes": ["pedreiro"], "escolaridade": "fundamental", "vagas": 1, "prova": "c4"},
  {"codigo": 5, "nome": "Tratorista", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 1, "prova": "c5"},
  {"codigo": 6, "nome": "Agente Comunitário de Saúde", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 7, "nome": "Analista do Departamento Pessoal e Recursos Humanos", "area": "administrativo", "profissoes": ["administrativo", "administracao"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 8, "nome": "Atendente", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 9, "nome": "Auxiliar de Consultório Dentário", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 10, "nome": "Auxiliar de Consultório Dentário do ESF", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 11, "nome": "Cuidador Escolar", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 12, "nome": "Escriturário", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 13, "nome": "Guarda Municipal", "area": "social_juridico", "profissoes": ["guarda_municipal"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 14, "nome": "Inspetor de Alunos", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 15, "nome": "Monitor do Transporte Escolar", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 16, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 17, "nome": "Operador de Máquinas", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 18, "nome": "Técnico em Edificações", "area": "administrativo", "profissoes": ["engenharia_civil", "fiscal_obras"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 19, "nome": "Técnico em Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 20, "nome": "Técnico em Farmácia", "area": "saude_medio", "profissoes": ["farmacia_tecnico"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 21, "nome": "Técnico em Informática", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 22, "nome": "Almoxarife", "area": "administrativo", "profissoes": ["almoxarife", "administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 23, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 24, "nome": "Assistente Social do CRAS", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 25, "nome": "Assistente Social Educacional", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 26, "nome": "Dentista E.S.F.", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 27, "nome": "Encarregado do Patrimônio Municipal", "area": "administrativo", "profissoes": ["almoxarife", "administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 28, "nome": "Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 29, "nome": "Enfermeiro PACS/E.S.F.", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 30, "nome": "Engenheiro Civil", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 31, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 32, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 33, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 34, "nome": "Lançador", "area": "administrativo", "profissoes": ["fiscal_tributos", "administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 36, "nome": "Médico do E.S.F.", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 37, "nome": "Orientador Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 38, "nome": "Professor de Educação Básica I – Educação Infantil e Ensino Fundamental", "area": "educacao", "profissoes": ["professor"], "escolaridade": "medio", "vagas": 1, "prova": "c38"},
  {"codigo": 39, "nome": "Professor de Educação Básica II – AEE", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 40, "nome": "Professor de Educação Básica II – Artes", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 41, "nome": "Professor de Educação Básica II – Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 42, "nome": "Professor de Educação Básica II – Geografia", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 43, "nome": "Professor de Educação Básica II – História", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 44, "nome": "Professor de Educação Básica II – Inglês", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 45, "nome": "Professor de Educação Básica II – Matemática", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 46, "nome": "Professor de Educação Básica II – Língua Portuguesa", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 47, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 48, "nome": "Psicólogo do CRAS", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 49, "nome": "Psicólogo Educacional", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 50, "nome": "Psicopedagogo", "area": "educacao", "profissoes": ["professor", "gestao_escolar"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 51, "nome": "Responsável pelo Departamento Pessoal e Recursos Humanos", "area": "administrativo", "profissoes": ["administracao", "administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 52, "nome": "Supervisor de Educação Básica", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 53, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 54, "nome": "Tesoureiro", "area": "administrativo", "profissoes": ["contabilidade", "administracao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_PARAISO). */
export const COMUNS_DO_CARGO_PARAISO: Readonly<Record<number, string>> = {
  "1": "fundamental",
  "2": "fundamental",
  "3": "fundamental",
  "4": "fundamental",
  "5": "fundamental",
  "6": "medio",
  "7": "tecnico",
  "8": "medio",
  "9": "medio",
  "10": "medio",
  "11": "medio",
  "12": "medio",
  "13": "medio",
  "14": "medio",
  "15": "medio",
  "16": "medio",
  "17": "medio",
  "18": "tecnico",
  "19": "tecnico",
  "20": "tecnico",
  "21": "tecnico",
  "22": "superior",
  "23": "superior",
  "24": "superior",
  "25": "superior",
  "26": "superior",
  "27": "superior",
  "28": "superior",
  "29": "superior",
  "30": "superior",
  "31": "superior",
  "32": "superior",
  "33": "superior",
  "34": "superior",
  "36": "superior",
  "37": "superior",
  "38": "medio",
  "39": "superior",
  "40": "superior",
  "41": "superior",
  "42": "superior",
  "43": "superior",
  "44": "superior",
  "45": "superior",
  "46": "superior",
  "47": "superior",
  "48": "superior",
  "49": "superior",
  "50": "superior",
  "51": "superior",
  "52": "superior",
  "53": "superior",
  "54": "superior"
};
