/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/elesbao-veloso-pi-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_ELESBAO_VELOSO,
  COMUNS_DO_CARGO_ELESBAO_VELOSO,
  PROVAS_ELESBAO_VELOSO,
} from './cargos.js';
import { EDITAL_PUBLICO_ELESBAO_VELOSO } from './editalPublico.js';
import { COMUNS_ELESBAO_VELOSO, ESPECIFICOS_ELESBAO_VELOSO } from './textos.gerado.js';

export const MONTAGEM_ELESBAO_VELOSO_2026: MontagemConcurso = {
  slug: 'elesbao-veloso-pi-2026',
  nome: 'Concurso da Prefeitura de Elesbão Veloso-PI 2026/27',
  banca: 'Legatus',
  orgao: 'Prefeitura Municipal de Elesbão Veloso',
  municipio: 'Elesbão Veloso',
  uf: 'PI',
  ano: 2026,
  dataProva: '2027-02-21',
  links: [
    {
      titulo: 'Página do concurso no Instituto Legatus',
      url: 'https://www.legatus.org.br/concursos/165/municipio-de-elesbao-veloso-pi/',
    },
  ],
  cargos: CARGOS_ELESBAO_VELOSO.map((c) =>
    montarCargo(
      c,
      PROVAS_ELESBAO_VELOSO,
      COMUNS_ELESBAO_VELOSO[COMUNS_DO_CARGO_ELESBAO_VELOSO[c.codigo]!]!,
      ESPECIFICOS_ELESBAO_VELOSO[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_ELESBAO_VELOSO,
};
