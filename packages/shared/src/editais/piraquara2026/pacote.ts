/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/piraquara-pr-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_PIRAQUARA } from './cargos.js';
import { EDITAL_PUBLICO_PIRAQUARA } from './editalPublico.js';

export const PACOTE_PIRAQUARA_2026: PacoteEdital = {
  slug: 'piraquara-pr-2026',
  cargos: CARGOS_PIRAQUARA,
  areaDoCargo: porCodigo(CARGOS_PIRAQUARA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_PIRAQUARA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'piraquara-',
    chave: 'trilha:leis-piraquara',
    titulo: 'Leis de Piraquara',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Instituto Univida'],
  edital: EDITAL_PUBLICO_PIRAQUARA,
};
