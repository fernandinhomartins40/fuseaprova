/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/silvania-go-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_SILVANIA, COMUNS_DO_CARGO_SILVANIA, PROVAS_SILVANIA } from './cargos.js';
import { EDITAL_PUBLICO_SILVANIA } from './editalPublico.js';
import { COMUNS_SILVANIA, ESPECIFICOS_SILVANIA } from './textos.gerado.js';

export const MONTAGEM_SILVANIA_2026: MontagemConcurso = {
  slug: 'silvania-go-2026',
  nome: "Concurso da Prefeitura de Silvânia-GO 2026/27",
  banca: 'Fundação Aroeira',
  orgao: "Prefeitura Municipal de Silvânia",
  municipio: "Silvânia",
  uf: 'GO',
  ano: 2026,
  dataProva: "2027-04-04",
  links: [{"titulo": "Página do concurso na Fundação Aroeira", "url": "https://aroeira.org.br/prefeitura-municipal-de-silvania/"}],
  cargos: CARGOS_SILVANIA.map((c) =>
    montarCargo(c, PROVAS_SILVANIA, COMUNS_SILVANIA[COMUNS_DO_CARGO_SILVANIA[c.codigo]!]!, ESPECIFICOS_SILVANIA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_SILVANIA,
};
