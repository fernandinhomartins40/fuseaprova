/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/vitoria-das-missoes-rs-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_VITORIA_DAS_MISSOES = {
  "tab_c": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.25
    }
  },
  "tab_a": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.25
    }
  },
  "tab_d": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.25
    }
  },
  "tab_e": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.25
    }
  },
  "tab_b": {
    "portugues": {
      "questoes": 10,
      "peso": 0.166667
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.194444
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.444444
    }
  }
} as const;

export const CARGOS_VITORIA_DAS_MISSOES: readonly CargoDoEdital<keyof typeof PROVAS_VITORIA_DAS_MISSOES>[] = [
  {"codigo": 201, "nome": "Agente Comunitário de Saúde - Microárea 02", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": null, "prova": "tab_c"},
  {"codigo": 202, "nome": "Agente Comunitário de Saúde - Microárea 09", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 1, "prova": "tab_c"},
  {"codigo": 101, "nome": "Agente Tributário", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "superior", "vagas": 1, "prova": "tab_a"},
  {"codigo": 102, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": null, "prova": "tab_a"},
  {"codigo": 103, "nome": "Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": null, "prova": "tab_a"},
  {"codigo": 104, "nome": "Engenheiro Civil", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "tab_a"},
  {"codigo": 105, "nome": "Engenheiro Florestal", "area": "administrativo", "profissoes": ["agronomia", "meio_ambiente"], "escolaridade": "superior", "vagas": null, "prova": "tab_a"},
  {"codigo": 106, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": null, "prova": "tab_a"},
  {"codigo": 107, "nome": "Fiscal Tributário", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "superior", "vagas": 1, "prova": "tab_a"},
  {"codigo": 203, "nome": "Monitor de Educação Infantil", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 4, "prova": "tab_c"},
  {"codigo": 301, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 4, "prova": "tab_d"},
  {"codigo": 302, "nome": "Operador de Máquinas", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 1, "prova": "tab_d"},
  {"codigo": 303, "nome": "Operário", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 3, "prova": "tab_e"},
  {"codigo": 108, "nome": "Professor - Língua Portuguesa", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "tab_b"},
  {"codigo": 109, "nome": "Professor - Matemática", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "tab_b"},
  {"codigo": 110, "nome": "Professor - Séries Iniciais", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 3, "prova": "tab_b"},
  {"codigo": 111, "nome": "Psicopedagogo", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": 1, "prova": "tab_b"},
  {"codigo": 304, "nome": "Servente", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 3, "prova": "tab_e"},
  {"codigo": 204, "nome": "Técnico em Contabilidade", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "tecnico", "vagas": null, "prova": "tab_a"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_VITORIA_DAS_MISSOES). */
export const COMUNS_DO_CARGO_VITORIA_DAS_MISSOES: Readonly<Record<number, string>> = {
  "201": "grupo1",
  "202": "grupo1",
  "101": "grupo2",
  "102": "grupo2",
  "103": "grupo3",
  "104": "grupo4",
  "105": "grupo5",
  "106": "grupo3",
  "107": "grupo2",
  "203": "grupo6",
  "301": "grupo7",
  "302": "grupo7",
  "303": "grupo8",
  "108": "grupo9",
  "109": "grupo9",
  "110": "grupo9",
  "111": "grupo9",
  "304": "grupo8",
  "204": "grupo2"
};
