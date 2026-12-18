/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/brochier-rs-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_BROCHIER, COMUNS_DO_CARGO_BROCHIER, PROVAS_BROCHIER } from './cargos.js';
import { EDITAL_PUBLICO_BROCHIER } from './editalPublico.js';
import { COMUNS_BROCHIER, ESPECIFICOS_BROCHIER } from './textos.gerado.js';

export const MONTAGEM_BROCHIER_2026: MontagemConcurso = {
  slug: 'brochier-rs-2026',
  nome: 'Concurso da Prefeitura de Brochier-RS 2026/27',
  banca: 'Legalle Concursos',
  orgao: "Prefeitura Municipal de Brochier",
  municipio: "Brochier",
  uf: 'RS',
  ano: 2026,
  dataProva: '2027-02-13',
  links: [{"titulo": "Página do concurso na Legalle Concursos", "url": "https://portal.editais.legalleconcursos.com.br/edital/ver/2585"}],
  cargos: CARGOS_BROCHIER.map((c) =>
    montarCargo(c, PROVAS_BROCHIER, COMUNS_BROCHIER[COMUNS_DO_CARGO_BROCHIER[c.codigo]!]!, ESPECIFICOS_BROCHIER[c.codigo]!),
  ),
  edital: EDITAL_PUBLICO_BROCHIER,
};
