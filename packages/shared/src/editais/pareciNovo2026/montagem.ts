/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/pareci-novo-rs-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_PARECI_NOVO, COMUNS_DO_CARGO_PARECI_NOVO, PROVAS_PARECI_NOVO } from './cargos.js';
import { EDITAL_PUBLICO_PARECI_NOVO } from './editalPublico.js';
import { COMUNS_PARECI_NOVO, ESPECIFICOS_PARECI_NOVO } from './textos.gerado.js';

export const MONTAGEM_PARECI_NOVO_2026: MontagemConcurso = {
  slug: 'pareci-novo-rs-2026',
  nome: 'Concurso da Prefeitura de Pareci Novo-RS 2026/27',
  banca: 'Instituto Objetiva',
  orgao: "Município de Pareci Novo",
  municipio: "Pareci Novo",
  uf: 'RS',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [{"titulo": "Página do concurso no Instituto Objetiva", "url": "https://concursos.objetivas.com.br/informacoes/2634/"}],
  cargos: CARGOS_PARECI_NOVO.map((c) =>
    montarCargo(c, PROVAS_PARECI_NOVO, COMUNS_PARECI_NOVO[COMUNS_DO_CARGO_PARECI_NOVO[c.codigo]!]!, ESPECIFICOS_PARECI_NOVO[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_PARECI_NOVO,
};
