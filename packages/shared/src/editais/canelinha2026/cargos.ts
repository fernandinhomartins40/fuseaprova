/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/canelinha-sc-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CANELINHA = {
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.25
    }
  },
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.25
    }
  }
} as const;

export const CARGOS_CANELINHA: readonly CargoDoEdital<keyof typeof PROVAS_CANELINHA>[] = [
  {"codigo": 1, "nome": "Auxiliar de Serviços Gerais", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 3, "prova": "fundamental"},
  {"codigo": 2, "nome": "Merendeira", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": 5, "prova": "fundamental"},
  {"codigo": 3, "nome": "Motorista de Ônibus", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 4, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 5, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 6, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 7, "nome": "Professor de Artes", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 8, "nome": "Professor de Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 9, "nome": "Professor de Musicalização", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 10, "nome": "Professor de Robótica", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 11, "nome": "Professor do Atendimento Educacional Especializado", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 12, "nome": "Professor Habilitado – Ensino Fundamental", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
  {"codigo": 13, "nome": "Professor Habilitado – Educação Infantil (20h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 14, "nome": "Professor Habilitado – Educação Infantil (30h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 15, "nome": "Professor Habilitado – Língua Inglesa", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 16, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 17, "nome": "Psicopedagogo", "area": "educacao", "profissoes": ["professor", "gestao_escolar"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 18, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CANELINHA). */
export const COMUNS_DO_CARGO_CANELINHA: Readonly<Record<number, string>> = {
  "1": "fundamental",
  "2": "fundamental",
  "3": "fundamental",
  "4": "superior",
  "5": "superior",
  "6": "superior",
  "7": "superior",
  "8": "superior",
  "9": "superior",
  "10": "superior",
  "11": "superior",
  "12": "superior",
  "13": "superior",
  "14": "superior",
  "15": "superior",
  "16": "superior",
  "17": "superior",
  "18": "superior"
};
