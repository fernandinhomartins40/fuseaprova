/**
 * Registro das montagens. Fica fora de `./index.ts` porque leva o conteúdo programático inteiro, que
 * só o comando `concurso:montar` da API usa.
 */
import { MONTAGEM_BELMONTE_2026 } from './belmonte2026/montagem.js';
import { MONTAGEM_ITAPEMA_2026 } from './itapema2026/montagem.js';
import type { MontagemConcurso } from './montagem.js';
import { MONTAGEM_VARGEM_2026 } from './vargem2026/montagem.js';
import { MONTAGEM_LUCAS_DO_RIO_VERDE_2026 } from './lucasDoRioVerde2026/montagem.js';
import { MONTAGEM_GUIRATINGA_2026 } from './guiratinga2026/montagem.js';
import { MONTAGEM_CHAPECO_2026 } from './chapeco2026/montagem.js';
import { MONTAGEM_SAO_JORGE_DO_IVAI_2026 } from './saoJorgeDoIvai2026/montagem.js';
import { MONTAGEM_RIQUEZA_2026 } from './riqueza2026/montagem.js';
import { MONTAGEM_CAMARA_PARANAGUA_2026 } from './camaraParanagua2026/montagem.js';
import { MONTAGEM_BROCHIER_2026 } from './brochier2026/montagem.js';
import { MONTAGEM_VERA_CRUZ_2026 } from './veraCruz2026/montagem.js';
import { MONTAGEM_SANTA_LUZIA_PB_2026 } from './santaLuziaPb2026/montagem.js';
import { MONTAGEM_SAPUCAIA_DO_SUL_2026 } from './sapucaiaDoSul2026/montagem.js';
import { MONTAGEM_BALNEARIO_CAMBORIU_2026 } from './balnearioCamboriu2026/montagem.js';
import { MONTAGEM_CAMARA_SIMOES_FILHO_2026 } from './camaraSimoesFilho2026/montagem.js';
import { MONTAGEM_VITORIA_DAS_MISSOES_2026 } from './vitoriaDasMissoes2026/montagem.js';
import { MONTAGEM_SANTA_LUZIA_MG_2026 } from './santaLuziaMg2026/montagem.js';
import { MONTAGEM_ITU_2026 } from './itu2026/montagem.js';
import { MONTAGEM_SAO_JOSE_DOS_PINHAIS_2026 } from './saoJoseDosPinhais2026/montagem.js';
import { MONTAGEM_CLAUDIO_2026 } from './claudio2026/montagem.js';
import { MONTAGEM_LAGOA_SANTA_2026 } from './lagoaSanta2026/montagem.js';
import { MONTAGEM_EXTREMA_2026 } from './extrema2026/montagem.js';

export type { CargoDaMontagem, MontagemConcurso } from './montagem.js';

export const MONTAGENS: readonly MontagemConcurso[] = [
  MONTAGEM_ITAPEMA_2026,
  MONTAGEM_BELMONTE_2026,
  MONTAGEM_VARGEM_2026,
  MONTAGEM_LUCAS_DO_RIO_VERDE_2026,
  MONTAGEM_GUIRATINGA_2026,
  MONTAGEM_CHAPECO_2026,
  MONTAGEM_SAO_JORGE_DO_IVAI_2026,
  MONTAGEM_RIQUEZA_2026,
  MONTAGEM_CAMARA_PARANAGUA_2026,
  MONTAGEM_BROCHIER_2026,
  MONTAGEM_VERA_CRUZ_2026,
  MONTAGEM_SANTA_LUZIA_PB_2026,
  MONTAGEM_SAPUCAIA_DO_SUL_2026,
  MONTAGEM_BALNEARIO_CAMBORIU_2026,
  MONTAGEM_CAMARA_SIMOES_FILHO_2026,
  MONTAGEM_VITORIA_DAS_MISSOES_2026,
  MONTAGEM_SANTA_LUZIA_MG_2026,
  MONTAGEM_ITU_2026,
  MONTAGEM_SAO_JOSE_DOS_PINHAIS_2026,
  MONTAGEM_CLAUDIO_2026,
  MONTAGEM_LAGOA_SANTA_2026,
  MONTAGEM_EXTREMA_2026,
];
