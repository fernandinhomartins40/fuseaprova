/**
 * Registro das montagens. Fica fora de `./index.ts` porque leva o conteúdo programático inteiro, que
 * só o comando `concurso:montar` da API usa.
 */
import { MONTAGEM_BELMONTE_2026 } from './belmonte2026/montagem.js';
import { MONTAGEM_ITAPEMA_2026 } from './itapema2026/montagem.js';
import type { MontagemConcurso } from './montagem.js';
import { MONTAGEM_VARGEM_2026 } from './vargem2026/montagem.js';
import { MONTAGEM_MAJOR_GERCINO_2026 } from './majorGercino2026/montagem.js';
import { MONTAGEM_CANELINHA_2026 } from './canelinha2026/montagem.js';
import { MONTAGEM_CAMARA_PINHAO_2026 } from './camaraPinhao2026/montagem.js';
import { MONTAGEM_SENGES_2026 } from './senges2026/montagem.js';
import { MONTAGEM_PARAISO_2026 } from './paraiso2026/montagem.js';
import { MONTAGEM_PENAPOLIS_2026 } from './penapolis2026/montagem.js';
import { MONTAGEM_BRACO_DO_TROMBUDO_2026 } from './bracoDoTrombudo2026/montagem.js';
import { MONTAGEM_UNIAO_DO_OESTE_2026 } from './uniaoDoOeste2026/montagem.js';
import { MONTAGEM_IMBUIA_2026 } from './imbuia2026/montagem.js';
import { MONTAGEM_PIRAQUARA_2026 } from './piraquara2026/montagem.js';
import { MONTAGEM_CAMARA_QUATRO_BARRAS_2026 } from './camaraQuatroBarras2026/montagem.js';
import { MONTAGEM_PAICANDU_2026 } from './paicandu2026/montagem.js';
import { MONTAGEM_ITAGUAJE_2026 } from './itaguaje2026/montagem.js';
import { MONTAGEM_CORREIA_PINTO_2026 } from './correiaPinto2026/montagem.js';
import { MONTAGEM_CURITIBANOS_2026 } from './curitibanos2026/montagem.js';
import { MONTAGEM_CAMARA_AGUAS_FRIAS_2026 } from './camaraAguasFrias2026/montagem.js';
import { MONTAGEM_PARECI_NOVO_2026 } from './pareciNovo2026/montagem.js';
import { MONTAGEM_COSTA_RICA_2026 } from './costaRica2026/montagem.js';
import { MONTAGEM_VILA_FLORES_2026 } from './vilaFlores2026/montagem.js';
import { MONTAGEM_TAPES_2026 } from './tapes2026/montagem.js';
import { MONTAGEM_SANTANA_DA_BOA_VISTA_2026 } from './santanaDaBoaVista2026/montagem.js';
import { MONTAGEM_BORBOREMA_2026 } from './borborema2026/montagem.js';
import { MONTAGEM_TIJUCAS_2026 } from './tijucas2026/montagem.js';
import { MONTAGEM_BARRA_DO_GARCAS_2026 } from './barraDoGarcas2026/montagem.js';
import { MONTAGEM_SETE_BARRAS_2026 } from './seteBarras2026/montagem.js';
import { MONTAGEM_IRAPUA_2026 } from './irapua2026/montagem.js';
import { MONTAGEM_BAIA_DA_TRAICAO_2026 } from './baiaDaTraicao2026/montagem.js';
import { MONTAGEM_PORTO_BELO_PS_2026 } from './portoBeloPs2026/montagem.js';
import { MONTAGEM_LAJEADO_GRANDE_PS_2026 } from './lajeadoGrandePs2026/montagem.js';
import { MONTAGEM_NOVA_ALIANCA_DO_IVAI_2026 } from './novaAliancaDoIvai2026/montagem.js';
import { MONTAGEM_PINHAIS_2026 } from './pinhais2026/montagem.js';
import { MONTAGEM_ANCHIETA_2026 } from './anchieta2026/montagem.js';
import { MONTAGEM_PRINCESA_2026 } from './princesa2026/montagem.js';
import { MONTAGEM_TIO_HUGO_2026 } from './tioHugo2026/montagem.js';
import { MONTAGEM_CIM_AMFRI_2026 } from './cimAmfri2026/montagem.js';
import { MONTAGEM_DIVINOLANDIA_2026 } from './divinolandia2026/montagem.js';
import { MONTAGEM_CONISCA_2026 } from './conisca2026/montagem.js';
import { MONTAGEM_SALTO_DO_LONTRA_2026 } from './saltoDoLontra2026/montagem.js';
import { MONTAGEM_LAJEADO_GRANDE_2026 } from './lajeadoGrande2026/montagem.js';
import { MONTAGEM_RIQUEZA_PS_2026 } from './riquezaPs2026/montagem.js';
import { MONTAGEM_PINHAIS_003_2026 } from './pinhaisEdital0032026/montagem.js';
import { MONTAGEM_PARECI_NOVO_PS_2026 } from './pareciNovoPs2026/montagem.js';
import { MONTAGEM_SANTANA_DO_ACARAU_2026 } from './santanaDoAcarau2026/montagem.js';
import { MONTAGEM_GURJAO_2026 } from './gurjao2026/montagem.js';
import { MONTAGEM_PIRATINI_2026 } from './piratini2026/montagem.js';
import { MONTAGEM_FURB_2026 } from './furb2026/montagem.js';
import { MONTAGEM_IMA_SC_2026 } from './imaSc2026/montagem.js';
import { MONTAGEM_CAMARA_CACHOEIRO_2026 } from './camaraCachoeiro2026/montagem.js';

