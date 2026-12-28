/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/angra-dos-reis-rj-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_ANGRA_DOS_REIS,
  COMUNS_DO_CARGO_ANGRA_DOS_REIS,
  PROVAS_ANGRA_DOS_REIS,
} from './cargos.js';
import { EDITAL_PUBLICO_ANGRA_DOS_REIS } from './editalPublico.js';
import { COMUNS_ANGRA_DOS_REIS, ESPECIFICOS_ANGRA_DOS_REIS } from './textos.gerado.js';

export const MONTAGEM_ANGRA_DOS_REIS_2026: MontagemConcurso = {
  slug: 'angra-dos-reis-rj-2026',
  nome: 'Concurso da Guarda Civil Municipal de Angra dos Reis-RJ 2026/27',
  banca: 'IDIB',
  orgao: 'Prefeitura Municipal de Angra dos Reis',
  municipio: 'Angra dos Reis',
  uf: 'RJ',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [{ titulo: 'Página do concurso no IDIB', url: 'https://concurso.idib.org.br/' }],
  cargos: CARGOS_ANGRA_DOS_REIS.map((c) =>
    montarCargo(
      c,
      PROVAS_ANGRA_DOS_REIS,
      COMUNS_ANGRA_DOS_REIS[COMUNS_DO_CARGO_ANGRA_DOS_REIS[c.codigo]!]!,
      ESPECIFICOS_ANGRA_DOS_REIS[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_ANGRA_DOS_REIS,
};
