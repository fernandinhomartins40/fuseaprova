/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/major-gercino-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_MAJOR_GERCINO, COMUNS_DO_CARGO_MAJOR_GERCINO, PROVAS_MAJOR_GERCINO } from './cargos.js';
import { EDITAL_PUBLICO_MAJOR_GERCINO } from './editalPublico.js';
import { COMUNS_MAJOR_GERCINO, ESPECIFICOS_MAJOR_GERCINO } from './textos.gerado.js';

export const MONTAGEM_MAJOR_GERCINO_2026: MontagemConcurso = {
  slug: 'major-gercino-sc-2026',
  nome: 'Concurso da Prefeitura de Major Gercino-SC 2026/27',
  banca: 'FURB',
  orgao: "Prefeitura Municipal de Major Gercino",
  municipio: "Major Gercino",
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [{"titulo": "Página do concurso na FURB", "url": "https://concursos.furb.br/concurso/589-prefeitura-municipal-de-major-gercino-concurso-publico"}],
  cargos: CARGOS_MAJOR_GERCINO.map((c) =>
    montarCargo(c, PROVAS_MAJOR_GERCINO, COMUNS_MAJOR_GERCINO[COMUNS_DO_CARGO_MAJOR_GERCINO[c.codigo]!]!, ESPECIFICOS_MAJOR_GERCINO[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_MAJOR_GERCINO,
};
