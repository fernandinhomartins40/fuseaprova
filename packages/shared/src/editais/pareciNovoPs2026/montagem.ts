/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/pareci-novo-rs-2026-ps/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_PARECI_NOVO_PS,
  COMUNS_DO_CARGO_PARECI_NOVO_PS,
  PROVAS_PARECI_NOVO_PS,
} from './cargos.js';
import { EDITAL_PUBLICO_PARECI_NOVO_PS } from './editalPublico.js';
import { COMUNS_PARECI_NOVO_PS, ESPECIFICOS_PARECI_NOVO_PS } from './textos.gerado.js';

export const MONTAGEM_PARECI_NOVO_PS_2026: MontagemConcurso = {
  slug: 'pareci-novo-rs-2026-ps',
  nome: 'Processo Seletivo da Prefeitura de Pareci Novo-RS 2026/27',
  banca: 'Objetiva',
  orgao: 'Prefeitura Municipal de Pareci Novo',
  municipio: 'Pareci Novo',
  uf: 'RS',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [
    {
      titulo: 'Página do processo seletivo no Instituto Objetiva',
      url: 'https://objetivas.selecao.net.br/informacoes/2651/',
    },
  ],
  cargos: CARGOS_PARECI_NOVO_PS.map((c) =>
    montarCargo(
      c,
      PROVAS_PARECI_NOVO_PS,
      COMUNS_PARECI_NOVO_PS[COMUNS_DO_CARGO_PARECI_NOVO_PS[c.codigo]!]!,
      ESPECIFICOS_PARECI_NOVO_PS[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_PARECI_NOVO_PS,
};
