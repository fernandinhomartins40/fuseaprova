/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/sorocaba-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SOROCABA } from './cargos.js';
import { EDITAL_PUBLICO_SOROCABA } from './editalPublico.js';

export const PACOTE_SOROCABA_2026: PacoteEdital = {
  slug: 'sorocaba-sp-2026',
  cargos: CARGOS_SOROCABA,
  areaDoCargo: porCodigo(CARGOS_SOROCABA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SOROCABA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'sorocaba-',
    chave: 'trilha:leis-sorocaba',
    titulo: 'Leis de Sorocaba',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FCC'],
  edital: EDITAL_PUBLICO_SOROCABA,
};
