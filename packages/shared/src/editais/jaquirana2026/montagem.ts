/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/jaquirana-rs-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_JAQUIRANA, COMUNS_DO_CARGO_JAQUIRANA, PROVAS_JAQUIRANA } from './cargos.js';
import { EDITAL_PUBLICO_JAQUIRANA } from './editalPublico.js';
import { COMUNS_JAQUIRANA, ESPECIFICOS_JAQUIRANA } from './textos.gerado.js';

export const MONTAGEM_JAQUIRANA_2026: MontagemConcurso = {
  slug: 'jaquirana-rs-2026',
  nome: 'Concurso da Prefeitura de Jaquirana-RS 2026/27',
  banca: 'Legalle',
  orgao: 'Prefeitura Municipal de Jaquirana',
  municipio: 'Jaquirana',
  uf: 'RS',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [
    {
      titulo: 'Página do concurso na Legalle',
      url: 'https://portal.editais.legalleconcursos.com.br/edital/ver/2587',
    },
  ],
  cargos: CARGOS_JAQUIRANA.map((c) =>
    montarCargo(
      c,
      PROVAS_JAQUIRANA,
      COMUNS_JAQUIRANA[COMUNS_DO_CARGO_JAQUIRANA[c.codigo]!]!,
      ESPECIFICOS_JAQUIRANA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_JAQUIRANA,
};
