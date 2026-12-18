/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/paicandu-pr-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_PAICANDU, COMUNS_DO_CARGO_PAICANDU, PROVAS_PAICANDU } from './cargos.js';
import { EDITAL_PUBLICO_PAICANDU } from './editalPublico.js';
import { COMUNS_PAICANDU, ESPECIFICOS_PAICANDU } from './textos.gerado.js';

export const MONTAGEM_PAICANDU_2026: MontagemConcurso = {
  slug: 'paicandu-pr-2026',
  nome: 'Concurso da Prefeitura de Paiçandu-PR 2026/27',
  banca: 'Instituto Unicampo',
  orgao: "Prefeitura Municipal de Paiçandu",
  municipio: "Paiçandu",
  uf: 'PR',
  ano: 2026,
  dataProva: '2027-01-24',
  links: [{"titulo": "Página do concurso no Instituto Unicampo", "url": "https://institutounicampo.com.br/concurso/processo-de-selecao-de-pessoal-psp-concurso-publico-do-municipio-de-paicandu-pr"}],
  cargos: CARGOS_PAICANDU.map((c) =>
    montarCargo(c, PROVAS_PAICANDU, COMUNS_PAICANDU[COMUNS_DO_CARGO_PAICANDU[c.codigo]!]!, ESPECIFICOS_PAICANDU[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_PAICANDU,
};
