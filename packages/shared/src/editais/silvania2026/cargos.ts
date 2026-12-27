/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/silvania-go-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_SILVANIA = {
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.285714
    },
    "matematica": {
      "questoes": 5,
      "peso": 0.142857
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.142857
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.285714
    }
  },
  "medio": {
    "portugues": {
      "questoes": 10,
      "peso": 0.285714
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.142857
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.285714
    },
    "especificos": {
      "questoes": 15,
      "peso": 0.285714
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.285714
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.214286
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.214286
    },
    "especificos": {
      "questoes": 10,
      "peso": 0.285714
    }
  }
} as const;

export const CARGOS_SILVANIA: readonly CargoDoEdital<keyof typeof PROVAS_SILVANIA>[] = [
  {"codigo": 1, "nome": "Analista Administrativo", "area": "administrativo", "profissoes": ["administracao", "administrativo"], "escolaridade": "superior", "vagas": 8, "prova": "superior"},
  {"codigo": 2, "nome": "Analista Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 3, "nome": "Analista de Controle Interno", "area": "administrativo", "profissoes": ["controle_interno", "contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 4, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 6, "prova": "superior"},
  {"codigo": 5, "nome": "Bibliotecário(a)", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 6, "nome": "Biomédico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 7, "nome": "Educador(a) Físico(a)", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 8, "nome": "Enfermeiro(a)", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 9, "nome": "Engenheiro Agrônomo", "area": "administrativo", "profissoes": ["agronomia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 10, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 11, "nome": "Fiscal do Meio Ambiente", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 12, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 13, "nome": "Médico Veterinário", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 14, "nome": "Orientador(a) Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 15, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 3, "prova": "superior"},
  {"codigo": 16, "nome": "Zootecnista", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 17, "nome": "Professor(a) de Artes (30h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 18, "nome": "Professor(a) de Artes (40h)", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 19, "nome": "Professor(a) de Música", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 20, "nome": "Professor de Área Específica - Ciências", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 21, "nome": "Professor de Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": 4, "prova": "superior"},
  {"codigo": 22, "nome": "Professor de Área Específica - Geografia", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 23, "nome": "Professor de Área Específica - Matemática", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 24, "nome": "Professor de Área Específica - Língua Portuguesa", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 25, "nome": "Professor Pedagogo", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": 15, "prova": "superior"},
  {"codigo": 26, "nome": "Agente Comunitário de Saúde", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 27, "nome": "Agente de Combate a Endemias", "area": "saude_medio", "profissoes": ["endemias"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 28, "nome": "Agente de Patrimônio", "area": "operacional", "profissoes": ["vigia"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 29, "nome": "Almoxarife", "area": "administrativo", "profissoes": ["almoxarife"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 30, "nome": "Assistente de Educação Infantil", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 30, "prova": "medio"},
  {"codigo": 31, "nome": "Auxiliar Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 22, "prova": "medio"},
  {"codigo": 32, "nome": "Auxiliar de Apoio Escolar", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 12, "prova": "medio"},
  {"codigo": 33, "nome": "Auxiliar de Farmácia", "area": "saude_medio", "profissoes": ["farmacia_tecnico"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 34, "nome": "Auxiliar de Laboratório", "area": "saude_medio", "profissoes": ["farmacia_tecnico"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 35, "nome": "Auxiliar de Pátio", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 4, "prova": "medio"},
  {"codigo": 36, "nome": "Borracheiro(a)", "area": "operacional", "profissoes": ["mecanico"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 37, "nome": "Dinamizador(a) de Laboratório de Informática", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 4, "prova": "medio"},
  {"codigo": 38, "nome": "Dinamizador(a) de Sala de Leitura", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": 4, "prova": "medio"},
  {"codigo": 39, "nome": "Eletricista - Instalador de Linhas Elétricas de Alta e Baixa Tensão", "area": "operacional", "profissoes": ["eletricista"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 40, "nome": "Eletricista de Instalações de Veículos Automotores", "area": "operacional", "profissoes": ["eletricista"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 41, "nome": "Fiscal de Serviços Públicos", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "medio", "vagas": 3, "prova": "medio"},
  {"codigo": 42, "nome": "Fiscal de Tributos Municipais", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "medio", "vagas": 6, "prova": "medio"},
  {"codigo": 43, "nome": "Merendeiro", "area": "operacional", "profissoes": ["merenda"], "escolaridade": "medio", "vagas": 15, "prova": "medio"},
  {"codigo": 44, "nome": "Recepcionista", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 5, "prova": "medio"},
  {"codigo": 45, "nome": "Secretário de Escola", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 5, "prova": "medio"},
  {"codigo": 46, "nome": "Técnico Agrícola", "area": "administrativo", "profissoes": ["tecnico_agricola"], "escolaridade": "tecnico", "vagas": 2, "prova": "medio"},
  {"codigo": 47, "nome": "Técnico de Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 5, "prova": "medio"},
  {"codigo": 48, "nome": "Técnico de Radiologia", "area": "saude_medio", "profissoes": ["radiologia"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 49, "nome": "Técnico(a) de TI", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 50, "nome": "Agente de Serviços e Obras Públicas", "area": "operacional", "profissoes": ["pedreiro", "servicos_gerais"], "escolaridade": "fundamental", "vagas": 3, "prova": "fundamental"},
  {"codigo": 51, "nome": "Agente de Serviços Gerais", "area": "operacional", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 10, "prova": "fundamental"},
  {"codigo": 52, "nome": "Auxiliar de Serviços Gerais", "area": "operacional", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 15, "prova": "fundamental"},
  {"codigo": 53, "nome": "Coletor de Lixo", "area": "operacional", "profissoes": ["coletor", "servicos_gerais"], "escolaridade": "fundamental", "vagas": 4, "prova": "fundamental"},
  {"codigo": 54, "nome": "Condutor de Ambulância", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 55, "nome": "Mecânico", "area": "operacional", "profissoes": ["mecanico"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 56, "nome": "Motorista de Veículos Leves", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 8, "prova": "fundamental"},
  {"codigo": 57, "nome": "Motorista de Veículos Pesados", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": 8, "prova": "fundamental"},
  {"codigo": 58, "nome": "Operador de Máquinas", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 59, "nome": "Porteiro", "area": "operacional", "profissoes": ["vigia"], "escolaridade": "fundamental", "vagas": 4, "prova": "fundamental"},
  {"codigo": 60, "nome": "Soldador", "area": "operacional", "profissoes": ["mecanico"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 61, "nome": "Vigia", "area": "operacional", "profissoes": ["vigia"], "escolaridade": "fundamental", "vagas": 3, "prova": "fundamental"},
  {"codigo": 62, "nome": "Viveirista", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "fundamental", "vagas": 2, "prova": "fundamental"},
  {"codigo": 63, "nome": "Zelador(a)", "area": "operacional", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 3, "prova": "fundamental"},
  {"codigo": 64, "nome": "Zelador de Cemitério", "area": "operacional", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_SILVANIA). */
export const COMUNS_DO_CARGO_SILVANIA: Readonly<Record<number, string>> = {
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
  "26": "medio",
  "27": "medio",
  "28": "medio",
  "29": "medio",
  "30": "medio",
  "31": "medio",
  "32": "medio",
  "33": "medio",
  "34": "medio",
  "35": "medio",
  "36": "medio",
  "37": "medio",
  "38": "medio",
  "39": "medio",
  "40": "medio",
  "41": "medio",
  "42": "medio",
  "43": "medio",
  "44": "medio",
  "45": "medio",
  "46": "medio",
  "47": "medio",
  "48": "medio",
  "49": "medio",
  "50": "fundamental",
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
  "63": "fundamental",
  "64": "fundamental"
};
