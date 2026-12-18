/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/imbuia-sc-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_IMBUIA = {
  "superior": {
    "portugues": {
      "questoes": 15,
      "peso": 0.15
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.1
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.15
    },
    "especificos": {
      "questoes": 30,
      "peso": 0.2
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
    "especificos": {
      "questoes": 15,
      "peso": 0.4
    }
  },
  "medio": {
    "portugues": {
      "questoes": 15,
      "peso": 0.1
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.1
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.1
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.3
    }
  },
  "tecnico": {
    "portugues": {
      "questoes": 15,
      "peso": 0.1
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.1
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.1
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.3
    }
  }
} as const;

export const CARGOS_IMBUIA: readonly CargoDoEdital<keyof typeof PROVAS_IMBUIA>[] = [
  {"codigo": 1, "nome": "Assistente Social da Educação", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 2, "nome": "Assistente Social do SUAS", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 3, "nome": "Auxiliar de Serviços Gerais – Trabalhador Braçal", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 4, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 5, "nome": "Fiscal Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 6, "nome": "Fiscal de Obras e Posturas", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 7, "nome": "Fiscal Sanitário", "area": "saude_medio", "profissoes": ["vigilancia_saude"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 8, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 9, "nome": "Odontólogo", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 10, "nome": "Orientador Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 11, "nome": "Pedreiro", "area": "operacional", "profissoes": ["pedreiro"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 12, "nome": "Psicólogo da Educação", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 13, "nome": "Psicólogo da Saúde", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 14, "nome": "Psicólogo do SUAS", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 15, "nome": "Técnico Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 16, "nome": "Técnico em Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": null, "prova": "tecnico"},
  {"codigo": 17, "nome": "Técnico em Informática", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 18, "nome": "Técnico em Saúde Bucal", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "tecnico", "vagas": null, "prova": "tecnico"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_IMBUIA). */
export const COMUNS_DO_CARGO_IMBUIA: Readonly<Record<number, string>> = {
  "1": "superior",
  "2": "superior",
  "3": "fundamental",
  "4": "superior",
  "5": "superior",
  "6": "superior",
  "7": "superior",
  "8": "fundamental",
  "9": "superior",
  "10": "superior",
  "11": "fundamental",
  "12": "superior",
  "13": "superior",
  "14": "superior",
  "15": "medio",
  "16": "tecnico",
  "17": "superior",
  "18": "tecnico"
};
