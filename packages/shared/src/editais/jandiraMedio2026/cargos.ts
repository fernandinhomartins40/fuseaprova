/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/jandira-sp-2026-medio/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_JANDIRA_MEDIO = {
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.25
    }
  },
  "tecnico": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.25
    }
  },
  "medio_educacao": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.25
    }
  }
} as const;

export const CARGOS_JANDIRA_MEDIO: readonly CargoDoEdital<keyof typeof PROVAS_JANDIRA_MEDIO>[] = [
  {"codigo": 112, "nome": "Agente de Defesa Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 113, "nome": "Agente de Trânsito", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 5, "prova": "medio"},
  {"codigo": 114, "nome": "Agente Fiscal de Postura", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 115, "nome": "Agente Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 10, "prova": "medio"},
  {"codigo": 116, "nome": "Assistente de Controle de Trânsito", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 117, "nome": "Assistente de Pessoal", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 118, "nome": "Assistente de Tributos e Rendas", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "medio", "vagas": 5, "prova": "medio"},
  {"codigo": 119, "nome": "Auxiliar Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 125, "prova": "medio"},
  {"codigo": 120, "nome": "Auxiliar de Comunicação e Eventos", "area": "administrativo", "profissoes": ["jornalismo", "administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 121, "nome": "Auxiliar de Habitação e Urbanismo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 122, "nome": "Instrutor de Curso de Violão", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 123, "nome": "Instrutor de Música Clássica", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 124, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "medio", "vagas": 10, "prova": "medio"},
  {"codigo": 125, "nome": "Orientador Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 22, "prova": "medio"},
  {"codigo": 126, "nome": "Técnico em Edificações", "area": "administrativo", "profissoes": ["engenharia_civil", "fiscal_obras"], "escolaridade": "tecnico", "vagas": null, "prova": "tecnico"},
  {"codigo": 127, "nome": "Técnico em Tecnologia da Informação", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "tecnico", "vagas": 2, "prova": "tecnico"},
  {"codigo": 128, "nome": "Topógrafo", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 201, "nome": "Auxiliar de Apoio Administrativo e Jurídico", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 5, "prova": "medio"},
  {"codigo": 302, "nome": "Agente Comunitário de Saúde", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 61, "prova": "medio"},
  {"codigo": 303, "nome": "Agente Controlador de Zoonoses", "area": "saude_medio", "profissoes": ["endemias"], "escolaridade": "medio", "vagas": 10, "prova": "medio"},
  {"codigo": 304, "nome": "Agente de Vigilância Sanitária", "area": "saude_medio", "profissoes": ["vigilancia_saude"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 305, "nome": "Atendente de Unidade Básica de Saúde", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 20, "prova": "medio"},
  {"codigo": 306, "nome": "Auxiliar de Farmácia", "area": "saude_medio", "profissoes": ["farmacia_tecnico"], "escolaridade": "medio", "vagas": 20, "prova": "medio"},
  {"codigo": 307, "nome": "Encarregado de Faturamento Hospitalar", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 308, "nome": "Motorista de Ambulância", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "medio", "vagas": 8, "prova": "medio"},
  {"codigo": 309, "nome": "Oficineiro", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 310, "nome": "Técnico de Enfermagem Estratégia Saúde da Família", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 20, "prova": "tecnico"},
  {"codigo": 311, "nome": "Técnico de Enfermagem Sistema Municipal de Saúde", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 80, "prova": "tecnico"},
  {"codigo": 312, "nome": "Técnico de Imobilização Ortopédica", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 5, "prova": "tecnico"},
  {"codigo": 313, "nome": "Técnico em Higiene Dental", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "tecnico", "vagas": 8, "prova": "tecnico"},
  {"codigo": 314, "nome": "Técnico em Radiologia", "area": "saude_medio", "profissoes": ["radiologia"], "escolaridade": "tecnico", "vagas": 9, "prova": "tecnico"},
  {"codigo": 403, "nome": "Atendente de Desenvolvimento Educacional", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 100, "prova": "medio_educacao"},
  {"codigo": 404, "nome": "Inspetor de Alunos", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 20, "prova": "medio_educacao"},
  {"codigo": 405, "nome": "Intérprete de Libras", "area": "educacao", "profissoes": ["libras"], "escolaridade": "medio", "vagas": 1, "prova": "medio_educacao"},
  {"codigo": 406, "nome": "Monitor de Educação Básica", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 200, "prova": "medio_educacao"},
  {"codigo": 407, "nome": "Oficial de Escola", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 20, "prova": "medio_educacao"},
  {"codigo": 408, "nome": "Secretário Escolar", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 10, "prova": "medio_educacao"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_JANDIRA_MEDIO). */
export const COMUNS_DO_CARGO_JANDIRA_MEDIO: Readonly<Record<number, string>> = {
  "112": "medio",
  "113": "medio",
  "114": "medio",
  "115": "medio",
  "116": "medio",
  "117": "medio",
  "118": "medio",
  "119": "medio",
  "120": "medio",
  "121": "medio",
  "122": "medio",
  "123": "medio",
  "124": "medio",
  "125": "medio",
  "126": "tecnico",
  "127": "tecnico",
  "128": "tecnico",
  "201": "medio",
  "302": "medio",
  "303": "medio",
  "304": "medio",
  "305": "medio",
  "306": "medio",
  "307": "medio",
  "308": "medio",
  "309": "medio",
  "310": "tecnico",
  "311": "tecnico",
  "312": "tecnico",
  "313": "tecnico",
  "314": "tecnico",
  "403": "medio_educacao",
  "404": "medio_educacao",
  "405": "medio_educacao",
  "406": "medio_educacao",
  "407": "medio_educacao",
  "408": "medio_educacao"
};
