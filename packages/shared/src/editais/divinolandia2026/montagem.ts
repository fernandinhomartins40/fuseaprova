/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/divinolandia-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_DIVINOLANDIA,
  COMUNS_DO_CARGO_DIVINOLANDIA,
  PROVAS_DIVINOLANDIA,
} from './cargos.js';
import { EDITAL_PUBLICO_DIVINOLANDIA } from './editalPublico.js';
import { COMUNS_DIVINOLANDIA, ESPECIFICOS_DIVINOLANDIA } from './textos.gerado.js';

export const MONTAGEM_DIVINOLANDIA_2026: MontagemConcurso = {
  slug: 'divinolandia-sp-2026',
  nome: 'Concurso da Prefeitura de Divinolândia-SP 2026/27',
  banca: 'INDEPAC',
  orgao: 'Prefeitura Municipal de Divinolândia',
  municipio: 'Divinolândia',
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [
    {
      titulo: 'Página do concurso no INDEPAC',
      url: 'https://indepac.selecao.net.br/informacoes/128/',
    },
  ],
  cargos: CARGOS_DIVINOLANDIA.map((c) =>
    montarCargo(
      c,
      PROVAS_DIVINOLANDIA,
      COMUNS_DIVINOLANDIA[COMUNS_DO_CARGO_DIVINOLANDIA[c.codigo]!]!,
      ESPECIFICOS_DIVINOLANDIA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_DIVINOLANDIA,
};
