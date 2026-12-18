/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/itaguaje-pr-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_ITAGUAJE, COMUNS_DO_CARGO_ITAGUAJE, PROVAS_ITAGUAJE } from './cargos.js';
import { EDITAL_PUBLICO_ITAGUAJE } from './editalPublico.js';
import { COMUNS_ITAGUAJE, ESPECIFICOS_ITAGUAJE } from './textos.gerado.js';

export const MONTAGEM_ITAGUAJE_2026: MontagemConcurso = {
  slug: 'itaguaje-pr-2026',
  nome: 'Concurso da Prefeitura de Itaguajé-PR 2026/27',
  banca: 'Instituto Unicampo',
  orgao: "Prefeitura Municipal de Itaguajé",
  municipio: "Itaguajé",
  uf: 'PR',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [{"titulo": "Página do concurso no Instituto Unicampo", "url": "https://institutounicampo.com.br/concurso/processo-de-selecao-de-pessoal-psp-concurso-publico-do-municipio-de-itaguaje-pr"}],
  cargos: CARGOS_ITAGUAJE.map((c) =>
    montarCargo(c, PROVAS_ITAGUAJE, COMUNS_ITAGUAJE[COMUNS_DO_CARGO_ITAGUAJE[c.codigo]!]!, ESPECIFICOS_ITAGUAJE[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_ITAGUAJE,
};
