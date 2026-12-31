/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/tres-arroios-rs-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_TRES_ARROIOS,
  COMUNS_DO_CARGO_TRES_ARROIOS,
  PROVAS_TRES_ARROIOS,
} from './cargos.js';
import { EDITAL_PUBLICO_TRES_ARROIOS } from './editalPublico.js';
import { COMUNS_TRES_ARROIOS, ESPECIFICOS_TRES_ARROIOS } from './textos.gerado.js';

export const MONTAGEM_TRES_ARROIOS_2026: MontagemConcurso = {
  slug: 'tres-arroios-rs-2026',
  nome: 'Concurso da Prefeitura de Três Arroios-RS 2026/27',
  banca: 'Fundatec',
  orgao: 'Prefeitura Municipal de Três Arroios',
  municipio: 'Três Arroios',
  uf: 'RS',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [
    {
      titulo: 'Página do concurso na Fundatec',
      url: 'https://www.fundatec.org.br/portal/concursos/index_concursos.php?concurso=1147',
    },
  ],
  cargos: CARGOS_TRES_ARROIOS.map((c) =>
    montarCargo(
      c,
      PROVAS_TRES_ARROIOS,
      COMUNS_TRES_ARROIOS[COMUNS_DO_CARGO_TRES_ARROIOS[c.codigo]!]!,
      ESPECIFICOS_TRES_ARROIOS[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_TRES_ARROIOS,
};
