/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/jaquirana-rs-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_JAQUIRANA } from './cargos.js';
import { EDITAL_PUBLICO_JAQUIRANA } from './editalPublico.js';

export const PACOTE_JAQUIRANA_2026: PacoteEdital = {
  slug: 'jaquirana-rs-2026',
  cargos: CARGOS_JAQUIRANA,
  areaDoCargo: porCodigo(CARGOS_JAQUIRANA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_JAQUIRANA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'jaquirana-',
    chave: 'trilha:leis-jaquirana',
    titulo: 'Leis de Jaquirana',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Legalle'],
  edital: EDITAL_PUBLICO_JAQUIRANA,
};
