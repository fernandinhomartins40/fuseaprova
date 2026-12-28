/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/luislandia-mg-2026/edital.json. Não edite à mão. */
import { montarCargo, type MontagemConcurso } from '../montagem.js';
import { CARGOS_LUISLANDIA, COMUNS_DO_CARGO_LUISLANDIA, PROVAS_LUISLANDIA } from './cargos.js';
import { EDITAL_PUBLICO_LUISLANDIA } from './editalPublico.js';
import { COMUNS_LUISLANDIA, ESPECIFICOS_LUISLANDIA } from './textos.gerado.js';

export const MONTAGEM_LUISLANDIA_2026: MontagemConcurso = {
  slug: 'luislandia-mg-2026',
  nome: 'Concurso da Prefeitura de Luislândia-MG 2026/27',
  banca: 'Cotec-Fadenor',
  orgao: 'Prefeitura Municipal de Luislândia',
  municipio: 'Luislândia',
  uf: 'MG',
  ano: 2026,
  dataProva: '2027-01-31',
  links: [
    {
      titulo: 'Página do concurso na COTEC/FADENOR',
      url: 'https://www.cotec.fadenor.com.br/informacoes/37/',
    },
  ],
  cargos: CARGOS_LUISLANDIA.map((c) =>
    montarCargo(
      c,
      PROVAS_LUISLANDIA,
      COMUNS_LUISLANDIA[COMUNS_DO_CARGO_LUISLANDIA[c.codigo]!]!,
      ESPECIFICOS_LUISLANDIA[c.codigo]!,
    ),
  ),
  edital: EDITAL_PUBLICO_LUISLANDIA,
};
