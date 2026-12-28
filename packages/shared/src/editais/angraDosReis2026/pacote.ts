/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/angra-dos-reis-rj-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_ANGRA_DOS_REIS } from './cargos.js';
import { EDITAL_PUBLICO_ANGRA_DOS_REIS } from './editalPublico.js';

export const PACOTE_ANGRA_DOS_REIS_2026: PacoteEdital = {
  slug: 'angra-dos-reis-rj-2026',
  cargos: CARGOS_ANGRA_DOS_REIS,
  areaDoCargo: porCodigo(CARGOS_ANGRA_DOS_REIS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_ANGRA_DOS_REIS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'angra-dos-reis-',
    chave: 'trilha:leis-angra-dos-reis',
    titulo: 'Leis de Angra dos Reis',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['IDIB'],
  edital: EDITAL_PUBLICO_ANGRA_DOS_REIS,
};
