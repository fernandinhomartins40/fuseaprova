/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/sao-jose-dos-pinhais-pr-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SAO_JOSE_DOS_PINHAIS } from './cargos.js';
import { EDITAL_PUBLICO_SAO_JOSE_DOS_PINHAIS } from './editalPublico.js';

export const PACOTE_SAO_JOSE_DOS_PINHAIS_2026: PacoteEdital = {
  slug: 'sao-jose-dos-pinhais-pr-2026',
  cargos: CARGOS_SAO_JOSE_DOS_PINHAIS,
  areaDoCargo: porCodigo(CARGOS_SAO_JOSE_DOS_PINHAIS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SAO_JOSE_DOS_PINHAIS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'sao-jose-dos-pinhais-',
    chave: 'trilha:leis-sao-jose-dos-pinhais',
    titulo: 'Leis de São José dos Pinhais',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Instituto AOCP'],
  edital: EDITAL_PUBLICO_SAO_JOSE_DOS_PINHAIS,
};
