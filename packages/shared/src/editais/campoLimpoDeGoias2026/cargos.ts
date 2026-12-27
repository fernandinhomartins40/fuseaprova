/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/campo-limpo-de-goias-go-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CAMPO_LIMPO_DE_GOIAS = {
  "incompleto": {
    "portugues": {
      "questoes": 15,
      "peso": 0.333333
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.333333
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.333333
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 15,
      "peso": 0.333333
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.333333
    },
    "especificos": {
      "questoes": 5,
      "peso": 0.333333
    }
  },
  "medio": {
    "portugues": {
      "questoes": 15,
      "peso": 0.166667
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.166667
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.416667
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.333333
    }
  },
  "educacao": {
    "portugues": {
      "questoes": 10,
      "peso": 0.125
    },
    "especificos": {
      "questoes": 30,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.125
    }
  },
  "superior": {
    "portugues": {
      "questoes": 15,
      "peso": 0.166667
    },
    "matematica": {
      "questoes": 15,
      "peso": 0.166667
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.333333
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.166667
    }
  }
} as const;

export const CARGOS_CAMPO_LIMPO_DE_GOIAS: readonly CargoDoEdital<keyof typeof PROVAS_CAMPO_LIMPO_DE_GOIAS>[] = [
  {"codigo": 1, "nome": "Auxiliar de Serviços Gerais", "area": "operacional", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 10, "prova": "incompleto"},
  {"codigo": 2, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 5, "prova": "incompleto"},
  {"codigo": 3, "nome": "Auxiliar de Serviços Gerais (Câmara Municipal)", "area": "operacional", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 4, "nome": "Merendeira", "area": "operacional", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": 7, "prova": "fundamental"},
  {"codigo": 5, "nome": "Motorista de Transporte Escolar", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 5, "prova": "fundamental"},
  {"codigo": 6, "nome": "Motorista Plantonista do Conselho Tutelar", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 7, "nome": "Operador de Máquinas Pesadas", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 3, "prova": "fundamental"},
  {"codigo": 8, "nome": "Agente Comunitário de Saúde", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 9, "nome": "Agente de Combate a Endemias", "area": "saude_medio", "profissoes": ["endemias"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 10, "nome": "Auxiliar Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 5, "prova": "medio"},
  {"codigo": 11, "nome": "Auxiliar Legislativo (Câmara Municipal)", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 12, "nome": "Condutor Socorrista de Ambulância", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "medio", "vagas": 4, "prova": "medio"},
  {"codigo": 13, "nome": "Fiscal de Arrecadação e ITR", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 14, "nome": "Fiscal de Obras, Posturas e Cadastro Imobiliário", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 15, "nome": "Monitor Escolar", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 6, "prova": "medio"},
  {"codigo": 16, "nome": "Secretário Legislativo (Câmara Municipal)", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 17, "nome": "Agente de Apoio à Educação Especial", "area": "educacao", "profissoes": ["professor", "apoio_escolar"], "escolaridade": "superior", "vagas": 10, "prova": "educacao"},
  {"codigo": 18, "nome": "Controlador Interno (Câmara Municipal)", "area": "administrativo", "profissoes": ["controle_interno"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 19, "nome": "Fiscal de Meio Ambiente", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 20, "nome": "Fiscal de Vigilância Sanitária", "area": "saude_superior", "profissoes": ["vigilancia_saude"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 21, "nome": "Professor", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 35, "prova": "educacao"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CAMPO_LIMPO_DE_GOIAS). */
export const COMUNS_DO_CARGO_CAMPO_LIMPO_DE_GOIAS: Readonly<Record<number, string>> = {
  "1": "incompleto",
  "2": "incompleto",
  "3": "fundamental",
  "4": "fundamental",
  "5": "fundamental",
  "6": "fundamental",
  "7": "fundamental",
  "8": "medio",
  "9": "medio",
  "10": "medio",
  "11": "medio",
  "12": "medio",
  "13": "medio",
  "14": "medio",
  "15": "medio",
  "16": "medio",
  "17": "educacao",
  "18": "superior",
  "19": "superior",
  "20": "superior",
  "21": "educacao"
};
