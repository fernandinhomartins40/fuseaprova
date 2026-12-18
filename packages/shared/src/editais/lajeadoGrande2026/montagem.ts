/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/lajeado-grande-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_LAJEADO_GRANDE,
  COMUNS_DO_CARGO_LAJEADO_GRANDE,
  PROVAS_LAJEADO_GRANDE,
} from './cargos.js';
import { EDITAL_PUBLICO_LAJEADO_GRANDE } from './editalPublico.js';
import { COMUNS_LAJEADO_GRANDE, ESPECIFICOS_LAJEADO_GRANDE } from './textos.gerado.js';

export const MONTAGEM_LAJEADO_GRANDE_2026: MontagemConcurso = {
  slug: 'lajeado-grande-sc-2026',
  nome: 'Concurso da Prefeitura de Lajeado Grande-SC 2026/27',
  banca: 'FAFIPA',
  orgao: 'Prefeitura Municipal de Lajeado Grande',
  municipio: 'Lajeado Grande',
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [
    {
      titulo: 'Página do concurso na Fundação FAFIPA',
      url: 'https://fundacaofafipa.org.br/concurso/4246-concurso-publico-do-municipio-de-lajeado-grande-sc',
    },
  ],
  cargos: CARGOS_LAJEADO_GRANDE.map((c) =>
    montarCargo(
      c,
      PROVAS_LAJEADO_GRANDE,
      COMUNS_LAJEADO_GRANDE[COMUNS_DO_CARGO_LAJEADO_GRANDE[c.codigo]!]!,
      ESPECIFICOS_LAJEADO_GRANDE[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_LAJEADO_GRANDE,
};
