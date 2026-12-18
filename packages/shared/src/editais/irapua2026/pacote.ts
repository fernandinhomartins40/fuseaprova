/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/irapua-sp-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_IRAPUA } from './cargos.js';
import { EDITAL_PUBLICO_IRAPUA } from './editalPublico.js';
import { ASSUNTOS_AUTORAIS_IRAPUA } from './autorais.js';
import { TEMAS_DO_EDITAL_IRAPUA } from './temas.js';

export const PACOTE_IRAPUA_2026: PacoteEdital = {
  slug: 'irapua-sp-2026',
  cargos: CARGOS_IRAPUA,
  areaDoCargo: porCodigo(CARGOS_IRAPUA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_IRAPUA, 'profissoes'),
  assuntosAutorais: ASSUNTOS_AUTORAIS_IRAPUA,
  unidadeLeisLocais: {
    prefixo: 'irapua-',
    chave: 'trilha:leis-irapua',
    titulo: 'Leis de Irapuã',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: TEMAS_DO_EDITAL_IRAPUA,
  bancasDoConcurso: ['INDEPAC'],
  edital: EDITAL_PUBLICO_IRAPUA,
};
