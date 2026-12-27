/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/gloria-do-goita-pe-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_GLORIA_DO_GOITA } from './cargos.js';
import { EDITAL_PUBLICO_GLORIA_DO_GOITA } from './editalPublico.js';

export const PACOTE_GLORIA_DO_GOITA_2026: PacoteEdital = {
  slug: 'gloria-do-goita-pe-2026',
  cargos: CARGOS_GLORIA_DO_GOITA,
  areaDoCargo: porCodigo(CARGOS_GLORIA_DO_GOITA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_GLORIA_DO_GOITA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'gloria-do-goita-',
    chave: 'trilha:leis-gloria-do-goita',
    titulo: 'Leis de Glória do Goitá',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Igeduc'],
  edital: EDITAL_PUBLICO_GLORIA_DO_GOITA,
};
