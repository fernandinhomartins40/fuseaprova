/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/camara-cachoeiro-de-itapemirim-es-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_CAMARA_CACHOEIRO,
  COMUNS_DO_CARGO_CAMARA_CACHOEIRO,
  PROVAS_CAMARA_CACHOEIRO,
} from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_CACHOEIRO } from './editalPublico.js';
import { COMUNS_CAMARA_CACHOEIRO, ESPECIFICOS_CAMARA_CACHOEIRO } from './textos.gerado.js';

export const MONTAGEM_CAMARA_CACHOEIRO_2026: MontagemConcurso = {
  slug: 'camara-cachoeiro-de-itapemirim-es-2026',
  nome: 'Concurso da Câmara de Cachoeiro de Itapemirim-ES 2026/27',
  banca: 'Access',
  orgao: 'Câmara Municipal de Cachoeiro de Itapemirim',
  municipio: 'Cachoeiro de Itapemirim',
  uf: 'ES',
  ano: 2026,
  dataProva: '2027-02-28',
  links: [
    {
      titulo: 'Página do concurso no Instituto Access',
      url: 'https://concursos.access.org.br/informacoes/184/',
    },
  ],
  cargos: CARGOS_CAMARA_CACHOEIRO.map((c) =>
    montarCargo(
      c,
      PROVAS_CAMARA_CACHOEIRO,
      COMUNS_CAMARA_CACHOEIRO[COMUNS_DO_CARGO_CAMARA_CACHOEIRO[c.codigo]!]!,
      ESPECIFICOS_CAMARA_CACHOEIRO[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_CAMARA_CACHOEIRO,
};
