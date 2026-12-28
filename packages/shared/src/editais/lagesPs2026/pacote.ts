/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/lages-sc-2026-ps/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_LAGES_PS } from './cargos.js';
import { EDITAL_PUBLICO_LAGES_PS } from './editalPublico.js';

export const PACOTE_LAGES_PS_2026: PacoteEdital = {
  slug: 'lages-sc-2026-ps',
  cargos: CARGOS_LAGES_PS,
  areaDoCargo: porCodigo(CARGOS_LAGES_PS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_LAGES_PS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'lages-',
    chave: 'trilha:leis-lages',
    titulo: 'Leis de Lages',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IBAM'],
  edital: EDITAL_PUBLICO_LAGES_PS,
};
