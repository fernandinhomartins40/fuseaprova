/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/defensoria-df-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_DEFENSORIA_DF,
  COMUNS_DO_CARGO_DEFENSORIA_DF,
  PROVAS_DEFENSORIA_DF,
} from './cargos.js';
import { EDITAL_PUBLICO_DEFENSORIA_DF } from './editalPublico.js';
import { COMUNS_DEFENSORIA_DF, ESPECIFICOS_DEFENSORIA_DF } from './textos.gerado.js';

export const MONTAGEM_DEFENSORIA_DF_2026: MontagemConcurso = {
  slug: 'defensoria-df-2026',
  nome: 'Concurso da Defensoria Pública do DF 2026/27',
  banca: 'Access',
  orgao: 'Defensoria Pública do Distrito Federal (DPDF)',
  municipio: 'Brasília',
  uf: 'DF',
  ano: 2026,
  dataProva: '2027-02-21',
  links: [
    {
      titulo: 'Página do concurso no Instituto Access',
      url: 'https://concursos.access.org.br/informacoes/172/',
    },
  ],
  cargos: CARGOS_DEFENSORIA_DF.map((c) =>
    montarCargo(
      c,
      PROVAS_DEFENSORIA_DF,
      COMUNS_DEFENSORIA_DF[COMUNS_DO_CARGO_DEFENSORIA_DF[c.codigo]!]!,
      ESPECIFICOS_DEFENSORIA_DF[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_DEFENSORIA_DF,
};
