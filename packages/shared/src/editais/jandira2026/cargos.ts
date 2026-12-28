/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/jandira-sp-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_JANDIRA = {
  "fundamental": {
    "portugues": {
      "questoes": 15,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 15,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.25
    }
  },
  "fundamental_completo": {
    "portugues": {
      "questoes": 15,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 15,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.25
    }
  },
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 25,
      "peso": 0.2
    }
  },
  "superior_redes": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 15,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 25,
      "peso": 0.2
    }
  },
  "superior_saude": {
    "portugues": {
      "questoes": 15,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 25,
      "peso": 0.2
    }
  },
  "superior_procurador": {
    "especificos": {
      "questoes": 50,
      "peso": 0.2
    }
  },
  "superior_medico": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.25
    }
  },
  "superior_fono_escolar": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 25,
      "peso": 0.2
    }
  },
  "superior_educacao": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 25,
      "peso": 0.2
    }
  },
  "superior_professor": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 25,
      "peso": 0.2
    }
  },
  "superior_pebi": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 25,
      "peso": 0.2
    }
  }
} as const;

export const CARGOS_JANDIRA: readonly CargoDoEdital<keyof typeof PROVAS_JANDIRA>[] = [
  {"codigo": 101, "nome": "Ajudante Geral Masculino", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 20, "prova": "fundamental"},
  {"codigo": 102, "nome": "Auxiliar de Cozinha Hospitalar", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": 3, "prova": "fundamental"},
  {"codigo": 103, "nome": "Coveiro", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 4, "prova": "fundamental"},
  {"codigo": 104, "nome": "Eletricista Predial", "area": "operacional", "profissoes": ["eletricista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 105, "nome": "Encanador", "area": "operacional", "profissoes": ["encanador"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 106, "nome": "Jardineiro", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 107, "nome": "Mecânico de Automóveis", "area": "operacional", "profissoes": ["mecanico"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental_completo"},
  {"codigo": 108, "nome": "Monitor Curso de Cabeleireiro", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental_completo"},
  {"codigo": 109, "nome": "Monitor Curso em Tecidos e Fios", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental_completo"},
  {"codigo": 110, "nome": "Monitor Curso Manicure e Pedicure", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental_completo"},
  {"codigo": 111, "nome": "Pedreiro", "area": "operacional", "profissoes": ["pedreiro"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 129, "nome": "Agente de Contratação", "area": "administrativo", "profissoes": ["licitacao"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 130, "nome": "Agente Fiscal de Renda", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 131, "nome": "Analista Administrativo", "area": "administrativo", "profissoes": ["administracao", "administrativo"], "escolaridade": "superior", "vagas": 6, "prova": "superior"},
  {"codigo": 132, "nome": "Analista de Benefícios Previdenciário", "area": "administrativo", "profissoes": ["administracao", "administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 133, "nome": "Analista de Contratação", "area": "administrativo", "profissoes": ["licitacao"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 134, "nome": "Analista de Controle de Convênio", "area": "administrativo", "profissoes": ["administracao", "licitacao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 135, "nome": "Analista de Controle Interno", "area": "administrativo", "profissoes": ["controle_interno"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 136, "nome": "Analista de Folha de Pagamento", "area": "administrativo", "profissoes": ["administracao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 137, "nome": "Analista de Rede", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "superior", "vagas": null, "prova": "superior_redes"},
  {"codigo": 138, "nome": "Arquiteto", "area": "administrativo", "profissoes": ["arquitetura"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 139, "nome": "Arquivista", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 140, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 19, "prova": "superior"},
  {"codigo": 141, "nome": "Biólogo", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 142, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 143, "nome": "Engenheiro Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 144, "nome": "Engenheiro Civil", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 145, "nome": "Engenheiro Florestal", "area": "administrativo", "profissoes": ["meio_ambiente", "agronomia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 146, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 5, "prova": "superior_saude"},
  {"codigo": 147, "nome": "Instrutor Curso Dança Popular", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 148, "nome": "Instrutor Curso de Dança Clássica", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 149, "nome": "Instrutor Esportivo", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 8, "prova": "superior"},
  {"codigo": 150, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 9, "prova": "superior_saude"},
  {"codigo": 151, "nome": "Orientador Jurídico Social", "area": "social_juridico", "profissoes": ["direito"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 152, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 25, "prova": "superior_saude"},
  {"codigo": 202, "nome": "Analista Técnico Jurídico", "area": "social_juridico", "profissoes": ["direito"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 203, "nome": "Procurador Jurídico", "area": "social_juridico", "profissoes": ["direito"], "escolaridade": "superior", "vagas": 2, "prova": "superior_procurador"},
  {"codigo": 301, "nome": "Cozinheiro", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 315, "nome": "Analista de Saúde Pública", "area": "administrativo", "profissoes": ["administracao"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 316, "nome": "Dentista do Sistema Municipal de Saúde", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 2, "prova": "superior_saude"},
  {"codigo": 317, "nome": "Enfermeiro Estratégia Saúde da Família", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 12, "prova": "superior_saude"},
  {"codigo": 318, "nome": "Enfermeiro Sistema Municipal de Saúde", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 46, "prova": "superior_saude"},
  {"codigo": 319, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 2, "prova": "superior_saude"},
  {"codigo": 320, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": 8, "prova": "superior_saude"},
  {"codigo": 321, "nome": "Médico Cardiologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 322, "nome": "Médico Colpocopista", "area": "saude_superior", "profissoes": ["ginecologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 323, "nome": "Médico de Urgência e Emergência Clínico Geral", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 324, "nome": "Médico Dermatologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 325, "nome": "Médico Endocrinologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 326, "nome": "Médico Gastroenterologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 327, "nome": "Médico Ginecologista", "area": "saude_superior", "profissoes": ["ginecologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 328, "nome": "Médico Mastologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 329, "nome": "Médico Neurologista Adulto", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 330, "nome": "Médico Neurologista Pediátrico", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 331, "nome": "Médico Oftalmologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 332, "nome": "Médico Ortopedista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 333, "nome": "Médico Pediatra", "area": "saude_superior", "profissoes": ["pediatria"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 334, "nome": "Médico Psiquiatra", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 335, "nome": "Médico Reumatologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 336, "nome": "Médico Ultrassonografista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 337, "nome": "Médico Vascular", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 338, "nome": "Médico Veterinário", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 339, "nome": "Médico do Trabalho", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior_medico"},
  {"codigo": 340, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 5, "prova": "superior_saude"},
  {"codigo": 401, "nome": "Merendeira", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": 42, "prova": "fundamental"},
  {"codigo": 402, "nome": "Motorista de Ônibus Escolar", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 10, "prova": "fundamental_completo"},
  {"codigo": 409, "nome": "Fonoaudiólogo Escolar", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 2, "prova": "superior_fono_escolar"},
  {"codigo": 410, "nome": "Pedagogo", "area": "educacao", "profissoes": ["gestao_escolar", "professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior_educacao"},
  {"codigo": 411, "nome": "Professor Coordenador de Artes", "area": "educacao", "profissoes": ["professor", "gestao_escolar"], "escolaridade": "superior", "vagas": 1, "prova": "superior_professor"},
  {"codigo": 412, "nome": "Professor Coordenador de Ciência", "area": "educacao", "profissoes": ["professor", "gestao_escolar"], "escolaridade": "superior", "vagas": 1, "prova": "superior_professor"},
  {"codigo": 413, "nome": "Professor Coordenador de Gestão Escolar", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": 3, "prova": "superior_professor"},
  {"codigo": 414, "nome": "Professor Coordenador de História", "area": "educacao", "profissoes": ["professor", "gestao_escolar"], "escolaridade": "superior", "vagas": 1, "prova": "superior_professor"},
  {"codigo": 415, "nome": "Professor Coordenador de Língua Portuguesa", "area": "educacao", "profissoes": ["professor", "gestao_escolar"], "escolaridade": "superior", "vagas": 2, "prova": "superior_professor"},
  {"codigo": 416, "nome": "Professor Coordenador de Matemática", "area": "educacao", "profissoes": ["professor", "gestao_escolar"], "escolaridade": "superior", "vagas": 2, "prova": "superior_professor"},
  {"codigo": 417, "nome": "Professor de Apoio de Inclusão", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 30, "prova": "superior_professor"},
  {"codigo": 418, "nome": "Professor de Atendimento Educacional Especializado - AEE", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 20, "prova": "superior_professor"},
  {"codigo": 419, "nome": "Professor de Educação Artística", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 7, "prova": "superior_professor"},
  {"codigo": 420, "nome": "Professor de Educação Básica - PEB I", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 175, "prova": "superior_pebi"},
  {"codigo": 421, "nome": "Professor de Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 11, "prova": "superior_professor"},
  {"codigo": 422, "nome": "Professor de Língua Inglesa", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 9, "prova": "superior_professor"},
  {"codigo": 423, "nome": "Professor Substituto", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 43, "prova": "superior_pebi"},
  {"codigo": 424, "nome": "Psicólogo Escolar - 30 horas", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 2, "prova": "superior_educacao"},
  {"codigo": 425, "nome": "Psicopedagogo", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": 4, "prova": "superior_educacao"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_JANDIRA). */
export const COMUNS_DO_CARGO_JANDIRA: Readonly<Record<number, string>> = {
  "101": "fundamental",
  "102": "fundamental",
  "103": "fundamental",
  "104": "fundamental",
  "105": "fundamental",
  "106": "fundamental",
  "107": "fundamental_completo",
  "108": "fundamental_completo",
  "109": "fundamental_completo",
  "110": "fundamental_completo",
  "111": "fundamental",
  "129": "superior",
  "130": "superior",
  "131": "superior",
  "132": "superior",
  "133": "superior",
  "134": "superior",
  "135": "superior",
  "136": "superior",
  "137": "superior_redes",
  "138": "superior",
  "139": "superior",
  "140": "superior",
  "141": "superior",
  "142": "superior",
  "143": "superior",
  "144": "superior",
  "145": "superior",
  "146": "superior_saude",
  "147": "superior",
  "148": "superior",
  "149": "superior",
  "150": "superior_saude",
  "151": "superior",
  "152": "superior_saude",
  "202": "superior",
  "203": "superior_procurador",
  "301": "fundamental",
  "315": "superior",
  "316": "superior_saude",
  "317": "superior_saude",
  "318": "superior_saude",
  "319": "superior_saude",
  "320": "superior_saude",
  "321": "superior_medico",
  "322": "superior_medico",
  "323": "superior_medico",
  "324": "superior_medico",
  "325": "superior_medico",
  "326": "superior_medico",
  "327": "superior_medico",
  "328": "superior_medico",
  "329": "superior_medico",
  "330": "superior_medico",
  "331": "superior_medico",
  "332": "superior_medico",
  "333": "superior_medico",
  "334": "superior_medico",
  "335": "superior_medico",
  "336": "superior_medico",
  "337": "superior_medico",
  "338": "superior",
  "339": "superior_medico",
  "340": "superior_saude",
  "401": "fundamental",
  "402": "fundamental_completo",
  "409": "superior_fono_escolar",
  "410": "superior_educacao",
  "411": "superior_professor",
  "412": "superior_professor",
  "413": "superior_professor",
  "414": "superior_professor",
  "415": "superior_professor",
  "416": "superior_professor",
  "417": "superior_professor",
  "418": "superior_professor",
  "419": "superior_professor",
  "420": "superior_pebi",
  "421": "superior_professor",
  "422": "superior_professor",
  "423": "superior_pebi",
  "424": "superior_educacao",
  "425": "superior_educacao"
};
