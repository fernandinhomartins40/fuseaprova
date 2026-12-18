/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/santa-luzia-pb-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_SANTA_LUZIA_PB = {
  "fundamental": {
    "portugues": {
      "questoes": 15,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.1
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.4
    }
  },
  "motorista": {
    "portugues": {
      "questoes": 15,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.1
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.4
    }
  },
  "medio": {
    "portugues": {
      "questoes": 15,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.1
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.4
    }
  },
  "condutor_socorrista": {
    "portugues": {
      "questoes": 15,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.1
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.4
    }
  },
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.1
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.3
    }
  }
} as const;

export const CARGOS_SANTA_LUZIA_PB: readonly CargoDoEdital<keyof typeof PROVAS_SANTA_LUZIA_PB>[] = [
  {"codigo": 1, "nome": "Auxiliar de Serviços Gerais", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 25, "prova": "fundamental"},
  {"codigo": 4, "nome": "Gari", "area": "servicos_gerais", "profissoes": ["coletor", "servicos_gerais"], "escolaridade": "fundamental", "vagas": 8, "prova": "fundamental"},
  {"codigo": 7, "nome": "Coveiro", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 8, "nome": "Motorista D", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 15, "prova": "motorista"},
  {"codigo": 11, "nome": "Merendeira (o)", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": 6, "prova": "fundamental"},
  {"codigo": 14, "nome": "Porteiro", "area": "servicos_gerais", "profissoes": ["vigia"], "escolaridade": "fundamental", "vagas": 4, "prova": "fundamental"},
  {"codigo": 16, "nome": "Podador", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 17, "nome": "Vigia", "area": "servicos_gerais", "profissoes": ["vigia"], "escolaridade": "fundamental", "vagas": 6, "prova": "fundamental"},
  {"codigo": 20, "nome": "Agente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 16, "prova": "medio"},
  {"codigo": 23, "nome": "Assistente de Sala", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 12, "prova": "medio"},
  {"codigo": 26, "nome": "Condutor Socorrista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "medio", "vagas": 2, "prova": "condutor_socorrista"},
  {"codigo": 27, "nome": "Facilitador de Oficina", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 28, "nome": "Orientador Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 29, "nome": "Técnico em Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 4, "prova": "medio"},
  {"codigo": 31, "nome": "Técnico em Laboratório", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 32, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 33, "nome": "Analista de Desenvolvimento de Sistema", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 34, "nome": "Bioquímico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 35, "nome": "Biomédico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 36, "nome": "Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 9, "prova": "superior"},
  {"codigo": 39, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 40, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 41, "nome": "Médico Psiquiatra", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 42, "nome": "Médico Intensivista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 44, "nome": "Psicólogo (a)", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 45, "nome": "Psicólogo Educacional", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 46, "nome": "Professor de Educação Infantil e Ensino Fundamental I", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 30, "prova": "superior"},
  {"codigo": 49, "nome": "Professor do Ensino Fundamental II – Língua Portuguesa", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 50, "nome": "Professor do Ensino Fundamental II – Artes", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 51, "nome": "Professor do Ensino Fundamental II – Matemática", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 52, "nome": "Professor do Ensino Fundamental II – Ciências", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 53, "nome": "Psicopedagogo", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_SANTA_LUZIA_PB). */
export const COMUNS_DO_CARGO_SANTA_LUZIA_PB: Readonly<Record<number, string>> = {
  "1": "fundamental",
  "4": "fundamental",
  "7": "fundamental",
  "8": "motorista",
  "11": "fundamental",
  "14": "fundamental",
  "16": "fundamental",
  "17": "fundamental",
  "20": "medio",
  "23": "medio",
  "26": "condutor_socorrista",
  "27": "medio",
  "28": "medio",
  "29": "medio",
  "31": "medio",
  "32": "superior",
  "33": "superior",
  "34": "superior",
  "35": "superior",
  "36": "superior",
  "39": "superior",
  "40": "superior",
  "41": "superior",
  "42": "superior",
  "44": "superior",
  "45": "superior",
  "46": "superior",
  "49": "superior",
  "50": "superior",
  "51": "superior",
  "52": "superior",
  "53": "superior"
};
