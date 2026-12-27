/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/guaraciaba-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_GUARACIABA } from './cargos.js';
import { EDITAL_PUBLICO_GUARACIABA } from './editalPublico.js';

export const PACOTE_GUARACIABA_2026: PacoteEdital = {
  slug: 'guaraciaba-sc-2026',
  cargos: CARGOS_GUARACIABA,
  areaDoCargo: porCodigo(CARGOS_GUARACIABA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_GUARACIABA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'guaraciaba-',
    chave: 'trilha:leis-guaraciaba',
    titulo: 'Leis de Guaraciaba',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['AMEOSC'],
  edital: EDITAL_PUBLICO_GUARACIABA,
};
