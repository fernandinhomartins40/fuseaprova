/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/cim-amfri-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CIM_AMFRI, COMUNS_DO_CARGO_CIM_AMFRI, PROVAS_CIM_AMFRI } from './cargos.js';
import { EDITAL_PUBLICO_CIM_AMFRI } from './editalPublico.js';
import { COMUNS_CIM_AMFRI, ESPECIFICOS_CIM_AMFRI } from './textos.gerado.js';

export const MONTAGEM_CIM_AMFRI_2026: MontagemConcurso = {
  slug: 'cim-amfri-sc-2026',
  nome: 'Processo Seletivo do Consórcio CIM-AMFRI (Itajaí-SC) 2026/27',
  banca: 'INDEPAC',
  orgao: 'Consórcio Intermunicipal Multifinalitário da Região da AMFRI (CIM-AMFRI), Itajaí-SC',
  municipio: 'Itajaí',
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [
    {
      titulo: 'Página do processo seletivo no INDEPAC',
      url: 'https://indepac.selecao.net.br/informacoes/125/',
    },
  ],
  cargos: CARGOS_CIM_AMFRI.map((c) =>
    montarCargo(
      c,
      PROVAS_CIM_AMFRI,
      COMUNS_CIM_AMFRI[COMUNS_DO_CARGO_CIM_AMFRI[c.codigo]!]!,
      ESPECIFICOS_CIM_AMFRI[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_CIM_AMFRI,
};
