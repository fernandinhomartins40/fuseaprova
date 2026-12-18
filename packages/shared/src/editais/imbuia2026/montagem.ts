/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/imbuia-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_IMBUIA, COMUNS_DO_CARGO_IMBUIA, PROVAS_IMBUIA } from './cargos.js';
import { EDITAL_PUBLICO_IMBUIA } from './editalPublico.js';
import { COMUNS_IMBUIA, ESPECIFICOS_IMBUIA } from './textos.gerado.js';

export const MONTAGEM_IMBUIA_2026: MontagemConcurso = {
  slug: 'imbuia-sc-2026',
  nome: 'Concurso da Prefeitura de Imbuia-SC 2026/27',
  banca: 'SC Treinamentos',
  orgao: "Prefeitura do Município de Imbuia",
  municipio: "Imbuia",
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-01-17',
  links: [{"titulo": "Página do concurso na SC Treinamentos", "url": "https://portal.sctreinamentos.selecao.site/edital/ver/817"}],
  cargos: CARGOS_IMBUIA.map((c) =>
    montarCargo(c, PROVAS_IMBUIA, COMUNS_IMBUIA[COMUNS_DO_CARGO_IMBUIA[c.codigo]!]!, ESPECIFICOS_IMBUIA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_IMBUIA,
};
