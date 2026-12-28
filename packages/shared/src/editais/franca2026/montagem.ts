/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/franca-sp-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_FRANCA, COMUNS_DO_CARGO_FRANCA, PROVAS_FRANCA } from './cargos.js';
import { EDITAL_PUBLICO_FRANCA } from './editalPublico.js';
import { COMUNS_FRANCA, ESPECIFICOS_FRANCA } from './textos.gerado.js';

export const MONTAGEM_FRANCA_2026: MontagemConcurso = {
  slug: 'franca-sp-2026',
  nome: 'Concurso da Prefeitura de Franca-SP 2026/27',
  banca: 'IBAM',
  orgao: 'Prefeitura Municipal de Franca',
  municipio: 'Franca',
  uf: 'SP',
  ano: 2026,
  dataProva: '2027-02-28',
  links: [{ titulo: 'Inscrições no IBAM-SP', url: 'https://www.ibamsp-concursos.org.br' }],
  cargos: CARGOS_FRANCA.map((c) =>
    montarCargo(
      c,
      PROVAS_FRANCA,
      COMUNS_FRANCA[COMUNS_DO_CARGO_FRANCA[c.codigo]!]!,
      ESPECIFICOS_FRANCA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_FRANCA,
};
