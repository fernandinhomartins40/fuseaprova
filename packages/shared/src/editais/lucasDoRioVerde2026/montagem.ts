/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/lucas-do-rio-verde-mt-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_LUCAS_DO_RIO_VERDE, COMUNS_DO_CARGO_LUCAS_DO_RIO_VERDE, PROVAS_LUCAS_DO_RIO_VERDE } from './cargos.js';
import { EDITAL_PUBLICO_LUCAS_DO_RIO_VERDE } from './editalPublico.js';
import { COMUNS_LUCAS_DO_RIO_VERDE, ESPECIFICOS_LUCAS_DO_RIO_VERDE } from './textos.gerado.js';

export const MONTAGEM_LUCAS_DO_RIO_VERDE_2026: MontagemConcurso = {
  slug: 'lucas-do-rio-verde-mt-2026',
  nome: 'Concurso da Prefeitura de Lucas do Rio Verde-MT 2026/27',
  banca: 'Selecon',
  orgao: "Prefeitura Municipal de Lucas do Rio Verde",
  municipio: "Lucas do Rio Verde",
  uf: 'MT',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [{"titulo": "Página do concurso na Selecon", "url": "https://selecon-mt.selecao.net.br/informacoes/109/"}],
  cargos: CARGOS_LUCAS_DO_RIO_VERDE.map((c) =>
    montarCargo(c, PROVAS_LUCAS_DO_RIO_VERDE, COMUNS_LUCAS_DO_RIO_VERDE[COMUNS_DO_CARGO_LUCAS_DO_RIO_VERDE[c.codigo]!]!, ESPECIFICOS_LUCAS_DO_RIO_VERDE[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_LUCAS_DO_RIO_VERDE,
};
