/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/piratini-rs-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_PIRATINI, COMUNS_DO_CARGO_PIRATINI, PROVAS_PIRATINI } from './cargos.js';
import { EDITAL_PUBLICO_PIRATINI } from './editalPublico.js';
import { COMUNS_PIRATINI, ESPECIFICOS_PIRATINI } from './textos.gerado.js';

export const MONTAGEM_PIRATINI_2026: MontagemConcurso = {
  slug: 'piratini-rs-2026',
  nome: 'Concurso da Prefeitura de Piratini-RS 2026/27',
  banca: 'Objetiva',
  orgao: 'Prefeitura Municipal de Piratini',
  municipio: 'Piratini',
  uf: 'RS',
  ano: 2026,
  dataProva: '2027-02-21',
  links: [
    {
      titulo: 'Página do concurso no Instituto Objetiva',
      url: 'https://objetivas.selecao.net.br/informacoes/2638/',
    },
  ],
  cargos: CARGOS_PIRATINI.map((c) =>
    montarCargo(
      c,
      PROVAS_PIRATINI,
      COMUNS_PIRATINI[COMUNS_DO_CARGO_PIRATINI[c.codigo]!]!,
      ESPECIFICOS_PIRATINI[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_PIRATINI,
};
