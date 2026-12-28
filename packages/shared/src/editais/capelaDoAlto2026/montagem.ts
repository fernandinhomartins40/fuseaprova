/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/capela-do-alto-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_CAPELA_DO_ALTO,
  COMUNS_DO_CARGO_CAPELA_DO_ALTO,
  PROVAS_CAPELA_DO_ALTO,
} from './cargos.js';
import { EDITAL_PUBLICO_CAPELA_DO_ALTO } from './editalPublico.js';
import { COMUNS_CAPELA_DO_ALTO, ESPECIFICOS_CAPELA_DO_ALTO } from './textos.gerado.js';

export const MONTAGEM_CAPELA_DO_ALTO_2026: MontagemConcurso = {
  slug: 'capela-do-alto-sp-2026',
  nome: 'Concurso da Prefeitura de Capela do Alto-SP 2026/27',
  banca: 'Consulpam',
  orgao: 'Prefeitura Municipal de Capela do Alto',
  municipio: 'Capela do Alto',
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-02-21',
  links: [
    { titulo: 'Página de inscrição no Instituto Consulpam', url: 'https://www.consulpam.com.br/' },
  ],
  cargos: CARGOS_CAPELA_DO_ALTO.map((c) =>
    montarCargo(
      c,
      PROVAS_CAPELA_DO_ALTO,
      COMUNS_CAPELA_DO_ALTO[COMUNS_DO_CARGO_CAPELA_DO_ALTO[c.codigo]!]!,
      ESPECIFICOS_CAPELA_DO_ALTO[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_CAPELA_DO_ALTO,
};
