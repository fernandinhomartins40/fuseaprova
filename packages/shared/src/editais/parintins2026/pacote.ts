/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/parintins-am-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_PARINTINS } from './cargos.js';
import { EDITAL_PUBLICO_PARINTINS } from './editalPublico.js';

export const PACOTE_PARINTINS_2026: PacoteEdital = {
  slug: 'parintins-am-2026',
  cargos: CARGOS_PARINTINS,
  areaDoCargo: porCodigo(CARGOS_PARINTINS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_PARINTINS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'parintins-',
    chave: 'trilha:leis-parintins',
    titulo: 'Leis de Parintins',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FGV'],
  edital: EDITAL_PUBLICO_PARINTINS,
};
