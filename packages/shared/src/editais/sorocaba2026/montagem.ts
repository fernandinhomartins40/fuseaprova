/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/sorocaba-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_SOROCABA, COMUNS_DO_CARGO_SOROCABA, PROVAS_SOROCABA } from './cargos.js';
import { EDITAL_PUBLICO_SOROCABA } from './editalPublico.js';
import { COMUNS_SOROCABA, ESPECIFICOS_SOROCABA } from './textos.gerado.js';

export const MONTAGEM_SOROCABA_2026: MontagemConcurso = {
  slug: 'sorocaba-sp-2026',
  nome: 'Concurso da Prefeitura de Sorocaba-SP 2026/27',
  banca: 'FCC',
  orgao: 'Prefeitura Municipal de Sorocaba',
  municipio: 'Sorocaba',
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-04-04',
  links: [{ titulo: 'Site da FCC (inscrição)', url: 'https://www.concursosfcc.com.br' }],
  cargos: CARGOS_SOROCABA.map((c) =>
    montarCargo(
      c,
      PROVAS_SOROCABA,
      COMUNS_SOROCABA[COMUNS_DO_CARGO_SOROCABA[c.codigo]!]!,
      ESPECIFICOS_SOROCABA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_SOROCABA,
};
