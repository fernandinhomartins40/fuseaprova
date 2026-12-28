/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/sena-madureira-ac-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_SENA_MADUREIRA,
  COMUNS_DO_CARGO_SENA_MADUREIRA,
  PROVAS_SENA_MADUREIRA,
} from './cargos.js';
import { EDITAL_PUBLICO_SENA_MADUREIRA } from './editalPublico.js';
import { COMUNS_SENA_MADUREIRA, ESPECIFICOS_SENA_MADUREIRA } from './textos.gerado.js';

export const MONTAGEM_SENA_MADUREIRA_2026: MontagemConcurso = {
  slug: 'sena-madureira-ac-2026',
  nome: 'Processo Seletivo da Educação de Sena Madureira-AC 2026/27',
  banca: 'IDIB',
  orgao: 'Prefeitura Municipal de Sena Madureira',
  municipio: 'Sena Madureira',
  uf: 'AC',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [{ titulo: 'Página do processo seletivo no IDIB', url: 'https://concurso.idib.org.br/' }],
  cargos: CARGOS_SENA_MADUREIRA.map((c) =>
    montarCargo(
      c,
      PROVAS_SENA_MADUREIRA,
      COMUNS_SENA_MADUREIRA[COMUNS_DO_CARGO_SENA_MADUREIRA[c.codigo]!]!,
      ESPECIFICOS_SENA_MADUREIRA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_SENA_MADUREIRA,
};
