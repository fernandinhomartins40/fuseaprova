/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/defensoria-df-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_DEFENSORIA_DF } from './cargos.js';
import { EDITAL_PUBLICO_DEFENSORIA_DF } from './editalPublico.js';

export const PACOTE_DEFENSORIA_DF_2026: PacoteEdital = {
  slug: 'defensoria-df-2026',
  cargos: CARGOS_DEFENSORIA_DF,
  areaDoCargo: porCodigo(CARGOS_DEFENSORIA_DF, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_DEFENSORIA_DF, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'brasilia-',
    chave: 'trilha:leis-brasilia',
    titulo: 'Leis de Brasília',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Access'],
  edital: EDITAL_PUBLICO_DEFENSORIA_DF,
};
