/**
 * D90: autorais de Cascavel-PR 2026 (FAFIPA), à mão. No edital, "Legislação Geral" e "Saúde Pública"
 * são blocos próprios: entram na disciplina `gerais`, para o simulado não sortear história nem
 * atualidades no lugar. Todo conteúdo específico começa pela Lei Orgânica do Município, que vai para
 * a unidade "Leis de Cascavel". Arquivos em `dados/autorais/cascavel-pr-2026/`.
 */
import type { AssuntoAutoral, PacoteEdital } from '../pacote.js';

/** Cargos com a prova "superior saúde" (Saúde Pública no lugar de Português). */
export const SAUDE_PUBLICA_CASCAVEL = [1, 5, 8, 14, 15, 16, 17, 18, 19, 20, 27];
/** Mecânico, operadores e pedreiro: a Legislação Geral deles é menor. */
const FUNDAMENTAL = [13, 21, 22, 24];
const MEDIO_E_SUPERIOR = Array.from({ length: 28 }, (_, i) => i + 1).filter(
  (c) => !FUNDAMENTAL.includes(c),
);

const gerais = (slug: string, nome: string, cargos: AssuntoAutoral['cargos']): AssuntoAutoral => ({
  disciplina: 'gerais',
  slug,
  nome,
  cargos,
});

export const ASSUNTOS_AUTORAIS_CASCAVEL: PacoteEdital['assuntosAutorais'] = {
  'cascavel-lei-organica': {
    disciplina: 'especificos',
    slug: 'cascavel-lei-organica',
    nome: 'Lei Orgânica de Cascavel',
    cargos: 'todos',
  },
  // Da biblioteca (D86): em Cascavel, só estes dois conteúdos específicos pedem licitações.
  'bib-adm-licitacoes-14133': {
    disciplina: 'especificos',
    slug: 'bib-adm-licitacoes-14133',
    nome: 'Licitações e contratos (Lei 14.133/2021)',
    cargos: [6, 11],
  },
  'aut-cascavel-estatuto': gerais(
    'aut-cascavel-estatuto',
    'Estatuto dos Servidores de Cascavel (Lei 2.215/1991)',
    'todos',
  ),
  'aut-cascavel-constituicao': gerais(
    'aut-cascavel-constituicao',
    'Constituição Federal: artigos do edital',
    'todos',
  ),
  'aut-cascavel-improbidade': gerais(
    'aut-cascavel-improbidade',
    'Improbidade administrativa (Lei 8.429/1992)',
    'todos',
  ),
  'aut-cascavel-leis-federais': gerais(
    'aut-cascavel-leis-federais',
    'LAI, LGPD, LINDB, ECA e atendimento prioritário',
    MEDIO_E_SUPERIOR,
  ),
  'aut-cascavel-saude-publica': gerais(
    'aut-cascavel-saude-publica',
    'Saúde Pública: ética, humanização e segurança do paciente',
    SAUDE_PUBLICA_CASCAVEL,
  ),
};
