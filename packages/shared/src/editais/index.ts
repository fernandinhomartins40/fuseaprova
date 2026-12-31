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
import { PACOTE_SETE_BARRAS_2026 } from './seteBarras2026/pacote.js';
import { PACOTE_IRAPUA_2026 } from './irapua2026/pacote.js';
import { PACOTE_BAIA_DA_TRAICAO_2026 } from './baiaDaTraicao2026/pacote.js';
import { PACOTE_PORTO_BELO_PS_2026 } from './portoBeloPs2026/pacote.js';
import { PACOTE_LAJEADO_GRANDE_PS_2026 } from './lajeadoGrandePs2026/pacote.js';
import { PACOTE_NOVA_ALIANCA_DO_IVAI_2026 } from './novaAliancaDoIvai2026/pacote.js';
import { PACOTE_PINHAIS_2026 } from './pinhais2026/pacote.js';
import { PACOTE_ANCHIETA_2026 } from './anchieta2026/pacote.js';
import { PACOTE_PRINCESA_2026 } from './princesa2026/pacote.js';
import { PACOTE_TIO_HUGO_2026 } from './tioHugo2026/pacote.js';
import { PACOTE_CIM_AMFRI_2026 } from './cimAmfri2026/pacote.js';
import { PACOTE_DIVINOLANDIA_2026 } from './divinolandia2026/pacote.js';
import { PACOTE_CONISCA_2026 } from './conisca2026/pacote.js';
import { PACOTE_SALTO_DO_LONTRA_2026 } from './saltoDoLontra2026/pacote.js';
import { PACOTE_LAJEADO_GRANDE_2026 } from './lajeadoGrande2026/pacote.js';
import { PACOTE_RIQUEZA_PS_2026 } from './riquezaPs2026/pacote.js';
import { PACOTE_PINHAIS_003_2026 } from './pinhaisEdital0032026/pacote.js';
import { PACOTE_PARECI_NOVO_PS_2026 } from './pareciNovoPs2026/pacote.js';
import { PACOTE_SANTANA_DO_ACARAU_2026 } from './santanaDoAcarau2026/pacote.js';
import { PACOTE_GURJAO_2026 } from './gurjao2026/pacote.js';
import { PACOTE_PIRATINI_2026 } from './piratini2026/pacote.js';
import { PACOTE_FURB_2026 } from './furb2026/pacote.js';
import { PACOTE_IMA_SC_2026 } from './imaSc2026/pacote.js';
import { PACOTE_CAMARA_CACHOEIRO_2026 } from './camaraCachoeiro2026/pacote.js';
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
import { PACOTE_SANTA_TERESA_2026 } from './santaTeresa2026/pacote.js';
import { PACOTE_BIRIGUI_2026 } from './birigui2026/pacote.js';
import { PACOTE_MESOPOLIS_2026 } from './mesopolis2026/pacote.js';
import { PACOTE_DEFENSORIA_DF_2026 } from './defensoriaDf2026/pacote.js';
import { PACOTE_PIRANGUINHO_2026 } from './piranguinho2026/pacote.js';
import { PACOTE_SAO_GONCALO_2026 } from './saoGoncalo2026/pacote.js';

