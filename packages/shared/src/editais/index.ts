/**
 * D53: registro dos editais. Concurso novo = uma pasta `editais/<concurso>/` com o `PacoteEdital`
 * e uma linha aqui (passo a passo em docs/NOVO-CONCURSO.md).
 */
import type { PacoteEdital } from './pacote.js';
import { PACOTE_BELMONTE_2026 } from './belmonte2026/pacote.js';
import { PACOTE_ITAPEMA_2026 } from './itapema2026/pacote.js';
import { PACOTE_PALMITAL_2026 } from './palmital2026/pacote.js';
import { PACOTE_VARGEM_2026 } from './vargem2026/pacote.js';
import { PACOTE_MAJOR_GERCINO_2026 } from './majorGercino2026/pacote.js';
import { PACOTE_CANELINHA_2026 } from './canelinha2026/pacote.js';
import { PACOTE_CAMARA_PINHAO_2026 } from './camaraPinhao2026/pacote.js';
import { PACOTE_SENGES_2026 } from './senges2026/pacote.js';
import { PACOTE_PARAISO_2026 } from './paraiso2026/pacote.js';
import { PACOTE_PENAPOLIS_2026 } from './penapolis2026/pacote.js';
import { PACOTE_BRACO_DO_TROMBUDO_2026 } from './bracoDoTrombudo2026/pacote.js';
import { PACOTE_UNIAO_DO_OESTE_2026 } from './uniaoDoOeste2026/pacote.js';
import { PACOTE_IMBUIA_2026 } from './imbuia2026/pacote.js';
import { PACOTE_PIRAQUARA_2026 } from './piraquara2026/pacote.js';
import { PACOTE_CAMARA_QUATRO_BARRAS_2026 } from './camaraQuatroBarras2026/pacote.js';
import { PACOTE_PAICANDU_2026 } from './paicandu2026/pacote.js';
import { PACOTE_ITAGUAJE_2026 } from './itaguaje2026/pacote.js';
import { PACOTE_CORREIA_PINTO_2026 } from './correiaPinto2026/pacote.js';
import { PACOTE_CURITIBANOS_2026 } from './curitibanos2026/pacote.js';
import { PACOTE_CAMARA_AGUAS_FRIAS_2026 } from './camaraAguasFrias2026/pacote.js';
import { PACOTE_PARECI_NOVO_2026 } from './pareciNovo2026/pacote.js';
import { PACOTE_COSTA_RICA_2026 } from './costaRica2026/pacote.js';
import { PACOTE_VILA_FLORES_2026 } from './vilaFlores2026/pacote.js';
import { PACOTE_TAPES_2026 } from './tapes2026/pacote.js';
import { PACOTE_SANTANA_DA_BOA_VISTA_2026 } from './santanaDaBoaVista2026/pacote.js';
import { PACOTE_BORBOREMA_2026 } from './borborema2026/pacote.js';
import { PACOTE_TIJUCAS_2026 } from './tijucas2026/pacote.js';
import { PACOTE_BARRA_DO_GARCAS_2026 } from './barraDoGarcas2026/pacote.js';
import { PACOTE_LUCAS_DO_RIO_VERDE_2026 } from './lucasDoRioVerde2026/pacote.js';
import { PACOTE_GUIRATINGA_2026 } from './guiratinga2026/pacote.js';
import { PACOTE_CHAPECO_2026 } from './chapeco2026/pacote.js';
import { PACOTE_SAO_JORGE_DO_IVAI_2026 } from './saoJorgeDoIvai2026/pacote.js';
import { PACOTE_RIQUEZA_2026 } from './riqueza2026/pacote.js';
import { PACOTE_CAMARA_PARANAGUA_2026 } from './camaraParanagua2026/pacote.js';
import { PACOTE_BROCHIER_2026 } from './brochier2026/pacote.js';
import { PACOTE_VERA_CRUZ_2026 } from './veraCruz2026/pacote.js';
import { PACOTE_SANTA_LUZIA_PB_2026 } from './santaLuziaPb2026/pacote.js';
import { PACOTE_SAPUCAIA_DO_SUL_2026 } from './sapucaiaDoSul2026/pacote.js';
import { PACOTE_BALNEARIO_CAMBORIU_2026 } from './balnearioCamboriu2026/pacote.js';
import { PACOTE_CAMARA_SIMOES_FILHO_2026 } from './camaraSimoesFilho2026/pacote.js';
import { PACOTE_VITORIA_DAS_MISSOES_2026 } from './vitoriaDasMissoes2026/pacote.js';
import { PACOTE_SANTA_LUZIA_MG_2026 } from './santaLuziaMg2026/pacote.js';
import { PACOTE_ITU_2026 } from './itu2026/pacote.js';
import { PACOTE_SAO_JOSE_DOS_PINHAIS_2026 } from './saoJoseDosPinhais2026/pacote.js';
import { PACOTE_CLAUDIO_2026 } from './claudio2026/pacote.js';
import { PACOTE_LAGOA_SANTA_2026 } from './lagoaSanta2026/pacote.js';
import { PACOTE_EXTREMA_2026 } from './extrema2026/pacote.js';

