/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/riqueza-sc-2026-ps/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_RIQUEZA_PS, COMUNS_DO_CARGO_RIQUEZA_PS, PROVAS_RIQUEZA_PS } from './cargos.js';
import { EDITAL_PUBLICO_RIQUEZA_PS } from './editalPublico.js';
import { COMUNS_RIQUEZA_PS, ESPECIFICOS_RIQUEZA_PS } from './textos.gerado.js';

export const MONTAGEM_RIQUEZA_PS_2026: MontagemConcurso = {
  slug: 'riqueza-sc-2026-ps',
  nome: 'Processo Seletivo da Prefeitura de Riqueza-SC 2026/27',
  banca: 'FAFIPA',
  orgao: 'Prefeitura Municipal de Riqueza',
  municipio: 'Riqueza',
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [
    {
      titulo: 'Página do PSS do Quadro da Saúde na Fundação FAFIPA',
      url: 'https://fundacaofafipa.org.br/concurso/4245-processo-seletivo-simplificado-do-municipio-de-riqueza-sc',
    },
  ],
  cargos: CARGOS_RIQUEZA_PS.map((c) =>
    montarCargo(
      c,
      PROVAS_RIQUEZA_PS,
      COMUNS_RIQUEZA_PS[COMUNS_DO_CARGO_RIQUEZA_PS[c.codigo]!]!,
      ESPECIFICOS_RIQUEZA_PS[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_RIQUEZA_PS,
};
