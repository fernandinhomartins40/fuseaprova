/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/mesopolis-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_MESOPOLIS } from './cargos.js';
import { EDITAL_PUBLICO_MESOPOLIS } from './editalPublico.js';

export const PACOTE_MESOPOLIS_2026: PacoteEdital = {
  slug: 'mesopolis-sp-2026',
  cargos: CARGOS_MESOPOLIS,
  areaDoCargo: porCodigo(CARGOS_MESOPOLIS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_MESOPOLIS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'mesopolis-',
    chave: 'trilha:leis-mesopolis',
    titulo: 'Leis de Mesópolis',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Gama'],
  edital: EDITAL_PUBLICO_MESOPOLIS,
};
