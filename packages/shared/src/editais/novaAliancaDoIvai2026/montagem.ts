/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/nova-alianca-do-ivai-pr-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_NOVA_ALIANCA_DO_IVAI,
  COMUNS_DO_CARGO_NOVA_ALIANCA_DO_IVAI,
  PROVAS_NOVA_ALIANCA_DO_IVAI,
} from './cargos.js';
import { EDITAL_PUBLICO_NOVA_ALIANCA_DO_IVAI } from './editalPublico.js';
import { COMUNS_NOVA_ALIANCA_DO_IVAI, ESPECIFICOS_NOVA_ALIANCA_DO_IVAI } from './textos.gerado.js';

export const MONTAGEM_NOVA_ALIANCA_DO_IVAI_2026: MontagemConcurso = {
  slug: 'nova-alianca-do-ivai-pr-2026',
  nome: 'Concurso da Prefeitura de Nova Aliança do Ivaí-PR 2026/27',
  banca: 'FAFIPA',
  orgao: 'Prefeitura Municipal de Nova Aliança do Ivaí',
  municipio: 'Nova Aliança do Ivaí',
  uf: 'PR',
  ano: 2026,
  dataProva: '2027-01-24',
  links: [
    {
      titulo: 'Página do concurso na Fundação FAFIPA',
      url: 'https://fundacaofafipa.org.br/concurso/4225-concurso-publico-do-municipio-de-nova-alianca-do-ivai-pr',
    },
  ],
  cargos: CARGOS_NOVA_ALIANCA_DO_IVAI.map((c) =>
    montarCargo(
      c,
      PROVAS_NOVA_ALIANCA_DO_IVAI,
      COMUNS_NOVA_ALIANCA_DO_IVAI[COMUNS_DO_CARGO_NOVA_ALIANCA_DO_IVAI[c.codigo]!]!,
      ESPECIFICOS_NOVA_ALIANCA_DO_IVAI[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_NOVA_ALIANCA_DO_IVAI,
};
