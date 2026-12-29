/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/camara-petrolina-pe-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import {
  CARGOS_CAMARA_PETROLINA,
  COMUNS_DO_CARGO_CAMARA_PETROLINA,
  PROVAS_CAMARA_PETROLINA,
} from './cargos.js';
import { EDITAL_PUBLICO_CAMARA_PETROLINA } from './editalPublico.js';
import { COMUNS_CAMARA_PETROLINA, ESPECIFICOS_CAMARA_PETROLINA } from './textos.gerado.js';

export const MONTAGEM_CAMARA_PETROLINA_2026: MontagemConcurso = {
  slug: 'camara-petrolina-pe-2026',
  nome: 'Concurso da Câmara de Petrolina-PE 2026/27',
  banca: 'Idecan',
  orgao: 'Câmara Municipal de Petrolina',
  municipio: 'Petrolina',
  uf: 'PE',
  ano: 2026,
  dataProva: '2027-02-28',
  links: [{ titulo: 'Página do concurso no Idecan', url: 'https://www.idecan.org.br/' }],
  cargos: CARGOS_CAMARA_PETROLINA.map((c) =>
    montarCargo(
      c,
      PROVAS_CAMARA_PETROLINA,
      COMUNS_CAMARA_PETROLINA[COMUNS_DO_CARGO_CAMARA_PETROLINA[c.codigo]!]!,
      ESPECIFICOS_CAMARA_PETROLINA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_CAMARA_PETROLINA,
};
