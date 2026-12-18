/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/tijucas-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_TIJUCAS, COMUNS_DO_CARGO_TIJUCAS, PROVAS_TIJUCAS } from './cargos.js';
import { EDITAL_PUBLICO_TIJUCAS } from './editalPublico.js';
import { COMUNS_TIJUCAS, ESPECIFICOS_TIJUCAS } from './textos.gerado.js';

export const MONTAGEM_TIJUCAS_2026: MontagemConcurso = {
  slug: 'tijucas-sc-2026',
  nome: 'Concurso da Prefeitura de Tijucas-SC 2026/27',
  banca: 'Univali',
  orgao: "Município de Tijucas",
  municipio: "Tijucas",
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [{"titulo": "Edital nº 03/2026 na Univali", "url": "https://univali.selecao.net.br/informacoes/48/"}],
  cargos: CARGOS_TIJUCAS.map((c) =>
    montarCargo(c, PROVAS_TIJUCAS, COMUNS_TIJUCAS[COMUNS_DO_CARGO_TIJUCAS[c.codigo]!]!, ESPECIFICOS_TIJUCAS[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_TIJUCAS,
};
