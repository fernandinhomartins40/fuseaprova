/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/solonopole-ce-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_SOLONOPOLE = {
  "superior": {
    "portugues": {
      "questoes": 15,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 25,
      "peso": 0.2
    }
  },
  "medio": {
    "portugues": {
      "questoes": 15,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 25,
      "peso": 0.2
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 15,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.25
    }
  },
  "incompleto": {
    "portugues": {
      "questoes": 15,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 15,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.25
    }
  },
  "guarda": {
    "portugues": {
      "questoes": 15,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.2
    }
  }
} as const;

export const CARGOS_SOLONOPOLE: readonly CargoDoEdital<keyof typeof PROVAS_SOLONOPOLE>[] = [
  {"codigo": 1100, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 9, "prova": "superior"},
  {"codigo": 1101, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 10, "prova": "superior"},
  {"codigo": 1102, "nome": "Enfermeiro PSF", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 6, "prova": "superior"},
  {"codigo": 1103, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1104, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1105, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
  {"codigo": 1106, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1107, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1108, "nome": "Veterinário", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 1109, "nome": "Educador Físico", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 1110, "nome": "Maestro", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 1111, "nome": "Psicopedagogo", "area": "educacao", "profissoes": ["professor", "gestao_escolar"], "escolaridade": "superior", "vagas": 6, "prova": "superior"},
  {"codigo": 1112, "nome": "Engenheiro Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 1113, "nome": "Médico PSF", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 1114, "nome": "Cirurgião Dentista", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 1115, "nome": "Auditor Fiscal", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 1116, "nome": "Professor PEB-II - Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1117, "nome": "Professor PEB-II - Língua Inglesa", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1118, "nome": "Professor PEB-II - Libras", "area": "educacao", "profissoes": ["libras"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1119, "nome": "Professor PEB-II - Pedagogia", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 20, "prova": "superior"},
  {"codigo": 1120, "nome": "Professor PEB-II - História", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1121, "nome": "Professor PEB-II - Língua Portuguesa", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1122, "nome": "Professor PEB-II - Matemática", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1200, "nome": "Secretário Escolar", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "tecnico", "vagas": 2, "prova": "medio"},
  {"codigo": 1201, "nome": "Técnico em Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 12, "prova": "medio"},
  {"codigo": 1202, "nome": "Técnico Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "tecnico", "vagas": 2, "prova": "medio"},
  {"codigo": 1300, "nome": "Atendente de Consultório Odontológico", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "medio", "vagas": 5, "prova": "medio"},
  {"codigo": 1301, "nome": "Agente de Controle de Endemias", "area": "saude_medio", "profissoes": ["endemias"], "escolaridade": "medio", "vagas": 5, "prova": "medio"},
  {"codigo": 1302, "nome": "Entrevistador Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 1303, "nome": "Visitador Sanitário", "area": "saude_medio", "profissoes": ["vigilancia_saude"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 1304, "nome": "Educador Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 4, "prova": "medio"},
  {"codigo": 1305, "nome": "Vigilante", "area": "operacional", "profissoes": ["vigia"], "escolaridade": "medio", "vagas": 15, "prova": "medio"},
  {"codigo": 1400, "nome": "Eletricista", "area": "operacional", "profissoes": ["eletricista"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 1401, "nome": "Motorista I", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 5, "prova": "fundamental"},
  {"codigo": 1402, "nome": "Motorista II", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 5, "prova": "fundamental"},
  {"codigo": 1403, "nome": "Operador de Máquinas Pesadas - Tratorista", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 1404, "nome": "Operador de Máquinas Pesadas - Motoniveladora", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 1405, "nome": "Operador de Máquinas Pesadas - Retroescavadeira", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 1406, "nome": "Operador de Caldeira", "area": "operacional", "profissoes": ["mecanico"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 1407, "nome": "Magarefe", "area": "operacional", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 5, "prova": "incompleto"},
  {"codigo": 1408, "nome": "Fateira", "area": "operacional", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 3, "prova": "incompleto"},
  {"codigo": 1409, "nome": "Auxiliar de Serviços Gerais", "area": "operacional", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 20, "prova": "incompleto"},
  {"codigo": 2300, "nome": "Guarda Municipal", "area": "social_juridico", "profissoes": ["guarda_municipal"], "escolaridade": "medio", "vagas": 5, "prova": "guarda"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_SOLONOPOLE). */
export const COMUNS_DO_CARGO_SOLONOPOLE: Readonly<Record<number, string>> = {
  "1100": "superior",
  "1101": "superior",
  "1102": "superior",
  "1103": "superior",
  "1104": "superior",
  "1105": "superior",
  "1106": "superior",
  "1107": "superior",
  "1108": "superior",
  "1109": "superior",
  "1110": "superior",
  "1111": "superior",
  "1112": "superior",
  "1113": "superior",
  "1114": "superior",
  "1115": "superior",
  "1116": "superior",
  "1117": "superior",
  "1118": "superior",
  "1119": "superior",
  "1120": "superior",
  "1121": "superior",
  "1122": "superior",
  "1200": "medio",
  "1201": "medio",
  "1202": "medio",
  "1300": "medio",
  "1301": "medio",
  "1302": "medio",
  "1303": "medio",
  "1304": "medio",
  "1305": "medio",
  "1400": "fundamental",
  "1401": "fundamental",
  "1402": "fundamental",
  "1403": "fundamental",
  "1404": "fundamental",
  "1405": "fundamental",
  "1406": "fundamental",
  "1407": "incompleto",
  "1408": "incompleto",
  "1409": "incompleto",
  "2300": "guarda"
};
