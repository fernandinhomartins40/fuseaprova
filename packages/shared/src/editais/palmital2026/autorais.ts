/**
 * D52: questões autorais de Palmital e lei municipal de outras cidades.
 *
 * Uma questão autoral não tem prova de origem, então o foco do cargo (D46, pela profissão da prova)
 * não a alcança. Ela entra na trilha e no simulado pelo ASSUNTO: cada assunto autoral diz os cargos
 * do edital que o estudam. Os assuntos novos ("Leis de Palmital", Professor, comuns fracos) somem da
 * trilha dos outros cargos e enquanto tiverem menos de uma lição de questões publicadas.
 *
 * As questões de lei municipal de outras cidades (Lei Orgânica de Paula Freitas etc.) saem da
 * trilha e do simulado de Palmital, mas continuam no banco. As regras são as do pacote do edital
 * (D53, `../pacote.ts`); aqui ficam só os dados de Palmital.
 */
import type { AssuntoAutoral } from '../pacote.js';

const URBANISTICA = [103, 305, 307];

/** A chave é o `assunto` dos arquivos `dados/autorais/**\/*.json`. */
export const ASSUNTOS_AUTORAIS_PALMITAL: Readonly<Record<string, AssuntoAutoral>> = {
  // Leis de Palmital (unidade própria na área administrativa, onde estão os 4 cargos).
  'palmital-codigo-obras': {
    disciplina: 'especificos',
    slug: 'palmital-codigo-obras',
    nome: 'Código de Obras de Palmital',
    cargos: [103, 305],
  },
  'palmital-posturas': {
    disciplina: 'especificos',
    slug: 'palmital-posturas',
    nome: 'Código de Posturas de Palmital',
    cargos: [108, 305],
  },
  'palmital-zoneamento-parcelamento': {
    disciplina: 'especificos',
    slug: 'palmital-zoneamento-parcelamento',
    nome: 'Zoneamento e parcelamento do solo de Palmital',
    cargos: URBANISTICA,
  },
  'palmital-plano-diretor': {
    disciplina: 'especificos',
    slug: 'palmital-plano-diretor',
    nome: 'Plano Diretor de Palmital',
    cargos: URBANISTICA,
  },
  'palmital-lei-organica': {
    disciplina: 'especificos',
    slug: 'palmital-lei-organica',
    nome: 'Lei Orgânica de Palmital',
    cargos: [305],
  },
  // Conhecimentos Gerais de todos os cargos: "escala municipal".
  'palmital-historia-geografia': {
    disciplina: 'gerais',
    slug: 'palmital-historia-geografia',
    nome: 'Palmital: história, geografia e turismo',
    cargos: 'todos',
  },
  // Professor (201).
  'edu-novo-pne': {
    disciplina: 'especificos',
    slug: 'plano-nacional-de-educacao',
    nome: 'Plano Nacional de Educação (PNE)',
    cargos: [201],
  },
  'edu-referencial-pr': {
    disciplina: 'especificos',
    slug: 'edu-referencial-pr',
    nome: 'Referencial Curricular do Paraná',
    cargos: [201],
  },
  'edu-eca-digital': {
    disciplina: 'especificos',
    slug: 'edu-eca-digital',
    nome: 'ECA Digital (Lei 15.211/2025)',
    cargos: [201],
  },
  'edu-dcn-2013': {
    disciplina: 'especificos',
    slug: 'edu-dcn-2013',
    nome: 'Diretrizes Curriculares Nacionais da Educação Básica (2013)',
    cargos: [201],
  },
  // Comuns fracos.
  'comum-logica-proposicional': {
    disciplina: 'matematica',
    slug: 'raciocinio-logico',
    nome: 'Raciocínio lógico',
    cargos: 'todos',
  },
  'comum-conjuntos': {
    disciplina: 'matematica',
    slug: 'comum-conjuntos',
    nome: 'Conjuntos',
    cargos: 'todos',
  },
  'comum-regencia': {
    disciplina: 'portugues',
    slug: 'regencia',
    nome: 'Regência verbal e nominal',
    cargos: 'todos',
  },
  'comum-concordancia': {
    disciplina: 'portugues',
    slug: 'concordancia-verbal',
    nome: 'Concordância verbal',
    cargos: 'todos',
  },
};
