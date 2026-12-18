/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/lagoa-santa-mg-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_LAGOA_SANTA = {
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.4
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.4
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.4
    }
  },
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.3
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.3
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.3
    },
    "especificos": {
      "questoes": 5,
      "peso": 0.5
    }
  },
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.3
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 5,
      "peso": 0.6
    }
  }
} as const;

export const CARGOS_LAGOA_SANTA: readonly CargoDoEdital<keyof typeof PROVAS_LAGOA_SANTA>[] = [
  {"codigo": 201, "nome": "Operador de Máquinas", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 301, "nome": "Agente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 29, "prova": "medio"},
  {"codigo": 302, "nome": "Agente de Proteção e Defesa Civil", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 4, "prova": "medio"},
  {"codigo": 401, "nome": "Técnico de Laboratório", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 402, "nome": "Técnico em Segurança do Trabalho", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "tecnico", "vagas": 2, "prova": "medio"},
  {"codigo": 501, "nome": "Auditor de Controle Interno em Contabilidade", "area": "administrativo", "profissoes": ["controle_interno", "contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 502, "nome": "Auditor Fiscal da Receita Municipal", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 503, "nome": "Biólogo", "area": "saude_superior", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 504, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 505, "nome": "Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 506, "nome": "Engenheiro Civil", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 507, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 8, "prova": "superior"},
  {"codigo": 508, "nome": "Fiscal de Vigilância Sanitária", "area": "saude_superior", "profissoes": ["vigilancia_saude"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 509, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 510, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 511, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 512, "nome": "Procurador Municipal", "area": "social_juridico", "profissoes": ["direito"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 513, "nome": "Professor B - Séries Finais do Ensino Fundamental e Educação de Jovens e Adultos - Ciências", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 514, "nome": "Professor B - Séries Finais do Ensino Fundamental e Educação de Jovens e Adultos - Geografia", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 515, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 601, "nome": "Auditor de Controle Interno em Engenharia", "area": "administrativo", "profissoes": ["controle_interno", "engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 602, "nome": "Auditor de Controle Interno em Saúde", "area": "administrativo", "profissoes": ["controle_interno"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 603, "nome": "Cirurgião Dentista - Atendimento Especial", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 604, "nome": "Cirurgião Dentista - Endodontista", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 605, "nome": "Cirurgião Dentista - Odontopediatra", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 606, "nome": "Engenheiro de Segurança do Trabalho", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 607, "nome": "Médico Dermatologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 608, "nome": "Médico Endocrinologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 609, "nome": "Médico Ginecologista", "area": "saude_superior", "profissoes": ["ginecologia", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 610, "nome": "Médico Infectologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 611, "nome": "Médico Ortopedista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 612, "nome": "Médico Otorrinolaringologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 613, "nome": "Médico Pediatra", "area": "saude_superior", "profissoes": ["pediatria", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 614, "nome": "Médico Pneumologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_LAGOA_SANTA). */
export const COMUNS_DO_CARGO_LAGOA_SANTA: Readonly<Record<number, string>> = {
  "201": "fundamental",
  "301": "medio",
  "302": "medio",
  "401": "medio",
  "402": "medio",
  "501": "superior",
  "502": "superior",
  "503": "superior",
  "504": "superior",
  "505": "superior",
  "506": "superior",
  "507": "superior",
  "508": "superior",
  "509": "superior",
  "510": "superior",
  "511": "superior",
  "512": "superior",
  "513": "superior",
  "514": "superior",
  "515": "superior",
  "601": "superior",
  "602": "superior",
  "603": "superior",
  "604": "superior",
  "605": "superior",
  "606": "superior",
  "607": "superior",
  "608": "superior",
  "609": "superior",
  "610": "superior",
  "611": "superior",
  "612": "superior",
  "613": "superior",
  "614": "superior"
};
