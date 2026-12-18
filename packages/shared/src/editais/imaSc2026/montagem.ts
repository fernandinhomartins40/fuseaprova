/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/ima-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_IMA_SC, COMUNS_DO_CARGO_IMA_SC, PROVAS_IMA_SC } from './cargos.js';
import { EDITAL_PUBLICO_IMA_SC } from './editalPublico.js';
import { COMUNS_IMA_SC, ESPECIFICOS_IMA_SC } from './textos.gerado.js';

export const MONTAGEM_IMA_SC_2026: MontagemConcurso = {
  slug: 'ima-sc-2026',
  nome: 'Concurso do Instituto do Meio Ambiente de SC (IMA) 2026/27',
  banca: 'FURB',
  orgao: 'Instituto do Meio Ambiente do Estado de Santa Catarina (IMA)',
  municipio: 'Florianópolis',
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [
    {
      titulo: 'Página do concurso na FURB',
      url: 'https://concursos.furb.br/concurso/584-instituto-do-meio-ambiente-de-santa-catarina-concurso',
    },
  ],
  cargos: CARGOS_IMA_SC.map((c) =>
    montarCargo(
      c,
      PROVAS_IMA_SC,
      COMUNS_IMA_SC[COMUNS_DO_CARGO_IMA_SC[c.codigo]!]!,
      ESPECIFICOS_IMA_SC[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_IMA_SC,
};
