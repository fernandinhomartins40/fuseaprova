/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/princesa-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_PRINCESA } from './cargos.js';
import { EDITAL_PUBLICO_PRINCESA } from './editalPublico.js';

export const PACOTE_PRINCESA_2026: PacoteEdital = {
  slug: 'princesa-sc-2026',
  cargos: CARGOS_PRINCESA,
  areaDoCargo: porCodigo(CARGOS_PRINCESA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_PRINCESA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'princesa-',
    chave: 'trilha:leis-princesa',
    titulo: 'Leis de Princesa',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['AMEOSC'],
  edital: EDITAL_PUBLICO_PRINCESA,
};
