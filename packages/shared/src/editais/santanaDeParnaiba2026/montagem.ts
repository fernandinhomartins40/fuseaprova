/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/santana-de-parnaiba-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_SANTANA_DE_PARNAIBA,
  COMUNS_DO_CARGO_SANTANA_DE_PARNAIBA,
  PROVAS_SANTANA_DE_PARNAIBA,
} from './cargos.js';
import { EDITAL_PUBLICO_SANTANA_DE_PARNAIBA } from './editalPublico.js';
import { COMUNS_SANTANA_DE_PARNAIBA, ESPECIFICOS_SANTANA_DE_PARNAIBA } from './textos.gerado.js';

export const MONTAGEM_SANTANA_DE_PARNAIBA_2026: MontagemConcurso = {
  slug: 'santana-de-parnaiba-sp-2026',
  nome: 'Concurso da Prefeitura de Santana de Parnaíba-SP 2026/27',
  banca: 'Instituto Mais',
  orgao: 'Prefeitura do Município de Santana de Parnaíba',
  municipio: 'Santana de Parnaíba',
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [
    {
      titulo: 'Página do concurso no Instituto Mais, com o edital e os anexos',
      url: 'https://imais.org.br/concursos/detalhesconcurso/91',
    },
  ],
  cargos: CARGOS_SANTANA_DE_PARNAIBA.map((c) =>
    montarCargo(
      c,
      PROVAS_SANTANA_DE_PARNAIBA,
      COMUNS_SANTANA_DE_PARNAIBA[COMUNS_DO_CARGO_SANTANA_DE_PARNAIBA[c.codigo]!]!,
      ESPECIFICOS_SANTANA_DE_PARNAIBA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_SANTANA_DE_PARNAIBA,
};
