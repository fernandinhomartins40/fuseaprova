/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/novo-sao-joaquim-mt-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_NOVO_SAO_JOAQUIM = {
  "incompleto": {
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
      "peso": 0.2
    },
    "gerais": {
      "questoes": 15,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 5,
      "peso": 0.6
    }
  },
  "tecnico": {
    "portugues": {
      "questoes": 10,
      "peso": 0.3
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
      "questoes": 5,
      "peso": 0.6
    }
  },
  "superior": {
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
  }
} as const;

export const CARGOS_NOVO_SAO_JOAQUIM: readonly CargoDoEdital<keyof typeof PROVAS_NOVO_SAO_JOAQUIM>[] = [
  {"codigo": 101, "nome": "Agente de Serviços Gerais - Servente", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 2, "prova": "incompleto"},
  {"codigo": 102, "nome": "Agente de Serviços Gerais - Coletor de Lixo", "area": "servicos_gerais", "profissoes": ["coletor", "servicos_gerais"], "escolaridade": "fundamental", "vagas": 20, "prova": "incompleto"},
  {"codigo": 105, "nome": "Agente de Serviços Gerais - Cozinheira", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": 5, "prova": "incompleto"},
  {"codigo": 107, "nome": "Agente de Serviços Gerais - Lavadeira/Passadeira", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "incompleto"},
  {"codigo": 108, "nome": "Agente de Serviços Gerais - Faxineira", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 28, "prova": "incompleto"},
  {"codigo": 111, "nome": "Agente de Serviços Gerais - Gari", "area": "servicos_gerais", "profissoes": ["coletor", "servicos_gerais"], "escolaridade": "fundamental", "vagas": 19, "prova": "incompleto"},
  {"codigo": 114, "nome": "Agente de Serviços Gerais - Guarda", "area": "servicos_gerais", "profissoes": ["vigia"], "escolaridade": "fundamental", "vagas": 5, "prova": "incompleto"},
  {"codigo": 116, "nome": "Agente de Serviços Gerais - Merendeira", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": 3, "prova": "incompleto"},
  {"codigo": 117, "nome": "Eletricista", "area": "operacional", "profissoes": ["eletricista"], "escolaridade": "fundamental", "vagas": 1, "prova": "incompleto"},
  {"codigo": 118, "nome": "Mecânico", "area": "operacional", "profissoes": ["mecanico"], "escolaridade": "fundamental", "vagas": 2, "prova": "incompleto"},
  {"codigo": 119, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 30, "prova": "incompleto"},
  {"codigo": 123, "nome": "Operador de Máquina - Escavadeira Hidráulica", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 1, "prova": "incompleto"},
  {"codigo": 124, "nome": "Operador de Máquina - Motoniveladora", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 4, "prova": "incompleto"},
  {"codigo": 125, "nome": "Operador de Máquina - Pá Carregadeira", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 2, "prova": "incompleto"},
  {"codigo": 126, "nome": "Operador de Máquina - Retroescavadeira", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 2, "prova": "incompleto"},
  {"codigo": 127, "nome": "Operador de Máquina - Trator", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 4, "prova": "incompleto"},
  {"codigo": 128, "nome": "Pedreiro", "area": "operacional", "profissoes": ["pedreiro"], "escolaridade": "fundamental", "vagas": 2, "prova": "incompleto"},
  {"codigo": 201, "nome": "Motorista II", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 301, "nome": "Agente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 3, "prova": "medio"},
  {"codigo": 302, "nome": "Agente Administrativo - Recepcionista", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 5, "prova": "medio"},
  {"codigo": 303, "nome": "Assistente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 3, "prova": "medio"},
  {"codigo": 304, "nome": "Auxiliar de Saúde Bucal", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "medio", "vagas": 3, "prova": "medio"},
  {"codigo": 305, "nome": "Auxiliar de Turma", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 5, "prova": "medio"},
  {"codigo": 306, "nome": "Cuidador do Idoso", "area": "social_juridico", "profissoes": ["educador_social", "tecnico_enfermagem"], "escolaridade": "medio", "vagas": 4, "prova": "medio"},
  {"codigo": 307, "nome": "Cuidador do Menor", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 6, "prova": "medio"},
  {"codigo": 308, "nome": "Lactarista", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 309, "nome": "Monitor de Creche", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 15, "prova": "medio"},
  {"codigo": 401, "nome": "Instrutor de Informática", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "tecnico", "vagas": 2, "prova": "tecnico"},
  {"codigo": 402, "nome": "Técnico de Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 18, "prova": "tecnico"},
  {"codigo": 403, "nome": "Técnico em Radiologia", "area": "saude_medio", "profissoes": ["radiologia"], "escolaridade": "tecnico", "vagas": 1, "prova": "tecnico"},
  {"codigo": 501, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 502, "nome": "Bioquímico/Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 503, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 504, "nome": "Controlador Interno", "area": "administrativo", "profissoes": ["controle_interno"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 505, "nome": "Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 506, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 507, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 508, "nome": "Médico Veterinário", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 509, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 510, "nome": "Odontólogo", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 511, "nome": "Professor de Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 512, "nome": "Professor de Inglês", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 513, "nome": "Professor (Pedagogia)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 43, "prova": "superior"},
  {"codigo": 518, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 519, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 601, "nome": "Neuropsicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 602, "nome": "Psicopedagogo", "area": "educacao", "profissoes": ["gestao_escolar", "professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_NOVO_SAO_JOAQUIM). */
export const COMUNS_DO_CARGO_NOVO_SAO_JOAQUIM: Readonly<Record<number, string>> = {
  "101": "incompleto",
  "102": "incompleto",
  "105": "incompleto",
  "107": "incompleto",
  "108": "incompleto",
  "111": "incompleto",
  "114": "incompleto",
  "116": "incompleto",
  "117": "incompleto",
  "118": "incompleto",
  "119": "incompleto",
  "123": "incompleto",
  "124": "incompleto",
  "125": "incompleto",
  "126": "incompleto",
  "127": "incompleto",
  "128": "incompleto",
  "201": "fundamental",
  "301": "medio",
  "302": "medio",
  "303": "medio",
  "304": "medio",
  "305": "medio",
  "306": "medio",
  "307": "medio",
  "308": "medio",
  "309": "medio",
  "401": "tecnico",
  "402": "tecnico",
  "403": "tecnico",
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
  "518": "superior",
  "519": "superior",
  "601": "superior",
  "602": "superior"
};
