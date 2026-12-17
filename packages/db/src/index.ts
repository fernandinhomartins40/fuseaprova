/**
 * @fuse/db — schema Drizzle, cliente (postgres.js ou PGlite) e migrações.
 *
 *   import { conectar, schema } from '@fuse/db';
 *   const { db, fechar } = conectar(process.env.DATABASE_URL);
 *   const lista = await db.select().from(schema.questoes);
 */
export * from './cliente.js';
export * from './schema/index.js';
export { semear, type OpcoesSeed, type ResumoSeed } from './seed/index.js';
export {
  aplicarPacote,
  validarPacote,
  bancaEhFau,
  statusProvaNova,
  BANCA_FAU,
  idQuestaoPacote,
  FORMATO_PACOTE,
  MIN_QUESTOES_SECAO,
  type PacoteConteudo,
  type QuestaoPacote,
  type AssuntoPacote,
  type ProvaPacote,
  type ResumoPacote,
  type OpcoesPacote,
} from './conteudo/pacote.js';
export {
  garantirEstruturaAutoral,
  importarAutorais,
  descreverImportacaoAutorais,
  validarArquivosAutorais,
  idQuestaoAutoral,
  type ArquivoLido,
  type RelatorioImportacao,
} from './conteudo/autorais.js';
export { recalcularIncidencia, type ResumoIncidencia } from './conteudo/incidencia.js';
export { sincronizarFontesRadar, type ResumoFontesRadar } from './radar/fontes.js';
export {
  CHAVE_CONFIG_IA_RADAR,
  CONFIG_IA_RADAR_PADRAO,
  cifrarChaveIaRadar,
  decifrarChaveIaRadar,
  gastoUsoIaRadar,
  gravarConfigIaRadar,
  lerConfigIaRadar,
  lerUsoIaRadar,
  registrarUsoIaRadar,
  resolverIaRadar,
  type ConfigIaRadarGravada,
  type IaRadarResolvida,
  type UsoIaRadar,
} from './radar/ia.js';
