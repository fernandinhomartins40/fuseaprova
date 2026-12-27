/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/camara-cuiaba-mt-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_CAMARA_CUIABA } from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_CUIABA } from './editalPublico.js';

export const PACOTE_CAMARA_CUIABA_2026: PacoteEdital = {
  slug: 'camara-cuiaba-mt-2026',
  cargos: CARGOS_CAMARA_CUIABA,
  areaDoCargo: porCodigo(CARGOS_CAMARA_CUIABA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_CAMARA_CUIABA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'cuiaba-',
    chave: 'trilha:leis-cuiaba',
    titulo: 'Leis de Cuiabá',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Selecon'],
  edital: EDITAL_PUBLICO_CAMARA_CUIABA,
};
