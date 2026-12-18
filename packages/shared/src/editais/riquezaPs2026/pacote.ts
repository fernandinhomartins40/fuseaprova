/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/riqueza-sc-2026-ps/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_RIQUEZA_PS } from './cargos.js';
import { EDITAL_PUBLICO_RIQUEZA_PS } from './editalPublico.js';

export const PACOTE_RIQUEZA_PS_2026: PacoteEdital = {
  slug: 'riqueza-sc-2026-ps',
  cargos: CARGOS_RIQUEZA_PS,
  areaDoCargo: porCodigo(CARGOS_RIQUEZA_PS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_RIQUEZA_PS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'riqueza-',
    chave: 'trilha:leis-riqueza',
    titulo: 'Leis de Riqueza',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FAFIPA'],
  edital: EDITAL_PUBLICO_RIQUEZA_PS,
};
