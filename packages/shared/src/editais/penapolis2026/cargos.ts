/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/penapolis-sp-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_PENAPOLIS = {
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.3
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.5
    }
  },
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.3
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.5
    }
  },
  "tecnico": {
    "portugues": {
      "questoes": 10,
      "peso": 0.3
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.5
    }
  },
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.3
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.5
    }
  }
} as const;

export const CARGOS_PENAPOLIS: readonly CargoDoEdital<keyof typeof PROVAS_PENAPOLIS>[] = [
  {"codigo": 1, "nome": "Auxiliar de Serviços Gerais", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 2, "nome": "Auxiliar de Saúde Bucal", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 3, "nome": "Coveiro", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 4, "nome": "Encanador", "area": "operacional", "profissoes": ["encanador"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 5, "nome": "Merendeira", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": 5, "prova": "fundamental"},
  {"codigo": 6, "nome": "Pedreiro", "area": "operacional", "profissoes": ["pedreiro"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 7, "nome": "Servente de Pedreiro", "area": "operacional", "profissoes": ["pedreiro", "servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 8, "nome": "Agente Comunitário de Saúde", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 6, "prova": "medio"},
  {"codigo": 9, "nome": "Agente de Apoio Escolar", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 5, "prova": "medio"},
  {"codigo": 10, "nome": "Agente de Trânsito", "area": "administrativo", "profissoes": ["fiscal_obras", "administrativo"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 11, "nome": "Técnico em Edificações", "area": "administrativo", "profissoes": ["engenharia_civil", "fiscal_obras"], "escolaridade": "tecnico", "vagas": null, "prova": "tecnico"},
  {"codigo": 12, "nome": "Técnico em Farmácia", "area": "saude_medio", "profissoes": ["farmacia_tecnico"], "escolaridade": "tecnico", "vagas": 2, "prova": "tecnico"},
  {"codigo": 13, "nome": "Técnico em Informática", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 14, "nome": "Técnico em Segurança do Trabalho", "area": "administrativo", "profissoes": ["engenharia_civil", "administrativo"], "escolaridade": "tecnico", "vagas": null, "prova": "tecnico"},
  {"codigo": 15, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 16, "nome": "Bibliotecário", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 17, "nome": "Cirurgião Dentista", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 18, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 19, "nome": "Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 20, "nome": "Farmacêutico Bioquímico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 21, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 22, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 23, "nome": "Médico Veterinário", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 24, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 25, "nome": "Professor de Artes", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 26, "nome": "Professor de Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 27, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_PENAPOLIS). */
export const COMUNS_DO_CARGO_PENAPOLIS: Readonly<Record<number, string>> = {
  "1": "fundamental",
  "2": "fundamental",
  "3": "fundamental",
  "4": "fundamental",
  "5": "fundamental",
  "6": "fundamental",
  "7": "fundamental",
  "8": "medio",
  "9": "medio",
  "10": "medio",
  "11": "tecnico",
  "12": "tecnico",
  "13": "tecnico",
  "14": "tecnico",
  "15": "superior",
  "16": "superior",
  "17": "superior",
  "18": "superior",
  "19": "superior",
  "20": "superior",
  "21": "superior",
  "22": "superior",
  "23": "superior",
  "24": "superior",
  "25": "superior",
  "26": "superior",
  "27": "superior"
};
