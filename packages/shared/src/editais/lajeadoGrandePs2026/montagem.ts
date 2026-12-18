/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/lajeado-grande-sc-2026-ps/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_LAJEADO_GRANDE_PS,
  COMUNS_DO_CARGO_LAJEADO_GRANDE_PS,
  PROVAS_LAJEADO_GRANDE_PS,
} from './cargos.js';
import { EDITAL_PUBLICO_LAJEADO_GRANDE_PS } from './editalPublico.js';
import { COMUNS_LAJEADO_GRANDE_PS, ESPECIFICOS_LAJEADO_GRANDE_PS } from './textos.gerado.js';

export const MONTAGEM_LAJEADO_GRANDE_PS_2026: MontagemConcurso = {
  slug: 'lajeado-grande-sc-2026-ps',
  nome: 'Processo Seletivo da Prefeitura de Lajeado Grande-SC 2026/27',
  banca: 'FAFIPA',
  orgao: 'Prefeitura Municipal de Lajeado Grande',
  municipio: 'Lajeado Grande',
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-01-17',
  links: [
    {
      titulo: 'Página do processo seletivo na Fundação FAFIPA',
      url: 'https://fundacaofafipa.org.br/concurso/4239-processo-seletivo-simplificado-do-municipio-de-lajeado',
    },
  ],
  cargos: CARGOS_LAJEADO_GRANDE_PS.map((c) =>
    montarCargo(
      c,
      PROVAS_LAJEADO_GRANDE_PS,
      COMUNS_LAJEADO_GRANDE_PS[COMUNS_DO_CARGO_LAJEADO_GRANDE_PS[c.codigo]!]!,
      ESPECIFICOS_LAJEADO_GRANDE_PS[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_LAJEADO_GRANDE_PS,
};
