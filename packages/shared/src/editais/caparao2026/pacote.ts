/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/caparao-mg-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CAPARAO } from './cargos.js';
import { EDITAL_PUBLICO_CAPARAO } from './editalPublico.js';

export const PACOTE_CAPARAO_2026: PacoteEdital = {
  slug: 'caparao-mg-2026',
  cargos: CARGOS_CAPARAO,
  areaDoCargo: porCodigo(CARGOS_CAPARAO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CAPARAO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'caparao-',
    chave: 'trilha:leis-caparao',
    titulo: 'Leis de Caparaó',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IBGP'],
  edital: EDITAL_PUBLICO_CAPARAO,
};
