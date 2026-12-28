/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/osasco-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_OSASCO } from './cargos.js';
import { EDITAL_PUBLICO_OSASCO } from './editalPublico.js';

export const PACOTE_OSASCO_2026: PacoteEdital = {
  slug: 'osasco-sp-2026',
  cargos: CARGOS_OSASCO,
  areaDoCargo: porCodigo(CARGOS_OSASCO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_OSASCO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'osasco-',
    chave: 'trilha:leis-osasco',
    titulo: 'Leis de Osasco',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Vunesp'],
  edital: EDITAL_PUBLICO_OSASCO,
};
