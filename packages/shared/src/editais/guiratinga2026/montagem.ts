/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/guiratinga-mt-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_GUIRATINGA, COMUNS_DO_CARGO_GUIRATINGA, PROVAS_GUIRATINGA } from './cargos.js';
import { EDITAL_PUBLICO_GUIRATINGA } from './editalPublico.js';
import { COMUNS_GUIRATINGA, ESPECIFICOS_GUIRATINGA } from './textos.gerado.js';

export const MONTAGEM_GUIRATINGA_2026: MontagemConcurso = {
  slug: 'guiratinga-mt-2026',
  nome: 'Concurso da Prefeitura de Guiratinga-MT 2026/27',
  banca: 'Selecon',
  orgao: "Prefeitura Municipal de Guiratinga",
  municipio: "Guiratinga",
  uf: 'MT',
  ano: 2026,
  dataProva: '2027-02-14',
  links: [{"titulo": "Edital nº 001/2026 (Educação) na Selecon", "url": "https://selecon-mt.selecao.net.br/informacoes/107/"}, {"titulo": "Edital nº 002/2026 (Demais Secretarias) na Selecon", "url": "https://selecon-mt.selecao.net.br/informacoes/108/"}],
  cargos: CARGOS_GUIRATINGA.map((c) =>
    montarCargo(c, PROVAS_GUIRATINGA, COMUNS_GUIRATINGA[COMUNS_DO_CARGO_GUIRATINGA[c.codigo]!]!, ESPECIFICOS_GUIRATINGA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_GUIRATINGA,
};
