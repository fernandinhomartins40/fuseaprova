/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/duartina-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_DUARTINA } from './cargos.js';
import { EDITAL_PUBLICO_DUARTINA } from './editalPublico.js';

export const PACOTE_DUARTINA_2026: PacoteEdital = {
  slug: 'duartina-sp-2026',
  cargos: CARGOS_DUARTINA,
  areaDoCargo: porCodigo(CARGOS_DUARTINA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_DUARTINA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'duartina-',
    chave: 'trilha:leis-duartina',
    titulo: 'Leis de Duartina',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['ESDN'],
  edital: EDITAL_PUBLICO_DUARTINA,
};
