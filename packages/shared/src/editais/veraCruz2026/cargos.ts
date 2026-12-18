/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/vera-cruz-rs-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_VERA_CRUZ = {
  "medio": {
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
      "questoes": 10,
      "peso": 0.4
    }
  },
  "professor": {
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

export const CARGOS_VERA_CRUZ: readonly CargoDoEdital<keyof typeof PROVAS_VERA_CRUZ>[] = [
  {"codigo": 201, "nome": "Agente de Combate às Endemias", "area": "saude_medio", "profissoes": ["endemias"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 101, "nome": "Agente de Contratação (Câmara de Vereadores)", "area": "administrativo", "profissoes": ["licitacao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 202, "nome": "Agente Educacional", "area": "educacao", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 102, "nome": "Assistente Social Educacional", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 203, "nome": "Atendente de Farmácia", "area": "saude_medio", "profissoes": ["farmacia_tecnico"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 103, "nome": "Auditor de Controle Interno", "area": "administrativo", "profissoes": ["controle_interno"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 204, "nome": "Auxiliar de Educação", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 24, "prova": "medio"},
  {"codigo": 301, "nome": "Auxiliar de Serviços Gerais (Câmara de Vereadores)", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 205, "nome": "Fiscal Sanitário", "area": "saude_medio", "profissoes": ["vigilancia_saude"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 104, "nome": "Médico Ginecologista-Obstetra", "area": "saude_superior", "profissoes": ["ginecologia", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 105, "nome": "Médico Psiquiatra", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 206, "nome": "Monitor Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 302, "nome": "Operário Especializado", "area": "operacional", "profissoes": ["servicos_gerais", "pedreiro"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 106, "nome": "Professor de Informática", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "professor"},
  {"codigo": 207, "nome": "Professor Educação Especial", "area": "educacao", "profissoes": ["professor"], "escolaridade": "medio", "vagas": null, "prova": "professor"},
  {"codigo": 107, "nome": "Psicólogo Educacional", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 208, "nome": "Técnico de Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": null, "prova": "medio"},
  {"codigo": 209, "nome": "Técnico em Contabilidade", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "tecnico", "vagas": null, "prova": "medio"},
  {"codigo": 210, "nome": "Técnico em Operação de Estação de Tratamento de Água e Esgoto", "area": "operacional", "profissoes": ["saneamento"], "escolaridade": "tecnico", "vagas": null, "prova": "medio"},
  {"codigo": 303, "nome": "Vigia", "area": "servicos_gerais", "profissoes": ["vigia"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_VERA_CRUZ). */
export const COMUNS_DO_CARGO_VERA_CRUZ: Readonly<Record<number, string>> = {
  "201": "medio",
  "101": "superior",
  "202": "medio",
  "102": "superior",
  "203": "medio",
  "103": "superior",
  "204": "medio",
  "301": "fundamental",
  "205": "medio",
  "104": "superior",
  "105": "superior",
  "206": "medio",
  "302": "fundamental",
  "106": "professor",
  "207": "professor",
  "107": "superior",
  "208": "medio",
  "209": "medio",
  "210": "medio",
  "303": "fundamental"
};
