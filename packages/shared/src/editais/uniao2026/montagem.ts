/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/uniao-pi-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_UNIAO, COMUNS_DO_CARGO_UNIAO, PROVAS_UNIAO } from './cargos.js';
import { EDITAL_PUBLICO_UNIAO } from './editalPublico.js';
import { COMUNS_UNIAO, ESPECIFICOS_UNIAO } from './textos.gerado.js';

export const MONTAGEM_UNIAO_2026: MontagemConcurso = {
  slug: 'uniao-pi-2026',
  nome: 'Concurso da Prefeitura de União-PI 2026/27',
  banca: 'Copese-UFPI',
  orgao: 'Prefeitura Municipal de União',
  municipio: 'União',
  uf: 'PI',
  ano: 2026,
  dataProva: '2027-04-25',
  links: [
    {
      titulo: 'Página do concurso na COPESE/UFPI',
      url: 'https://copese.ufpi.br/concursos/selecoes-integradas-de-municipios-do-piaui/',
    },
  ],
  cargos: CARGOS_UNIAO.map((c) =>
    montarCargo(
      c,
      PROVAS_UNIAO,
      COMUNS_UNIAO[COMUNS_DO_CARGO_UNIAO[c.codigo]!]!,
      ESPECIFICOS_UNIAO[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_UNIAO,
};
