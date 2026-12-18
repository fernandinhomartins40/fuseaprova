/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/balneario-camboriu-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_BALNEARIO_CAMBORIU, COMUNS_DO_CARGO_BALNEARIO_CAMBORIU, PROVAS_BALNEARIO_CAMBORIU } from './cargos.js';
import { EDITAL_PUBLICO_BALNEARIO_CAMBORIU } from './editalPublico.js';
import { COMUNS_BALNEARIO_CAMBORIU, ESPECIFICOS_BALNEARIO_CAMBORIU } from './textos.gerado.js';

export const MONTAGEM_BALNEARIO_CAMBORIU_2026: MontagemConcurso = {
  slug: 'balneario-camboriu-sc-2026',
  nome: 'Concurso da Prefeitura de Balneário Camboriú-SC 2026/27',
  banca: 'FURB',
  orgao: "Prefeitura Municipal de Balneário Camboriú",
  municipio: "Balneário Camboriú",
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-02-28',
  links: [{"titulo": "Página do concurso na FURB", "url": "https://concursos.furb.br/concurso/595-prefeitura-municipal-de-balneario-camboriu-concurso-publico"}],
  cargos: CARGOS_BALNEARIO_CAMBORIU.map((c) =>
    montarCargo(c, PROVAS_BALNEARIO_CAMBORIU, COMUNS_BALNEARIO_CAMBORIU[COMUNS_DO_CARGO_BALNEARIO_CAMBORIU[c.codigo]!]!, ESPECIFICOS_BALNEARIO_CAMBORIU[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_BALNEARIO_CAMBORIU,
};
