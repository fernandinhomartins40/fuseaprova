/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/tio-hugo-rs-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_TIO_HUGO, COMUNS_DO_CARGO_TIO_HUGO, PROVAS_TIO_HUGO } from './cargos.js';
import { EDITAL_PUBLICO_TIO_HUGO } from './editalPublico.js';
import { COMUNS_TIO_HUGO, ESPECIFICOS_TIO_HUGO } from './textos.gerado.js';

export const MONTAGEM_TIO_HUGO_2026: MontagemConcurso = {
  slug: 'tio-hugo-rs-2026',
  nome: 'Concurso da Prefeitura de Tio Hugo-RS 2026/27',
  banca: 'Objetiva',
  orgao: 'Prefeitura Municipal de Tio Hugo',
  municipio: 'Tio Hugo',
  uf: 'RS',
  ano: 2026,
  dataProva: '2027-01-24',
  links: [
    {
      titulo: 'Página do concurso no Instituto Objetiva',
      url: 'https://objetivas.selecao.net.br/informacoes/2649/',
    },
  ],
  cargos: CARGOS_TIO_HUGO.map((c) =>
    montarCargo(
      c,
      PROVAS_TIO_HUGO,
      COMUNS_TIO_HUGO[COMUNS_DO_CARGO_TIO_HUGO[c.codigo]!]!,
      ESPECIFICOS_TIO_HUGO[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_TIO_HUGO,
};
