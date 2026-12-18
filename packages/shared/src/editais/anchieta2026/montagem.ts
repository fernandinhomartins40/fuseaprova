/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/anchieta-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_ANCHIETA, COMUNS_DO_CARGO_ANCHIETA, PROVAS_ANCHIETA } from './cargos.js';
import { EDITAL_PUBLICO_ANCHIETA } from './editalPublico.js';
import { COMUNS_ANCHIETA, ESPECIFICOS_ANCHIETA } from './textos.gerado.js';

export const MONTAGEM_ANCHIETA_2026: MontagemConcurso = {
  slug: 'anchieta-sc-2026',
  nome: 'Processo Seletivo da Prefeitura de Anchieta-SC 2026/27',
  banca: 'AMEOSC',
  orgao: 'Prefeitura Municipal de Anchieta',
  municipio: 'Anchieta',
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-01-24',
  links: [
    {
      titulo: 'Página do processo seletivo na AMEOSC',
      url: 'https://ameosc.selecao.net.br/informacoes/2569/',
    },
  ],
  cargos: CARGOS_ANCHIETA.map((c) =>
    montarCargo(
      c,
      PROVAS_ANCHIETA,
      COMUNS_ANCHIETA[COMUNS_DO_CARGO_ANCHIETA[c.codigo]!]!,
      ESPECIFICOS_ANCHIETA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_ANCHIETA,
};