import { comBiblioteca } from './biblioteca.js';
import { PACOTE_CASCAVEL_2026 } from './cascavel2026/pacote.js';
import { PACOTE_CAMPINA_GRANDE_2026 } from './campinaGrande2026/pacote.js';
import { PACOTE_GRAMADO_2026 } from './gramado2026/pacote.js';
import { PACOTE_CORUMBAIBA_2026 } from './corumbaiba2026/pacote.js';
import { PACOTE_CAMPO_LIMPO_DE_GOIAS_2026 } from './campoLimpoDeGoias2026/pacote.js';
import { PACOTE_ITAITINGA_2026 } from './itaitinga2026/pacote.js';
import { PACOTE_SOLONOPOLE_2026 } from './solonopole2026/pacote.js';
import { PACOTE_SILVANIA_2026 } from './silvania2026/pacote.js';
import { PACOTE_KALORE_2026 } from './kalore2026/pacote.js';
import { PACOTE_GUARACIABA_2026 } from './guaraciaba2026/pacote.js';
import { PACOTE_PARNAIBA_2026 } from './parnaiba2026/pacote.js';
import { PACOTE_GLORIA_DO_GOITA_2026 } from './gloriaDoGoita2026/pacote.js';
import { PACOTE_BALNEARIO_RINCAO_2026 } from './balnearioRincao2026/pacote.js';
import { PACOTE_CAPAO_BONITO_DO_SUL_2026 } from './capaoBonitoDoSul2026/pacote.js';
import { PACOTE_CAMARA_CUIABA_2026 } from './camaraCuiaba2026/pacote.js';
import { PACOTE_PARAGUACU_2026 } from './paraguacu2026/pacote.js';
import { PACOTE_UNIAO_2026 } from './uniao2026/pacote.js';
import { PACOTE_NOVA_MAMORE_2026 } from './novaMamore2026/pacote.js';
import { PACOTE_PERIQUITO_2026 } from './periquito2026/pacote.js';
import { PACOTE_JANDIRA_2026 } from './jandira2026/pacote.js';
import { PACOTE_JANDIRA_MEDIO_2026 } from './jandiraMedio2026/pacote.js';
import { PACOTE_NOVO_SAO_JOAQUIM_2026 } from './novoSaoJoaquim2026/pacote.js';
import { PACOTE_SANTA_RITA_DE_JACUTINGA_2026 } from './santaRitaDeJacutinga2026/pacote.js';
import { PACOTE_AGUA_BOA_2026 } from './aguaBoa2026/pacote.js';
import { PACOTE_ITUETA_2026 } from './itueta2026/pacote.js';
import { PACOTE_CAPARAO_2026 } from './caparao2026/pacote.js';
import { PACOTE_ANGRA_DOS_REIS_2026 } from './angraDosReis2026/pacote.js';
import { PACOTE_LUISLANDIA_2026 } from './luislandia2026/pacote.js';
import { PACOTE_PATIS_2026 } from './patis2026/pacote.js';
import { PACOTE_SENA_MADUREIRA_2026 } from './senaMadureira2026/pacote.js';
import { PACOTE_CAMPINAS_2026 } from './campinas2026/pacote.js';
import { PACOTE_OSASCO_2026 } from './osasco2026/pacote.js';
import { PACOTE_JUREMA_2026 } from './jurema2026/pacote.js';
import { PACOTE_ANGICAL_DO_PIAUI_2026 } from './angicalDoPiaui2026/pacote.js';
import { PACOTE_ELESBAO_VELOSO_2026 } from './elesbaoVeloso2026/pacote.js';
import { PACOTE_DUARTINA_2026 } from './duartina2026/pacote.js';
import { PACOTE_CAMARA_TABOAO_DA_SERRA_2026 } from './camaraTaboaoDaSerra2026/pacote.js';
import { PACOTE_APARECIDA_2026 } from './aparecida2026/pacote.js';
import { PACOTE_SAO_MIGUEL_ARCANJO_2026 } from './saoMiguelArcanjo2026/pacote.js';
import { PACOTE_SANTANA_DE_PARNAIBA_2026 } from './santanaDeParnaiba2026/pacote.js';
import { PACOTE_PARINTINS_2026 } from './parintins2026/pacote.js';
import { PACOTE_CUSTODIA_2026 } from './custodia2026/pacote.js';
import { PACOTE_CAPELA_DO_ALTO_2026 } from './capelaDoAlto2026/pacote.js';
import { PACOTE_ARACATI_2026 } from './aracati2026/pacote.js';
import { PACOTE_JAQUIRANA_2026 } from './jaquirana2026/pacote.js';
import { PACOTE_LAGES_PS_2026 } from './lagesPs2026/pacote.js';
import { PACOTE_FRANCA_2026 } from './franca2026/pacote.js';
import { PACOTE_SOROCABA_2026 } from './sorocaba2026/pacote.js';
import { PACOTE_SAO_JOSE_DO_DIVINO_2026 } from './saoJoseDoDivino2026/pacote.js';
import { PACOTE_NOVA_PONTE_2026 } from './novaPonte2026/pacote.js';
import { PACOTE_SANTA_BARBARA_DO_TUGURIO_2026 } from './santaBarbaraDoTugurio2026/pacote.js';
import { PACOTE_CAMARA_PETROLINA_2026 } from './camaraPetrolina2026/pacote.js';
import { PACOTE_TRES_ARROIOS_2026 } from './tresArroios2026/pacote.js';
import { PACOTE_HULHA_NEGRA_2026 } from './hulhanegra2026/pacote.js';

export * from './biblioteca.js';
export * from './pacote.js';
export * from './editalPublico.js';

