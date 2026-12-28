/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/campinas-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_CAMPINAS, COMUNS_DO_CARGO_CAMPINAS, PROVAS_CAMPINAS } from './cargos.js';
import { EDITAL_PUBLICO_CAMPINAS } from './editalPublico.js';
import { COMUNS_CAMPINAS, ESPECIFICOS_CAMPINAS } from './textos.gerado.js';

export const MONTAGEM_CAMPINAS_2026: MontagemConcurso = {
  slug: 'campinas-sp-2026',
  nome: 'Guarda Municipal de Campinas',
  banca: 'Vunesp',
  orgao: 'Prefeitura Municipal de Campinas',
  municipio: 'Campinas',
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-03-21',
  links: [{ titulo: 'Página do concurso na Vunesp', url: 'https://www.vunesp.com.br/PCAM2602' }],
  cargos: CARGOS_CAMPINAS.map((c) =>
    montarCargo(
      c,
      PROVAS_CAMPINAS,
      COMUNS_CAMPINAS[COMUNS_DO_CARGO_CAMPINAS[c.codigo]!]!,
      ESPECIFICOS_CAMPINAS[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_CAMPINAS,
};
