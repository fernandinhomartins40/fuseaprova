/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/camara-cachoeiro-de-itapemirim-es-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CAMARA_CACHOEIRO } from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_CACHOEIRO } from './editalPublico.js';

export const PACOTE_CAMARA_CACHOEIRO_2026: PacoteEdital = {
  slug: 'camara-cachoeiro-de-itapemirim-es-2026',
  cargos: CARGOS_CAMARA_CACHOEIRO,
  areaDoCargo: porCodigo(CARGOS_CAMARA_CACHOEIRO, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CAMARA_CACHOEIRO, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'cachoeiro-de-itapemirim-',
    chave: 'trilha:leis-cachoeiro-de-itapemirim',
    titulo: 'Leis de Cachoeiro de Itapemirim',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Access'],
  edital: EDITAL_PUBLICO_CAMARA_CACHOEIRO,
};
