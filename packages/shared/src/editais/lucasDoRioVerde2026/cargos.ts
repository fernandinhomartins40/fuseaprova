/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/lucas-do-rio-verde-mt-2026/edital.json. Não edite à mão. */
import type { CargoDoEdital } from '../montagem.js';

/** Prova de cada grupo de cargos nos 4 blocos do app (questões e pontos por questão). */
export const PROVAS_LUCAS_DO_RIO_VERDE = {
  "fundamental_medio_tecnico": {
    "portugues": {
      "questoes": 10,
      "peso": 0.2
    },
    "gerais": {
      "questoes": 10,
      "peso": 0.2
    },
    "especificos": {
      "questoes": 20,
      "peso": 0.3
    }
  },
  "superior": {
    "portugues": {
      "questoes": 10,
      "peso": 0.25
    },
    "gerais": {
      "questoes": 5,
      "peso": 0.25
    },
    "especificos": {
      "questoes": 25,
      "peso": 0.25
    }
  }
} as const;

export const CARGOS_LUCAS_DO_RIO_VERDE: readonly CargoDoEdital<keyof typeof PROVAS_LUCAS_DO_RIO_VERDE>[] = [
  {"codigo": 201, "nome": "Agente Comunitário de Saúde Macrorregião 1 - PSF III, PSF V, PSF VIII e PSF XI", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": null, "prova": "fundamental_medio_tecnico"},
  {"codigo": 202, "nome": "Agente Comunitário de Saúde Macrorregião 3 - PSF XIII, PSF XV e PSF XVII", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": null, "prova": "fundamental_medio_tecnico"},
  {"codigo": 203, "nome": "Agente Comunitário de Saúde Macrorregião 4 - PSF IX", "area": "saude_medio", "profissoes": ["acs"], "escolaridade": "medio", "vagas": null, "prova": "fundamental_medio_tecnico"},
  {"codigo": 204, "nome": "Agente de Combate às Endemias", "area": "saude_medio", "profissoes": ["endemias"], "escolaridade": "medio", "vagas": null, "prova": "fundamental_medio_tecnico"},
  {"codigo": 101, "nome": "Assistente Social", "area": "social_juridico", "profissoes": ["servico_social"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 205, "nome": "Auxiliar de Saúde Bucal", "area": "saude_medio", "profissoes": ["saude_bucal"], "escolaridade": "medio", "vagas": null, "prova": "fundamental_medio_tecnico"},
  {"codigo": 102, "nome": "Contador", "area": "administrativo", "profissoes": ["contabilidade"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 103, "nome": "Dentista", "area": "saude_superior", "profissoes": ["odontologia"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 104, "nome": "Enfermeiro para Atenção Primária em Saúde", "area": "saude_superior", "profissoes": ["enfermagem"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 105, "nome": "Farmacêutico", "area": "saude_superior", "profissoes": ["farmacia"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 106, "nome": "Fisioterapeuta", "area": "saude_superior", "profissoes": ["fisioterapia"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 107, "nome": "Médico Especialista em Medicina de Família e Comunidade", "area": "saude_superior", "profissoes": ["medicina_especialidade", "medicina"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 108, "nome": "Nutricionista", "area": "saude_superior", "profissoes": ["nutricao"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 301, "nome": "Padeiro", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental_medio_tecnico"},
  {"codigo": 109, "nome": "Professor de Educação Física", "area": "educacao", "profissoes": ["educacao_fisica"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 110, "nome": "Professor de Língua Inglesa", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 111, "nome": "Professor de Pedagogia", "area": "educacao", "profissoes": ["professor"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 112, "nome": "Psicólogo", "area": "saude_superior", "profissoes": ["psicologia"], "escolaridade": "superior", "vagas": null, "prova": "superior"},
  {"codigo": 206, "nome": "Técnico Administrativo Educacional - Área Secretaria", "area": "administrativo", "profissoes": ["administrativo"], "escolaridade": "medio", "vagas": null, "prova": "fundamental_medio_tecnico"},
  {"codigo": 207, "nome": "Técnico de Enfermagem", "area": "saude_medio", "profissoes": ["tecnico_enfermagem"], "escolaridade": "tecnico", "vagas": null, "prova": "fundamental_medio_tecnico"},
  {"codigo": 302, "nome": "Técnico de Infraestrutura Escolar - Área Alimentação", "area": "servicos_gerais", "profissoes": ["merenda"], "escolaridade": "fundamental", "vagas": null, "prova": "fundamental_medio_tecnico"},
];

/** Conteúdo comum de cada cargo (chave em COMUNS_LUCAS_DO_RIO_VERDE). */
export const COMUNS_DO_CARGO_LUCAS_DO_RIO_VERDE: Readonly<Record<number, string>> = {
  "201": "fundamental_medio_tecnico",
  "202": "fundamental_medio_tecnico",
  "203": "fundamental_medio_tecnico",
  "204": "fundamental_medio_tecnico",
  "101": "superior",
  "205": "fundamental_medio_tecnico",
  "102": "superior",
  "103": "superior",
  "104": "superior",
  "105": "superior",
  "106": "superior",
  "107": "superior",
  "108": "superior",
  "301": "fundamental_medio_tecnico",
  "109": "superior",
  "110": "superior",
  "111": "superior",
  "112": "superior",
  "206": "fundamental_medio_tecnico",
  "207": "fundamental_medio_tecnico",
  "302": "fundamental_medio_tecnico"
};
