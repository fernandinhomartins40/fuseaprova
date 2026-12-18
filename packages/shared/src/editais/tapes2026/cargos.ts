/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/tapes-rs-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_TAPES = {
  "tecnico": {
    "portugues": {
      "questoes": 6,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 6,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 18,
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
  },
  "medio": {
    "portugues": {
      "questoes": 8,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 7,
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
  "c7": {
    "portugues": {
      "questoes": 8,
      "peso": 0.1875
    },
    "matematica": {
      "questoes": 7,
      "peso": 0.1875
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.1875
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.4375
    }
  },
  "c8": {
    "portugues": {
      "questoes": 8,
      "peso": 0.1875
    },
    "matematica": {
      "questoes": 7,
      "peso": 0.1875
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.1875
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.4375
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 8,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 7,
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
  "c10": {
    "portugues": {
      "questoes": 10,
      "peso": 0.222222
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.222222
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.333333
    }
  },
  "c11": {
    "portugues": {
      "questoes": 10,
      "peso": 0.222222
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.222222
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.333333
    }
  },
  "c12": {
    "portugues": {
      "questoes": 10,
      "peso": 0.222222
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.222222
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.333333
    }
  },
  "c13": {
    "portugues": {
      "questoes": 10,
      "peso": 0.222222
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.222222
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.333333
    }
  },
  "c14": {
    "portugues": {
      "questoes": 10,
      "peso": 0.222222
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.222222
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.333333
    }
  },
  "c15": {
    "portugues": {
      "questoes": 10,
      "peso": 0.222222
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.222222
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.333333
    }
  },
  "c16": {
    "portugues": {
      "questoes": 10,
      "peso": 0.222222
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.222222
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.333333
    }
  },
  "c17": {
    "portugues": {
      "questoes": 10,
      "peso": 0.222222
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.222222
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.333333
    }
  },
  "c18": {
    "portugues": {
      "questoes": 10,
      "peso": 0.222222
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.222222
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.333333
    }
  },
  "c19": {
    "portugues": {
      "questoes": 10,
      "peso": 0.222222
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.222222
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.333333
    }
  },
  "c20": {
    "portugues": {
      "questoes": 10,
      "peso": 0.222222
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.222222
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.333333
    }
  }
} as const;

export const CARGOS_TAPES: readonly CargoDoEdital<keyof typeof PROVAS_TAPES>[] = [
  {"codigo": 1, "nome": "Agente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": null, "prova": "tecnico"},
  {"codigo": 2, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 3, "nome": "Auxiliar Pedagógico na Educação Infantil", "area": "educacao", "profissoes": ["apoio_escolar", "professor"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 4, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 5, "nome": "Fiscal", "area": "administrativo", "profissoes": ["fiscal_obras", "fiscal_tributos"], "escolaridade": "medio", "vagas": 2, "prova": "tecnico"},
  {"codigo": 6, "nome": "Monitor de Transporte Escolar", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 7, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": null, "prova": "c7"},
  {"codigo": 8, "nome": "Operador de Máquinas", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 5, "prova": "c8"},
  {"codigo": 9, "nome": "Operário", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 10, "prova": "fundamental"},
  {"codigo": 10, "nome": "Professor I - Educação Infantil e Anos Iniciais", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "c10"},
  {"codigo": 11, "nome": "Professor II - Artes", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "c11"},
  {"codigo": 12, "nome": "Professor II - Ciências", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "c12"},
  {"codigo": 13, "nome": "Professor II - Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": null, "prova": "c13"},
  {"codigo": 14, "nome": "Professor II - Geografia", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "c14"},
  {"codigo": 15, "nome": "Professor II - História", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "c15"},
  {"codigo": 16, "nome": "Professor II - Língua Estrangeira: Inglês", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "c16"},
  {"codigo": 17, "nome": "Professor II - Língua Portuguesa", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "c17"},
  {"codigo": 18, "nome": "Professor II - Matemática", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "c18"},
  {"codigo": 19, "nome": "Professor II - Música", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "c19"},
  {"codigo": 20, "nome": "Professor III - Atendimento Educacional Especializado (AEE)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "c20"},
  {"codigo": 21, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 22, "nome": "Técnico em Informática", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "tecnico", "vagas": null, "prova": "tecnico"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_TAPES). */
export const COMUNS_DO_CARGO_TAPES: Readonly<Record<number, string>> = {
  "1": "tecnico",
  "2": "superior",
  "3": "medio",
  "4": "superior",
  "5": "tecnico",
  "6": "medio",
  "7": "fundamental",
  "8": "fundamental",
  "9": "fundamental",
  "10": "superior",
  "11": "superior",
  "12": "superior",
  "13": "superior",
  "14": "superior",
  "15": "superior",
  "16": "superior",
  "17": "superior",
  "18": "superior",
  "19": "superior",
  "20": "superior",
  "21": "superior",
  "22": "tecnico"
};