export * from './pacote.js';
export * from './editalPublico.js';

export const EDITAIS: readonly PacoteEdital[] = [
  PACOTE_PALMITAL_2026,
  PACOTE_ITAPEMA_2026,
  PACOTE_BELMONTE_2026,
  PACOTE_VARGEM_2026,
  PACOTE_MAJOR_GERCINO_2026,
  PACOTE_CANELINHA_2026,
  PACOTE_CAMARA_PINHAO_2026,
  PACOTE_SENGES_2026,
  PACOTE_PARAISO_2026,
  PACOTE_PENAPOLIS_2026,
  PACOTE_BRACO_DO_TROMBUDO_2026,
  PACOTE_UNIAO_DO_OESTE_2026,
  PACOTE_IMBUIA_2026,
  PACOTE_PIRAQUARA_2026,
  PACOTE_CAMARA_QUATRO_BARRAS_2026,
  PACOTE_PAICANDU_2026,
  PACOTE_ITAGUAJE_2026,
  PACOTE_CORREIA_PINTO_2026,
  PACOTE_CURITIBANOS_2026,
  PACOTE_CAMARA_AGUAS_FRIAS_2026,
  PACOTE_PARECI_NOVO_2026,
  PACOTE_COSTA_RICA_2026,
  PACOTE_VILA_FLORES_2026,
  PACOTE_TAPES_2026,
  PACOTE_SANTANA_DA_BOA_VISTA_2026,
  PACOTE_BORBOREMA_2026,
  PACOTE_TIJUCAS_2026,
  PACOTE_BARRA_DO_GARCAS_2026,
  PACOTE_LUCAS_DO_RIO_VERDE_2026,
  PACOTE_GUIRATINGA_2026,
  PACOTE_CHAPECO_2026,
  PACOTE_SAO_JORGE_DO_IVAI_2026,
  PACOTE_RIQUEZA_2026,
  PACOTE_CAMARA_PARANAGUA_2026,
  PACOTE_BROCHIER_2026,
  PACOTE_VERA_CRUZ_2026,
  PACOTE_SANTA_LUZIA_PB_2026,
  PACOTE_SAPUCAIA_DO_SUL_2026,
  PACOTE_BALNEARIO_CAMBORIU_2026,
  PACOTE_CAMARA_SIMOES_FILHO_2026,
  PACOTE_VITORIA_DAS_MISSOES_2026,
  PACOTE_SANTA_LUZIA_MG_2026,
  PACOTE_ITU_2026,
  PACOTE_SAO_JOSE_DOS_PINHAIS_2026,
  PACOTE_CLAUDIO_2026,
  PACOTE_LAGOA_SANTA_2026,
  PACOTE_EXTREMA_2026,
];

/** Pacote do concurso pelo `concursos.slug` (null = concurso ainda sem pacote). */
export function pacoteDoConcurso(slug: string | null | undefined): PacoteEdital | null {
  return EDITAIS.find((p) => p.slug === slug) ?? null;
}
