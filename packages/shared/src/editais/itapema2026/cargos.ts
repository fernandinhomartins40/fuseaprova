/**
 * D53: os cargos do Concurso Público de Itapema-SC, Edital 011/2026 (FURB), com as Erratas 01 e 02.
 * Fonte: Anexo I do edital e a Errata 01 (Arquiteto e Engenheiro Civil), em dados/editais/itapema-2026/.
 * O Agente Comunitário de Saúde tem um código só (9010) para as 5 UBS: a UBS é o local, não o cargo.
 */
import type { AreaCargo, SlugDisciplina } from '../../dominio.js';
import type { Profissao } from '../../profissoes.js';

export type NivelItapema = 'fundamental' | 'medio' | 'superior';

export interface CargoItapema {
  codigo: number;
  nome: string;
  nivel: NivelItapema;
  /** Vagas imediatas (todas têm também cadastro de reserva). */
  vagas: number;
}

export const CARGOS_ITAPEMA: readonly CargoItapema[] = [
  { codigo: 1222, nome: 'Agente de Preparação de Alimentos', nivel: 'fundamental', vagas: 5 },
  { codigo: 1141, nome: 'Motorista Ônibus', nivel: 'fundamental', vagas: 1 },
  { codigo: 1162, nome: 'Agente Administrativo', nivel: 'medio', vagas: 10 },
  { codigo: 9010, nome: 'Agente Comunitário de Saúde', nivel: 'medio', vagas: 19 },
  { codigo: 9011, nome: 'Agente de Combate de Endemias', nivel: 'medio', vagas: 10 },
  { codigo: 1195, nome: 'Auxiliar de Consultório Odontológico', nivel: 'medio', vagas: 2 },
  { codigo: 1202, nome: 'Auxiliar de Sala', nivel: 'medio', vagas: 5 },
  { codigo: 1219, nome: 'Técnico em Proteção e Defesa Civil', nivel: 'medio', vagas: 1 },
  { codigo: 1206, nome: 'Técnico em Saúde Bucal', nivel: 'medio', vagas: 1 },
  { codigo: 9037, nome: 'Advogado - CREAS/SUAS', nivel: 'superior', vagas: 1 },
  { codigo: 1153, nome: 'Arquiteto', nivel: 'superior', vagas: 1 },
  { codigo: 1026, nome: 'Contador', nivel: 'superior', vagas: 1 },
  { codigo: 1156, nome: 'Engenheiro Civil', nivel: 'superior', vagas: 1 },
  { codigo: 1184, nome: 'Fiscal de Vigilância Sanitária', nivel: 'superior', vagas: 1 },
  { codigo: 1157, nome: 'Fisioterapeuta', nivel: 'superior', vagas: 5 },
  { codigo: 1231, nome: 'Médico Endocrinologista', nivel: 'superior', vagas: 2 },
  { codigo: 1234, nome: 'Médico Neurologista', nivel: 'superior', vagas: 1 },
  { codigo: 1235, nome: 'Médico Neuropediatra', nivel: 'superior', vagas: 1 },
  { codigo: 1239, nome: 'Médico Psiquiatra', nivel: 'superior', vagas: 1 },
  { codigo: 1240, nome: 'Médico Reumatologista', nivel: 'superior', vagas: 1 },
  { codigo: 1196, nome: 'Professor 6ª/9ª Ciências', nivel: 'superior', vagas: 1 },
  { codigo: 1146, nome: 'Professor Educação Física L/P', nivel: 'superior', vagas: 1 },
  { codigo: 1198, nome: 'Professor Espanhol 6ª/9ª', nivel: 'superior', vagas: 1 },
  { codigo: 9021, nome: 'Professor Intérprete de Libras', nivel: 'superior', vagas: 1 },
  { codigo: 1160, nome: 'Técnico em Turismo e Hotelaria', nivel: 'superior', vagas: 1 },
  { codigo: 1194, nome: 'Terapeuta Ocupacional', nivel: 'superior', vagas: 1 },
  // Errata 02: 1 vaga e cadastro de reserva.
  { codigo: 1161, nome: 'Veterinário', nivel: 'superior', vagas: 1 },
];

