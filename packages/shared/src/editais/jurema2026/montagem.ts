/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/jurema-pe-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_JUREMA, COMUNS_DO_CARGO_JUREMA, PROVAS_JUREMA } from './cargos.js';
import { EDITAL_PUBLICO_JUREMA } from './editalPublico.js';
import { COMUNS_JUREMA, ESPECIFICOS_JUREMA } from './textos.gerado.js';

export const MONTAGEM_JUREMA_2026: MontagemConcurso = {
  slug: 'jurema-pe-2026',
  nome: 'Concurso da Prefeitura de Jurema-PE 2026/27',
  banca: 'FACET',
  orgao: 'Prefeitura Municipal de Jurema',
  municipio: 'Jurema',
  uf: 'PE',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [
    {
      titulo: 'Página do concurso na FACET Concursos',
      url: 'https://concursos.facetconcursos.com.br/informacoes/57/',
    },
  ],
  cargos: CARGOS_JUREMA.map((c) =>
    montarCargo(
      c,
      PROVAS_JUREMA,
      COMUNS_JUREMA[COMUNS_DO_CARGO_JUREMA[c.codigo]!]!,
      ESPECIFICOS_JUREMA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_JUREMA,
};
