/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/nova-alianca-do-ivai-pr-2026/edital.json. Não edite à mão. */
import { porCodigo } from '../montagem.js';
import type { PacoteEdital } from '../pacote.js';
import { CARGOS_NOVA_ALIANCA_DO_IVAI } from './cargos.js';
import { EDITAL_PUBLICO_NOVA_ALIANCA_DO_IVAI } from './editalPublico.js';

export const PACOTE_NOVA_ALIANCA_DO_IVAI_2026: PacoteEdital = {
  slug: 'nova-alianca-do-ivai-pr-2026',
  cargos: CARGOS_NOVA_ALIANCA_DO_IVAI,
  areaDoCargo: porCodigo(CARGOS_NOVA_ALIANCA_DO_IVAI, 'area'),
  profissoesDoCargo: porCodigo(CARGOS_NOVA_ALIANCA_DO_IVAI, 'profissoes'),
  assuntosAutorais: {},
  unidadeLeisLocais: {
    prefixo: 'nova-alianca-do-ivai-',
    chave: 'trilha:leis-nova-alianca-do-ivai',
    titulo: 'Leis de Nova Aliança do Ivaí',
    area: 'administrativo',
    ordem: 19,
  },
  temasDoEdital: {},
  bancasDoConcurso: ['FAFIPA'],
  edital: EDITAL_PUBLICO_NOVA_ALIANCA_DO_IVAI,
};
