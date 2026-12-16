/**
 * Vargem-SC, Concurso Público 001/2026 (FEPESE), com as Retificações 01 e 02. Fontes: item 4 (quadros de
 * cargos) e Tabelas 11.3 a 11.5 (prova), em dados/editais/vargem-2026/. O edital não numera os cargos:
 * os códigos são daqui (1xx superior, 2xx médio e técnico, 3xx fundamental e alfabetizado).
 */
import type { CargoDoEdital } from '../montagem.js';

/**
 * Prova de 10 pontos com 5 alternativas. O app tem 4 blocos: Legislação Municipal vai com Conhecimentos
 * Gerais, e Higiene e Segurança no Trabalho (fundamental) vai com os Específicos, onde estão esses temas.
 */
export const PROVAS_VARGEM = {
  superior: {
    portugues: { questoes: 5, peso: 0.25 },
    matematica: { questoes: 5, peso: 0.25 },
    gerais: { questoes: 10, peso: 0.25 },
    especificos: { questoes: 20, peso: 0.25 },
  },
  medio: {
    portugues: { questoes: 5, peso: 0.35 },
    gerais: { questoes: 10, peso: 0.3 },
    especificos: { questoes: 15, peso: 0.35 },
  },
  fundamental: {
    portugues: { questoes: 5, peso: 0.5 },
    especificos: { questoes: 15, peso: 0.5 },
  },
} as const;

