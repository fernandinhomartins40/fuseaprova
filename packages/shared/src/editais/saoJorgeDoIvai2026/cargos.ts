/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/sao-jorge-do-ivai-pr-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_SAO_JORGE_DO_IVAI = {
  "fundamental": {
    "portugues": {
      "questoes": 5,
      "peso": 0.3
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.3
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
  "tecnico": {
    "portugues": {
      "questoes": 5,
      "peso": 0.3
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.3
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
  "superior": {
    "portugues": {
      "questoes": 5,
      "peso": 0.3
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.3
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
  "procurador": {
    "portugues": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.4
    }
  },
  "professor": {
    "portugues": {
      "questoes": 5,
      "peso": 0.3
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.3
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

export const CARGOS_SAO_JORGE_DO_IVAI: readonly CargoDoEdital<keyof typeof PROVAS_SAO_JORGE_DO_IVAI>[] = [
  {"codigo": 301, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 302, "nome": "Operador de Pá Carregadeira", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 201, "nome": "Técnico em Saúde Bucal", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "tecnico", "vagas": null, "prova": "tecnico"},
  {"codigo": 101, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 102, "nome": "Engenheiro Civil", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 103, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 104, "nome": "Médico Clínico Geral", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 105, "nome": "Procurador Municipal", "area": "social_juridico", "profissoes": ["direito"], "escolaridade": "superior", "vagas": null, "prova": "procurador"},
  {"codigo": 106, "nome": "Professor", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "professor"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_SAO_JORGE_DO_IVAI). */
export const COMUNS_DO_CARGO_SAO_JORGE_DO_IVAI: Readonly<Record<number, string>> = {
  "301": "fundamental",
  "302": "fundamental",
  "201": "tecnico",
  "101": "superior",
  "102": "superior",
  "103": "superior",
  "104": "superior",
  "105": "procurador",
  "106": "professor"
};
