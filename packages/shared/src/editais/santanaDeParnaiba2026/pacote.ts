/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/santana-de-parnaiba-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SANTANA_DE_PARNAIBA } from './cargos.js';
import { EDITAL_PUBLICO_SANTANA_DE_PARNAIBA } from './editalPublico.js';

export const PACOTE_SANTANA_DE_PARNAIBA_2026: PacoteEdital = {
  slug: 'santana-de-parnaiba-sp-2026',
  cargos: CARGOS_SANTANA_DE_PARNAIBA,
  areaDoCargo: porCodigo(CARGOS_SANTANA_DE_PARNAIBA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SANTANA_DE_PARNAIBA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'santana-de-parnaiba-',
    chave: 'trilha:leis-santana-de-parnaiba',
    titulo: 'Leis de Santana de Parnaíba',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Instituto Mais'],
  edital: EDITAL_PUBLICO_SANTANA_DE_PARNAIBA,
};
