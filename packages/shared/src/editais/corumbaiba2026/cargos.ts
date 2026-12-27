/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/corumbaiba-go-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CORUMBAIBA = {
  "ler": {
    "portugues": {
      "questoes": 7,
      "peso": 0.375
    },
    "matematica": {
      "questoes": 7,
      "peso": 0.375
    },
    "gerais": {
      "questoes": 6,
      "peso": 0.375
    },
    "especificos": {
      "questoes": 5,
      "peso": 0.5
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.375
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
      "questoes": 10,
      "peso": 0.375
    }
  },
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.125
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.375
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.25
    }
  },
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.125
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.3125
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.125
    }
  }
} as const;

export const CARGOS_CORUMBAIBA: readonly CargoDoEdital<keyof typeof PROVAS_CORUMBAIBA>[] = [
  {"codigo": 1, "nome": "Agente de Vigilância", "area": "operacional", "profissoes": ["vigia"], "escolaridade": "fundamental", "vagas": 4, "prova": "ler"},
  {"codigo": 2, "nome": "Auxiliar de Obras e Serviços", "area": "operacional", "profissoes": ["pedreiro", "servicos_gerais"], "escolaridade": "fundamental", "vagas": 10, "prova": "ler"},
  {"codigo": 3, "nome": "Auxiliar de Serviços Gerais", "area": "operacional", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 15, "prova": "ler"},
  {"codigo": 4, "nome": "Gari", "area": "operacional", "profissoes": ["coletor", "servicos_gerais"], "escolaridade": "fundamental", "vagas": 13, "prova": "ler"},
  {"codigo": 5, "nome": "Motorista de Veículos Pesados", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 8, "prova": "ler"},
  {"codigo": 6, "nome": "Oficial de Obras e Serviços", "area": "operacional", "profissoes": ["pedreiro"], "escolaridade": "fundamental", "vagas": 5, "prova": "ler"},
  {"codigo": 7, "nome": "Oficial de Serviços Gerais", "area": "operacional", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 3, "prova": "ler"},
  {"codigo": 8, "nome": "Operador de Máquinas Pesadas", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 2, "prova": "ler"},
  {"codigo": 9, "nome": "Servente de Pedreiro", "area": "operacional", "profissoes": ["pedreiro"], "escolaridade": "fundamental", "vagas": 3, "prova": "ler"},
  {"codigo": 10, "nome": "Auxiliar Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "fundamental", "vagas": 15, "prova": "fundamental"},
  {"codigo": 11, "nome": "Auxiliar de Serviços Educacionais", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "fundamental", "vagas": 10, "prova": "fundamental"},
  {"codigo": 12, "nome": "Eletricista", "area": "operacional", "profissoes": ["eletricista"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 13, "nome": "Encanador", "area": "operacional", "profissoes": ["encanador"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 14, "nome": "Mecânico de Máquinas e Veículos", "area": "operacional", "profissoes": ["mecanico"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 15, "nome": "Recepcionista", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "fundamental", "vagas": 6, "prova": "fundamental"},
  {"codigo": 16, "nome": "Soldador", "area": "operacional", "profissoes": ["mecanico"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 17, "nome": "Agente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 20, "prova": "medio"},
  {"codigo": 18, "nome": "Agente Comunitário de Saúde", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 4, "prova": "medio"},
  {"codigo": 19, "nome": "Auxiliar de Saúde Bucal", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "medio", "vagas": 4, "prova": "medio"},
  {"codigo": 20, "nome": "Cuidador de Idosos", "area": "social_juridico", "profissoes": ["educador_social", "tecnico_enfermagem"], "escolaridade": "medio", "vagas": 4, "prova": "medio"},
  {"codigo": 21, "nome": "Fiscal de Posturas, Edificações e Meio Ambiente", "area": "administrativo", "profissoes": ["fiscal_obras", "meio_ambiente"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 22, "nome": "Fiscal de Tributos", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 23, "nome": "Técnico de Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "medio", "vagas": 15, "prova": "medio"},
  {"codigo": 24, "nome": "Técnico em Radiologia", "area": "saude_medio", "profissoes": ["radiologia"], "escolaridade": "medio", "vagas": 4, "prova": "medio"},
  {"codigo": 25, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 26, "nome": "Biomédico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 27, "nome": "Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 8, "prova": "superior"},
  {"codigo": 28, "nome": "Enfermeiro Padrão - PSF", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 29, "nome": "Engenheiro Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 30, "nome": "Farmacêutico-Bioquímico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 31, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 32, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 33, "nome": "Médico", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 34, "nome": "Médico Clínico Geral/ESF Rural", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 35, "nome": "Médico - PSF", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 36, "nome": "Médico Veterinário", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 37, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 38, "nome": "Odontólogo", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 39, "nome": "Professor de Ciências/Biologia", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 40, "nome": "Professor de Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 41, "nome": "Professor de História", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 42, "nome": "Professor de Letras - Português/Inglês", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 43, "nome": "Professor de Matemática", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 44, "nome": "Professor Pedagogo/Educação Infantil", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 12, "prova": "superior"},
  {"codigo": 45, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CORUMBAIBA). */
export const COMUNS_DO_CARGO_CORUMBAIBA: Readonly<Record<number, string>> = {
  "1": "ler",
  "2": "ler",
  "3": "ler",
  "4": "ler",
  "5": "ler",
  "6": "ler",
  "7": "ler",
  "8": "ler",
  "9": "ler",
  "10": "fundamental",
  "11": "fundamental",
  "12": "fundamental",
  "13": "fundamental",
  "14": "fundamental",
  "15": "fundamental",
  "16": "fundamental",
  "17": "medio",
  "18": "medio",
  "19": "medio",
  "20": "medio",
  "21": "medio",
  "22": "medio",
  "23": "medio",
  "24": "medio",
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
  "45": "superior"
};
