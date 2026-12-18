/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/divinolandia-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_DIVINOLANDIA } from './cargos.js';
import { EDITAL_PUBLICO_DIVINOLANDIA } from './editalPublico.js';

export const PACOTE_DIVINOLANDIA_2026: PacoteEdital = {
  slug: 'divinolandia-sp-2026',
  cargos: CARGOS_DIVINOLANDIA,
  areaDoCargo: porCodigo(CARGOS_DIVINOLANDIA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_DIVINOLANDIA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'divinolandia-',
    chave: 'trilha:leis-divinolandia',
    titulo: 'Leis de Divinolândia',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['INDEPAC'],
  edital: EDITAL_PUBLICO_DIVINOLANDIA,
};
