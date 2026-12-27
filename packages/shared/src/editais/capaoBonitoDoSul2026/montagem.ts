/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/capao-bonito-do-sul-rs-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_CAPAO_BONITO_DO_SUL,
  COMUNS_DO_CARGO_CAPAO_BONITO_DO_SUL,
  PROVAS_CAPAO_BONITO_DO_SUL,
} from './cargos.js';
import { EDITAL_PUBLICO_CAPAO_BONITO_DO_SUL } from './editalPublico.js';
import { COMUNS_CAPAO_BONITO_DO_SUL, ESPECIFICOS_CAPAO_BONITO_DO_SUL } from './textos.gerado.js';

export const MONTAGEM_CAPAO_BONITO_DO_SUL_2026: MontagemConcurso = {
  slug: 'capao-bonito-do-sul-rs-2026',
  nome: 'Concurso da Prefeitura de Capão Bonito do Sul-RS 2026/27',
  banca: 'Legalle',
  orgao: 'Prefeitura Municipal de Capão Bonito do Sul',
  municipio: 'Capão Bonito do Sul',
  uf: 'RS',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [
    {
      titulo: 'Página do concurso na Legalle Concursos',
      url: 'https://portal.editais.legalleconcursos.com.br/edital/ver/2590',
    },
  ],
  cargos: CARGOS_CAPAO_BONITO_DO_SUL.map((c) =>
    montarCargo(
      c,
      PROVAS_CAPAO_BONITO_DO_SUL,
      COMUNS_CAPAO_BONITO_DO_SUL[COMUNS_DO_CARGO_CAPAO_BONITO_DO_SUL[c.codigo]!]!,
      ESPECIFICOS_CAPAO_BONITO_DO_SUL[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_CAPAO_BONITO_DO_SUL,
};
