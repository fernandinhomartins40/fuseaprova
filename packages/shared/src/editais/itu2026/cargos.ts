/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/itu-sp-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_ITU = {
  "fundamental_incompleto": {
    "portugues": {
      "questoes": 20,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 20,
      "peso": 0.25
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 20,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 20,
      "peso": 0.25
    }
  },
  "fundamental_especificos": {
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
  "medio": {
    "portugues": {
      "questoes": 20,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 20,
      "peso": 0.25
    }
  },
  "tecnico": {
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
      "peso": 0.25
    },
    "especificos": {
      "questoes": 30,
      "peso": 0.25
    }
  },
  "procurador": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 30,
      "peso": 0.25
    }
  },
  "professor": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 20,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.25
    }
  },
  "medico": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 30,
      "peso": 0.25
    }
  }
} as const;

export const CARGOS_ITU: readonly CargoDoEdital<keyof typeof PROVAS_ITU>[] = [
  {"codigo": 101, "nome": "Operador de Equipamento Pesado", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental_incompleto"},
  {"codigo": 201, "nome": "Ajudante de Serviços Gerais", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 202, "nome": "Auxiliar de Monitor da Educação Básica", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 203, "nome": "Auxiliar de Monitoria", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 204, "nome": "Auxiliar em Saúde Bucal", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 205, "nome": "Auxiliar de Serviços Funerários", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 206, "nome": "Jardineiro", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 207, "nome": "Meio Oficial de Conservação Predial", "area": "operacional", "profissoes": ["pedreiro"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 208, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 209, "nome": "Motorista de Caminhão", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 210, "nome": "Motorista Escolar", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 211, "nome": "Oficial de Conservação Predial (Eletricista)", "area": "operacional", "profissoes": ["eletricista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental_especificos"},
  {"codigo": 212, "nome": "Oficial de Conservação Predial (Hidráulico)", "area": "operacional", "profissoes": ["encanador"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental_especificos"},
  {"codigo": 213, "nome": "Oficial de Conservação Predial (Marceneiro)", "area": "operacional", "profissoes": ["pedreiro"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental_especificos"},
  {"codigo": 214, "nome": "Oficial de Conservação Predial (Pedreiro)", "area": "operacional", "profissoes": ["pedreiro"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental_especificos"},
  {"codigo": 215, "nome": "Oficial de Conservação Predial (Pintor)", "area": "operacional", "profissoes": ["pedreiro"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental_especificos"},
  {"codigo": 216, "nome": "Oficial de Manutenção Mecânica", "area": "operacional", "profissoes": ["mecanico"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 217, "nome": "Operador de Equipamento Leve", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 218, "nome": "Operador de Motosserra", "area": "operacional", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 219, "nome": "Operador de Roçadeira Costal", "area": "operacional", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 220, "nome": "Sepultador", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 221, "nome": "Servente Escolar", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 301, "nome": "Agente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 302, "nome": "Agente de Abordagem Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 303, "nome": "Agente de Combate as Endemias", "area": "saude_medio", "profissoes": ["endemias"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 304, "nome": "Agente de Trânsito", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 305, "nome": "Agente Fiscal de Limpeza Pública", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 306, "nome": "Agente Fiscal de Transporte Urbano", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 307, "nome": "Agente Funerário", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 308, "nome": "Agente Técnico de Pessoal", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 309, "nome": "Assistente Administrativo Escolar", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 310, "nome": "Auxiliar Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 311, "nome": "Auxiliar de Topografia", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 312, "nome": "Entrevistador Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 313, "nome": "Inspetor de Alunos", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 314, "nome": "Instrutor Técnico de Formação Profissional - Informática", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 401, "nome": "Agente Fiscal de Meio Ambiente", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 402, "nome": "Fiscal de Obras e Posturas", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 403, "nome": "Monitor de Atividades Artesanais", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 404, "nome": "Monitor de Recepção e Recreação", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 405, "nome": "Técnico de Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 406, "nome": "Técnico de Turismo e Hospitalidade", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 407, "nome": "Técnico em Administração", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 408, "nome": "Técnico em Agrimensura", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 409, "nome": "Técnico em Contabilidade", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 410, "nome": "Técnico em Edificações", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 411, "nome": "Técnico em Informática - Processamento de Dados", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 412, "nome": "Técnico em Organização de Eventos", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 413, "nome": "Técnico em Prótese Dentária", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 414, "nome": "Técnico em Segurança do Trabalho", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 415, "nome": "Técnico em Som e Imagem", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 416, "nome": "Topógrafo", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 501, "nome": "Administrador", "area": "administrativo", "profissoes": ["administracao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 502, "nome": "Arquiteto", "area": "administrativo", "profissoes": ["arquitetura"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 503, "nome": "Arquivista", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 504, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 505, "nome": "Auditor Fiscal Tributário", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 506, "nome": "Bibliotecário", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 507, "nome": "Biólogo", "area": "saude_superior", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 508, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 509, "nome": "Economista", "area": "administrativo", "profissoes": ["administracao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 510, "nome": "Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 511, "nome": "Engenheiro Agrônomo", "area": "administrativo", "profissoes": ["agronomia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 512, "nome": "Engenheiro Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 513, "nome": "Engenheiro Civil", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 514, "nome": "Engenheiro Eletricista", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 515, "nome": "Engenheiro Florestal", "area": "administrativo", "profissoes": ["agronomia", "meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 516, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 517, "nome": "Geógrafo", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 518, "nome": "Museólogo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 519, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 520, "nome": "Odontólogo - Clínico Geral", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 521, "nome": "Odontólogo – Especialista em Odontologia para Pacientes com Necessidades Especiais", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 522, "nome": "Odontólogo – Especialista em Periodontia", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 523, "nome": "Procurador", "area": "social_juridico", "profissoes": ["direito"], "escolaridade": "superior", "vagas": null, "prova": "procurador"},
  {"codigo": 524, "nome": "Programador de Sistemas", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 525, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 526, "nome": "Psicopedagogo Especialista", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 527, "nome": "Técnico em Produção Cultural", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 528, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 601, "nome": "Professor de Artes Plásticas", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "professor"},
  {"codigo": 602, "nome": "Professor de Dança", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "professor"},
  {"codigo": 603, "nome": "Professor de Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 1, "prova": "professor"},
  {"codigo": 604, "nome": "Professor de Música", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "professor"},
  {"codigo": 605, "nome": "Professor de Teatro", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "professor"},
  {"codigo": 606, "nome": "Professor PEB I", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 10, "prova": "professor"},
  {"codigo": 607, "nome": "Professor PEB II - Artes", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "professor"},
  {"codigo": 608, "nome": "Professor PEB II - Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 1, "prova": "professor"},
  {"codigo": 701, "nome": "Médico Acupunturista (MTC)", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "medico"},
  {"codigo": 702, "nome": "Médico Clínico Geral - Estratégia de Saúde da Família", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 1, "prova": "medico"},
  {"codigo": 703, "nome": "Médico do Trabalho", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "medico"},
  {"codigo": 704, "nome": "Médico Ginecologista", "area": "saude_superior", "profissoes": ["ginecologia", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "medico"},
  {"codigo": 705, "nome": "Médico Pediatra", "area": "saude_superior", "profissoes": ["pediatria", "medicina"], "escolaridade": "superior", "vagas": 1, "prova": "medico"},
  {"codigo": 706, "nome": "Médico Veterinário", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 1, "prova": "medico"},
  {"codigo": 707, "nome": "Médico Veterinário – Especialista em Cirurgia de Animais de Pequeno Porte", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 1, "prova": "medico"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_ITU). */
export const COMUNS_DO_CARGO_ITU: Readonly<Record<number, string>> = {
  "101": "fundamental_incompleto",
  "201": "fundamental",
  "202": "fundamental",
  "203": "fundamental",
  "204": "fundamental",
  "205": "fundamental",
  "206": "fundamental",
  "207": "fundamental",
  "208": "fundamental",
  "209": "fundamental",
  "210": "fundamental",
  "211": "fundamental_especificos",
  "212": "fundamental_especificos",
  "213": "fundamental_especificos",
  "214": "fundamental_especificos",
  "215": "fundamental_especificos",
  "216": "fundamental",
  "217": "fundamental",
  "218": "fundamental",
  "219": "fundamental",
  "220": "fundamental",
  "221": "fundamental",
  "301": "medio",
  "302": "medio",
  "303": "medio",
  "304": "medio",
  "305": "medio",
  "306": "medio",
  "307": "medio",
  "308": "medio",
  "309": "medio",
  "310": "medio",
  "311": "medio",
  "312": "medio",
  "313": "medio",
  "314": "medio",
  "401": "tecnico",
  "402": "tecnico",
  "403": "tecnico",
  "404": "tecnico",
  "405": "tecnico",
  "406": "tecnico",
  "407": "tecnico",
  "408": "tecnico",
  "409": "tecnico",
  "410": "tecnico",
  "411": "tecnico",
  "412": "tecnico",
  "413": "tecnico",
  "414": "tecnico",
  "415": "tecnico",
  "416": "tecnico",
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
  "516": "superior",
  "517": "superior",
  "518": "superior",
  "519": "superior",
  "520": "superior",
  "521": "superior",
  "522": "superior",
  "523": "procurador",
  "524": "superior",
  "525": "superior",
  "526": "superior",
  "527": "superior",
  "528": "superior",
  "601": "professor",
  "602": "professor",
  "603": "professor",
  "604": "professor",
  "605": "professor",
  "606": "professor",
  "607": "professor",
  "608": "professor",
  "701": "medico",
  "702": "medico",
  "703": "medico",
  "704": "medico",
  "705": "medico",
  "706": "medico",
  "707": "medico"
};
