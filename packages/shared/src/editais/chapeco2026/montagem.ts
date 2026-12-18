/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/chapeco-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CHAPECO, COMUNS_DO_CARGO_CHAPECO, PROVAS_CHAPECO } from './cargos.js';
import { EDITAL_PUBLICO_CHAPECO } from './editalPublico.js';
import { COMUNS_CHAPECO, ESPECIFICOS_CHAPECO } from './textos.gerado.js';

export const MONTAGEM_CHAPECO_2026: MontagemConcurso = {
  slug: 'chapeco-sc-2026',
  nome: 'Concurso da Prefeitura de Chapecó-SC 2026/27',
  banca: 'Objetiva',
  orgao: "Município de Chapecó/SC",
  municipio: "Chapecó",
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [{"titulo": "Página do concurso no Instituto Objetiva", "url": "https://concursos.objetivas.com.br/informacoes/2650/"}],
  cargos: CARGOS_CHAPECO.map((c) =>
    montarCargo(c, PROVAS_CHAPECO, COMUNS_CHAPECO[COMUNS_DO_CARGO_CHAPECO[c.codigo]!]!, ESPECIFICOS_CHAPECO[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_CHAPECO,
};
