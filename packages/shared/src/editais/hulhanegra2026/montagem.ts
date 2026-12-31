/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/hulha-negra-rs-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_HULHA_NEGRA, COMUNS_DO_CARGO_HULHA_NEGRA, PROVAS_HULHA_NEGRA } from './cargos.js';
import { EDITAL_PUBLICO_HULHA_NEGRA } from './editalPublico.js';
import { COMUNS_HULHA_NEGRA, ESPECIFICOS_HULHA_NEGRA } from './textos.gerado.js';

export const MONTAGEM_HULHA_NEGRA_2026: MontagemConcurso = {
  slug: 'hulha-negra-rs-2026',
  nome: 'Concurso da Prefeitura de Hulha Negra-RS 2026/27',
  banca: 'Fundatec',
  orgao: 'Prefeitura Municipal de Hulha Negra',
  municipio: 'Hulha Negra',
  uf: 'RS',
  ano: 2026,
  dataProva: '2027-02-28',
  links: [
    {
      titulo: 'Página do concurso na Fundatec',
      url: 'https://www.fundatec.org.br/portal/concursos/index_concursos.php?concurso=1151',
    },
  ],
  cargos: CARGOS_HULHA_NEGRA.map((c) =>
    montarCargo(
      c,
      PROVAS_HULHA_NEGRA,
      COMUNS_HULHA_NEGRA[COMUNS_DO_CARGO_HULHA_NEGRA[c.codigo]!]!,
      ESPECIFICOS_HULHA_NEGRA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_HULHA_NEGRA,
};
