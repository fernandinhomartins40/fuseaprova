/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/santana-da-boa-vista-rs-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_SANTANA_DA_BOA_VISTA } from './cargos.js';
import { EDITAL_PUBLICO_SANTANA_DA_BOA_VISTA } from './editalPublico.js';

export const PACOTE_SANTANA_DA_BOA_VISTA_2026: PacoteEdital = {
  slug: 'santana-da-boa-vista-rs-2026',
  cargos: CARGOS_SANTANA_DA_BOA_VISTA,
  areaDoCargo: porCodigo(CARGOS_SANTANA_DA_BOA_VISTA, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_SANTANA_DA_BOA_VISTA, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'santana-da-boa-vista-',
    chave: 'trilha:leis-santana-da-boa-vista',
    titulo: 'Leis de Santana da Boa Vista',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['Consesp'],
  edital: EDITAL_PUBLICO_SANTANA_DA_BOA_VISTA,
};
