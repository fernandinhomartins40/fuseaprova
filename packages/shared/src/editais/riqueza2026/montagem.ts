/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/riqueza-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_RIQUEZA, COMUNS_DO_CARGO_RIQUEZA, PROVAS_RIQUEZA } from './cargos.js';
import { EDITAL_PUBLICO_RIQUEZA } from './editalPublico.js';
import { COMUNS_RIQUEZA, ESPECIFICOS_RIQUEZA } from './textos.gerado.js';

export const MONTAGEM_RIQUEZA_2026: MontagemConcurso = {
  slug: 'riqueza-sc-2026',
  nome: 'Concurso da Prefeitura de Riqueza-SC 2026/27',
  banca: 'FAFIPA',
  orgao: "Prefeitura do Município de Riqueza - SC",
  municipio: "Riqueza",
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [{"titulo": "Página do concurso na Fundação FAFIPA", "url": "https://www.fundacaofafipa.org.br/concurso/4243-concurso-publico-do-municipio-de-riqueza-sc"}],
  cargos: CARGOS_RIQUEZA.map((c) =>
    montarCargo(c, PROVAS_RIQUEZA, COMUNS_RIQUEZA[COMUNS_DO_CARGO_RIQUEZA[c.codigo]!]!, ESPECIFICOS_RIQUEZA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_RIQUEZA,
};
