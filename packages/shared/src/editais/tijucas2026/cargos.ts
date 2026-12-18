/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/tijucas-sc-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_TIJUCAS = {
  "superior": {
    "gerais": {
      "questoes": 10,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.1
    },
    "especificos": {
      "questoes": 25,
      "peso": 0.3
    }
  },
  "medio": {
    "gerais": {
      "questoes": 10,
      "peso": 0.2
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.1
    },
    "especificos": {
      "questoes": 25,
      "peso": 0.3
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.3
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.4
    }
  }
} as const;

export const CARGOS_TIJUCAS: readonly CargoDoEdital<keyof typeof PROVAS_TIJUCAS>[] = [
  {"codigo": 1, "nome": "Arquiteto", "area": "administrativo", "profissoes": ["arquitetura"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 2, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 3, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 4, "nome": "Controlador Interno", "area": "administrativo", "profissoes": ["controle_interno"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 5, "nome": "Coordenador Pedagógico", "area": "educacao", "profissoes": ["gestao_escolar"], "escolaridade": "superior", "vagas": 7, "prova": "superior"},
  {"codigo": 6, "nome": "Educador Físico da Saúde", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 7, "nome": "Engenheiro Civil", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 8, "nome": "Engenheiro de Infraestrutura", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 9, "nome": "Engenheiro Eletricista", "area": "administrativo", "profissoes": ["eletricista", "engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 10, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 11, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 12, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 13, "nome": "Geógrafo", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 14, "nome": "Médico Ginecologista", "area": "saude_superior", "profissoes": ["ginecologia"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 15, "nome": "Médico Neuropediatra", "area": "saude_superior", "profissoes": ["pediatria", "medicina_especialidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 16, "nome": "Médico Neurologista", "area": "saude_superior", "profissoes": ["medicina_especialidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 17, "nome": "Médico Pediatra", "area": "saude_superior", "profissoes": ["pediatria"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 18, "nome": "Médico Psiquiatra", "area": "saude_superior", "profissoes": ["medicina_especialidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 19, "nome": "Médico Veterinário", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 20, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 21, "nome": "Pedagogo - Programa de Acolhimento Institucional Casa Lar", "area": "educacao", "profissoes": ["professor", "educador_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 22, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 23, "nome": "Psicopedagogo", "area": "educacao", "profissoes": ["professor", "gestao_escolar"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 24, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 25, "nome": "Tradutor e Intérprete de Libras", "area": "educacao", "profissoes": ["libras"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 31, "nome": "Agente de Trânsito", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 32, "nome": "Assistente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 33, "nome": "Auxiliar de Farmácia", "area": "saude_medio", "profissoes": ["farmacia_tecnico"], "escolaridade": "medio", "vagas": 4, "prova": "medio"},
  {"codigo": 34, "nome": "Educador Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 35, "nome": "Fiscal Técnico de Obras e Posturas", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 36, "nome": "Recepcionista", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 37, "nome": "Recepcionista em Saúde Pública", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 4, "prova": "medio"},
  {"codigo": 38, "nome": "Técnico em Edificações", "area": "administrativo", "profissoes": ["engenharia_civil", "fiscal_obras"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 39, "nome": "Técnico em Topografia", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 51, "nome": "Auxiliar de Manutenção e Conservação", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 52, "nome": "Auxiliar de Serviços Gerais", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 11, "prova": "fundamental"},
  {"codigo": 53, "nome": "Cozinheiro (a) Casa Lar", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 54, "nome": "Merendeira", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": 26, "prova": "fundamental"},
  {"codigo": 55, "nome": "Motorista I", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 56, "nome": "Motorista II", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 57, "nome": "Motorista III", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 3, "prova": "fundamental"},
  {"codigo": 58, "nome": "Operador de Balsa", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 59, "nome": "Operador de Máquinas leves", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 60, "nome": "Operador de Máquinas pesadas e complexas", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 61, "nome": "Sepultador", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 62, "nome": "Vigia", "area": "servicos_gerais", "profissoes": ["vigia"], "escolaridade": "fundamental", "vagas": 5, "prova": "fundamental"},
  {"codigo": 101, "nome": "Assistente Social do CRAS", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 102, "nome": "Assistente Social do CREAS", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 103, "nome": "Enfermeiro da ESF", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 104, "nome": "Médico Infectologista DST/AIDS", "area": "saude_superior", "profissoes": ["medicina_especialidade"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 105, "nome": "Psicólogo do CRAS", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 106, "nome": "Psicólogo do CREAS", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 121, "nome": "Técnico em Enfermagem da ESF", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": null, "prova": "medio"},
  {"codigo": 131, "nome": "Agente Comunitário de Saúde – Porto do Itinga", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 132, "nome": "Agente Comunitário de Saúde – Itinga", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 133, "nome": "Agente Comunitário de Saúde – Sul do Rio", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 134, "nome": "Agente Comunitário de Saúde – Praça", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 135, "nome": "Agente Comunitário de Saúde – Centro", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 136, "nome": "Agente Comunitário de Saúde – Joáia", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 137, "nome": "Agente Comunitário de Saúde – Areias", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_TIJUCAS). */
export const COMUNS_DO_CARGO_TIJUCAS: Readonly<Record<number, string>> = {
  "1": "superior",
  "2": "superior",
  "3": "superior",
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
  "18": "superior",
  "19": "superior",
  "20": "superior",
  "21": "superior",
  "22": "superior",
  "23": "superior",
  "24": "superior",
  "25": "superior",
  "31": "medio",
  "32": "medio",
  "33": "medio",
  "34": "medio",
  "35": "medio",
  "36": "medio",
  "37": "medio",
  "38": "medio",
  "39": "medio",
  "51": "fundamental",
  "52": "fundamental",
  "53": "fundamental",
  "54": "fundamental",
  "55": "fundamental",
  "56": "fundamental",
  "57": "fundamental",
  "58": "fundamental",
  "59": "fundamental",
  "60": "fundamental",
  "61": "fundamental",
  "62": "fundamental",
  "101": "superior",
  "102": "superior",
  "103": "superior",
  "104": "superior",
  "105": "superior",
  "106": "superior",
  "121": "medio",
  "131": "fundamental",
  "132": "fundamental",
  "133": "fundamental",
  "134": "fundamental",
  "135": "fundamental",
  "136": "fundamental",
  "137": "fundamental"
};
