/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/brochier-rs-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_BROCHIER } from './cargos.js';
import { EDITAL_PUBLICO_BROCHIER } from './editalPublico.js';

export const PACOTE_BROCHIER_2026: PacoteEdital = {
  slug: 'brochier-rs-2026',
  cargos: CARGOS_BROCHIER,
  areaDoCargo: porCodigo(CARGOS_BROCHIER, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_BROCHIER, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'brochier-',
    chave: 'trilha:leis-brochier',
    titulo: 'Leis de Brochier',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Legalle Concursos'],
  edital: EDITAL_PUBLICO_BROCHIER,
};
