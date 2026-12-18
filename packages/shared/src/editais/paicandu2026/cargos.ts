/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/paicandu-pr-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_PAICANDU = {
  "c1": {
    "portugues": {
      "questoes": 5,
      "peso": 0.222222
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.111111
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.388889
    }
  },
  "superior": {
    "portugues": {
      "questoes": 5,
      "peso": 0.166667
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.166667
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.166667
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.444444
    }
  },
  "medio": {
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
      "questoes": 15,
      "peso": 0.4
    }
  },
  "fundamental": {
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
      "questoes": 15,
      "peso": 0.4
    }
  },
  "c10": {
    "portugues": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.4
    }
  },
  "c25": {
    "portugues": {
      "questoes": 5,
      "peso": 0.166667
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.166667
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.166667
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.444444
    }
  },
  "c28": {
    "portugues": {
      "questoes": 5,
      "peso": 0.166667
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.166667
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.166667
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.444444
    }
  },
  "c30": {
    "portugues": {
      "questoes": 5,
      "peso": 0.166667
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.166667
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.444444
    }
  },
  "tecnico": {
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
      "questoes": 15,
      "peso": 0.4
    }
  }
} as const;

export const CARGOS_PAICANDU: readonly CargoDoEdital<keyof typeof PROVAS_PAICANDU>[] = [
  {"codigo": 1, "nome": "Advogado", "area": "social_juridico", "profissoes": ["direito"], "escolaridade": "superior", "vagas": 1, "prova": "c1"},
  {"codigo": 2, "nome": "Agrônomo", "area": "administrativo", "profissoes": ["agronomia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 3, "nome": "Assistente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 4, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 5, "nome": "Auxiliar Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 6, "nome": "Auxiliar de Serviços Gerais", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 7, "nome": "Borracheiro", "area": "operacional", "profissoes": ["mecanico"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 8, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 9, "nome": "Dentista", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 10, "nome": "Educador Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 1, "prova": "c10"},
  {"codigo": 11, "nome": "Eletricista", "area": "operacional", "profissoes": ["eletricista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 12, "nome": "Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 13, "nome": "Engenheiro Civil", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 14, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 15, "nome": "Fiscal de Tributos", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 16, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 17, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 18, "nome": "Lavador", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 19, "nome": "Merendeira(o)", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 20, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 21, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 22, "nome": "Operador de Máquinas Pesadas", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 23, "nome": "Operário", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 24, "nome": "Pintor", "area": "operacional", "profissoes": ["pedreiro"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 25, "nome": "Professor – 20 Horas", "area": "educacao", "profissoes": ["professor"], "escolaridade": "medio", "vagas": 1, "prova": "c25"},
  {"codigo": 26, "nome": "Professor de Arte – 20 Horas", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 27, "nome": "Professor de Educação Física – 20 Horas", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 28, "nome": "Professor de Educação Infantil – 40 Horas", "area": "educacao", "profissoes": ["professor"], "escolaridade": "medio", "vagas": 1, "prova": "c28"},
  {"codigo": 29, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 30, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 1, "prova": "c30"},
  {"codigo": 31, "nome": "Técnico Desportivo", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 32, "nome": "Técnico de Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 33, "nome": "Técnico em Raio X", "area": "saude_medio", "profissoes": ["radiologia"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 34, "nome": "Técnico em Saúde Bucal", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 35, "nome": "Técnico de Segurança no Trabalho", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 36, "nome": "Veterinário", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 37, "nome": "Vigia", "area": "servicos_gerais", "profissoes": ["vigia"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_PAICANDU). */
export const COMUNS_DO_CARGO_PAICANDU: Readonly<Record<number, string>> = {
  "1": "superior",
  "2": "superior",
  "3": "medio",
  "4": "superior",
  "5": "fundamental",
  "6": "fundamental",
  "7": "fundamental",
  "8": "superior",
  "9": "superior",
  "10": "medio",
  "11": "fundamental",
  "12": "superior",
  "13": "superior",
  "14": "superior",
  "15": "superior",
  "16": "superior",
  "17": "superior",
  "18": "fundamental",
  "19": "fundamental",
  "20": "fundamental",
  "21": "superior",
  "22": "fundamental",
  "23": "fundamental",
  "24": "fundamental",
  "25": "medio",
  "26": "superior",
  "27": "superior",
  "28": "medio",
  "29": "superior",
  "30": "superior",
  "31": "superior",
  "32": "tecnico",
  "33": "tecnico",
  "34": "tecnico",
  "35": "tecnico",
  "36": "superior",
  "37": "fundamental"
};
