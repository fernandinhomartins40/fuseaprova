/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/camara-taboao-da-serra-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_CAMARA_TABOAO_DA_SERRA,
  COMUNS_DO_CARGO_CAMARA_TABOAO_DA_SERRA,
  PROVAS_CAMARA_TABOAO_DA_SERRA,
} from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_TABOAO_DA_SERRA } from './editalPublico.js';
import {
  COMUNS_CAMARA_TABOAO_DA_SERRA,
  ESPECIFICOS_CAMARA_TABOAO_DA_SERRA,
} from './textos.gerado.js';

export const MONTAGEM_CAMARA_TABOAO_DA_SERRA_2026: MontagemConcurso = {
  slug: 'camara-taboao-da-serra-sp-2026',
  nome: 'Concurso da Câmara de Taboão da Serra-SP 2026/27',
  banca: 'Avança SP',
  orgao: 'Câmara Municipal de Taboão da Serra',
  municipio: 'Taboão da Serra',
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-02-28',
  links: [
    {
      titulo: 'Página do concurso na Avança SP',
      url: 'https://www.avancasp.org.br/informacoes/303/',
    },
  ],
  cargos: CARGOS_CAMARA_TABOAO_DA_SERRA.map((c) =>
    montarCargo(
      c,
      PROVAS_CAMARA_TABOAO_DA_SERRA,
      COMUNS_CAMARA_TABOAO_DA_SERRA[COMUNS_DO_CARGO_CAMARA_TABOAO_DA_SERRA[c.codigo]!]!,
      ESPECIFICOS_CAMARA_TABOAO_DA_SERRA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_CAMARA_TABOAO_DA_SERRA,
};
