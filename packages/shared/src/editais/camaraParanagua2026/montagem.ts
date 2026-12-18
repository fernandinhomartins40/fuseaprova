/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/paranagua-pr-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CAMARA_PARANAGUA, COMUNS_DO_CARGO_CAMARA_PARANAGUA, PROVAS_CAMARA_PARANAGUA } from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_PARANAGUA } from './editalPublico.js';
import { COMUNS_CAMARA_PARANAGUA, ESPECIFICOS_CAMARA_PARANAGUA } from './textos.gerado.js';

export const MONTAGEM_CAMARA_PARANAGUA_2026: MontagemConcurso = {
  slug: 'paranagua-pr-2026',
  nome: 'Concurso da Câmara de Paranaguá-PR 2026/27',
  banca: 'FAFIPA',
  orgao: "Câmara Municipal de Paranaguá",
  municipio: "Paranaguá",
  uf: 'PR',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [{"titulo": "Página do concurso na Fundação FAFIPA", "url": "https://www.fundacaofafipa.org.br/concurso/4237-concurso-publico-da-camara-municipal-de-paranagua-pr"}],
  cargos: CARGOS_CAMARA_PARANAGUA.map((c) =>
    montarCargo(c, PROVAS_CAMARA_PARANAGUA, COMUNS_CAMARA_PARANAGUA[COMUNS_DO_CARGO_CAMARA_PARANAGUA[c.codigo]!]!, ESPECIFICOS_CAMARA_PARANAGUA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_CAMARA_PARANAGUA,
};
