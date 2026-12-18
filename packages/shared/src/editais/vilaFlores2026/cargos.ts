/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/vila-flores-rs-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_VILA_FLORES = {
  "medio": {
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
  "fundamental": {
    "portugues": {
      "questoes": 3,
      "peso": 0.375
    },
    "matematica": {
      "questoes": 3,
      "peso": 0.375
    },
    "gerais": {
      "questoes": 6,
      "peso": 0.375
    },
    "especificos": {
      "questoes": 8,
      "peso": 0.6875
    }
  },
  "c9": {
    "portugues": {
      "questoes": 10,
      "peso": 0.194444
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.180556
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.444444
    }
  },
  "c11": {
    "portugues": {
      "questoes": 10,
      "peso": 0.194444
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.180556
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.444444
    }
  },
  "c12": {
    "portugues": {
      "questoes": 10,
      "peso": 0.194444
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.180556
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.444444
    }
  }
} as const;

export const CARGOS_VILA_FLORES: readonly CargoDoEdital<keyof typeof PROVAS_VILA_FLORES>[] = [
  {"codigo": 1, "nome": "Auxiliar Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 2, "nome": "Bibliotecário", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 3, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 4, "nome": "Médico Cardiologista", "area": "saude_superior", "profissoes": ["medicina_especialidade"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 5, "nome": "Médico Pediatra", "area": "saude_superior", "profissoes": ["pediatria"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 6, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 7, "nome": "Operador de Máquinas", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 8, "nome": "Operário", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 9, "nome": "Pedagogo", "area": "educacao", "profissoes": ["gestao_escolar", "professor"], "escolaridade": "superior", "vagas": 1, "prova": "c9"},
  {"codigo": 10, "nome": "Pedreiro", "area": "operacional", "profissoes": ["pedreiro"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 11, "nome": "Professor de Artes (Anos Iniciais e Finais do Ensino Fundamental)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "c11"},
  {"codigo": 12, "nome": "Professor de Educação Especial", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "c12"},
  {"codigo": 13, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 14, "nome": "Turismólogo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_VILA_FLORES). */
export const COMUNS_DO_CARGO_VILA_FLORES: Readonly<Record<number, string>> = {
  "1": "medio",
  "2": "superior",
  "3": "superior",
  "4": "superior",
  "5": "superior",
  "6": "fundamental",
  "7": "fundamental",
  "8": "fundamental",
  "9": "superior",
  "10": "fundamental",
  "11": "superior",
  "12": "superior",
  "13": "superior",
  "14": "superior"
};
