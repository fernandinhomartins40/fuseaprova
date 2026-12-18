/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/paranagua-pr-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CAMARA_PARANAGUA = {
  "medio": {
    "portugues": {
      "questoes": 5,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 30,
      "peso": 0.2
    }
  },
  "superior": {
    "portugues": {
      "questoes": 5,
      "peso": 0.14
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.14
    },
    "gerais": {
      "questoes": 12,
      "peso": 0.175
    },
    "especificos": {
      "questoes": 26,
      "peso": 0.25
    }
  }
} as const;

export const CARGOS_CAMARA_PARANAGUA: readonly CargoDoEdital<keyof typeof PROVAS_CAMARA_PARANAGUA>[] = [
  {"codigo": 201, "nome": "Auxiliar Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 4, "prova": "medio"},
  {"codigo": 202, "nome": "Editor de Vídeo", "area": "administrativo", "profissoes": ["jornalismo"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 203, "nome": "Operador de Equipamentos Audiovisuais", "area": "administrativo", "profissoes": ["jornalismo"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 204, "nome": "Técnico Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "tecnico", "vagas": 2, "prova": "medio"},
  {"codigo": 205, "nome": "Técnico em Contabilidade", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 206, "nome": "Técnico em Informática", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 207, "nome": "Técnico em Produção Audiovisual/Transmissão", "area": "administrativo", "profissoes": ["jornalismo"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 101, "nome": "Advogado", "area": "social_juridico", "profissoes": ["direito"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 102, "nome": "Analista Contábil", "area": "administrativo", "profissoes": ["contabilidade", "controle_interno"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 103, "nome": "Analista Jurídico", "area": "social_juridico", "profissoes": ["direito", "controle_interno"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 104, "nome": "Analista Administrativo", "area": "administrativo", "profissoes": ["administracao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 105, "nome": "Analista Administrativo (RH)", "area": "administrativo", "profissoes": ["administracao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 106, "nome": "Analista Legislativo", "area": "administrativo", "profissoes": ["direito", "administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 107, "nome": "Analista de Tecnologia da Informação", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 108, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 109, "nome": "Jornalista", "area": "administrativo", "profissoes": ["jornalismo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CAMARA_PARANAGUA). */
export const COMUNS_DO_CARGO_CAMARA_PARANAGUA: Readonly<Record<number, string>> = {
  "201": "medio",
  "202": "medio",
  "203": "medio",
  "204": "medio",
  "205": "medio",
  "206": "medio",
  "207": "medio",
  "101": "superior",
  "102": "superior",
  "103": "superior",
  "104": "superior",
  "105": "superior",
  "106": "superior",
  "107": "superior",
  "108": "superior",
  "109": "superior"
};
