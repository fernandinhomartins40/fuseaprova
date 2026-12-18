/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/canelinha-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CANELINHA, COMUNS_DO_CARGO_CANELINHA, PROVAS_CANELINHA } from './cargos.js';
import { EDITAL_PUBLICO_CANELINHA } from './editalPublico.js';
import { COMUNS_CANELINHA, ESPECIFICOS_CANELINHA } from './textos.gerado.js';

export const MONTAGEM_CANELINHA_2026: MontagemConcurso = {
  slug: 'canelinha-sc-2026',
  nome: 'Concurso da Prefeitura de Canelinha-SC 2026/27',
  banca: 'FURB',
  orgao: "Prefeitura Municipal de Canelinha",
  municipio: "Canelinha",
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-01-10',
  links: [{"titulo": "Página do concurso na FURB", "url": "https://concursos.furb.br/concurso/586-prefeitura-municipal-de-canelinha-concurso-publico-edital"}],
  cargos: CARGOS_CANELINHA.map((c) =>
    montarCargo(c, PROVAS_CANELINHA, COMUNS_CANELINHA[COMUNS_DO_CARGO_CANELINHA[c.codigo]!]!, ESPECIFICOS_CANELINHA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_CANELINHA,
};
