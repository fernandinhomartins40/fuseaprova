/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/itaitinga-ce-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_ITAITINGA } from './cargos.js';
import { EDITAL_PUBLICO_ITAITINGA } from './editalPublico.js';

export const PACOTE_ITAITINGA_2026: PacoteEdital = {
  slug: 'itaitinga-ce-2026',
  cargos: CARGOS_ITAITINGA,
  areaDoCargo: porCodigo(CARGOS_ITAITINGA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_ITAITINGA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'itaitinga-',
    chave: 'trilha:leis-itaitinga',
    titulo: 'Leis de Itaitinga',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IDIB'],
  edital: EDITAL_PUBLICO_ITAITINGA,
};
