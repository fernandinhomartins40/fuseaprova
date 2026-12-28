/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/sao-miguel-arcanjo-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_SAO_MIGUEL_ARCANJO,
  COMUNS_DO_CARGO_SAO_MIGUEL_ARCANJO,
  PROVAS_SAO_MIGUEL_ARCANJO,
} from './cargos.js';
import { EDITAL_PUBLICO_SAO_MIGUEL_ARCANJO } from './editalPublico.js';
import { COMUNS_SAO_MIGUEL_ARCANJO, ESPECIFICOS_SAO_MIGUEL_ARCANJO } from './textos.gerado.js';

export const MONTAGEM_SAO_MIGUEL_ARCANJO_2026: MontagemConcurso = {
  slug: 'sao-miguel-arcanjo-sp-2026',
  nome: 'Concurso da Prefeitura de São Miguel Arcanjo-SP 2026/27',
  banca: 'Avança SP',
  orgao: 'Prefeitura Municipal de São Miguel Arcanjo',
  municipio: 'São Miguel Arcanjo',
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-02-28',
  links: [
    {
      titulo: 'Página do concurso na Avança SP',
      url: 'https://www.avancasp.org.br/informacoes/305/',
    },
  ],
  cargos: CARGOS_SAO_MIGUEL_ARCANJO.map((c) =>
    montarCargo(
      c,
      PROVAS_SAO_MIGUEL_ARCANJO,
      COMUNS_SAO_MIGUEL_ARCANJO[COMUNS_DO_CARGO_SAO_MIGUEL_ARCANJO[c.codigo]!]!,
      ESPECIFICOS_SAO_MIGUEL_ARCANJO[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_SAO_MIGUEL_ARCANJO,
};
