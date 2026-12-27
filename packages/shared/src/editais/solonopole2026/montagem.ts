/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/solonopole-ce-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_SOLONOPOLE, COMUNS_DO_CARGO_SOLONOPOLE, PROVAS_SOLONOPOLE } from './cargos.js';
import { EDITAL_PUBLICO_SOLONOPOLE } from './editalPublico.js';
import { COMUNS_SOLONOPOLE, ESPECIFICOS_SOLONOPOLE } from './textos.gerado.js';

export const MONTAGEM_SOLONOPOLE_2026: MontagemConcurso = {
  slug: 'solonopole-ce-2026',
  nome: "Concurso da Prefeitura de Solonópole-CE 2026/27",
  banca: 'IDIB',
  orgao: "Prefeitura Municipal de Solonópole",
  municipio: "Solonópole",
  uf: 'CE',
  ano: 2026,
  dataProva: "2027-04-04",
  links: [{"titulo": "Edital 01: página do concurso no IDIB", "url": "https://concurso.idib.org.br/editais/388"}],
  cargos: CARGOS_SOLONOPOLE.map((c) =>
    montarCargo(c, PROVAS_SOLONOPOLE, COMUNS_SOLONOPOLE[COMUNS_DO_CARGO_SOLONOPOLE[c.codigo]!]!, ESPECIFICOS_SOLONOPOLE[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_SOLONOPOLE,
};
