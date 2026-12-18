/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/sao-jose-dos-pinhais-pr-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_SAO_JOSE_DOS_PINHAIS = {
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.2
    }
  },
  "medio_administrativo": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.2
    }
  },
  "medio": {
    "portugues": {
      "questoes": 7,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 8,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 30,
      "peso": 0.2
    }
  },
  "advogado": {
    "especificos": {
      "questoes": 80,
      "peso": 0.125
    }
  },
  "superior": {
    "portugues": {
      "questoes": 7,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 8,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 30,
      "peso": 0.2
    }
  }
} as const;

export const CARGOS_SAO_JOSE_DOS_PINHAIS: readonly CargoDoEdital<keyof typeof PROVAS_SAO_JOSE_DOS_PINHAIS>[] = [
  {"codigo": 101, "nome": "Auxiliar de Saúde Bucal", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 201, "nome": "Agente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 15, "prova": "medio_administrativo"},
  {"codigo": 202, "nome": "Auxiliar de Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "medio", "vagas": 10, "prova": "medio"},
  {"codigo": 203, "nome": "Agente Educacional", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 10, "prova": "medio"},
  {"codigo": 204, "nome": "Educador Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 301, "nome": "Técnico em Laboratório", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 401, "nome": "Advogado", "area": "social_juridico", "profissoes": ["direito"], "escolaridade": "superior", "vagas": 1, "prova": "advogado"},
  {"codigo": 402, "nome": "Arquiteto", "area": "administrativo", "profissoes": ["arquitetura"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 403, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 404, "nome": "Cirurgião Dentista", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 405, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 406, "nome": "Economista", "area": "administrativo", "profissoes": ["administracao"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 407, "nome": "Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 10, "prova": "superior"},
  {"codigo": 408, "nome": "Engenheiro Civil", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 409, "nome": "Engenheiro Eletricista", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 410, "nome": "Engenheiro Florestal", "area": "administrativo", "profissoes": ["agronomia", "meio_ambiente"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 411, "nome": "Engenheiro Químico", "area": "administrativo", "profissoes": ["saneamento"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 412, "nome": "Farmacêutico Bioquímico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
  {"codigo": 413, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 414, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 415, "nome": "Médico Clínico Geral", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 416, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 417, "nome": "Pedagogo", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 418, "nome": "Professor de Educação Infantil", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 10, "prova": "superior"},
  {"codigo": 419, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 420, "nome": "Técnico Esportivo", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 421, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 422, "nome": "Médico (Anestesiologista)", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 423, "nome": "Médico (Cirurgião Geral)", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 424, "nome": "Médico (Gineco/Obstetra)", "area": "saude_superior", "profissoes": ["ginecologia", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 425, "nome": "Médico (Medicina Intensiva)", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 426, "nome": "Médico (Neurologista Geral)", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 427, "nome": "Médico (Ortopedista Geral)", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 428, "nome": "Médico (Pediatra)", "area": "saude_superior", "profissoes": ["pediatria", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_SAO_JOSE_DOS_PINHAIS). */
export const COMUNS_DO_CARGO_SAO_JOSE_DOS_PINHAIS: Readonly<Record<number, string>> = {
  "101": "fundamental",
  "201": "medio",
  "202": "medio",
  "203": "medio",
  "204": "medio",
  "301": "medio",
  "401": "superior",
  "402": "superior",
  "403": "superior",
  "404": "superior",
  "405": "superior",
  "406": "superior",
  "407": "superior",
  "408": "superior",
  "409": "superior",
  "410": "superior",
  "411": "superior",
  "412": "superior",
  "413": "superior",
  "414": "superior",
  "415": "superior",
  "416": "superior",
  "417": "superior",
  "418": "superior",
  "419": "superior",
  "420": "superior",
  "421": "superior",
  "422": "superior",
  "423": "superior",
  "424": "superior",
  "425": "superior",
  "426": "superior",
  "427": "superior",
  "428": "superior"
};
