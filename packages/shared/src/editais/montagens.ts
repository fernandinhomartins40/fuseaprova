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
import { MONTAGEM_SANTA_TERESA_2026 } from './santaTeresa2026/montagem.js';
import { MONTAGEM_BIRIGUI_2026 } from './birigui2026/montagem.js';
import { MONTAGEM_MESOPOLIS_2026 } from './mesopolis2026/montagem.js';
import { MONTAGEM_DEFENSORIA_DF_2026 } from './defensoriaDf2026/montagem.js';
import { MONTAGEM_PIRANGUINHO_2026 } from './piranguinho2026/montagem.js';
import { MONTAGEM_SAO_GONCALO_2026 } from './saoGoncalo2026/montagem.js';
import { MONTAGEM_CASCAVEL_2026 } from './cascavel2026/montagem.js';
import { MONTAGEM_CAMPINA_GRANDE_2026 } from './campinaGrande2026/montagem.js';
import { MONTAGEM_GRAMADO_2026 } from './gramado2026/montagem.js';
import { MONTAGEM_CORUMBAIBA_2026 } from './corumbaiba2026/montagem.js';
import { MONTAGEM_CAMPO_LIMPO_DE_GOIAS_2026 } from './campoLimpoDeGoias2026/montagem.js';
import { MONTAGEM_ITAITINGA_2026 } from './itaitinga2026/montagem.js';
import { MONTAGEM_SOLONOPOLE_2026 } from './solonopole2026/montagem.js';
import { MONTAGEM_SILVANIA_2026 } from './silvania2026/montagem.js';
import { MONTAGEM_KALORE_2026 } from './kalore2026/montagem.js';
import { MONTAGEM_GUARACIABA_2026 } from './guaraciaba2026/montagem.js';
import { MONTAGEM_PARNAIBA_2026 } from './parnaiba2026/montagem.js';
import { MONTAGEM_GLORIA_DO_GOITA_2026 } from './gloriaDoGoita2026/montagem.js';
import { MONTAGEM_BALNEARIO_RINCAO_2026 } from './balnearioRincao2026/montagem.js';
import { MONTAGEM_CAPAO_BONITO_DO_SUL_2026 } from './capaoBonitoDoSul2026/montagem.js';
import { MONTAGEM_CAMARA_CUIABA_2026 } from './camaraCuiaba2026/montagem.js';
import { MONTAGEM_PARAGUACU_2026 } from './paraguacu2026/montagem.js';
import { MONTAGEM_UNIAO_2026 } from './uniao2026/montagem.js';
import { MONTAGEM_NOVA_MAMORE_2026 } from './novaMamore2026/montagem.js';
import { MONTAGEM_PERIQUITO_2026 } from './periquito2026/montagem.js';
import { MONTAGEM_JANDIRA_2026 } from './jandira2026/montagem.js';
import { MONTAGEM_JANDIRA_MEDIO_2026 } from './jandiraMedio2026/montagem.js';
import { MONTAGEM_NOVO_SAO_JOAQUIM_2026 } from './novoSaoJoaquim2026/montagem.js';
import { MONTAGEM_SANTA_RITA_DE_JACUTINGA_2026 } from './santaRitaDeJacutinga2026/montagem.js';
import { MONTAGEM_AGUA_BOA_2026 } from './aguaBoa2026/montagem.js';
import { MONTAGEM_ITUETA_2026 } from './itueta2026/montagem.js';
import { MONTAGEM_CAPARAO_2026 } from './caparao2026/montagem.js';
import { MONTAGEM_ANGRA_DOS_REIS_2026 } from './angraDosReis2026/montagem.js';
import { MONTAGEM_LUISLANDIA_2026 } from './luislandia2026/montagem.js';
import { MONTAGEM_PATIS_2026 } from './patis2026/montagem.js';
import { MONTAGEM_SENA_MADUREIRA_2026 } from './senaMadureira2026/montagem.js';
import { MONTAGEM_CAMPINAS_2026 } from './campinas2026/montagem.js';
import { MONTAGEM_OSASCO_2026 } from './osasco2026/montagem.js';
import { MONTAGEM_JUREMA_2026 } from './jurema2026/montagem.js';
import { MONTAGEM_ANGICAL_DO_PIAUI_2026 } from './angicalDoPiaui2026/montagem.js';
import { MONTAGEM_ELESBAO_VELOSO_2026 } from './elesbaoVeloso2026/montagem.js';
import { MONTAGEM_DUARTINA_2026 } from './duartina2026/montagem.js';
import { MONTAGEM_CAMARA_TABOAO_DA_SERRA_2026 } from './camaraTaboaoDaSerra2026/montagem.js';
import { MONTAGEM_APARECIDA_2026 } from './aparecida2026/montagem.js';
import { MONTAGEM_SAO_MIGUEL_ARCANJO_2026 } from './saoMiguelArcanjo2026/montagem.js';
import { MONTAGEM_SANTANA_DE_PARNAIBA_2026 } from './santanaDeParnaiba2026/montagem.js';
import { MONTAGEM_PARINTINS_2026 } from './parintins2026/montagem.js';
import { MONTAGEM_CUSTODIA_2026 } from './custodia2026/montagem.js';
import { MONTAGEM_CAPELA_DO_ALTO_2026 } from './capelaDoAlto2026/montagem.js';
import { MONTAGEM_ARACATI_2026 } from './aracati2026/montagem.js';
import { MONTAGEM_JAQUIRANA_2026 } from './jaquirana2026/montagem.js';
import { MONTAGEM_LAGES_PS_2026 } from './lagesPs2026/montagem.js';
import { MONTAGEM_FRANCA_2026 } from './franca2026/montagem.js';
import { MONTAGEM_SOROCABA_2026 } from './sorocaba2026/montagem.js';
import { MONTAGEM_SAO_JOSE_DO_DIVINO_2026 } from './saoJoseDoDivino2026/montagem.js';
import { MONTAGEM_NOVA_PONTE_2026 } from './novaPonte2026/montagem.js';
import { MONTAGEM_SANTA_BARBARA_DO_TUGURIO_2026 } from './santaBarbaraDoTugurio2026/montagem.js';
import { MONTAGEM_CAMARA_PETROLINA_2026 } from './camaraPetrolina2026/montagem.js';
import { MONTAGEM_TRES_ARROIOS_2026 } from './tresArroios2026/montagem.js';
import { MONTAGEM_HULHA_NEGRA_2026 } from './hulhanegra2026/montagem.js';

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
  MONTAGEM_SANTA_TERESA_2026,
  MONTAGEM_BIRIGUI_2026,
  MONTAGEM_MESOPOLIS_2026,
  MONTAGEM_DEFENSORIA_DF_2026,
  MONTAGEM_PIRANGUINHO_2026,
  MONTAGEM_SAO_GONCALO_2026,
  MONTAGEM_CASCAVEL_2026,
  MONTAGEM_CAMPINA_GRANDE_2026,
  MONTAGEM_GRAMADO_2026,
  MONTAGEM_CORUMBAIBA_2026,
  MONTAGEM_CAMPO_LIMPO_DE_GOIAS_2026,
  MONTAGEM_ITAITINGA_2026,
  MONTAGEM_SOLONOPOLE_2026,
  MONTAGEM_SILVANIA_2026,
  MONTAGEM_KALORE_2026,
  MONTAGEM_GUARACIABA_2026,
  MONTAGEM_PARNAIBA_2026,
  MONTAGEM_GLORIA_DO_GOITA_2026,
  MONTAGEM_BALNEARIO_RINCAO_2026,
  MONTAGEM_CAPAO_BONITO_DO_SUL_2026,
  MONTAGEM_CAMARA_CUIABA_2026,
  MONTAGEM_PARAGUACU_2026,
  MONTAGEM_UNIAO_2026,
  MONTAGEM_NOVA_MAMORE_2026,
  MONTAGEM_PERIQUITO_2026,
  MONTAGEM_JANDIRA_2026,
  MONTAGEM_JANDIRA_MEDIO_2026,
  MONTAGEM_NOVO_SAO_JOAQUIM_2026,
  MONTAGEM_SANTA_RITA_DE_JACUTINGA_2026,
  MONTAGEM_AGUA_BOA_2026,
  MONTAGEM_ITUETA_2026,
  MONTAGEM_CAPARAO_2026,
  MONTAGEM_ANGRA_DOS_REIS_2026,
  MONTAGEM_LUISLANDIA_2026,
  MONTAGEM_PATIS_2026,
  MONTAGEM_SENA_MADUREIRA_2026,
  MONTAGEM_CAMPINAS_2026,
  MONTAGEM_OSASCO_2026,
  MONTAGEM_JUREMA_2026,
  MONTAGEM_ANGICAL_DO_PIAUI_2026,
  MONTAGEM_ELESBAO_VELOSO_2026,
  MONTAGEM_DUARTINA_2026,
  MONTAGEM_CAMARA_TABOAO_DA_SERRA_2026,
  MONTAGEM_APARECIDA_2026,
  MONTAGEM_SAO_MIGUEL_ARCANJO_2026,
  MONTAGEM_SANTANA_DE_PARNAIBA_2026,
  MONTAGEM_PARINTINS_2026,
  MONTAGEM_CUSTODIA_2026,
  MONTAGEM_CAPELA_DO_ALTO_2026,
  MONTAGEM_ARACATI_2026,
  MONTAGEM_JAQUIRANA_2026,
  MONTAGEM_LAGES_PS_2026,
  MONTAGEM_FRANCA_2026,
  MONTAGEM_SOROCABA_2026,
  MONTAGEM_SAO_JOSE_DO_DIVINO_2026,
  MONTAGEM_NOVA_PONTE_2026,
  MONTAGEM_SANTA_BARBARA_DO_TUGURIO_2026,
  MONTAGEM_CAMARA_PETROLINA_2026,
  MONTAGEM_TRES_ARROIOS_2026,
  MONTAGEM_HULHA_NEGRA_2026,
];
