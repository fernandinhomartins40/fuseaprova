/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/camara-aguas-frias-sc-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CAMARA_AGUAS_FRIAS } from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_AGUAS_FRIAS } from './editalPublico.js';

export const PACOTE_CAMARA_AGUAS_FRIAS_2026: PacoteEdital = {
  slug: 'camara-aguas-frias-sc-2026',
  cargos: CARGOS_CAMARA_AGUAS_FRIAS,
  areaDoCargo: porCodigo(CARGOS_CAMARA_AGUAS_FRIAS, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CAMARA_AGUAS_FRIAS, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'aguas-frias-',
    chave: 'trilha:leis-aguas-frias',
    titulo: 'Leis de Águas Frias',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FAFIPA'],
  edital: EDITAL_PUBLICO_CAMARA_AGUAS_FRIAS,
};
