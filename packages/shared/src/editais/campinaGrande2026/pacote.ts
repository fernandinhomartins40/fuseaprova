/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/campina-grande-pb-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CAMPINA_GRANDE } from './cargos.js';
import { EDITAL_PUBLICO_CAMPINA_GRANDE } from './editalPublico.js';

export const PACOTE_CAMPINA_GRANDE_2026: PacoteEdital = {
  slug: 'campina-grande-pb-2026',
  cargos: CARGOS_CAMPINA_GRANDE,
  areaDoCargo: porCodigo(CARGOS_CAMPINA_GRANDE, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CAMPINA_GRANDE, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'campina-grande-',
    chave: 'trilha:leis-campina-grande',
    titulo: 'Leis de Campina Grande',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Idecan'],
  edital: EDITAL_PUBLICO_CAMPINA_GRANDE,
};
