/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/patis-mg-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_PATIS, COMUNS_DO_CARGO_PATIS, PROVAS_PATIS } from './cargos.js';
import { EDITAL_PUBLICO_PATIS } from './editalPublico.js';
import { COMUNS_PATIS, ESPECIFICOS_PATIS } from './textos.gerado.js';

export const MONTAGEM_PATIS_2026: MontagemConcurso = {
  slug: 'patis-mg-2026',
  nome: 'Concurso da Prefeitura de Patis-MG 2026/27',
  banca: 'Cotec-Fadenor',
  orgao: 'Prefeitura Municipal de Patis',
  municipio: 'Patis',
  uf: 'MG',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [
    {
      titulo: 'Página do concurso na COTEC/FADENOR',
      url: 'https://www.cotec.fadenor.com.br/informacoes/35/',
    },
  ],
  cargos: CARGOS_PATIS.map((c) =>
    montarCargo(
      c,
      PROVAS_PATIS,
      COMUNS_PATIS[COMUNS_DO_CARGO_PATIS[c.codigo]!]!,
      ESPECIFICOS_PATIS[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_PATIS,
};
