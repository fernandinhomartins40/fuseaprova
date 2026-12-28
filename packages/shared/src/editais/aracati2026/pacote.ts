/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/aracati-ce-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_ARACATI } from './cargos.js';
import { EDITAL_PUBLICO_ARACATI } from './editalPublico.js';

export const PACOTE_ARACATI_2026: PacoteEdital = {
  slug: 'aracati-ce-2026',
  cargos: CARGOS_ARACATI,
  areaDoCargo: porCodigo(CARGOS_ARACATI, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_ARACATI, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'aracati-',
    chave: 'trilha:leis-aracati',
    titulo: 'Leis de Aracati',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FCPC'],
  edital: EDITAL_PUBLICO_ARACATI,
};
