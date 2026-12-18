/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/ima-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_IMA_SC } from './cargos.js';
import { EDITAL_PUBLICO_IMA_SC } from './editalPublico.js';

export const PACOTE_IMA_SC_2026: PacoteEdital = {
  slug: 'ima-sc-2026',
  cargos: CARGOS_IMA_SC,
  areaDoCargo: porCodigo(CARGOS_IMA_SC, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_IMA_SC, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'florianopolis-',
    chave: 'trilha:leis-florianopolis',
    titulo: 'Leis de Florianópolis',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FURB'],
  edital: EDITAL_PUBLICO_IMA_SC,
};
