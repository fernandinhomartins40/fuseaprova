/** D53: o pacote de dados do concurso de Itapema-SC 2026 (FURB). Roteiro: docs/NOVO-CONCURSO.md. */
import type { PacoteEdital } from '../pacote.js';
import { AREA_DO_CARGO_ITAPEMA, CARGOS_ITAPEMA, PROFISSOES_DO_CARGO_ITAPEMA } from './cargos.js';

export const PACOTE_ITAPEMA_2026: PacoteEdital = {
  slug: 'itapema-sc-2026',
  cargos: CARGOS_ITAPEMA,
  areaDoCargo: AREA_DO_CARGO_ITAPEMA,
  profissoesDoCargo: PROFISSOES_DO_CARGO_ITAPEMA,
  // As autorais da Lei Orgânica (Lei 517/1990) entram aqui com a chave `itapema-<tema>`.
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'itapema-',
    chave: 'trilha:leis-itapema',
    titulo: 'Leis de Itapema',
    area: 'administrativo',
    ordem: 19,
  },
  // D54: os temas por cargo entram depois do levantamento dos slugs na produção.
  temasDoEdital: {},
  // D58: a FURB é a banca. A FAU entra até as provas da FURB serem publicadas (Português,
  // Raciocínio Lógico, Informática e os específicos que hoje só existem nas provas da FAU).
  bancasDoConcurso: ['FURB', 'FAU-Unicentro'],
};
