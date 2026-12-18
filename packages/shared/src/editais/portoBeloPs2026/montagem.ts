/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/porto-belo-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_PORTO_BELO_PS,
  COMUNS_DO_CARGO_PORTO_BELO_PS,
  PROVAS_PORTO_BELO_PS,
} from './cargos.js';
import { EDITAL_PUBLICO_PORTO_BELO_PS } from './editalPublico.js';
import { COMUNS_PORTO_BELO_PS, ESPECIFICOS_PORTO_BELO_PS } from './textos.gerado.js';

export const MONTAGEM_PORTO_BELO_PS_2026: MontagemConcurso = {
  slug: 'porto-belo-sc-2026-ps',
  nome: 'Processo Seletivo da Prefeitura de Porto Belo-SC 2026/27',
  banca: 'FURB',
  orgao: 'Prefeitura Municipal de Porto Belo (Secretaria Municipal de Educação)',
  municipio: 'Porto Belo',
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-01-17',
  links: [
    {
      titulo: 'Página do Edital 002/2026 na FURB',
      url: 'https://concursos.furb.br/concurso/591-prefeitura-municipal-de-porto-belo-processo-seletivo-edital',
    },
  ],
  cargos: CARGOS_PORTO_BELO_PS.map((c) =>
    montarCargo(
      c,
      PROVAS_PORTO_BELO_PS,
      COMUNS_PORTO_BELO_PS[COMUNS_DO_CARGO_PORTO_BELO_PS[c.codigo]!]!,
      ESPECIFICOS_PORTO_BELO_PS[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_PORTO_BELO_PS,
};