/**
 * Item 7 do edital: questões e valor de cada uma, por nível (5 alternativas; nota mínima 5,00 de 10).
 * Informática Básica (médio e superior) entra no bloco `gerais`, junto com Conhecimentos Gerais.
 */
export const PROVA_POR_NIVEL_ITAPEMA: Readonly<
  Record<NivelItapema, Readonly<Record<SlugDisciplina, { questoes: number; peso: number }>>>
> = {
  fundamental: {
    portugues: { questoes: 7, peso: 0.4 },
    matematica: { questoes: 5, peso: 0.4 },
    gerais: { questoes: 5, peso: 0.4 },
    especificos: { questoes: 8, peso: 0.4 },
  },
  medio: {
    portugues: { questoes: 5, peso: 0.3 },
    matematica: { questoes: 5, peso: 0.3 },
    gerais: { questoes: 10, peso: 0.2 },
    especificos: { questoes: 10, peso: 0.5 },
  },
  superior: {
    portugues: { questoes: 10, peso: 0.2 },
    matematica: { questoes: 5, peso: 0.2 },
    gerais: { questoes: 10, peso: 0.1 },
    especificos: { questoes: 15, peso: 0.4 },
  },
};

const ESPECIALISTA: readonly Profissao[] = ['medicina_especialidade', 'medicina'];
const PROFESSOR: readonly Profissao[] = ['professor'];

/** Área de cada cargo no app, pelo conteúdo que já existe em cada área (como em Palmital). */
export const AREA_DO_CARGO_ITAPEMA: Readonly<Record<number, AreaCargo>> = {
  1222: 'servicos_gerais',
  1141: 'operacional',
  1162: 'administrativo',
  9010: 'saude_medio',
  9011: 'saude_medio',
  1195: 'saude_medio',
  1202: 'educacao',
  1219: 'administrativo', // defesa civil: gestão de riscos, meio ambiente e legislação
  1206: 'saude_medio',
  9037: 'social_juridico',
  1153: 'administrativo',
  1026: 'administrativo',
  1156: 'administrativo',
  1184: 'saude_superior',
  1157: 'saude_superior',
  1231: 'saude_superior',
  1234: 'saude_superior',
  1235: 'saude_superior',
  1239: 'saude_superior',
  1240: 'saude_superior',
  1196: 'educacao',
  1146: 'educacao',
  1198: 'educacao',
  9021: 'educacao',
  1160: 'administrativo',
  1194: 'saude_superior',
  1161: 'saude_superior',
};

/** D46: profissões cujas provas alimentam o foco de cada cargo. */
export const PROFISSOES_DO_CARGO_ITAPEMA: Readonly<Record<number, readonly Profissao[]>> = {
  1222: ['servicos_gerais'],
  1141: ['motorista'],
  1162: ['administrativo'],
  9010: ['acs'],
  9011: ['endemias'],
  1195: ['saude_bucal'],
  1202: PROFESSOR, // creche e educação especial
  1219: ['meio_ambiente', 'administrativo'],
  1206: ['saude_bucal'],
  9037: ['servico_social'], // SUAS e CREAS; o direito vem da área social e jurídica
  1153: ['arquitetura'],
  1026: ['contabilidade', 'controle_interno'],
  1156: ['fiscal_obras', 'arquitetura'],
  1184: ['vigilancia_saude', 'saneamento'],
  1157: ['fisioterapia'],
  1231: ESPECIALISTA,
  1234: ESPECIALISTA,
  1235: ['pediatria', 'medicina'],
  1239: ESPECIALISTA,
  1240: ESPECIALISTA,
  1196: PROFESSOR,
  1146: PROFESSOR,
  1198: PROFESSOR,
  9021: PROFESSOR,
  1160: ['administracao'],
  1194: ['fisioterapia'],
  1161: ['veterinaria'],
};
