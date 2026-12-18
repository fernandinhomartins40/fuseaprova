/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/borborema-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_BORBOREMA } from './cargos.js';
import { EDITAL_PUBLICO_BORBOREMA } from './editalPublico.js';

export const PACOTE_BORBOREMA_2026: PacoteEdital = {
  slug: 'borborema-sp-2026',
  cargos: CARGOS_BORBOREMA,
  areaDoCargo: porCodigo(CARGOS_BORBOREMA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_BORBOREMA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'borborema-',
    chave: 'trilha:leis-borborema',
    titulo: 'Leis de Borborema',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['ABCP'],
  edital: EDITAL_PUBLICO_BORBOREMA,
};
