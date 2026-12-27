/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/campina-grande-pb-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CAMPINA_GRANDE, COMUNS_DO_CARGO_CAMPINA_GRANDE, PROVAS_CAMPINA_GRANDE } from './cargos.js';
import { EDITAL_PUBLICO_CAMPINA_GRANDE } from './editalPublico.js';
import { COMUNS_CAMPINA_GRANDE, ESPECIFICOS_CAMPINA_GRANDE } from './textos.gerado.js';

export const MONTAGEM_CAMPINA_GRANDE_2026: MontagemConcurso = {
  slug: 'campina-grande-pb-2026',
  nome: "Concurso da Prefeitura de Campina Grande-PB 2026/27",
  banca: 'Idecan',
  orgao: "Prefeitura Municipal de Campina Grande",
  municipio: "Campina Grande",
  uf: 'PB',
  ano: 2026,
  dataProva: "2027-02-20",
  links: [{"titulo": "Edital nº 01/2026 (geral) no Idecan", "url": "https://concurso.idecan.org.br/Concurso.aspx?ID=248"}],
  cargos: CARGOS_CAMPINA_GRANDE.map((c) =>
    montarCargo(c, PROVAS_CAMPINA_GRANDE, COMUNS_CAMPINA_GRANDE[COMUNS_DO_CARGO_CAMPINA_GRANDE[c.codigo]!]!, ESPECIFICOS_CAMPINA_GRANDE[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_CAMPINA_GRANDE,
};
