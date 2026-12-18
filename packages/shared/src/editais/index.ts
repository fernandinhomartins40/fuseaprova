/**
 * D53: registro dos editais. Concurso novo = uma pasta `editais/<concurso>/` com o `PacoteEdital`
 * e uma linha aqui (passo a passo em docs/NOVO-CONCURSO.md).
 */
import type { PacoteEdital } from './pacote.js';
import { PACOTE_BELMONTE_2026 } from './belmonte2026/pacote.js';
import { PACOTE_ITAPEMA_2026 } from './itapema2026/pacote.js';
import { PACOTE_PALMITAL_2026 } from './palmital2026/pacote.js';
import { PACOTE_VARGEM_2026 } from './vargem2026/pacote.js';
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