export const CARGOS_VARGEM: readonly CargoDoEdital<keyof typeof PROVAS_VARGEM>[] = [
  { codigo: 101, nome: 'Administrador Escolar', area: 'educacao', profissoes: ['gestao_escolar', 'administracao'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 102, nome: 'Nutricionista Educação', area: 'saude_superior', profissoes: ['nutricao'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 103, nome: 'Orientador Educacional', area: 'educacao', profissoes: ['gestao_escolar', 'administracao'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 104, nome: 'Professor Nível II', area: 'educacao', profissoes: ['professor'], escolaridade: 'superior', vagas: 7, prova: 'superior' },
  { codigo: 105, nome: 'Psicóloga Educação', area: 'saude_superior', profissoes: ['psicologia'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 106, nome: 'Analista Financeiro', area: 'administrativo', profissoes: ['contabilidade'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 107, nome: 'Assistente Social', area: 'social_juridico', profissoes: ['servico_social'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 108, nome: 'Contador', area: 'administrativo', profissoes: ['contabilidade'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 109, nome: 'Educador Físico', area: 'educacao', profissoes: ['educacao_fisica'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 110, nome: 'Enfermeiro', area: 'saude_superior', profissoes: ['enfermagem'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 111, nome: 'Engenheiro Civil', area: 'administrativo', profissoes: ['engenharia_civil'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 112, nome: 'Farmacêutico/Bioquímico', area: 'saude_superior', profissoes: ['farmacia'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 113, nome: 'Fisioterapeuta', area: 'saude_superior', profissoes: ['fisioterapia'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 114, nome: 'Fonoaudiólogo', area: 'saude_superior', profissoes: ['fonoaudiologia'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 115, nome: 'Médico', area: 'saude_superior', profissoes: ['medicina', 'medicina_especialidade'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 116, nome: 'Médico Veterinário', area: 'saude_superior', profissoes: ['veterinaria'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 117, nome: 'Nutricionista Saúde', area: 'saude_superior', profissoes: ['nutricao'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 118, nome: 'Procurador', area: 'social_juridico', profissoes: ['direito'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 119, nome: 'Psicóloga Assistência Social', area: 'saude_superior', profissoes: ['psicologia'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 120, nome: 'Fiscal de Obras e Posturas', area: 'administrativo', profissoes: ['fiscal_obras', 'engenharia_civil'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 121, nome: 'Gestor de Recursos Humanos', area: 'administrativo', profissoes: ['administracao'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 122, nome: 'Técnico Administrativo', area: 'administrativo', profissoes: ['administrativo'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 123, nome: 'Técnico Financeiro', area: 'administrativo', profissoes: ['contabilidade'], escolaridade: 'superior', vagas: 1, prova: 'superior' },
  { codigo: 201, nome: 'Agente de Combate às Endemias', area: 'saude_medio', profissoes: ['endemias'], escolaridade: 'medio', vagas: 1, prova: 'medio' },
  { codigo: 202, nome: 'Agente Sanitarista', area: 'saude_medio', profissoes: ['vigilancia_saude'], escolaridade: 'medio', vagas: null, prova: 'medio' },
  { codigo: 203, nome: 'Almoxarife', area: 'administrativo', profissoes: ['almoxarife', 'administrativo'], escolaridade: 'medio', vagas: 1, prova: 'medio' },
  { codigo: 204, nome: 'Auxiliar de Saúde Bucal', area: 'saude_medio', profissoes: ['saude_bucal'], escolaridade: 'medio', vagas: 2, prova: 'medio' },
  { codigo: 205, nome: 'Entrevistador', area: 'social_juridico', profissoes: ['educador_social', 'servico_social'], escolaridade: 'medio', vagas: 1, prova: 'medio' },
  { codigo: 206, nome: 'Recepcionista', area: 'administrativo', profissoes: ['administrativo'], escolaridade: 'medio', vagas: 1, prova: 'medio' },
  { codigo: 207, nome: 'Técnico de Enfermagem', area: 'saude_medio', profissoes: ['tecnico_enfermagem'], escolaridade: 'tecnico', vagas: 1, prova: 'medio' },
  { codigo: 208, nome: 'Técnico em Eletricidade', area: 'operacional', profissoes: ['eletricista'], escolaridade: 'tecnico', vagas: 1, prova: 'medio' },
  { codigo: 301, nome: 'Encanador/Leiturista', area: 'operacional', profissoes: ['encanador'], escolaridade: 'fundamental', vagas: 1, prova: 'fundamental' },
  { codigo: 302, nome: 'Monitor de Transporte Escolar', area: 'educacao', profissoes: ['apoio_escolar'], escolaridade: 'fundamental', vagas: 3, prova: 'fundamental' },
  { codigo: 303, nome: 'Pedreiro/Carpinteiro', area: 'operacional', profissoes: ['pedreiro'], escolaridade: 'fundamental', vagas: 1, prova: 'fundamental' },
  { codigo: 304, nome: 'Vigilante', area: 'servicos_gerais', profissoes: ['vigia'], escolaridade: 'fundamental', vagas: 1, prova: 'fundamental' },
  { codigo: 305, nome: 'Zelador', area: 'servicos_gerais', profissoes: ['servicos_gerais'], escolaridade: 'fundamental', vagas: 2, prova: 'fundamental' },
  { codigo: 306, nome: 'Auxiliar de Serviços Gerais', area: 'servicos_gerais', profissoes: ['servicos_gerais'], escolaridade: 'fundamental', vagas: 3, prova: 'fundamental' },
  { codigo: 307, nome: 'Mecânico', area: 'operacional', profissoes: ['mecanico'], escolaridade: 'fundamental', vagas: 1, prova: 'fundamental' },
  { codigo: 308, nome: 'Motorista (Categoria D)', area: 'operacional', profissoes: ['motorista'], escolaridade: 'fundamental', vagas: 4, prova: 'fundamental' },
  { codigo: 309, nome: 'Motorista (Categoria B)', area: 'operacional', profissoes: ['motorista'], escolaridade: 'fundamental', vagas: 2, prova: 'fundamental' },
  { codigo: 310, nome: 'Operador de Máquinas', area: 'operacional', profissoes: ['operador_maquinas'], escolaridade: 'fundamental', vagas: 6, prova: 'fundamental' },
  { codigo: 311, nome: 'Operador de Trator Agrícola', area: 'operacional', profissoes: ['operador_maquinas'], escolaridade: 'fundamental', vagas: 1, prova: 'fundamental' },
];
