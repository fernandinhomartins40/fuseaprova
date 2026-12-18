/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/borborema-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_BORBOREMA, COMUNS_DO_CARGO_BORBOREMA, PROVAS_BORBOREMA } from './cargos.js';
import { EDITAL_PUBLICO_BORBOREMA } from './editalPublico.js';
import { COMUNS_BORBOREMA, ESPECIFICOS_BORBOREMA } from './textos.gerado.js';

export const MONTAGEM_BORBOREMA_2026: MontagemConcurso = {
  slug: 'borborema-sp-2026',
  nome: 'Concurso da Prefeitura de Borborema-SP 2026/27',
  banca: 'ABCP',
  orgao: "Prefeitura do Município de Borborema",
  municipio: "Borborema",
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [{"titulo": "Página do concurso na ABCP", "url": "https://abcp.selecao.net.br/informacoes/2882/"}],
  cargos: CARGOS_BORBOREMA.map((c) =>
    montarCargo(c, PROVAS_BORBOREMA, COMUNS_BORBOREMA[COMUNS_DO_CARGO_BORBOREMA[c.codigo]!]!, ESPECIFICOS_BORBOREMA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_BORBOREMA,
};
