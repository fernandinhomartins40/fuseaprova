/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/curitibanos-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CURITIBANOS, COMUNS_DO_CARGO_CURITIBANOS, PROVAS_CURITIBANOS } from './cargos.js';
import { EDITAL_PUBLICO_CURITIBANOS } from './editalPublico.js';
import { COMUNS_CURITIBANOS, ESPECIFICOS_CURITIBANOS } from './textos.gerado.js';

export const MONTAGEM_CURITIBANOS_2026: MontagemConcurso = {
  slug: 'curitibanos-sc-2026',
  nome: 'Concurso da Prefeitura de Curitibanos-SC 2026/27',
  banca: 'FAFIPA',
  orgao: "Prefeitura do Município de Curitibanos",
  municipio: "Curitibanos",
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [{"titulo": "Página do concurso na Fundação FAFIPA", "url": "https://fundacaofafipa.org.br/concurso/4226-concurso-publico-do-municipio-de-curitibanos-sc"}],
  cargos: CARGOS_CURITIBANOS.map((c) =>
    montarCargo(c, PROVAS_CURITIBANOS, COMUNS_CURITIBANOS[COMUNS_DO_CARGO_CURITIBANOS[c.codigo]!]!, ESPECIFICOS_CURITIBANOS[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_CURITIBANOS,
};
