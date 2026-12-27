/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/balneario-rincao-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_BALNEARIO_RINCAO,
  COMUNS_DO_CARGO_BALNEARIO_RINCAO,
  PROVAS_BALNEARIO_RINCAO,
} from './cargos.js';
import { EDITAL_PUBLICO_BALNEARIO_RINCAO } from './editalPublico.js';
import { COMUNS_BALNEARIO_RINCAO, ESPECIFICOS_BALNEARIO_RINCAO } from './textos.gerado.js';

export const MONTAGEM_BALNEARIO_RINCAO_2026: MontagemConcurso = {
  slug: 'balneario-rincao-sc-2026',
  nome: 'Concurso da Prefeitura de Balneário Rincão-SC 2026/27',
  banca: 'Legalle',
  orgao: 'Prefeitura Municipal de Balneário Rincão',
  municipio: 'Balneário Rincão',
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-02-13',
  links: [
    {
      titulo: 'Página do concurso na Legalle Concursos',
      url: 'https://portal.editais.legalleconcursos.com.br/edital/ver/2589',
    },
  ],
  cargos: CARGOS_BALNEARIO_RINCAO.map((c) =>
    montarCargo(
      c,
      PROVAS_BALNEARIO_RINCAO,
      COMUNS_BALNEARIO_RINCAO[COMUNS_DO_CARGO_BALNEARIO_RINCAO[c.codigo]!]!,
      ESPECIFICOS_BALNEARIO_RINCAO[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_BALNEARIO_RINCAO,
};
