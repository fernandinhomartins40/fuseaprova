/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/chapeco-sc-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_CHAPECO = {
  "demais": {
    "portugues": {
      "questoes": 6,
      "peso": 0.1
    },
    "matematica": {
      "questoes": 6,
      "peso": 0.1
    },
    "gerais": {
      "questoes": 18,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.26
    }
  },
  "fundamental": {
    "portugues": {
      "questoes": 6,
      "peso": 0.1
    },
    "matematica": {
      "questoes": 6,
      "peso": 0.1
    },
    "gerais": {
      "questoes": 12,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 16,
      "peso": 0.4
    }
  }
} as const;

export const CARGOS_CHAPECO: readonly CargoDoEdital<keyof typeof PROVAS_CHAPECO>[] = [
  {"codigo": 101, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": 3, "prova": "demais"},
  {"codigo": 201, "nome": "Atendente de Consultório Dentário", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "medio", "vagas": 1, "prova": "demais"},
  {"codigo": 102, "nome": "Cirurgião Dentista", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": 31, "prova": "demais"},
  {"codigo": 103, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": 1, "prova": "demais"},
  {"codigo": 202, "nome": "Cuidador Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": null, "prova": "demais"},
  {"codigo": 104, "nome": "Enfermeiro", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": 5, "prova": "demais"},
  {"codigo": 105, "nome": "Engenheiro de Segurança do Trabalho", "area": "administrativo", "profissoes": ["engenharia_civil"], "escolaridade": "superior", "vagas": 1, "prova": "demais"},
  {"codigo": 106, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": 2, "prova": "demais"},
  {"codigo": 107, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": 2, "prova": "demais"},
  {"codigo": 108, "nome": "Fonoaudiólogo", "area": "saude_superior", "profissoes": ["fonoaudiologia"], "escolaridade": "superior", "vagas": 2, "prova": "demais"},
  {"codigo": 109, "nome": "Médico Cardiologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 110, "nome": "Médico Cirurgião Vascular", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 111, "nome": "Médico Clínico Geral", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 112, "nome": "Médico Dermatologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 113, "nome": "Médico do Trabalho", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 114, "nome": "Médico Endocrinologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 115, "nome": "Médico Endocrinologista Pediátrico", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 116, "nome": "Médico ESF", "area": "saude_superior", "profissoes": ["medicina"], "escolaridade": "superior", "vagas": 5, "prova": "demais"},
  {"codigo": 117, "nome": "Médico Gastroenterologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": 2, "prova": "demais"},
  {"codigo": 118, "nome": "Médico Ginecologista", "area": "saude_superior", "profissoes": ["ginecologia", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 119, "nome": "Médico Infectologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 120, "nome": "Médico Neurologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 121, "nome": "Médico Neuropediatra", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 122, "nome": "Médico Ortopedista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 123, "nome": "Médico Otorrinolaringologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 124, "nome": "Médico Pediatra", "area": "saude_superior", "profissoes": ["pediatria", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 125, "nome": "Médico Pneumologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 126, "nome": "Médico Pneumologista Infantil", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 127, "nome": "Médico Proctologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 128, "nome": "Médico Psiquiatra", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 129, "nome": "Médico Reumatologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 130, "nome": "Médico Urologista", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "demais"},
  {"codigo": 131, "nome": "Médico Veterinário", "area": "saude_superior", "profissoes": ["veterinaria"], "escolaridade": "superior", "vagas": 3, "prova": "demais"},
  {"codigo": 203, "nome": "Monitor Social", "area": "social_juridico", "profissoes": ["educador_social"], "escolaridade": "medio", "vagas": 5, "prova": "demais"},
  {"codigo": 132, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": 1, "prova": "demais"},
  {"codigo": 301, "nome": "Operador de Máquinas", "area": "operacional", "profissoes": ["operador_maquinas"], "escolaridade": "fundamental", "vagas": 10, "prova": "fundamental"},
  {"codigo": 133, "nome": "Procurador Municipal", "area": "social_juridico", "profissoes": ["direito"], "escolaridade": "superior", "vagas": 1, "prova": "demais"},
  {"codigo": 134, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": 2, "prova": "demais"},
  {"codigo": 204, "nome": "Técnico em Administração", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": 6, "prova": "demais"},
  {"codigo": 205, "nome": "Técnico em Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": 5, "prova": "demais"},
  {"codigo": 135, "nome": "Terapeuta Ocupacional", "area": "saude_superior", "profissoes": ["terapia_ocupacional"], "escolaridade": "superior", "vagas": 3, "prova": "demais"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_CHAPECO). */
export const COMUNS_DO_CARGO_CHAPECO: Readonly<Record<number, string>> = {
  "101": "demais",
  "201": "demais",
  "102": "demais",
  "103": "demais",
  "202": "demais",
  "104": "demais",
  "105": "demais",
  "106": "demais",
  "107": "demais",
  "108": "demais",
  "109": "demais",
  "110": "demais",
  "111": "demais",
  "112": "demais",
  "113": "demais",
  "114": "demais",
  "115": "demais",
  "116": "demais",
  "117": "demais",
  "118": "demais",
  "119": "demais",
  "120": "demais",
  "121": "demais",
  "122": "demais",
  "123": "demais",
  "124": "demais",
  "125": "demais",
  "126": "demais",
  "127": "demais",
  "128": "demais",
  "129": "demais",
  "130": "demais",
  "131": "demais",
  "203": "demais",
  "132": "demais",
  "301": "fundamental",
  "133": "demais",
  "134": "demais",
  "204": "demais",
  "205": "demais",
  "135": "demais"
};