/** D86: os concursos da biblioteca recebem as autorais das profissões dos seus cargos. */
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
  PACOTE_SETE_BARRAS_2026,
  PACOTE_IRAPUA_2026,
  PACOTE_BAIA_DA_TRAICAO_2026,
  PACOTE_PORTO_BELO_PS_2026,
  PACOTE_LAJEADO_GRANDE_PS_2026,
  PACOTE_NOVA_ALIANCA_DO_IVAI_2026,
  PACOTE_PINHAIS_2026,
  PACOTE_ANCHIETA_2026,
  PACOTE_PRINCESA_2026,
  PACOTE_TIO_HUGO_2026,
  PACOTE_CIM_AMFRI_2026,
  PACOTE_DIVINOLANDIA_2026,
  PACOTE_CONISCA_2026,
  PACOTE_SALTO_DO_LONTRA_2026,
  PACOTE_LAJEADO_GRANDE_2026,
  PACOTE_RIQUEZA_PS_2026,
  PACOTE_PINHAIS_003_2026,
  PACOTE_PARECI_NOVO_PS_2026,
  PACOTE_SANTANA_DO_ACARAU_2026,
  PACOTE_GURJAO_2026,
  PACOTE_PIRATINI_2026,
  PACOTE_FURB_2026,
  PACOTE_IMA_SC_2026,
  PACOTE_CAMARA_CACHOEIRO_2026,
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
  PACOTE_SANTA_TERESA_2026,
  PACOTE_BIRIGUI_2026,
  PACOTE_MESOPOLIS_2026,
  PACOTE_DEFENSORIA_DF_2026,
  PACOTE_PIRANGUINHO_2026,
  PACOTE_SAO_GONCALO_2026,
  PACOTE_CASCAVEL_2026,
  PACOTE_CAMPINA_GRANDE_2026,
  PACOTE_GRAMADO_2026,
  PACOTE_CORUMBAIBA_2026,
  PACOTE_CAMPO_LIMPO_DE_GOIAS_2026,
  PACOTE_ITAITINGA_2026,
  PACOTE_SOLONOPOLE_2026,
  PACOTE_SILVANIA_2026,
  PACOTE_KALORE_2026,
  PACOTE_GUARACIABA_2026,
  PACOTE_PARNAIBA_2026,
  PACOTE_GLORIA_DO_GOITA_2026,
  PACOTE_BALNEARIO_RINCAO_2026,
  PACOTE_CAPAO_BONITO_DO_SUL_2026,
  PACOTE_CAMARA_CUIABA_2026,
  PACOTE_PARAGUACU_2026,
  PACOTE_UNIAO_2026,
  PACOTE_NOVA_MAMORE_2026,
  PACOTE_PERIQUITO_2026,
  PACOTE_JANDIRA_2026,
  PACOTE_JANDIRA_MEDIO_2026,
  PACOTE_NOVO_SAO_JOAQUIM_2026,
  PACOTE_SANTA_RITA_DE_JACUTINGA_2026,
  PACOTE_AGUA_BOA_2026,
  PACOTE_ITUETA_2026,
  PACOTE_CAPARAO_2026,
  PACOTE_ANGRA_DOS_REIS_2026,
  PACOTE_LUISLANDIA_2026,
  PACOTE_PATIS_2026,
  PACOTE_SENA_MADUREIRA_2026,
  PACOTE_CAMPINAS_2026,
  PACOTE_OSASCO_2026,
  PACOTE_JUREMA_2026,
  PACOTE_ANGICAL_DO_PIAUI_2026,
  PACOTE_ELESBAO_VELOSO_2026,
  PACOTE_DUARTINA_2026,
  PACOTE_CAMARA_TABOAO_DA_SERRA_2026,
  PACOTE_APARECIDA_2026,
  PACOTE_SAO_MIGUEL_ARCANJO_2026,
  PACOTE_SANTANA_DE_PARNAIBA_2026,
  PACOTE_PARINTINS_2026,
  PACOTE_CUSTODIA_2026,
  PACOTE_CAPELA_DO_ALTO_2026,
  PACOTE_ARACATI_2026,
  PACOTE_JAQUIRANA_2026,
  PACOTE_LAGES_PS_2026,
  PACOTE_FRANCA_2026,
  PACOTE_SOROCABA_2026,
  PACOTE_SAO_JOSE_DO_DIVINO_2026,
  PACOTE_NOVA_PONTE_2026,
  PACOTE_SANTA_BARBARA_DO_TUGURIO_2026,
  PACOTE_CAMARA_PETROLINA_2026,
  PACOTE_TRES_ARROIOS_2026,
  PACOTE_HULHA_NEGRA_2026,
].map(comBiblioteca);

/** Pacote do concurso pelo `concursos.slug` (null = concurso ainda sem pacote). */
export function pacoteDoConcurso(slug: string | null | undefined): PacoteEdital | null {
  return EDITAIS.find((p) => p.slug === slug) ?? null;
}
