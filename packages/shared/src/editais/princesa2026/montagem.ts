/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/princesa-sc-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_PRINCESA, COMUNS_DO_CARGO_PRINCESA, PROVAS_PRINCESA } from './cargos.js';
import { EDITAL_PUBLICO_PRINCESA } from './editalPublico.js';
import { COMUNS_PRINCESA, ESPECIFICOS_PRINCESA } from './textos.gerado.js';

export const MONTAGEM_PRINCESA_2026: MontagemConcurso = {
  slug: 'princesa-sc-2026',
  nome: 'Processo Seletivo da Prefeitura de Princesa-SC 2026/27',
  banca: 'AMEOSC',
  orgao: 'Prefeitura Municipal de Princesa',
  municipio: 'Princesa',
  uf: 'SC',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [
    {
      titulo: 'Página do processo seletivo na AMEOSC',
      url: 'https://ameosc.selecao.net.br/informacoes/2570/',
    },
  ],
  cargos: CARGOS_PRINCESA.map((c) =>
    montarCargo(
      c,
      PROVAS_PRINCESA,
      COMUNS_PRINCESA[COMUNS_DO_CARGO_PRINCESA[c.codigo]!]!,
      ESPECIFICOS_PRINCESA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_PRINCESA,
};
