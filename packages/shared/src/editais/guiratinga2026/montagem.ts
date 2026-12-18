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
  links: [{"titulo": "Instituto Selecon (banca)", "url": "https://selecon.org.br/"}],
  cargos: CARGOS_GUIRATINGA.map((c) =>
    montarCargo(c, PROVAS_GUIRATINGA, COMUNS_GUIRATINGA[COMUNS_DO_CARGO_GUIRATINGA[c.codigo]!]!, ESPECIFICOS_GUIRATINGA[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_GUIRATINGA,
};
