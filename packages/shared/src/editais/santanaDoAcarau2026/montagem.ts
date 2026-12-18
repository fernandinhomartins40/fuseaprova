/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/santana-do-acarau-ce-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_SANTANA_DO_ACARAU,
  COMUNS_DO_CARGO_SANTANA_DO_ACARAU,
  PROVAS_SANTANA_DO_ACARAU,
} from './cargos.js';
import { EDITAL_PUBLICO_SANTANA_DO_ACARAU } from './editalPublico.js';
import { COMUNS_SANTANA_DO_ACARAU, ESPECIFICOS_SANTANA_DO_ACARAU } from './textos.gerado.js';

export const MONTAGEM_SANTANA_DO_ACARAU_2026: MontagemConcurso = {
  slug: 'santana-do-acarau-ce-2026',
  nome: 'Concurso da Prefeitura de Santana do Acaraú-CE 2026/27',
  banca: 'Objetiva',
  orgao: 'Prefeitura Municipal de Santana do Acaraú',
  municipio: 'Santana do Acaraú',
  uf: 'CE',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [
    {
      titulo: 'Página do concurso no Instituto Objetiva',
      url: 'https://objetivas.selecao.net.br/informacoes/2631/',
    },
  ],
  cargos: CARGOS_SANTANA_DO_ACARAU.map((c) =>
    montarCargo(
      c,
      PROVAS_SANTANA_DO_ACARAU,
      COMUNS_SANTANA_DO_ACARAU[COMUNS_DO_CARGO_SANTANA_DO_ACARAU[c.codigo]!]!,
      ESPECIFICOS_SANTANA_DO_ACARAU[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_SANTANA_DO_ACARAU,
};
