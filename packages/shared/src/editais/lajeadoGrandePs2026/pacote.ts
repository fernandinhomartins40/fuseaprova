/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/lajeado-grande-sc-2026-ps/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_LAJEADO_GRANDE_PS } from './cargos.js';
import { EDITAL_PUBLICO_LAJEADO_GRANDE_PS } from './editalPublico.js';

export const PACOTE_LAJEADO_GRANDE_PS_2026: PacoteEdital = {
  slug: 'lajeado-grande-sc-2026-ps',
  cargos: CARGOS_LAJEADO_GRANDE_PS,
  areaDoCargo: porCodigo(CARGOS_LAJEADO_GRANDE_PS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_LAJEADO_GRANDE_PS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'lajeado-grande-',
    chave: 'trilha:leis-lajeado-grande',
    titulo: 'Leis de Lajeado Grande',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FAFIPA'],
  edital: EDITAL_PUBLICO_LAJEADO_GRANDE_PS,
};
