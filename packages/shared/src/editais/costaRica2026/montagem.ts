/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/costa-rica-ms-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_COSTA_RICA, COMUNS_DO_CARGO_COSTA_RICA, PROVAS_COSTA_RICA } from './cargos.js';
import { EDITAL_PUBLICO_COSTA_RICA } from './editalPublico.js';
import { COMUNS_COSTA_RICA, ESPECIFICOS_COSTA_RICA } from './textos.gerado.js';

export const MONTAGEM_COSTA_RICA_2026: MontagemConcurso = {
  slug: 'costa-rica-ms-2026',
  nome: 'Concurso da Prefeitura de Costa Rica-MS 2026/27',
  banca: 'Inep Brasil',
  orgao: "Prefeitura Municipal de Costa Rica",
  municipio: "Costa Rica",
  uf: 'MS',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [{"titulo": "Página do concurso no INEP Brasil", "url": "https://inepbrasil.selecao.net.br/informacoes/24/"}],
  cargos: CARGOS_COSTA_RICA.map((c) =>
    montarCargo(c, PROVAS_COSTA_RICA, COMUNS_COSTA_RICA[COMUNS_DO_CARGO_COSTA_RICA[c.codigo]!]!, ESPECIFICOS_COSTA_RICA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_COSTA_RICA,
};
