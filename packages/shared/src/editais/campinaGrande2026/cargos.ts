/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/campina-grande-pb-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CAMPINA_GRANDE = {
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.166667
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.166667
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.333333
    }
  },
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.166667
    },
    "matematica": {
      "questoes": 4,
      "peso": 0.166667
    },
    "gerais": {
      "questoes": 6,
      "peso": 0.166667
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.333333
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.166667
    },
    "matematica": {
      "questoes": 4,
      "peso": 0.166667
    },
    "gerais": {
      "questoes": 6,
      "peso": 0.166667
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.333333
    }
  },
  "tecnico": {
    "portugues": {
      "questoes": 10,
      "peso": 0.166667
    },
    "matematica": {
      "questoes": 4,
      "peso": 0.166667
    },
    "gerais": {
      "questoes": 6,
      "peso": 0.166667
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.333333
    }
  },
  "c101": {
    "portugues": {
      "questoes": 8,
      "peso": 0.166667
    },
    "matematica": {
      "questoes": 4,
      "peso": 0.166667
    },
    "gerais": {
      "questoes": 8,
      "peso": 0.166667
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.333333
    }
  },
  "c102": {
    "portugues": {
      "questoes": 8,
      "peso": 0.1
    },
    "gerais": {
      "questoes": 12,
      "peso": 0.1
    },
    "especificos": {
      "questoes": 40,
      "peso": 0.2
    }
  }
} as const;

