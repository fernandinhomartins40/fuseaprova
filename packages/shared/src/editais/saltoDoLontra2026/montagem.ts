/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/salto-do-lontra-pr-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_SALTO_DO_LONTRA,
  COMUNS_DO_CARGO_SALTO_DO_LONTRA,
  PROVAS_SALTO_DO_LONTRA,
} from './cargos.js';
import { EDITAL_PUBLICO_SALTO_DO_LONTRA } from './editalPublico.js';
import { COMUNS_SALTO_DO_LONTRA, ESPECIFICOS_SALTO_DO_LONTRA } from './textos.gerado.js';

export const MONTAGEM_SALTO_DO_LONTRA_2026: MontagemConcurso = {
  slug: 'salto-do-lontra-pr-2026',
  nome: 'Concurso da Prefeitura de Salto do Lontra-PR 2026/27',
  banca: 'FAFIPA',
  orgao: 'Prefeitura Municipal de Salto do Lontra',
  municipio: 'Salto do Lontra',
  uf: 'PR',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [
    {
      titulo: 'Página do concurso na Fundação FAFIPA',
      url: 'https://fundacaofafipa.org.br/concurso/4234-concurso-publico-do-municipio-de-salto-do-lontra-pr',
    },
  ],
  cargos: CARGOS_SALTO_DO_LONTRA.map((c) =>
    montarCargo(
      c,
      PROVAS_SALTO_DO_LONTRA,
      COMUNS_SALTO_DO_LONTRA[COMUNS_DO_CARGO_SALTO_DO_LONTRA[c.codigo]!]!,
      ESPECIFICOS_SALTO_DO_LONTRA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_SALTO_DO_LONTRA,
};
