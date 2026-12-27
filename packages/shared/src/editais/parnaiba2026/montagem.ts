/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/parnaiba-pi-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_PARNAIBA, COMUNS_DO_CARGO_PARNAIBA, PROVAS_PARNAIBA } from './cargos.js';
import { EDITAL_PUBLICO_PARNAIBA } from './editalPublico.js';
import { COMUNS_PARNAIBA, ESPECIFICOS_PARNAIBA } from './textos.gerado.js';

export const MONTAGEM_PARNAIBA_2026: MontagemConcurso = {
  slug: 'parnaiba-pi-2026',
  nome: 'Concurso da Guarda Civil Municipal de Parnaíba-PI 2026/27',
  banca: 'Igeduc',
  orgao: 'Prefeitura Municipal de Parnaíba',
  municipio: 'Parnaíba',
  uf: 'PI',
  ano: 2026,
  dataProva: '2027-04-11',
  links: [
    {
      titulo: 'Página do concurso no Igeduc',
      url: 'https://igeduc.selecao.net.br/informacoes/190/',
    },
  ],
  cargos: CARGOS_PARNAIBA.map((c) =>
    montarCargo(
      c,
      PROVAS_PARNAIBA,
      COMUNS_PARNAIBA[COMUNS_DO_CARGO_PARNAIBA[c.codigo]!]!,
      ESPECIFICOS_PARNAIBA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_PARNAIBA,
};
