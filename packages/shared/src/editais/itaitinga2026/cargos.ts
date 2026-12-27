/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/itaitinga-ce-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_ITAITINGA = {
  "superior": {
    "portugues": {
      "questoes": 20,
      "peso": 0.111111
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.111111
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.111111
    },
    "especificos": {
      "questoes": 30,
      "peso": 0.222222
    }
  },
  "medio": {
    "portugues": {
      "questoes": 15,
      "peso": 0.133333
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.133333
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.133333
    },
    "especificos": {
      "questoes": 25,
      "peso": 0.266667
    }
  },
  "saude": {
    "portugues": {
      "questoes": 15,
      "peso": 0.133333
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.133333
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.133333
    },
    "especificos": {
      "questoes": 25,
      "peso": 0.266667
    }
  },
  "seguranca": {
    "portugues": {
      "questoes": 15,
      "peso": 0.142857
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.142857
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.142857
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.285714
    }
  }
} as const;

export const CARGOS_ITAITINGA: readonly CargoDoEdital<keyof typeof PROVAS_ITAITINGA>[] = [
  {"codigo": 1100, "nome": "Analista Administrativo", "area": "administrativo", "profissoes": ["administracao", "administrativo"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
  {"codigo": 1101, "nome": "Analista Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 1102, "nome": "Analista Ambiental (Ciências da Terra e da Natureza)", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 1103, "nome": "Analista Ambiental (Recursos Florestais)", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 1104, "nome": "Arquiteto e Urbanista - SEINFRA", "area": "administrativo", "profissoes": ["arquitetura"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 1105, "nome": "Arquiteto e Urbanista - SEMAM", "area": "administrativo", "profissoes": ["arquitetura"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 1106, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 6, "prova": "superior"},
  {"codigo": 1107, "nome": "Assistente Social Escolar", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1108, "nome": "Auditor de Controle Interno", "area": "administrativo", "profissoes": ["controle_interno", "contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 1109, "nome": "Auditor Fiscal de Tributos", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 1110, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 1111, "nome": "Engenheiro Agrônomo", "area": "administrativo", "profissoes": ["agronomia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 1112, "nome": "Engenheiro Civil", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 1113, "nome": "Fiscal Ambiental Superior", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1114, "nome": "Gestor Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 1115, "nome": "Médico Veterinário", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 1116, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 1117, "nome": "Professor de Educação Básica - Artes (20h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1118, "nome": "Professor de Educação Básica - Ciências (20h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1119, "nome": "Professor de Educação Básica - Educação Física (20h)", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1120, "nome": "Professor de Educação Básica - Ensino Religioso (20h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1121, "nome": "Professor de Educação Básica - Geografia (20h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1122, "nome": "Professor de Educação Básica - História (20h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1123, "nome": "Professor de Educação Básica - Língua Inglesa (20h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1124, "nome": "Professor de Educação Básica - Língua Portuguesa (20h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 1125, "nome": "Professor de Educação Básica - Matemática (20h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1126, "nome": "Professor de Educação Básica - Pedagogo Polivalente (20h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 6, "prova": "superior"},
  {"codigo": 1127, "nome": "Professor de Educação Básica - Artes (40h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 1128, "nome": "Professor de Educação Básica - Ciências (40h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 10, "prova": "superior"},
  {"codigo": 1129, "nome": "Professor de Educação Básica - Educação Física (40h)", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
  {"codigo": 1130, "nome": "Professor de Educação Básica - Ensino Religioso (40h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 1131, "nome": "Professor de Educação Básica - Geografia (40h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 7, "prova": "superior"},
  {"codigo": 1132, "nome": "Professor de Educação Básica - História (40h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 10, "prova": "superior"},
  {"codigo": 1133, "nome": "Professor de Educação Básica - Língua Inglesa (40h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
  {"codigo": 1134, "nome": "Professor de Educação Básica - Língua Portuguesa (40h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 20, "prova": "superior"},
  {"codigo": 1135, "nome": "Professor de Educação Básica - Matemática (40h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 15, "prova": "superior"},
  {"codigo": 1136, "nome": "Professor de Educação Básica - Pedagogo Polivalente (40h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 60, "prova": "superior"},
  {"codigo": 1137, "nome": "Psicopedagogo", "area": "educacao", "profissoes": ["professor", "gestao_escolar"], "escolaridade": "superior", "vagas": 15, "prova": "superior"},
  {"codigo": 1138, "nome": "Psicólogo Escolar", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 6, "prova": "superior"},
  {"codigo": 1200, "nome": "Fiscal Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "tecnico", "vagas": 2, "prova": "medio"},
  {"codigo": 1201, "nome": "Secretário Escolar", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "tecnico", "vagas": 10, "prova": "medio"},
  {"codigo": 1202, "nome": "Técnico Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "tecnico", "vagas": 15, "prova": "medio"},
  {"codigo": 1203, "nome": "Técnico de Pesca", "area": "administrativo", "profissoes": ["tecnico_agricola"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 1204, "nome": "Técnico em Agricultura", "area": "administrativo", "profissoes": ["tecnico_agricola"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 1300, "nome": "Fiscal de Obras e Postura", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "medio", "vagas": 3, "prova": "medio"},
  {"codigo": 1301, "nome": "Fiscal de Tributos", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 1302, "nome": "Orientador Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 2300, "nome": "Agente Comunitário de Saúde (ACS)", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 25, "prova": "saude"},
  {"codigo": 2301, "nome": "Agente de Endemias (ACE)", "area": "saude_medio", "profissoes": ["endemias"], "escolaridade": "medio", "vagas": 12, "prova": "saude"},
  {"codigo": 3300, "nome": "Agente de Defesa Civil", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 5, "prova": "seguranca"},
  {"codigo": 3301, "nome": "Agente Municipal de Trânsito", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 10, "prova": "seguranca"},
  {"codigo": 3302, "nome": "Guarda Municipal", "area": "social_juridico", "profissoes": ["guarda_municipal"], "escolaridade": "medio", "vagas": 25, "prova": "seguranca"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_ITAITINGA). */
export const COMUNS_DO_CARGO_ITAITINGA: Readonly<Record<number, string>> = {
  "1100": "superior",
  "1101": "superior",
  "1102": "superior",
  "1103": "superior",
  "1104": "superior",
  "1105": "superior",
  "1106": "superior",
  "1107": "superior",
  "1108": "superior",
  "1109": "superior",
  "1110": "superior",
  "1111": "superior",
  "1112": "superior",
  "1113": "superior",
  "1114": "superior",
  "1115": "superior",
  "1116": "superior",
  "1117": "superior",
  "1118": "superior",
  "1119": "superior",
  "1120": "superior",
  "1121": "superior",
  "1122": "superior",
  "1123": "superior",
  "1124": "superior",
  "1125": "superior",
  "1126": "superior",
  "1127": "superior",
  "1128": "superior",
  "1129": "superior",
  "1130": "superior",
  "1131": "superior",
  "1132": "superior",
  "1133": "superior",
  "1134": "superior",
  "1135": "superior",
  "1136": "superior",
  "1137": "superior",
  "1138": "superior",
  "1200": "medio",
  "1201": "medio",
  "1202": "medio",
  "1203": "medio",
  "1204": "medio",
  "1300": "medio",
  "1301": "medio",
  "1302": "medio",
  "2300": "saude",
  "2301": "saude",
  "3300": "seguranca",
  "3301": "seguranca",
  "3302": "seguranca"
};
