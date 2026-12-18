/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/extrema-mg-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_EXTREMA = {
  "superior_saude": {
    "portugues": {
      "questoes": 5,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.4
    }
  },
  "superior": {
    "portugues": {
      "questoes": 5,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.4
    }
  },
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.4
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.333333
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.333333
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.333333
    }
  }
} as const;

export const CARGOS_EXTREMA: readonly CargoDoEdital<keyof typeof PROVAS_EXTREMA>[] = [
  {"codigo": 101, "nome": "Biomédico", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 2, "prova": "superior_saude"},
  {"codigo": 102, "nome": "Dentista", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 10, "prova": "superior_saude"},
  {"codigo": 103, "nome": "Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 42, "prova": "superior_saude"},
  {"codigo": 104, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 15, "prova": "superior_saude"},
  {"codigo": 105, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": 10, "prova": "superior_saude"},
  {"codigo": 106, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 3, "prova": "superior_saude"},
  {"codigo": 107, "nome": "Médico Auditor", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_saude"},
  {"codigo": 108, "nome": "Médico Cardiologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_saude"},
  {"codigo": 109, "nome": "Médico Clínico", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_saude"},
  {"codigo": 110, "nome": "Médico da Família", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 4, "prova": "superior_saude"},
  {"codigo": 111, "nome": "Médico Dermatologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_saude"},
  {"codigo": 112, "nome": "Médico Endocrinologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_saude"},
  {"codigo": 113, "nome": "Médico Infectologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 2, "prova": "superior_saude"},
  {"codigo": 114, "nome": "Médico Nefrologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_saude"},
  {"codigo": 115, "nome": "Médico Neuropediatra", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 2, "prova": "superior_saude"},
  {"codigo": 116, "nome": "Médico Otorrinolaringologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_saude"},
  {"codigo": 117, "nome": "Médico Psiquiatra", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 2, "prova": "superior_saude"},
  {"codigo": 118, "nome": "Médico Regulador", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_saude"},
  {"codigo": 119, "nome": "Médico Reumatologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_saude"},
  {"codigo": 120, "nome": "Médico Urologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_saude"},
  {"codigo": 121, "nome": "Musicoterapeuta", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 1, "prova": "superior_saude"},
  {"codigo": 122, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 4, "prova": "superior_saude"},
  {"codigo": 123, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 11, "prova": "superior_saude"},
  {"codigo": 124, "nome": "Sanitarista", "area": "saude_superior", "profissoes": ["vigilancia_saude"], "escolaridade": "superior", "vagas": 1, "prova": "superior_saude"},
  {"codigo": 125, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 2, "prova": "superior_saude"},
  {"codigo": 126, "nome": "Vigilante Sanitário", "area": "saude_superior", "profissoes": ["vigilancia_saude"], "escolaridade": "superior", "vagas": 2, "prova": "superior_saude"},
  {"codigo": 127, "nome": "Analista Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 128, "nome": "Analista de Contabilidade Pública", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 129, "nome": "Assistente Administrativo", "area": "administrativo", "profissoes": ["administracao"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 130, "nome": "Assistente de Almoxarifado", "area": "administrativo", "profissoes": ["almoxarife"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 131, "nome": "Assistente de Contabilidade", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 132, "nome": "Assistente de Controle Interno", "area": "administrativo", "profissoes": ["controle_interno"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 133, "nome": "Assistente de Recursos Humanos", "area": "administrativo", "profissoes": ["administracao"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 134, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 10, "prova": "superior"},
  {"codigo": 135, "nome": "Auditor Fiscal de Tributos Municipais", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 136, "nome": "Bibliotecário", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 137, "nome": "Economista Público", "area": "administrativo", "profissoes": ["administracao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 138, "nome": "Educador Físico", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 6, "prova": "superior"},
  {"codigo": 139, "nome": "Engenheiro Florestal", "area": "administrativo", "profissoes": ["agronomia", "meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 140, "nome": "Médico Veterinário", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 141, "nome": "Médico Veterinário (Animais de Grande Porte)", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 142, "nome": "Turismólogo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 201, "nome": "Auxiliar Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 60, "prova": "medio"},
  {"codigo": 202, "nome": "Auxiliar em Saúde - Laboratório", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 203, "nome": "Auxiliar em Saúde - Saúde Bucal", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "medio", "vagas": 10, "prova": "medio"},
  {"codigo": 204, "nome": "Auxiliar em Saúde - Farmácia", "area": "saude_medio", "profissoes": ["farmacia_tecnico"], "escolaridade": "medio", "vagas": 12, "prova": "medio"},
  {"codigo": 205, "nome": "Auxiliar Veterinário", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 206, "nome": "Educador Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 6, "prova": "medio"},
  {"codigo": 207, "nome": "Fiscal de Posturas", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "medio", "vagas": 3, "prova": "medio"},
  {"codigo": 208, "nome": "Fiscal Sanitário", "area": "saude_medio", "profissoes": ["vigilancia_saude"], "escolaridade": "medio", "vagas": 3, "prova": "medio"},
  {"codigo": 209, "nome": "Instrumentador Cirúrgico", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 3, "prova": "medio"},
  {"codigo": 210, "nome": "Instrutor de Esportes", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "medio", "vagas": 7, "prova": "medio"},
  {"codigo": 211, "nome": "Orientador Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 6, "prova": "medio"},
  {"codigo": 212, "nome": "Técnico Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 213, "nome": "Técnico em Saúde - Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 130, "prova": "medio"},
  {"codigo": 214, "nome": "Técnico em Saúde - Imobilização Ortopédica", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 2, "prova": "medio"},
  {"codigo": 215, "nome": "Técnico em Saúde - Laboratório", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 4, "prova": "medio"},
  {"codigo": 216, "nome": "Técnico em Saúde - Saúde Bucal", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "tecnico", "vagas": 2, "prova": "medio"},
  {"codigo": 217, "nome": "Técnico em Segurança do Trabalho", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 301, "nome": "Eletricista", "area": "operacional", "profissoes": ["eletricista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 302, "nome": "Mecânico Generalista", "area": "operacional", "profissoes": ["mecanico"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 303, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 45, "prova": "fundamental"},
  {"codigo": 304, "nome": "Operador de Máquinas", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 5, "prova": "fundamental"},
  {"codigo": 305, "nome": "Socorrista", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 306, "nome": "Tratorista Agrícola", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_EXTREMA). */
export const COMUNS_DO_CARGO_EXTREMA: Readonly<Record<number, string>> = {
  "101": "superior_saude",
  "102": "superior_saude",
  "103": "superior_saude",
  "104": "superior_saude",
  "105": "superior_saude",
  "106": "superior_saude",
  "107": "superior_saude",
  "108": "superior_saude",
  "109": "superior_saude",
  "110": "superior_saude",
  "111": "superior_saude",
  "112": "superior_saude",
  "113": "superior_saude",
  "114": "superior_saude",
  "115": "superior_saude",
  "116": "superior_saude",
  "117": "superior_saude",
  "118": "superior_saude",
  "119": "superior_saude",
  "120": "superior_saude",
  "121": "superior_saude",
  "122": "superior_saude",
  "123": "superior_saude",
  "124": "superior_saude",
  "125": "superior_saude",
  "126": "superior_saude",
  "127": "superior",
  "128": "superior",
  "129": "superior",
  "130": "superior",
  "131": "superior",
  "132": "superior",
  "133": "superior",
  "134": "superior",
  "135": "superior",
  "136": "superior",
  "137": "superior",
  "138": "superior",
  "139": "superior",
  "140": "superior",
  "141": "superior",
  "142": "superior",
  "201": "medio",
  "202": "medio",
  "203": "medio",
  "204": "medio",
  "205": "medio",
  "206": "medio",
  "207": "medio",
  "208": "medio",
  "209": "medio",
  "210": "medio",
  "211": "medio",
  "212": "medio",
  "213": "medio",
  "214": "medio",
  "215": "medio",
  "216": "medio",
  "217": "medio",
  "301": "fundamental",
  "302": "fundamental",
  "303": "fundamental",
  "304": "fundamental",
  "305": "fundamental",
  "306": "fundamental"
};
