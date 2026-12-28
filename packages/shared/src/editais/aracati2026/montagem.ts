/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/aracati-ce-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_ARACATI, COMUNS_DO_CARGO_ARACATI, PROVAS_ARACATI } from './cargos.js';
import { EDITAL_PUBLICO_ARACATI } from './editalPublico.js';
import { COMUNS_ARACATI, ESPECIFICOS_ARACATI } from './textos.gerado.js';

export const MONTAGEM_ARACATI_2026: MontagemConcurso = {
  slug: 'aracati-ce-2026',
  nome: 'Concurso da Prefeitura de Aracati-CE 2026/27',
  banca: 'FCPC',
  orgao: 'Prefeitura Municipal de Aracati',
  municipio: 'Aracati',
  uf: 'CE',
  ano: 2026,
  dataProva: '2027-02-28',
  links: [
    {
      titulo: 'Página do concurso na Central de Concursos da FCPC/UFC',
      url: 'https://centraldeconcursos.fcpc.ufc.br',
    },
  ],
  cargos: CARGOS_ARACATI.map((c) =>
    montarCargo(
      c,
      PROVAS_ARACATI,
      COMUNS_ARACATI[COMUNS_DO_CARGO_ARACATI[c.codigo]!]!,
      ESPECIFICOS_ARACATI[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_ARACATI,
};
