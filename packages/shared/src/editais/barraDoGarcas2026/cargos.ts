/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/barra-do-garcas-mt-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_BARRA_DO_GARCAS = {
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.142857
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.142857
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.142857
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.285714
    }
  },
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.142857
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.142857
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.142857
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.285714
    }
  },
  "c101": {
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
  }
} as const;

export const CARGOS_BARRA_DO_GARCAS: readonly CargoDoEdital<keyof typeof PROVAS_BARRA_DO_GARCAS>[] = [
  {"codigo": 1, "nome": "Professor de Educação Infantil", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 80, "prova": "superior"},
  {"codigo": 2, "nome": "Professor de Educação Infantil – Distrito de Indianópolis", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 3, "nome": "Professor de Educação Infantil – Distrito de Vale dos Sonhos", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 4, "nome": "Professor de Anos Iniciais", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 170, "prova": "superior"},
  {"codigo": 5, "nome": "Professor de Anos Iniciais – Distrito de Indianópolis", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 6, "nome": "Professor de Anos Iniciais – Distrito de Vale dos Sonhos", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 7, "nome": "Profissional de Apoio à Educação Infantil", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 58, "prova": "medio"},
  {"codigo": 8, "nome": "Profissional de Apoio à Inclusão Escolar", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 75, "prova": "medio"},
  {"codigo": 101, "nome": "Médico da Estratégia Saúde da Família - ESF", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 6, "prova": "c101"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_BARRA_DO_GARCAS). */
export const COMUNS_DO_CARGO_BARRA_DO_GARCAS: Readonly<Record<number, string>> = {
  "1": "superior",
  "2": "superior",
  "3": "superior",
  "4": "superior",
  "5": "superior",
  "6": "superior",
  "7": "medio",
  "8": "medio",
  "101": "medico"
};