export const CARGOS_CAMPINA_GRANDE: readonly CargoDoEdital<keyof typeof PROVAS_CAMPINA_GRANDE>[] = [
  {"codigo": 1, "nome": "Administrador", "area": "administrativo", "profissoes": ["administracao"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 2, "nome": "Agente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 80, "prova": "medio"},
  {"codigo": 3, "nome": "Analista de Planejamento e Orçamento", "area": "administrativo", "profissoes": ["administracao", "contabilidade"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 4, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 15, "prova": "superior"},
  {"codigo": 5, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 6, "nome": "Economista", "area": "administrativo", "profissoes": ["administracao", "contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 7, "nome": "Enfermeiro do Trabalho", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 8, "nome": "Engenheiro de Segurança do Trabalho", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 9, "nome": "Fiscal de Obras", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 10, "nome": "Fiscal de Serviços Urbanos", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "medio", "vagas": 5, "prova": "medio"},
  {"codigo": 11, "nome": "Intérprete de Libras", "area": "educacao", "profissoes": ["libras"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 12, "nome": "Músico - Clarinete - SI b", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "fundamental", "vagas": 3, "prova": "fundamental"},
  {"codigo": 13, "nome": "Músico - Flauta Transversal - C", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 14, "nome": "Músico - Saxofone Alto- MI b", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 15, "nome": "Músico - Saxofone Tenor - SI b", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 16, "nome": "Músico - Trombone Baixo - C", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 17, "nome": "Músico - Trombone Tenor - C", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 18, "nome": "Músico - Trompete - SI b", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 19, "nome": "Músico - Tuba SI b", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 20, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 21, "nome": "Técnico de Educação e Controle Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 22, "nome": "Técnico de Segurança do Trabalho", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "tecnico", "vagas": 3, "prova": "tecnico"},
  {"codigo": 23, "nome": "Técnico em Agropecuária", "area": "operacional", "profissoes": ["tecnico_agricola"], "escolaridade": "tecnico", "vagas": 3, "prova": "tecnico"},
  {"codigo": 24, "nome": "Técnico de Enfermagem do Trabalho", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 3, "prova": "tecnico"},
  {"codigo": 25, "nome": "Técnico em Turismo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 26, "nome": "Zootecnista", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 27, "nome": "Assistente Social Educacional", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 25, "prova": "superior"},
  {"codigo": 28, "nome": "Inspetor Escolar", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 29, "nome": "Professor de Educação Básica 2 – Séries Iniciais", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 200, "prova": "superior"},
  {"codigo": 30, "nome": "Professor Básico 3 – Arte", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
  {"codigo": 31, "nome": "Professor Básico 3 – Ciências", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
  {"codigo": 32, "nome": "Professor Básico 3 – Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 10, "prova": "superior"},
  {"codigo": 33, "nome": "Professor Básico 3 – Filosofia", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
  {"codigo": 34, "nome": "Professor Básico 3 – Geografia", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
  {"codigo": 35, "nome": "Professor Básico 3 – História", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
  {"codigo": 36, "nome": "Professor Básico 3 – Inglês", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 6, "prova": "superior"},
  {"codigo": 37, "nome": "Professor Básico 3 – Língua Portuguesa", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 20, "prova": "superior"},
  {"codigo": 38, "nome": "Professor Básico 3 – Matemática", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 20, "prova": "superior"},
  {"codigo": 39, "nome": "Professor Educação Infantil 2", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 200, "prova": "superior"},
  {"codigo": 40, "nome": "Psicólogo Educacional", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 15, "prova": "superior"},
  {"codigo": 41, "nome": "Supervisor Educacional", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": 25, "prova": "superior"},
  {"codigo": 42, "nome": "Auditor Fiscal da Receita Municipal", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 43, "nome": "Engenheiro – Civil – Analista de Drenagem Urbana", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 44, "nome": "Engenheiro – Civil – Orçamentista", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 45, "nome": "Engenheiro – Civil – Projetista", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 6, "prova": "superior"},
  {"codigo": 46, "nome": "Engenheiro – Eletricista – Projetista", "area": "administrativo", "profissoes": ["engenharia_civil", "eletricista"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 47, "nome": "Topógrafo / Técnico em Topografia", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "tecnico", "vagas": 4, "prova": "tecnico"},
  {"codigo": 48, "nome": "Assistente Social em Saúde", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
  {"codigo": 49, "nome": "Assistente Social em Saúde (CEREST)", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 50, "nome": "Auditor em Saúde", "area": "saude_superior", "profissoes": ["enfermagem", "medicina", "vigilancia_saude"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
  {"codigo": 51, "nome": "Condutor de Veículo de Urgência II", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "medio", "vagas": 5, "prova": "medio"},
  {"codigo": 52, "nome": "Enfermeiro do Trabalho (CEREST)", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 53, "nome": "Enfermeiro I", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 40, "prova": "superior"},
  {"codigo": 54, "nome": "Enfermeiro II – Intensivista", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 20, "prova": "superior"},
  {"codigo": 55, "nome": "Enfermeiro II – Neonatologista", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 10, "prova": "superior"},
  {"codigo": 56, "nome": "Enfermeiro II – Obstetrícia", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 10, "prova": "superior"},
  {"codigo": 57, "nome": "Engenheiro de Segurança do Trabalho (CEREST)", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 58, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
  {"codigo": 59, "nome": "Fisioterapeuta do Trabalho (CEREST)", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 60, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 8, "prova": "superior"},
  {"codigo": 61, "nome": "Inspetor Sanitário – Hab. Arquiteto", "area": "administrativo", "profissoes": ["arquitetura", "vigilancia_saude"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 62, "nome": "Inspetor Sanitário – Hab. Dentista (CD)", "area": "saude_superior", "profissoes": ["odontologia", "vigilancia_saude"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 63, "nome": "Inspetor Sanitário – Hab. Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem", "vigilancia_saude"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 64, "nome": "Inspetor Sanitário – Hab. Eng. de Alimentos", "area": "saude_superior", "profissoes": ["vigilancia_saude", "nutricao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 65, "nome": "Inspetor Sanitário – Hab. Eng. de Produção", "area": "administrativo", "profissoes": ["engenharia_civil", "vigilancia_saude"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 66, "nome": "Inspetor Sanitário – Hab. Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia", "vigilancia_saude"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 67, "nome": "Inspetor Sanitário – Hab. Médico Veterinário", "area": "saude_superior", "profissoes": ["veterinaria", "vigilancia_saude"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 68, "nome": "Médico I – PSF", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 20, "prova": "superior"},
  {"codigo": 69, "nome": "Médico do Trabalho (CEREST)", "area": "saude_superior", "profissoes": ["medicina", "medicina_especialidade"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 70, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 71, "nome": "Psicólogo (Organizacional) (CEREST)", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 72, "nome": "Psicólogo Clínico", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 73, "nome": "Psicólogo Clínico – Infantil", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 74, "nome": "Técnico de Segurança do Trabalho (CEREST)", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "tecnico", "vagas": 3, "prova": "tecnico"},
  {"codigo": 75, "nome": "Técnico de Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 50, "prova": "tecnico"},
  {"codigo": 76, "nome": "Técnico de Enfermagem do Trabalho (CEREST)", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 77, "nome": "Técnico em Radiologia", "area": "saude_medio", "profissoes": ["radiologia"], "escolaridade": "tecnico", "vagas": 5, "prova": "tecnico"},
  {"codigo": 78, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 5, "prova": "superior"},
  {"codigo": 101, "nome": "Guarda Civil Municipal", "area": "social_juridico", "profissoes": ["guarda_municipal"], "escolaridade": "medio", "vagas": 30, "prova": "c101"},
  {"codigo": 102, "nome": "Agente de Trânsito", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 40, "prova": "c102"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CAMPINA_GRANDE). */
export const COMUNS_DO_CARGO_CAMPINA_GRANDE: Readonly<Record<number, string>> = {
  "1": "superior",
  "2": "medio",
  "3": "superior",
  "4": "superior",
  "5": "superior",
  "6": "superior",
  "7": "superior",
  "8": "superior",
  "9": "medio",
  "10": "medio",
  "11": "superior",
  "12": "fundamental",
  "13": "fundamental",
  "14": "fundamental",
  "15": "fundamental",
  "16": "fundamental",
  "17": "fundamental",
  "18": "fundamental",
  "19": "fundamental",
  "20": "superior",
  "21": "superior",
  "22": "tecnico",
  "23": "tecnico",
  "24": "tecnico",
  "25": "superior",
  "26": "superior",
  "27": "superior",
  "28": "superior",
  "29": "superior",
  "30": "superior",
  "31": "superior",
  "32": "superior",
  "33": "superior",
  "34": "superior",
  "35": "superior",
  "36": "superior",
  "37": "superior",
  "38": "superior",
  "39": "superior",
  "40": "superior",
  "41": "superior",
  "42": "superior",
  "43": "superior",
  "44": "superior",
  "45": "superior",
  "46": "superior",
  "47": "tecnico",
  "48": "superior",
  "49": "superior",
  "50": "superior",
  "51": "medio",
  "52": "superior",
  "53": "superior",
  "54": "superior",
  "55": "superior",
  "56": "superior",
  "57": "superior",
  "58": "superior",
  "59": "superior",
  "60": "superior",
  "61": "superior",
  "62": "superior",
  "63": "superior",
  "64": "superior",
  "65": "superior",
  "66": "superior",
  "67": "superior",
  "68": "superior",
  "69": "superior",
  "70": "superior",
  "71": "superior",
  "72": "superior",
  "73": "superior",
  "74": "tecnico",
  "75": "tecnico",
  "76": "tecnico",
  "77": "tecnico",
  "78": "superior",
  "101": "guarda",
  "102": "superior"
};
