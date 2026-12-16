/**
 * Belmonte-SC 2026 (AMEOSC): o Concurso Público 009/2026 e o Processo Seletivo 010/2026, da mesma
 * banca e com prova no mesmo dia (17/01/2027), num concurso só do app. Fontes: Quadros I a III do item
 * 2 e quadros do item 9 de cada edital, em dados/editais/belmonte-2026/. O edital não numera os
 * cargos: os códigos são daqui (1xx concurso, 2xx processo seletivo).
 */
import type { CargoDoEdital } from '../montagem.js';

/** Modalidades da prova: 4 alternativas, sem Matemática. O resto da nota é prova prática ou títulos. */
export const PROVAS_BELMONTE = {
  concurso: {
    portugues: { questoes: 10, peso: 0.2 },
    gerais: { questoes: 5, peso: 0.2 },
    especificos: { questoes: 20, peso: 0.35 },
  },
  operador: {
    portugues: { questoes: 10, peso: 0.07 },
    gerais: { questoes: 5, peso: 0.06 },
    especificos: { questoes: 20, peso: 0.1 },
  },
  professor: {
    portugues: { questoes: 10, peso: 0.2 },
    gerais: { questoes: 5, peso: 0.2 },
    especificos: { questoes: 20, peso: 0.25 },
  },
  seletivo: {
    portugues: { questoes: 3, peso: 0.5 },
    gerais: { questoes: 3, peso: 0.5 },
    especificos: { questoes: 14, peso: 0.5 },
  },
} as const;

export const CARGOS_BELMONTE: readonly CargoDoEdital<keyof typeof PROVAS_BELMONTE>[] = [
  { codigo: 101, nome: 'Enfermeiro', area: 'saude_superior', profissoes: ['enfermagem'], escolaridade: 'superior', vagas: null, prova: 'concurso' },
  { codigo: 102, nome: 'Professor de Educação Física', area: 'educacao', profissoes: ['educacao_fisica'], escolaridade: 'superior', vagas: null, prova: 'professor' },
  { codigo: 103, nome: 'Profissional de Apoio', area: 'educacao', profissoes: ['apoio_escolar'], escolaridade: 'medio', vagas: 2, prova: 'concurso' },
  { codigo: 104, nome: 'Técnico em Enfermagem', area: 'saude_medio', profissoes: ['tecnico_enfermagem'], escolaridade: 'tecnico', vagas: null, prova: 'concurso' },
  { codigo: 105, nome: 'Auxiliar Administrativo', area: 'administrativo', profissoes: ['administrativo'], escolaridade: 'fundamental', vagas: null, prova: 'concurso' },
  { codigo: 106, nome: 'Operador de Equipamentos Rodoviários', area: 'operacional', profissoes: ['operador_maquinas'], escolaridade: 'fundamental', vagas: null, prova: 'operador' },
  { codigo: 201, nome: 'Fisioterapeuta (Processo Seletivo)', area: 'saude_superior', profissoes: ['fisioterapia'], escolaridade: 'superior', vagas: null, prova: 'seletivo' },
  { codigo: 202, nome: 'Agente Comunitário de Saúde (Processo Seletivo)', area: 'saude_medio', profissoes: ['acs'], escolaridade: 'medio', vagas: 1, prova: 'seletivo' },
];
