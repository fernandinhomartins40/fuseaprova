/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/aparecida-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_APARECIDA, COMUNS_DO_CARGO_APARECIDA, PROVAS_APARECIDA } from './cargos.js';
import { EDITAL_PUBLICO_APARECIDA } from './editalPublico.js';
import { COMUNS_APARECIDA, ESPECIFICOS_APARECIDA } from './textos.gerado.js';

export const MONTAGEM_APARECIDA_2026: MontagemConcurso = {
  slug: 'aparecida-sp-2026',
  nome: 'Concurso da Prefeitura de Aparecida-SP 2026/27',
  banca: 'Avança SP',
  orgao: 'Prefeitura Municipal de Aparecida',
  municipio: 'Aparecida',
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-02-28',
  links: [
    {
      titulo: 'Página do concurso na Avança SP',
      url: 'https://www.avancasp.org.br/informacoes/301/',
    },
  ],
  cargos: CARGOS_APARECIDA.map((c) =>
    montarCargo(
      c,
      PROVAS_APARECIDA,
      COMUNS_APARECIDA[COMUNS_DO_CARGO_APARECIDA[c.codigo]!]!,
      ESPECIFICOS_APARECIDA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_APARECIDA,
};
