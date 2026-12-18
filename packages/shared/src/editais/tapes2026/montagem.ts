/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/tapes-rs-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_TAPES, COMUNS_DO_CARGO_TAPES, PROVAS_TAPES } from './cargos.js';
import { EDITAL_PUBLICO_TAPES } from './editalPublico.js';
import { COMUNS_TAPES, ESPECIFICOS_TAPES } from './textos.gerado.js';

export const MONTAGEM_TAPES_2026: MontagemConcurso = {
  slug: 'tapes-rs-2026',
  nome: 'Concurso da Prefeitura de Tapes-RS 2026/27',
  banca: 'Legalle',
  orgao: "Município de Tapes",
  municipio: "Tapes",
  uf: 'RS',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [{"titulo": "Página do concurso na Legalle", "url": "https://portal.editais.legalleconcursos.com.br/edital/ver/2580"}],
  cargos: CARGOS_TAPES.map((c) =>
    montarCargo(c, PROVAS_TAPES, COMUNS_TAPES[COMUNS_DO_CARGO_TAPES[c.codigo]!]!, ESPECIFICOS_TAPES[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_TAPES,
};
