/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/gloria-do-goita-pe-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_GLORIA_DO_GOITA,
  COMUNS_DO_CARGO_GLORIA_DO_GOITA,
  PROVAS_GLORIA_DO_GOITA,
} from './cargos.js';
import { EDITAL_PUBLICO_GLORIA_DO_GOITA } from './editalPublico.js';
import { COMUNS_GLORIA_DO_GOITA, ESPECIFICOS_GLORIA_DO_GOITA } from './textos.gerado.js';

export const MONTAGEM_GLORIA_DO_GOITA_2026: MontagemConcurso = {
  slug: 'gloria-do-goita-pe-2026',
  nome: 'Concurso da Guarda Municipal de Glória do Goitá-PE 2026/27',
  banca: 'Igeduc',
  orgao: 'Prefeitura Municipal de Glória do Goitá',
  municipio: 'Glória do Goitá',
  uf: 'PE',
  ano: 2026,
  dataProva: '2027-03-14',
  links: [
    {
      titulo: 'Página do concurso no Igeduc',
      url: 'https://igeduc.selecao.net.br/informacoes/187/',
    },
  ],
  cargos: CARGOS_GLORIA_DO_GOITA.map((c) =>
    montarCargo(
      c,
      PROVAS_GLORIA_DO_GOITA,
      COMUNS_GLORIA_DO_GOITA[COMUNS_DO_CARGO_GLORIA_DO_GOITA[c.codigo]!]!,
      ESPECIFICOS_GLORIA_DO_GOITA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_GLORIA_DO_GOITA,
};
