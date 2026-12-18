/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/curitibanos-sc-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CURITIBANOS = {
  "fundamental": {
    "portugues": {
      "questoes": 5,
      "peso": 0.3
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.3
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.7
    }
  },
  "medio": {
    "portugues": {
      "questoes": 5,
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
      "peso": 0.3
    }
  },
  "superior": {
    "portugues": {
      "questoes": 5,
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
      "peso": 0.3
    }
  }
} as const;

export const CARGOS_CURITIBANOS: readonly CargoDoEdital<keyof typeof PROVAS_CURITIBANOS>[] = [
  {"codigo": 1, "nome": "Servente de Obras", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 2, "nome": "Motorista II (Caminhão)", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 3, "nome": "Motorista III (Ônibus)", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 4, "nome": "Cozinheiro", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 5, "nome": "Servente de Limpeza", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 6, "nome": "Operador de Máquinas Pesadas", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 7, "nome": "Monitor de Educação Infantil", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 8, "nome": "Agente Comunitário de Saúde – UBS São Luiz", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 9, "nome": "Agente Comunitário de Saúde – UBS Expocentro", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 10, "nome": "Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 11, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 12, "nome": "Médico Psiquiatra 10h", "area": "saude_superior", "profissoes": ["medicina_especialidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 13, "nome": "Médico Psiquiatra 20h", "area": "saude_superior", "profissoes": ["medicina_especialidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 14, "nome": "Médico Pediatra 20h", "area": "saude_superior", "profissoes": ["pediatria"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CURITIBANOS). */
export const COMUNS_DO_CARGO_CURITIBANOS: Readonly<Record<number, string>> = {
  "1": "fundamental",
  "2": "fundamental",
  "3": "fundamental",
  "4": "fundamental",
  "5": "fundamental",
  "6": "fundamental",
  "7": "medio",
  "8": "medio",
  "9": "medio",
  "10": "superior",
  "11": "superior",
  "12": "superior",
  "13": "superior",
  "14": "superior"
};
