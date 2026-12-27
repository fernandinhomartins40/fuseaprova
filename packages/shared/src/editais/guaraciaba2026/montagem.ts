/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/guaraciaba-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_GUARACIABA, COMUNS_DO_CARGO_GUARACIABA, PROVAS_GUARACIABA } from './cargos.js';
import { EDITAL_PUBLICO_GUARACIABA } from './editalPublico.js';
import { COMUNS_GUARACIABA, ESPECIFICOS_GUARACIABA } from './textos.gerado.js';

export const MONTAGEM_GUARACIABA_2026: MontagemConcurso = {
  slug: 'guaraciaba-sc-2026',
  nome: 'Concurso da Prefeitura de Guaraciaba-SC 2026/27',
  banca: 'AMEOSC',
  orgao: 'Prefeitura Municipal de Guaraciaba',
  municipio: 'Guaraciaba',
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-02-07',
  links: [
    {
      titulo: 'Página do concurso na AMEOSC',
      url: 'https://ameosc.selecao.net.br/informacoes/2571/',
    },
  ],
  cargos: CARGOS_GUARACIABA.map((c) =>
    montarCargo(
      c,
      PROVAS_GUARACIABA,
      COMUNS_GUARACIABA[COMUNS_DO_CARGO_GUARACIABA[c.codigo]!]!,
      ESPECIFICOS_GUARACIABA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_GUARACIABA,
};