export type { CargoDaMontagem, MontagemConcurso } from './montagem.js';

export const MONTAGENS: readonly MontagemConcurso[] = [
  MONTAGEM_ITAPEMA_2026,
  MONTAGEM_BELMONTE_2026,
  MONTAGEM_VARGEM_2026,
  MONTAGEM_MAJOR_GERCINO_2026,
  MONTAGEM_CANELINHA_2026,
  MONTAGEM_CAMARA_PINHAO_2026,
  MONTAGEM_SENGES_2026,
  MONTAGEM_PARAISO_2026,
  MONTAGEM_PENAPOLIS_2026,
  MONTAGEM_BRACO_DO_TROMBUDO_2026,
  MONTAGEM_UNIAO_DO_OESTE_2026,
  MONTAGEM_IMBUIA_2026,
  MONTAGEM_PIRAQUARA_2026,
  MONTAGEM_CAMARA_QUATRO_BARRAS_2026,
  MONTAGEM_PAICANDU_2026,
  MONTAGEM_ITAGUAJE_2026,
  MONTAGEM_CORREIA_PINTO_2026,
  MONTAGEM_CURITIBANOS_2026,
  MONTAGEM_CAMARA_AGUAS_FRIAS_2026,
  MONTAGEM_PARECI_NOVO_2026,
  MONTAGEM_COSTA_RICA_2026,
  MONTAGEM_VILA_FLORES_2026,
  MONTAGEM_TAPES_2026,
  MONTAGEM_SANTANA_DA_BOA_VISTA_2026,
  MONTAGEM_BORBOREMA_2026,
  MONTAGEM_TIJUCAS_2026,
  MONTAGEM_BARRA_DO_GARCAS_2026,
  MONTAGEM_SETE_BARRAS_2026,
  MONTAGEM_IRAPUA_2026,
  MONTAGEM_BAIA_DA_TRAICAO_2026,
  MONTAGEM_PORTO_BELO_PS_2026,
  MONTAGEM_LAJEADO_GRANDE_PS_2026,
  MONTAGEM_NOVA_ALIANCA_DO_IVAI_2026,
  MONTAGEM_PINHAIS_2026,
  MONTAGEM_ANCHIETA_2026,
  MONTAGEM_PRINCESA_2026,
  MONTAGEM_TIO_HUGO_2026,
  MONTAGEM_CIM_AMFRI_2026,
  MONTAGEM_DIVINOLANDIA_2026,
  MONTAGEM_CONISCA_2026,
  MONTAGEM_SALTO_DO_LONTRA_2026,
  MONTAGEM_LAJEADO_GRANDE_2026,
  MONTAGEM_RIQUEZA_PS_2026,
  MONTAGEM_PINHAIS_003_2026,
  MONTAGEM_PARECI_NOVO_PS_2026,
  MONTAGEM_SANTANA_DO_ACARAU_2026,
  MONTAGEM_GURJAO_2026,
  MONTAGEM_PIRATINI_2026,
  MONTAGEM_FURB_2026,
  MONTAGEM_IMA_SC_2026,
  MONTAGEM_CAMARA_CACHOEIRO_2026,
];
