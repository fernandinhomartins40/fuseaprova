/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/borborema-sp-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_BORBOREMA = {
  "fundamental": {
    "portugues": {
      "questoes": 10,
      "peso": 0.4
    },
    "matematica": {
      "questoes": 10,
      "peso": 0.3
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.3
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
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 30,
      "peso": 0.2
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
      "questoes": 5,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 30,
      "peso": 0.2
    }
  }
} as const;

export const CARGOS_BORBOREMA: readonly CargoDoEdital<keyof typeof PROVAS_BORBOREMA>[] = [
  {"codigo": 1, "nome": "Agente de Apoio Operacional", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 2, "nome": "Borracheiro", "area": "operacional", "profissoes": ["mecanico"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 3, "nome": "Coletor de Lixo", "area": "servicos_gerais", "profissoes": ["coletor"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 4, "nome": "Condutor de Máquinas", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 5, "nome": "Coveiro", "area": "servicos_gerais", "profissoes": ["servicos_gerais"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 6, "nome": "Encanador", "area": "operacional", "profissoes": ["encanador"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 7, "nome": "Entregador/Leiturista", "area": "operacional", "profissoes": ["encanador"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 8, "nome": "Motorista", "area": "operacional", "profissoes": ["motorista"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 9, "nome": "Padeiro", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 10, "nome": "Tratorista", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental"},
  {"codigo": 11, "nome": "Vigia", "area": "servicos_gerais", "profissoes": ["vigia"], "escolaridade": "fundamental", "vagas": 1, "prova": "fundamental"},
  {"codigo": 12, "nome": "Agente Administrativo", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 13, "nome": "Agente de Apoio Educacional", "area": "educacao", "profissoes": ["apoio_escolar"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 14, "nome": "Agente de Controle de Vetores", "area": "saude_medio", "profissoes": ["endemias"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 15, "nome": "Agente Sanitário", "area": "saude_medio", "profissoes": ["vigilancia_saude"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 16, "nome": "Agente Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 17, "nome": "Almoxarife", "area": "administrativo", "profissoes": ["almoxarife"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 18, "nome": "Atendente de Farmácia", "area": "saude_medio", "profissoes": ["farmacia_tecnico"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 19, "nome": "Auxiliar de Saúde Bucal", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 20, "nome": "Fiscal de Postura Ambiental", "area": "administrativo", "profissoes": ["meio_ambiente"], "escolaridade": "tecnico", "vagas": 1, "prova": "medio"},
  {"codigo": 21, "nome": "Lançador", "area": "administrativo", "profissoes": ["fiscal_tributos", "administrativo"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 22, "nome": "Técnico de Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": null, "prova": "medio"},
  {"codigo": 23, "nome": "Técnico de Enfermagem ESF", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": null, "prova": "medio"},
  {"codigo": 24, "nome": "Agente Comunitário de Saúde – ESF (EAP Central)", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 25, "nome": "Agente Comunitário de Saúde – ESF (Jardim Alvorada)", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 26, "nome": "Agente Comunitário de Saúde – ESF (Vila Hermes)", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 27, "nome": "Agente Comunitário de Saúde – ESF (Vila Cristina)", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": null, "prova": "medio"},
  {"codigo": 28, "nome": "Guarda Municipal Masculino", "area": "social_juridico", "profissoes": ["guarda_municipal"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 29, "nome": "Guarda Municipal Feminino", "area": "social_juridico", "profissoes": ["guarda_municipal"], "escolaridade": "medio", "vagas": 2, "prova": "medio"},
  {"codigo": 30, "nome": "Técnico em Tecnologia da Informação", "area": "administrativo", "profissoes": ["ti"], "escolaridade": "medio", "vagas": 1, "prova": "medio"},
  {"codigo": 31, "nome": "Arquiteto", "area": "administrativo", "profissoes": ["arquitetura"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 32, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 33, "nome": "Cirurgião Dentista", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 34, "nome": "Controlador Interno", "area": "administrativo", "profissoes": ["controle_interno"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 35, "nome": "Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 36, "nome": "Engenheiro Civil", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 37, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 38, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 39, "nome": "Fiscal de Obras e Postura", "area": "administrativo", "profissoes": ["fiscal_obras"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 40, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 41, "nome": "Médico ESF", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 42, "nome": "Médico II", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 43, "nome": "Médico Veterinário", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
  {"codigo": 44, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 45, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 2, "prova": "superior"},
  {"codigo": 46, "nome": "Psicopedagogo", "area": "educacao", "profissoes": ["professor", "gestao_escolar"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 47, "nome": "Treinador Desportivo", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 48, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 49, "nome": "Enfermeiro ESF", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 50, "nome": "Auditor-Fiscal Tributário Municipal", "area": "administrativo", "profissoes": ["fiscal_tributos"], "escolaridade": "superior", "vagas": 1, "prova": "superior"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_BORBOREMA). */
export const COMUNS_DO_CARGO_BORBOREMA: Readonly<Record<number, string>> = {
  "1": "fundamental",
  "2": "fundamental",
  "3": "fundamental",
  "4": "fundamental",
  "5": "fundamental",
  "6": "fundamental",
  "7": "fundamental",
  "8": "fundamental",
  "9": "fundamental",
  "10": "fundamental",
  "11": "fundamental",
  "12": "medio",
  "13": "medio",
  "14": "medio",
  "15": "medio",
  "16": "medio",
  "17": "medio",
  "18": "medio",
  "19": "medio",
  "20": "medio",
  "21": "medio",
  "22": "medio",
  "23": "medio",
  "24": "medio",
  "25": "medio",
  "26": "medio",
  "27": "medio",
  "28": "medio",
  "29": "medio",
  "30": "medio",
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
  "47": "superior",
  "48": "superior",
  "49": "superior",
  "50": "superior"
};
