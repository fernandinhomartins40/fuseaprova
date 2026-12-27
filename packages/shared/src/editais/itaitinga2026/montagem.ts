/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/itaitinga-ce-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_ITAITINGA, COMUNS_DO_CARGO_ITAITINGA, PROVAS_ITAITINGA } from './cargos.js';
import { EDITAL_PUBLICO_ITAITINGA } from './editalPublico.js';
import { COMUNS_ITAITINGA, ESPECIFICOS_ITAITINGA } from './textos.gerado.js';

export const MONTAGEM_ITAITINGA_2026: MontagemConcurso = {
  slug: 'itaitinga-ce-2026',
  nome: "Concurso da Prefeitura de Itaitinga-CE 2026/27",
  banca: 'IDIB',
  orgao: "Prefeitura Municipal de Itaitinga",
  municipio: "Itaitinga",
  uf: 'CE',
  ano: 2026,
  dataProva: "2027-03-21",
  links: [{"titulo": "Edital 01: página do concurso no IDIB", "url": "https://concurso.idib.org.br/editais/385"}],
  cargos: CARGOS_ITAITINGA.map((c) =>
    montarCargo(c, PROVAS_ITAITINGA, COMUNS_ITAITINGA[COMUNS_DO_CARGO_ITAITINGA[c.codigo]!]!, ESPECIFICOS_ITAITINGA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_ITAITINGA,
};
