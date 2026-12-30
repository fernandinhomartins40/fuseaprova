/**
 * Schema completo (PRD 9). Ids uuid, datas timestamptz, colunas snake_case.
 * Colunas além do PRD estão marcadas com "extra" e explicadas em docs/DECISOES.md.
 */
import { sql } from 'drizzle-orm';
import {
  boolean,
  type AnyPgColumn,
  check,
  date,
  index,
  integer,
  jsonb,
  numeric,
  pgTable,
  primaryKey,
  real,
  smallint,
  text,
  timestamp,
  unique,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import {
  areaCargoEnum,
  canalComunicacaoEnum,
  divisaoEnum,
  escolaridadeEnum,
  fonteColetaEnum,
  formaPagamentoManualEnum,
  tipoCupomEnum,
  letraEnum,
  marcaEnum,
  metodoPedidoEnum,
  origemQuestaoEnum,
  papelEnum,
  produtoPedidoEnum,
  resultadoLigaEnum,
  segmentoComunicacaoEnum,
  situacaoCertameEnum,
  slugDisciplinaEnum,
  statusComunicacaoEnum,
  statusConcursoEnum,
  statusEnvioComunicacaoEnum,
  statusImportacaoEnum,
  statusPedidoEnum,
  statusProvaOrigemEnum,
  statusQuestaoEnum,
  statusReportEnum,
  statusRevisaoEnum,
  tipoArquivoColetaEnum,
  tipoLicaoEnum,
  tipoReportEnum,
  tipoSessaoEstudoEnum,
  tipoXpEventoEnum,
  vendaConcursoEnum,
} from './enums.js';
import type { ResultadoColetaRadar, StatusRadar, TipoFonteRadar } from '@fuse/shared';

/* ------------------------------------------------------------- tipos jsonb */

export interface LinkJson {
  titulo: string;
  url: string;
}

export interface DistribuicaoJson {
  portugues: number;
  matematica: number;
  gerais: number;
  especificos: number;
  pesos?: { portugues: number; matematica: number; gerais: number; especificos: number };
}

export interface AlternativaJson {
  letra: 'A' | 'B' | 'C' | 'D' | 'E';
  texto: string;
}

/**
 * extra (D28): "Entenda o tema", a mini-aula grátis da questão, mostrada antes e depois de
 * responder. Ensina o assunto com outros exemplos e nunca entrega a resposta.
 */
export interface AulaJson {
  titulo: string;
  /** 2 a 4 frases simples; aceita **negrito**. */
  texto: string;
  /** 2 a 4 exemplos concretos, fora da questão. */
  exemplos: string[];
  /** Truque para lembrar na hora da prova. */
  macete?: string | null;
  /** Pegadinha comum do tema. */
  atencao?: string | null;
}

export interface RespostaSimuladoJson {
  letra: 'A' | 'B' | 'C' | 'D' | 'E' | null;
  revisarDepois: boolean;
  /** D106: resposta verificada durante o simulado (a letra não muda mais). */
  verificada?: boolean;
}

export interface AcertosPorBlocoJson {
  portugues: number;
  matematica: number;
  gerais: number;
  especificos: number;
}

export interface ConfrontoJson {
  numero: number;
  questaoId: string | null;
  gabaritoDefinitivo: 'A' | 'B' | 'C' | 'D' | 'E' | 'ANULADA' | null;
  /** D8/D9: letra lida no gabarito definitivo para o número (null se anulada ou ausente). */
  gabaritoExtraido?: 'A' | 'B' | 'C' | 'D' | 'E' | null;
  /** D9: letra do gabarito preliminar (null sem preliminar). */
  letraPreliminar?: 'A' | 'B' | 'C' | 'D' | 'E' | null;
  /** D9: status com que a questão foi gravada (null = não gravada). */
  statusGravado?: 'rascunho' | 'revisao' | 'publicada' | 'anulada' | 'retirada' | null;
  observacao: string | null;
}

export const DISTRIBUICAO_PADRAO_JSON: DistribuicaoJson = {
  portugues: 5,
  matematica: 5,
  gerais: 5,
  especificos: 25,
};

/* ---------------------------------------------------------------- helpers */

const id = () => uuid('id').primaryKey().defaultRandom();
const criadoEm = () => timestamp('criado_em', { withTimezone: true }).notNull().defaultNow();
const atualizadoEm = () =>
  timestamp('atualizado_em', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date());
const ts = (nome: string) => timestamp(nome, { withTimezone: true });
const dia = (nome: string) => date(nome, { mode: 'string' });

/* ------------------------------------------------------- concurso e cargos */

export const concursos = pgTable('concursos', {
  id: id(),
  /** extra: identificador legível e estável. */
  slug: text('slug').notNull().unique(),
  nome: text('nome').notNull(),
  banca: text('banca').notNull(),
  orgao: text('orgao').notNull(),
  municipio: text('municipio').notNull(),
  uf: varchar('uf', { length: 2 }).notNull(),
  ano: integer('ano').notNull(),
  status: statusConcursoEnum('status').notNull().default('aguardando_edital'),
  dataProva: dia('data_prova'),
  /** extra D33: dia da homologação; o acesso pago a este concurso termina no fim desse dia. */
  homologadoEm: dia('homologado_em'),
  /** Intensivão: dia em que a reta final começa (null = data_prova − 30 dias). */
  intensivoInicio: dia('intensivo_inicio'),
  /** Intensivão: interruptor do superadmin por concurso. */
  intensivoLigado: boolean('intensivo_ligado').notNull().default(true),
  links: jsonb('links').$type<LinkJson[]>().notNull().default([]),
  ativo: boolean('ativo').notNull().default(true),
  /** extra: sobe a cada mudança de conteúdo; invalida cache e pacote offline. */
  versaoConteudo: integer('versao_conteudo').notNull().default(1),
  /** extra */
  editalPublicadoEm: ts('edital_publicado_em'),
  /** D77: situação de venda no site (a vitrine e o Pix leem daqui; fecha no fim do dia da prova). */
  venda: vendaConcursoEnum('venda').notNull().default('em_preparacao'),
  /** D77: brasão do município (nome do arquivo em ARQUIVOS_DIR/brasoes), servido sem login. */
  brasao: text('brasao'),
  /** D77: edital público "mastigado" (`EditalPublico` do @fuse/shared). */
  edital: jsonb('edital').$type<Record<string, unknown>>(),
  /** D85: preço cheio próprio (null = o preço global, D23). */
  precoCentavos: integer('preco_centavos'),
  /** D85: preço riscado (null = nenhum; na promoção, o cheio). */
  precoDeCentavos: integer('preco_de_centavos'),
  /** D85: preço da promoção, que vale até o fim de `promo_ate` (São Paulo) e volta sozinha ao cheio. */
  promoCentavos: integer('promo_centavos'),
  promoAte: dia('promo_ate'),
  /** D97: preço cheio no cartão e máximo de parcelas (null = o mesmo do Pix, em até 6x). Não valem na promoção. */
  cartaoCentavos: integer('cartao_centavos'),
  cartaoParcelas: smallint('cartao_parcelas'),
  criadoEm: criadoEm(),
  atualizadoEm: atualizadoEm(),
});

/**
 * D33: CPFs e e-mails que já usaram o teste grátis, só como HMAC com o segredo do servidor (não dá
 * para recuperar o dado). Sobrevive à exclusão da conta por 24 meses: excluir não dá outro teste.
 */
export const testesUsados = pgTable('testes_usados', {
  hash: text('hash').primaryKey(),
  criadoEm: criadoEm(),
});

/**
 * Concursos que o aluno acompanha (D21). O acesso é POR CONCURSO: cada concurso é uma compra
 * (R$ 397 o primeiro, R$ 197 cada adicional) e `acesso` diz se este está liberado. A linha guarda
 * também o cargo e a área do aluno NAQUELE concurso. `usuarios.concurso_id`, `cargo_id` e `area`
 * continuam sendo o concurso ATIVO (a trilha, o simulado e a liga leem deles) e
 * `usuarios.acesso` = algum concurso liberado (a guarda 402 lê dele); trocar de concurso copia a
 * linha para lá. Progresso, XP, ofensiva e revisão são do aluno, não do concurso.
 */
export const usuariosConcursos = pgTable(
  'usuarios_concursos',
  {
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    concursoId: uuid('concurso_id')
      .notNull()
      .references(() => concursos.id, { onDelete: 'cascade' }),
    cargoId: uuid('cargo_id').references(() => cargos.id, { onDelete: 'set null' }),
    area: areaCargoEnum('area'),
    /** Este concurso está liberado para o aluno (pago, ou liberado à mão pelo admin). */
    acesso: boolean('acesso').notNull().default(false),
    acessoEm: ts('acesso_em'),
    criadoEm: criadoEm(),
  },
  (t) => [
    primaryKey({ columns: [t.usuarioId, t.concursoId] }),
    index('usuarios_concursos_concurso_idx').on(t.concursoId),
  ],
);

export const cargos = pgTable(
  'cargos',
  {
    id: id(),
    concursoId: uuid('concurso_id')
      .notNull()
      .references(() => concursos.id, { onDelete: 'cascade' }),
    nome: text('nome').notNull(),
    area: areaCargoEnum('area').notNull(),
    escolaridade: escolaridadeEnum('escolaridade'),
    vagas: integer('vagas'),
    distribuicao: jsonb('distribuicao')
      .$type<DistribuicaoJson>()
      .notNull()
      .default(DISTRIBUICAO_PADRAO_JSON),
    /** extra: true = cargo genérico por área (antes do edital). */
    generico: boolean('generico').notNull().default(true),
    /** extra: conteúdo programático do edital. */
    conteudoProgramatico: text('conteudo_programatico'),
    /** extra */
    ordem: integer('ordem').notNull().default(0),
    /** extra */
    ativo: boolean('ativo').notNull().default(true),
    criadoEm: criadoEm(),
  },
  (t) => [unique('cargos_concurso_nome_uq').on(t.concursoId, t.nome)],
);

/* ---------------------------------------------------------- provas_origem */

export const provasOrigem = pgTable(
  'provas_origem',
  {
    id: id(),
    banca: text('banca').notNull().default('FAU-Unicentro'),
    /** extra: nome do certame no site da banca. */
    nome: text('nome'),
    /** extra: Prefeitura, Câmara, Consórcio de saúde… */
    tipo: text('tipo'),
    orgao: text('orgao').notNull(),
    municipio: text('municipio'),
    uf: varchar('uf', { length: 2 }),
    ano: integer('ano'),
    /** extra */
    dataProva: dia('data_prova'),
    cargo: text('cargo'),
    nivel: text('nivel'),
    /** extra: Estatutário, Processo seletivo… */
    regime: text('regime'),
    /** extra: página do certame (FAU) ou da prova (PCI). */
    urlPagina: text('url_pagina'),
    urlCaderno: text('url_caderno'),
    urlGabarito: text('url_gabarito'),
    urlRecursos: text('url_recursos'),
    hashPdf: text('hash_pdf'),
    slugFau: text('slug_fau'),
    /** extra: prioridade 1 de importação (PR, 2022+). */
    relevanciaPalmital: boolean('relevancia_palmital').notNull().default(false),
    /** extra */
    fonte: fonteColetaEnum('fonte').notNull().default('fau'),
    /** extra: retirada rápida de uma prova inteira. */
    status: statusProvaOrigemEnum('status').notNull().default('ativa'),
    /** extra (D9): situação do certame no site da banca. */
    situacaoCertame: situacaoCertameEnum('situacao_certame'),
    criadoEm: criadoEm(),
    atualizadoEm: atualizadoEm(),
  },
  (t) => [
    index('provas_origem_slug_fau_idx').on(t.slugFau),
    index('provas_origem_banca_status_idx').on(t.banca, t.status),
  ],
);

/* ------------------------------------------------- disciplinas e assuntos */

export const disciplinas = pgTable('disciplinas', {
  id: id(),
  slug: slugDisciplinaEnum('slug').notNull().unique(),
  nome: text('nome').notNull(),
  cor: text('cor').notNull(),
  /** extra */
  ordem: integer('ordem').notNull().default(0),
});

export const assuntos = pgTable(
  'assuntos',
  {
    id: id(),
    disciplinaId: uuid('disciplina_id')
      .notNull()
      .references(() => disciplinas.id),
    nome: text('nome').notNull(),
    slug: text('slug').notNull(),
    dicaTitulo: text('dica_titulo'),
    dicaTexto: text('dica_texto'),
    dicaExemplo: text('dica_exemplo'),
    criadoEm: criadoEm(),
  },
  (t) => [unique('assuntos_disciplina_slug_uq').on(t.disciplinaId, t.slug)],
);

/* ---------------------------------------------------------------- usuarios */

export const usuarios = pgTable(
  'usuarios',
  {
    id: id(),
    nome: text('nome').notNull(),
    /** Plano da 2ª marca: o e-mail e o CPF são únicos por marca (a mesma pessoa pode ter as duas contas). */
    marca: marcaEnum('marca').notNull().default('fuse'),
    email: text('email').notNull(),
    /** Só dígitos. Nulo depois da exclusão de conta (anonimização). */
    cpf: varchar('cpf', { length: 11 }),
    celular: varchar('celular', { length: 11 }),
    senhaHash: text('senha_hash'),
    papel: papelEnum('papel').notNull().default('aluno'),
    acesso: boolean('acesso').notNull().default(false),
    concursoId: uuid('concurso_id').references(() => concursos.id),
    cargoId: uuid('cargo_id').references(() => cargos.id),
    area: areaCargoEnum('area'),
    /**
     * extra D36: outras áreas que o aluno estuda junto com a do cargo, até o edital sair. A trilha
     * soma as unidades específicas delas; com o edital publicado, vale só o cargo.
     */
    areasExtras: areaCargoEnum('areas_extras')
      .array()
      .notNull()
      .default(sql`'{}'::area_cargo[]`),
    metaDiaria: smallint('meta_diaria').notNull().default(1),
    /** 'HH:MM' em São Paulo. */
    lembreteHora: varchar('lembrete_hora', { length: 5 }),
    /** extra: liga/desliga o lembrete sem perder o horário. */
    notificacoes: boolean('notificacoes').notNull().default(true),
    apelidoLiga: text('apelido_liga'),
    sons: boolean('sons').notNull().default(true),
    xpTotal: integer('xp_total').notNull().default(0),
    gemas: integer('gemas').notNull().default(0),
    vidas: smallint('vidas').notNull().default(5),
    vidasAtualizadoEm: ts('vidas_atualizado_em').notNull().defaultNow(),
    ofensiva: integer('ofensiva').notNull().default(0),
    ofensivaRecorde: integer('ofensiva_recorde').notNull().default(0),
    ultimoDiaEstudo: dia('ultimo_dia_estudo'),
    protetores: smallint('protetores').notNull().default(0),
    divisao: divisaoEnum('divisao').notNull().default('bronze'),
    /** extra: cliente no Asaas, reaproveitado entre pedidos. */
    asaasCustomerId: text('asaas_customer_id'),
    /** extra */
    onboardingConcluidoEm: ts('onboarding_concluido_em'),
    /** extra: no máximo 1 push por dia. */
    ultimoPushEm: ts('ultimo_push_em'),
    /** extra D32: fim do teste grátis de 3 dias (null = sem teste). Não mexe em `acesso`. */
    testeAte: ts('teste_ate'),
    /** extra D32: cadastro antigo sem pagamento; o teste começa na próxima visita. */
    testePendente: boolean('teste_pendente').notNull().default(false),
    /** extra D32: e-mails do teste já enviados (véspera e fim). */
    testeAvisoVesperaEm: ts('teste_aviso_vespera_em'),
    testeAvisoFimEm: ts('teste_aviso_fim_em'),
    /** D66: questões grátis já usadas numa conta excluída com o mesmo CPF (contam na amostra). */
    amostraHerdada: integer('amostra_herdada').notNull().default(0),
    aceiteTermosEm: ts('aceite_termos_em'),
    versaoTermos: text('versao_termos'),
    /** extra D13: opt-in de e-mail e push de novidades (marketing). */
    marketing: boolean('marketing').notNull().default(false),
    /** extra D13: conta bloqueada pelo superadmin (não entra nem usa sessões abertas). */
    bloqueadoEm: ts('bloqueado_em'),
    bloqueioMotivo: text('bloqueio_motivo'),
    /** extra D13: segredo TOTP cifrado (AES-256-GCM com chave derivada do SESSION_SECRET). */
    totpSegredo: text('totp_segredo'),
    /** extra D13: null = 2FA ainda não ativado (o segredo acima pode estar pendente). */
    totpAtivadoEm: ts('totp_ativado_em'),
    /** extra D13: último passo de 30 s aceito (impede reutilizar o mesmo código). */
    totpUltimoPasso: integer('totp_ultimo_passo'),
    criadoEm: criadoEm(),
    /** extra */
    atualizadoEm: atualizadoEm(),
    excluidoEm: ts('excluido_em'),
  },
  (t) => [
    uniqueIndex('usuarios_marca_email_uq').on(t.marca, t.email),
    uniqueIndex('usuarios_marca_cpf_uq').on(t.marca, t.cpf),
    index('usuarios_lembrete_idx')
      .on(t.lembreteHora)
      .where(sql`${t.notificacoes} = true`),
    // S-22: lista e CSV do /super ordenam por criado_em; a busca usa ilike '%…%' (pg_trgm).
    index('usuarios_criado_idx').on(t.criadoEm),
    index('usuarios_nome_trgm_idx').using('gin', t.nome.op('gin_trgm_ops')),
    index('usuarios_email_trgm_idx').using('gin', t.email.op('gin_trgm_ops')),
    check('usuarios_meta_diaria_ck', sql`${t.metaDiaria} between 1 and 3`),
    check('usuarios_vidas_ck', sql`${t.vidas} between 0 and 5`),
    check('usuarios_protetores_ck', sql`${t.protetores} between 0 and 2`),
  ],
);

export const sessoes = pgTable(
  'sessoes',
  {
    id: id(),
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    tokenHash: text('token_hash').notNull().unique(),
    userAgent: text('user_agent'),
    ip: text('ip'),
    expiraEm: ts('expira_em').notNull(),
    criadoEm: criadoEm(),
    /** extra */
    ultimoUsoEm: ts('ultimo_uso_em').notNull().defaultNow(),
    /** extra D13: quando a sessão foi confirmada com o 2FA (superadmin). */
    doisFatoresEm: ts('dois_fatores_em'),
  },
  (t) => [index('sessoes_usuario_idx').on(t.usuarioId), index('sessoes_expira_idx').on(t.expiraEm)],
);

export const redefinicoesSenha = pgTable(
  'redefinicoes_senha',
  {
    id: id(),
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    tokenHash: text('token_hash').notNull().unique(),
    expiraEm: ts('expira_em').notNull(),
    usadoEm: ts('usado_em'),
    criadoEm: criadoEm(),
  },
  (t) => [index('redefinicoes_usuario_idx').on(t.usuarioId)],
);

/* ---------------------------------------------------------------- questões */

export const questoes = pgTable(
  'questoes',
  {
    id: id(),
    provaOrigemId: uuid('prova_origem_id').references(() => provasOrigem.id),
    numeroOrigem: integer('numero_origem'),
    origem: origemQuestaoEnum('origem').notNull(),
    disciplinaId: uuid('disciplina_id')
      .notNull()
      .references(() => disciplinas.id),
    assuntoId: uuid('assunto_id')
      .notNull()
      .references(() => assuntos.id),
    areas: text('areas')
      .array()
      .notNull()
      .default(sql`'{}'::text[]`),
    dificuldade: smallint('dificuldade').notNull().default(2),
    textoApoio: text('texto_apoio'),
    enunciado: text('enunciado').notNull(),
    alternativas: jsonb('alternativas').$type<AlternativaJson[]>().notNull(),
    /** D9: anulável só em questão anulada (importada sem letra). */
    gabarito: letraEnum('gabarito'),
    /** extra: dica da questão (botão DICA, 5 gemas). Sem ela, usa a dica do assunto. */
    dica: text('dica'),
    explicacao: text('explicacao'),
    dicaBolso: text('dica_bolso'),
    /** extra (D28): mini-aula "Entenda o tema". Sem ela, a API monta uma com a dica do assunto. */
    aula: jsonb('aula').$type<AulaJson>(),
    /** extra (D41): videoaula do tema (slug do MP4 em ARQUIVOS_DIR/videoaulas). */
    videoaula: text('videoaula'),
    status: statusQuestaoEnum('status').notNull().default('rascunho'),
    anuladaMotivo: text('anulada_motivo'),
    versao: integer('versao').notNull().default(1),
    criadoPor: uuid('criado_por').references(() => usuarios.id, { onDelete: 'set null' }),
    revisadoPor: uuid('revisado_por').references(() => usuarios.id, { onDelete: 'set null' }),
    publicadoEm: ts('publicado_em'),
    criadoEm: criadoEm(),
    /** extra (D77): impressão digital do texto (`hashTexto` do @fuse/shared), para achar repetidas. */
    hashTexto: text('hash_texto'),
    /** extra */
    atualizadoEm: atualizadoEm(),
  },
  (t) => [
    index('questoes_hash_texto_idx').on(t.hashTexto),
    index('questoes_status_assunto_idx').on(t.status, t.assuntoId),
    // questoes_visivel_cobertura_idx (status, prova_origem_id) INCLUDE (...) fica só na migração 0036:
    // o Drizzle não escreve INCLUDE. Idem questoes_assunto_cobertura_idx (status, assunto_id) INCLUDE (...), 0037,
    // e questoes_atualizado_idx (atualizado_em desc), 0039.
    index('questoes_areas_gin_idx').using('gin', t.areas),
    uniqueIndex('questoes_prova_numero_uq').on(t.provaOrigemId, t.numeroOrigem),
    check('questoes_dificuldade_ck', sql`${t.dificuldade} between 1 and 3`),
    check('questoes_gabarito_ck', sql`${t.gabarito} is not null or ${t.status} = 'anulada'`),
    check(
      'questoes_origem_prova_ck',
      sql`(${t.origem} = 'autoral' and ${t.provaOrigemId} is null) or (${t.origem} = 'fau_real' and ${t.provaOrigemId} is not null)`,
    ),
  ],
);

/**
 * D77: todas as provas em que a questão caiu (a mesma questão sai em provas de vários cargos).
 * A prova principal continua em `questoes.prova_origem_id`; o foco do cargo (D46) olha as duas.
 */
export const questoesProvas = pgTable(
  'questoes_provas',
  {
    questaoId: uuid('questao_id')
      .notNull()
      .references(() => questoes.id, { onDelete: 'cascade' }),
    provaOrigemId: uuid('prova_origem_id')
      .notNull()
      .references(() => provasOrigem.id),
    numero: integer('numero'),
  },
  (t) => [
    primaryKey({ columns: [t.questaoId, t.provaOrigemId] }),
    index('questoes_provas_prova_idx').on(t.provaOrigemId),
    // questoes_provas_prova_questao_idx (prova_origem_id, questao_id) fica na migração 0037.
  ],
);

/**
 * D78: chance de cair. Quantas provas da banca (chave `chaveBanca`, sem as retiradas) tiveram a
 * questão, contando as iguais por `hash_texto`. Recalculada inteira pelo job `incidencia`.
 */
export const incidenciaQuestao = pgTable(
  'incidencia_questao',
  {
    questaoId: uuid('questao_id')
      .notNull()
      .references(() => questoes.id, { onDelete: 'cascade' }),
    banca: text('banca').notNull(),
    provas: integer('provas').notNull(),
    /** Provas por profissão do cargo da prova (D46): `{ "enfermagem": 3 }`. */
    porProfissao: jsonb('por_profissao').$type<Record<string, number>>().notNull().default({}),
    ultimoAno: integer('ultimo_ano'),
  },
  (t) => [primaryKey({ columns: [t.questaoId, t.banca] })],
);

/**
 * D78: quanto cada assunto cai na banca. `area` = '' para a disciplina inteira, ou a área do cargo
 * no específico. `percentil`: fração dos assuntos da mesma disciplina e área que caem tanto ou mais.
 */
export const incidenciaAssunto = pgTable(
  'incidencia_assunto',
  {
    banca: text('banca').notNull(),
    assuntoId: uuid('assunto_id')
      .notNull()
      .references(() => assuntos.id, { onDelete: 'cascade' }),
    area: text('area').notNull().default(''),
    /** Questões (pares questão × prova) do assunto nas provas da banca. */
    aparicoes: integer('aparicoes').notNull(),
    provas: integer('provas').notNull(),
    percentil: real('percentil').notNull(),
  },
  (t) => [primaryKey({ columns: [t.banca, t.assuntoId, t.area] })],
);

/* ------------------------------------------------------------------ trilha */

export const unidades = pgTable(
  'unidades',
  {
    id: id(),
    concursoId: uuid('concurso_id')
      .notNull()
      .references(() => concursos.id, { onDelete: 'cascade' }),
    /** null = unidade comum a todas as áreas. */
    area: areaCargoEnum('area'),
    ordem: integer('ordem').notNull(),
    titulo: text('titulo').notNull(),
    disciplinaId: uuid('disciplina_id')
      .notNull()
      .references(() => disciplinas.id),
    criadoEm: criadoEm(),
  },
  (t) => [index('unidades_concurso_area_ordem_idx').on(t.concursoId, t.area, t.ordem)],
);

export const secoes = pgTable(
  'secoes',
  {
    id: id(),
    unidadeId: uuid('unidade_id')
      .notNull()
      .references(() => unidades.id, { onDelete: 'cascade' }),
    ordem: integer('ordem').notNull(),
    titulo: text('titulo').notNull(),
    assuntoId: uuid('assunto_id')
      .notNull()
      .references(() => assuntos.id),
    noEdital: boolean('no_edital'),
  },
  (t) => [index('secoes_unidade_ordem_idx').on(t.unidadeId, t.ordem)],
);

export const licoes = pgTable(
  'licoes',
  {
    id: id(),
    secaoId: uuid('secao_id')
      .notNull()
      .references(() => secoes.id, { onDelete: 'cascade' }),
    ordem: integer('ordem').notNull(),
    tipo: tipoLicaoEnum('tipo').notNull().default('normal'),
    tamanho: smallint('tamanho').notNull().default(5),
    /** extra: nome exibido no fim da lição. */
    titulo: text('titulo'),
    /** extra: dica própria da lição (sobrepõe a do assunto). */
    dicaTitulo: text('dica_titulo'),
    dicaTexto: text('dica_texto'),
    dicaExemplo: text('dica_exemplo'),
  },
  (t) => [
    index('licoes_secao_ordem_idx').on(t.secaoId, t.ordem),
    check('licoes_tamanho_ck', sql`${t.tamanho} in (5, 10)`),
  ],
);

/* -------------------------------------------------------------- pagamento */

/** extra D23: cupom de desconto criado pelo superadmin. O código é único (maiúsculo). */
export const cupons = pgTable('cupons', {
  id: id(),
  codigo: text('codigo').notNull().unique(),
  descricao: text('descricao').notNull().default(''),
  tipo: tipoCupomEnum('tipo').notNull(),
  /** Percentual (1 a 90) ou centavos. */
  valor: integer('valor').notNull(),
  validoAte: ts('valido_ate'),
  limiteUsos: integer('limite_usos'),
  /** Antes disso o cupom ainda não vale. null = desde já. */
  validoDe: ts('valido_de'),
  /** Formas de pagamento em que o cupom vale. O cupom no cartão libera o cartão mesmo fora da campanha. */
  valePix: boolean('vale_pix').notNull().default(true),
  valeCartao: boolean('vale_cartao').notNull().default(true),
  /** Desconto próprio no cartão (mesmo tipo do `valor`); null = o mesmo do Pix. */
  valorCartao: integer('valor_cartao'),
  /** Cada aluno paga com ele no máximo uma vez. */
  umPorAluno: boolean('um_por_aluno').notNull().default(false),
  /** Só estes e-mails (minúsculos) podem usar; null = qualquer aluno. */
  emails: text('emails').array(),
  /** D96: convite de uma pessoa só. O celular convidado (só dígitos) precisa ser o do cadastro. */
  celular: varchar('celular', { length: 11 }),
  /** D96: CPF dono do convite; vazio, fica o do primeiro aluno que gerar a cobrança com ele. */
  cpf: varchar('cpf', { length: 11 }),
  /** D96: máximo de parcelas no cartão com este cupom; null = o normal. */
  parcelasMax: smallint('parcelas_max'),
  /** Só para este concurso; null = qualquer um. */
  concursoId: uuid('concurso_id').references(() => concursos.id, { onDelete: 'cascade' }),
  ativo: boolean('ativo').notNull().default(true),
  criadoPor: uuid('criado_por').references(() => usuarios.id, { onDelete: 'set null' }),
  criadoEm: criadoEm(),
  atualizadoEm: atualizadoEm(),
});

/** Chaves do MCP (/api/mcp): a IA age como o superadmin que criou a chave, só nos grupos permitidos. */
export const chavesIa = pgTable('chaves_ia', {
  id: id(),
  nome: text('nome').notNull(),
  /** Início da chave, para reconhecer no painel (a chave inteira só aparece ao criar). */
  prefixo: text('prefixo').notNull(),
  /** sha256 da chave. */
  hash: text('hash').notNull().unique(),
  permissoes: text('permissoes').array().notNull(),
  criadoPor: uuid('criado_por')
    .notNull()
    .references(() => usuarios.id, { onDelete: 'cascade' }),
  criadoEm: criadoEm(),
  ultimoUsoEm: ts('ultimo_uso_em'),
  revogadaEm: ts('revogada_em'),
});

export const pedidos = pgTable(
  'pedidos',
  {
    id: id(),
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id),
    /** extra D21: de qual concurso é a compra (o acesso é por concurso). Pedidos antigos: o do aluno. */
    concursoId: uuid('concurso_id').references(() => concursos.id),
    /** extra D34: o preparatório de um concurso ou as 4 apostilas em PDF (sem concurso). */
    produto: produtoPedidoEnum('produto').notNull().default('concurso'),
    asaasCustomerId: text('asaas_customer_id'),
    asaasPaymentId: text('asaas_payment_id').unique(),
    valorCentavos: integer('valor_centavos').notNull(),
    status: statusPedidoEnum('status').notNull().default('pendente'),
    pixPayload: text('pix_payload'),
    pixImagem: text('pix_imagem'),
    pixExpiraEm: ts('pix_expira_em'),
    /** extra D43: cartão de crédito (1 a 6 parcelas, sem juros para o aluno); null = Pix. */
    parcelas: integer('parcelas'),
    /** extra D43: página de pagamento do Asaas (`invoiceUrl`), onde o aluno digita o cartão. */
    cartaoUrl: text('cartao_url'),
    pagoEm: ts('pago_em'),
    /** extra */
    reembolsoSolicitadoEm: ts('reembolso_solicitado_em'),
    /** extra */
    estornadoEm: ts('estornado_em'),
    /** extra D13: asaas (Pix) ou manual (aprovado pelo superadmin). */
    metodo: metodoPedidoEnum('metodo').notNull().default('asaas'),
    /** extra D13: valor líquido informado pelo Asaas (valor − taxas). */
    valorLiquidoCentavos: integer('valor_liquido_centavos'),
    /** extra D13: cobrança Pix cancelada pelo superadmin (o status fica 'vencido'). */
    canceladoEm: ts('cancelado_em'),
    /** extra D13: última conciliação com o Asaas. */
    conciliadoEm: ts('conciliado_em'),
    /** extra D13: aprovação manual (pagamento recebido por fora). */
    manualForma: formaPagamentoManualEnum('manual_forma'),
    manualRecebidoEm: dia('manual_recebido_em'),
    manualObservacao: text('manual_observacao'),
    manualReferencia: text('manual_referencia'),
    /** Nome do arquivo em ARQUIVOS_DIR/comprovantes (servido só ao superadmin). */
    manualComprovante: text('manual_comprovante'),
    aprovadoPor: uuid('aprovado_por').references(() => usuarios.id, { onDelete: 'set null' }),
    /** extra D23: cupom usado e o preço antes dele. */
    cupomId: uuid('cupom_id').references(() => cupons.id, { onDelete: 'set null' }),
    valorOriginalCentavos: integer('valor_original_centavos'),
    criadoEm: criadoEm(),
    /** extra */
    atualizadoEm: atualizadoEm(),
  },
  (t) => [
    index('pedidos_usuario_status_idx').on(t.usuarioId, t.status),
    index('pedidos_status_expira_idx').on(t.status, t.pixExpiraEm),
    index('pedidos_pago_em_idx').on(t.pagoEm),
    index('pedidos_criado_em_idx').on(t.criadoEm),
    index('pedidos_cupom_idx').on(t.cupomId),
    // S-22: reembolsos por período no financeiro.
    index('pedidos_estornado_em_idx').on(t.estornadoEm),
  ],
);

/** extra D34: cada download de apostila, para o controle de compartilhamento. */
/** Plano da 2ª marca: a marcação "acertei / errei" de cada questão da apostila online (a última resposta). */
export const apostilaRespostas = pgTable(
  'apostila_respostas',
  {
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    questaoId: uuid('questao_id')
      .notNull()
      .references(() => questoes.id, { onDelete: 'cascade' }),
    acertou: boolean('acertou').notNull(),
    respondidaEm: ts('respondida_em').notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.usuarioId, t.questaoId] })],
);

export const apostilasDownloads = pgTable(
  'apostilas_downloads',
  {
    id: id(),
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    volume: smallint('volume').notNull(),
    ip: text('ip'),
    criadoEm: criadoEm(),
  },
  (t) => [index('apostilas_downloads_usuario_idx').on(t.usuarioId, t.criadoEm)],
);

export const webhookEventos = pgTable(
  'webhook_eventos',
  {
    /** id do evento no Asaas */
    id: text('id').primaryKey(),
    evento: text('evento').notNull(),
    corpo: jsonb('corpo').notNull(),
    recebidoEm: ts('recebido_em').notNull().defaultNow(),
    processadoEm: ts('processado_em'),
    /** extra */
    erro: text('erro'),
    /** extra D13: quantas vezes o evento foi processado (recebido de novo ou reprocessado). */
    tentativas: integer('tentativas').notNull().default(1),
    /** extra D13: o que o processamento fez (pago, estornado, vencido, ignorado, sem_pedido). */
    resultado: text('resultado'),
    /** extra D13 */
    ultimaTentativaEm: ts('ultima_tentativa_em'),
  },
  // S-22 (R3-15): linha do tempo e lista de webhooks filtram pelo id da cobrança no corpo.
  (t) => [index('webhook_eventos_payment_idx').on(sql`(${t.corpo} -> 'payment' ->> 'id')`)],
);

/* ------------------------------------------------------------------ estudo */

export const progressoLicoes = pgTable(
  'progresso_licoes',
  {
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    licaoId: uuid('licao_id')
      .notNull()
      .references(() => licoes.id, { onDelete: 'cascade' }),
    vezes: integer('vezes').notNull().default(0),
    melhorPrecisao: smallint('melhor_precisao'),
    concluidaEm: ts('concluida_em'),
    /** extra */
    atualizadoEm: atualizadoEm(),
  },
  (t) => [primaryKey({ columns: [t.usuarioId, t.licaoId] })],
);

export const sessoesEstudo = pgTable(
  'sessoes_estudo',
  {
    id: id(),
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    tipo: tipoSessaoEstudoEnum('tipo').notNull(),
    licaoId: uuid('licao_id').references(() => licoes.id, { onDelete: 'set null' }),
    /** extra: questões sorteadas, em ordem. */
    questoes: uuid('questoes')
      .array()
      .notNull()
      .default(sql`'{}'::uuid[]`),
    /** extra: revisão "REVISAR ERROS" criada a partir desta sessão. */
    sessaoOrigemId: uuid('sessao_origem_id'),
    /** extra: id gerado no cliente para sessões feitas offline. */
    idCliente: uuid('id_cliente'),
    /** extra (D8): questões em que o aluno comprou a dica nesta sessão (não cobra 2 vezes). */
    dicasUsadas: uuid('dicas_usadas')
      .array()
      .notNull()
      .default(sql`'{}'::uuid[]`),
    /** extra (Intensivão): bloco do plano do dia desta sessão `intensivo`. */
    blocoIntensivo: text('bloco_intensivo'),
    iniciadaEm: ts('iniciada_em').notNull().defaultNow(),
    concluidaEm: ts('concluida_em'),
    xpGanho: integer('xp_ganho').notNull().default(0),
    acertos: integer('acertos').notNull().default(0),
    total: integer('total').notNull().default(0),
  },
  (t) => [
    index('sessoes_estudo_usuario_iniciada_idx').on(t.usuarioId, t.iniciadaEm),
    unique('sessoes_estudo_usuario_id_cliente_uq').on(t.usuarioId, t.idCliente),
  ],
);

export const tentativas = pgTable(
  'tentativas',
  {
    id: id(),
    /** Único por usuário (sync offline idempotente). */
    idCliente: uuid('id_cliente'),
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    questaoId: uuid('questao_id')
      .notNull()
      .references(() => questoes.id),
    sessaoEstudoId: uuid('sessao_estudo_id').references(() => sessoesEstudo.id, {
      onDelete: 'set null',
    }),
    resposta: letraEnum('resposta').notNull(),
    acertou: boolean('acertou').notNull(),
    usouDica: boolean('usou_dica').notNull().default(false),
    tempoMs: integer('tempo_ms').notNull().default(0),
    respondidaEm: ts('respondida_em').notNull().defaultNow(),
    /** extra */
    offline: boolean('offline').notNull().default(false),
  },
  (t) => [
    unique('tentativas_usuario_id_cliente_uq').on(t.usuarioId, t.idCliente),
    index('tentativas_usuario_questao_respondida_idx').on(
      t.usuarioId,
      t.questaoId,
      t.respondidaEm.desc(),
    ),
    index('tentativas_sessao_idx').on(t.sessaoEstudoId),
    // S-22 (R3-15): DAU/WAU/MAU (faixa de respondida_em, só o usuario_id: index-only scan) e
    // "última atividade"/inativos por aluno.
    index('tentativas_respondida_usuario_idx').on(t.respondidaEm, t.usuarioId),
    index('tentativas_usuario_respondida_idx').on(t.usuarioId, t.respondidaEm.desc()),
  ],
);

export const revisoes = pgTable(
  'revisoes',
  {
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    questaoId: uuid('questao_id')
      .notNull()
      .references(() => questoes.id, { onDelete: 'cascade' }),
    etapa: smallint('etapa').notNull().default(0),
    venceEm: ts('vence_em').notNull(),
    status: statusRevisaoEnum('status').notNull().default('ativa'),
    atualizadoEm: atualizadoEm(),
  },
  (t) => [
    primaryKey({ columns: [t.usuarioId, t.questaoId] }),
    index('revisoes_usuario_vence_ativa_idx')
      .on(t.usuarioId, t.venceEm)
      .where(sql`${t.status} = 'ativa'`),
    check('revisoes_etapa_ck', sql`${t.etapa} between 0 and 4`),
  ],
);

export const simulados = pgTable(
  'simulados',
  {
    id: id(),
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    cargoId: uuid('cargo_id')
      .notNull()
      .references(() => cargos.id),
    questoes: uuid('questoes').array().notNull(),
    /** extra: distribuição usada (padrão ou do edital), com pesos. */
    distribuicao: jsonb('distribuicao')
      .$type<DistribuicaoJson>()
      .notNull()
      .default(DISTRIBUICAO_PADRAO_JSON),
    respostas: jsonb('respostas')
      .$type<Record<string, RespostaSimuladoJson>>()
      .notNull()
      .default({}),
    iniciadoEm: ts('iniciado_em').notNull().defaultNow(),
    terminaEm: ts('termina_em').notNull(),
    entregueEm: ts('entregue_em'),
    /** extra */
    entregaAutomatica: boolean('entrega_automatica').notNull().default(false),
    pontos: numeric('pontos', { precision: 5, scale: 1, mode: 'number' }),
    acertosPorBloco: jsonb('acertos_por_bloco').$type<AcertosPorBlocoJson>(),
    /** extra */
    xpGanho: integer('xp_ganho').notNull().default(0),
    /** D48: "prova" (4 h corridas) ou "treino" (o tempo pausa fora da prova; prazo de 7 dias). */
    modo: text('modo').$type<'prova' | 'treino'>().notNull().default('prova'),
    /** D48: null enquanto aberto; "corrigido", "nao_concluido" ou "descartado" ao fechar. */
    situacao: text('situacao').$type<'corrigido' | 'nao_concluido' | 'descartado'>(),
    /** D48: valeu XP, ofensiva e conquistas (50% ou mais respondidas). */
    recompensa: boolean('recompensa').notNull().default(false),
    /** D48: tempo de tela do treino. */
    msUsados: integer('ms_usados').notNull().default(0),
    ultimoSinalEm: ts('ultimo_sinal_em'),
    /** D65: simulado refeito (mesmas questões) a partir deste: dá nota, mas não XP, gemas, ofensiva nem conquista. */
    refazDe: uuid('refaz_de').references((): AnyPgColumn => simulados.id, { onDelete: 'set null' }),
  },
  (t) => [
    index('simulados_usuario_iniciado_idx').on(t.usuarioId, t.iniciadoEm),
    index('simulados_abertos_idx')
      .on(t.terminaEm)
      .where(sql`${t.entregueEm} is null`),
  ],
);

export const xpEventos = pgTable(
  'xp_eventos',
  {
    id: id(),
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    tipo: tipoXpEventoEnum('tipo').notNull(),
    valor: integer('valor').notNull(),
    /** extra */
    sessaoEstudoId: uuid('sessao_estudo_id').references(() => sessoesEstudo.id, {
      onDelete: 'set null',
    }),
    /** extra */
    simuladoId: uuid('simulado_id').references(() => simulados.id, { onDelete: 'set null' }),
    criadoEm: criadoEm(),
    /** Segunda-feira da semana (São Paulo). */
    semana: dia('semana').notNull(),
  },
  (t) => [index('xp_eventos_usuario_semana_idx').on(t.usuarioId, t.semana)],
);

/* -------------------------------------------------------------------- liga */

export const ligasGrupos = pgTable(
  'ligas_grupos',
  {
    id: id(),
    semana: dia('semana').notNull(),
    divisao: divisaoEnum('divisao').notNull(),
    concursoId: uuid('concurso_id')
      .notNull()
      .references(() => concursos.id, { onDelete: 'cascade' }),
    /** extra */
    fechadoEm: ts('fechado_em'),
    /** extra */
    criadoEm: criadoEm(),
  },
  (t) => [index('ligas_grupos_semana_idx').on(t.semana, t.concursoId, t.divisao)],
);

export const ligasMembros = pgTable(
  'ligas_membros',
  {
    grupoId: uuid('grupo_id')
      .notNull()
      .references(() => ligasGrupos.id, { onDelete: 'cascade' }),
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    /** extra: garante um grupo por usuário por semana. */
    semana: dia('semana').notNull(),
    xpSemana: integer('xp_semana').notNull().default(0),
    alcancadoEm: ts('alcancado_em').notNull().defaultNow(),
    resultado: resultadoLigaEnum('resultado'),
    /** extra */
    posicaoFinal: integer('posicao_final'),
    /** extra: modal de resultado semanal já visto. */
    resultadoVistoEm: ts('resultado_visto_em'),
  },
  (t) => [
    primaryKey({ columns: [t.grupoId, t.usuarioId] }),
    unique('ligas_membros_usuario_semana_uq').on(t.usuarioId, t.semana),
    index('ligas_membros_ranking_idx').on(t.grupoId, t.xpSemana.desc(), t.alcancadoEm),
  ],
);

/* ------------------------------------------------------- conquistas e cia. */

export const conquistasUsuario = pgTable(
  'conquistas_usuario',
  {
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    codigo: text('codigo').notNull(),
    obtidaEm: ts('obtida_em').notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.usuarioId, t.codigo] })],
);

export const reports = pgTable(
  'reports',
  {
    id: id(),
    usuarioId: uuid('usuario_id').references(() => usuarios.id, { onDelete: 'set null' }),
    questaoId: uuid('questao_id')
      .notNull()
      .references(() => questoes.id, { onDelete: 'cascade' }),
    tipo: tipoReportEnum('tipo').notNull(),
    texto: text('texto'),
    status: statusReportEnum('status').notNull().default('aberto'),
    resolvidoPor: uuid('resolvido_por').references(() => usuarios.id, { onDelete: 'set null' }),
    /** extra */
    nota: text('nota'),
    criadoEm: criadoEm(),
    /** extra */
    resolvidoEm: ts('resolvido_em'),
  },
  (t) => [
    index('reports_questao_status_idx').on(t.questaoId, t.status),
    index('reports_status_criado_idx').on(t.status, t.criadoEm),
  ],
);

/**
 * extra (auditoria PIE): pacotes offline emitidos. O sync só aceita datas entre a geração
 * do pacote e o envio, para o aparelho não forjar dias de ofensiva no passado.
 */
export const pacotesOffline = pgTable(
  'pacotes_offline',
  {
    id: uuid('id').primaryKey(),
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    geradoEm: ts('gerado_em').notNull(),
    expiraEm: ts('expira_em').notNull(),
  },
  (t) => [index('pacotes_offline_usuario_idx').on(t.usuarioId)],
);

export const pushInscricoes = pgTable(
  'push_inscricoes',
  {
    id: id(),
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    endpoint: text('endpoint').notNull().unique(),
    p256dh: text('p256dh').notNull(),
    auth: text('auth').notNull(),
    criadoEm: criadoEm(),
  },
  (t) => [index('push_inscricoes_usuario_idx').on(t.usuarioId)],
);

export const auditoria = pgTable(
  'auditoria',
  {
    id: id(),
    adminId: uuid('admin_id').references(() => usuarios.id, { onDelete: 'set null' }),
    acao: text('acao').notNull(),
    alvo: text('alvo'),
    detalhes: jsonb('detalhes').$type<Record<string, unknown>>(),
    /** extra D13 */
    ip: text('ip'),
    motivo: text('motivo'),
    antes: jsonb('antes').$type<Record<string, unknown>>(),
    depois: jsonb('depois').$type<Record<string, unknown>>(),
    criadoEm: criadoEm(),
  },
  (t) => [
    index('auditoria_criado_idx').on(t.criadoEm),
    index('auditoria_acao_idx').on(t.acao),
    index('auditoria_alvo_idx').on(t.alvo),
    // S-22: busca por alvo com ilike '%…%' (pg_trgm).
    index('auditoria_alvo_trgm_idx').using('gin', t.alvo.op('gin_trgm_ops')),
  ],
);

/* ------------------------------------------------- extra: coletor/importação */

/** extra: arquivos baixados pelo coletor (hash para não baixar de novo). */
export const arquivosColetados = pgTable(
  'arquivos_coletados',
  {
    id: id(),
    url: text('url').notNull().unique(),
    fonte: fonteColetaEnum('fonte').notNull(),
    tipo: tipoArquivoColetaEnum('tipo').notNull().default('outro'),
    provaOrigemId: uuid('prova_origem_id').references(() => provasOrigem.id, {
      onDelete: 'set null',
    }),
    /** Caminho em ARQUIVOS_DIR (fora do diretório público). */
    caminho: text('caminho'),
    hashSha256: text('hash_sha256'),
    bytes: integer('bytes'),
    baixadoEm: ts('baixado_em'),
    criadoEm: criadoEm(),
  },
  (t) => [index('arquivos_coletados_hash_idx').on(t.hashSha256)],
);

/** extra: fila de importação de PDFs para o painel admin. */
export const importacoes = pgTable(
  'importacoes',
  {
    id: id(),
    provaOrigemId: uuid('prova_origem_id').references(() => provasOrigem.id, {
      onDelete: 'set null',
    }),
    arquivoCaderno: text('arquivo_caderno'),
    arquivoGabarito: text('arquivo_gabarito'),
    /** D9: gabarito preliminar usado no confronto. */
    arquivoPreliminar: text('arquivo_preliminar'),
    /** D9: cargo do bloco do gabarito usado. */
    cargo: text('cargo'),
    hashCaderno: text('hash_caderno'),
    status: statusImportacaoEnum('status').notNull().default('baixado'),
    questoesExtraidas: integer('questoes_extraidas').notNull().default(0),
    divergencias: integer('divergencias').notNull().default(0),
    confronto: jsonb('confronto').$type<ConfrontoJson[]>().notNull().default([]),
    log: text('log'),
    criadoEm: criadoEm(),
    atualizadoEm: atualizadoEm(),
  },
  (t) => [index('importacoes_status_idx').on(t.status, t.criadoEm)],
);

/* ------------------------------------------------------ extra D13: superadmin */

/** Códigos de recuperação do 2FA (só o hash SHA-256; cada um vale uma vez). */
export const codigosRecuperacao = pgTable(
  'codigos_recuperacao',
  {
    id: id(),
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    hash: text('hash').notNull(),
    usadoEm: ts('usado_em'),
    criadoEm: criadoEm(),
  },
  (t) => [index('codigos_recuperacao_usuario_idx').on(t.usuarioId)],
);

/** Cada execução de job do worker (saúde no painel /super/sistema). */
export const jobsExecucoes = pgTable(
  'jobs_execucoes',
  {
    id: id(),
    job: text('job').notNull(),
    iniciadoEm: ts('iniciado_em').notNull().defaultNow(),
    terminadoEm: ts('terminado_em'),
    ok: boolean('ok'),
    resultado: jsonb('resultado').$type<Record<string, unknown>>(),
    erro: text('erro'),
  },
  (t) => [index('jobs_execucoes_job_idx').on(t.job, t.iniciadoEm)],
);

/** Configurações do produto que não são segredo (chave → valor), com auditoria. */
export const configuracoes = pgTable('configuracoes', {
  chave: text('chave').primaryKey(),
  valor: jsonb('valor').$type<unknown>().notNull(),
  atualizadoEm: ts('atualizado_em').notNull().defaultNow(),
  atualizadoPor: uuid('atualizado_por').references(() => usuarios.id, { onDelete: 'set null' }),
});

/**
 * D66: amostra grátis usada por CPF de conta excluída. Guarda só o HMAC do CPF (não dá para voltar
 * ao CPF) para a pessoa não ganhar outras 20 questões ao se cadastrar de novo.
 */
export const amostrasCpf = pgTable('amostras_cpf', {
  cpfHmac: text('cpf_hmac').primaryKey(),
  questoes: integer('questoes').notNull(),
  atualizadoEm: ts('atualizado_em').notNull().defaultNow(),
});

/** Comunicação em massa (e-mail ou push), enviada pelo worker em fila. */
export const comunicacoes = pgTable(
  'comunicacoes',
  {
    id: id(),
    canal: canalComunicacaoEnum('canal').notNull(),
    segmento: segmentoComunicacaoEnum('segmento').notNull(),
    diasInativo: integer('dias_inativo'),
    assunto: text('assunto').notNull(),
    mensagem: text('mensagem').notNull(),
    link: text('link'),
    status: statusComunicacaoEnum('status').notNull().default('na_fila'),
    total: integer('total').notNull().default(0),
    criadoPor: uuid('criado_por').references(() => usuarios.id, { onDelete: 'set null' }),
    criadoEm: criadoEm(),
    iniciadoEm: ts('iniciado_em'),
    concluidoEm: ts('concluido_em'),
    /** S-17: chave enviada pela tela; o 2º clique devolve a mesma comunicação. */
    chaveIdempotencia: uuid('chave_idempotencia').unique(),
    /** S-17: o disjuntor pausou a fila (SMTP fora); os envios continuam pendentes. */
    pausadaMotivo: text('pausada_motivo'),
    pausadaEm: ts('pausada_em'),
  },
  (t) => [index('comunicacoes_status_idx').on(t.status, t.criadoEm)],
);

export const comunicacoesEnvios = pgTable(
  'comunicacoes_envios',
  {
    id: id(),
    comunicacaoId: uuid('comunicacao_id')
      .notNull()
      .references(() => comunicacoes.id, { onDelete: 'cascade' }),
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    status: statusEnvioComunicacaoEnum('status').notNull().default('pendente'),
    enviadoEm: ts('enviado_em'),
    erro: text('erro'),
    /** S-17: tentativas com falha temporária do SMTP e quando tentar de novo. */
    tentativas: integer('tentativas').notNull().default(0),
    proximaTentativaEm: ts('proxima_tentativa_em'),
  },
  (t) => [
    unique('comunicacoes_envios_unico').on(t.comunicacaoId, t.usuarioId),
    index('comunicacoes_envios_status_idx').on(t.comunicacaoId, t.status),
    index('comunicacoes_envios_usuario_idx').on(t.usuarioId, t.enviadoEm),
  ],
);

/* ------------------------------------------- Lote 2 da auditoria do painel */

/**
 * S-09: cada resposta 5xx da API (rota do registro, método, código e hora), sem dados pessoais.
 * Alimenta o /super/sistema e o alerta de rajada; o job de limpeza apaga as antigas.
 */
export const errosApi = pgTable(
  'erros_api',
  {
    id: id(),
    rota: text('rota').notNull(),
    metodo: text('metodo').notNull(),
    status: smallint('status').notNull(),
    criadoEm: criadoEm(),
  },
  (t) => [index('erros_api_criado_idx').on(t.criadoEm)],
);

/**
 * D26 (Marco Civil da Internet, Lei 12.965/2014, art. 15): registro de acesso à aplicação (data,
 * hora e IP de cada login, cadastro ou redefinição de senha). Guardado por 6 meses e então apagado
 * pelo worker (`limpezaLegal`). Fica mesmo depois da exclusão da conta (obrigação legal, LGPD
 * art. 16, I): o vínculo é só o id, e a conta anonimizada não tem mais nome, e-mail nem CPF.
 */
export const registrosAcesso = pgTable(
  'registros_acesso',
  {
    id: id(),
    usuarioId: uuid('usuario_id').references(() => usuarios.id, { onDelete: 'set null' }),
    evento: text('evento').notNull(),
    ip: text('ip').notNull(),
    porta: integer('porta'),
    userAgent: text('user_agent'),
    criadoEm: criadoEm(),
  },
  (t) => [
    index('registros_acesso_criado_idx').on(t.criadoEm),
    index('registros_acesso_usuario_idx').on(t.usuarioId, t.criadoEm),
  ],
);

/**
 * S-09: estado pequeno da operação, chave → valor. Guarda o sinal de vida do worker
 * (`worker:sinal`) e quando cada alerta foi enviado (`alerta:<id>`), para não repetir.
 */
export const estadoSistema = pgTable('estado_sistema', {
  chave: text('chave').primaryKey(),
  valor: jsonb('valor').$type<Record<string, unknown>>().notNull().default({}),
  atualizadoEm: ts('atualizado_em').notNull().defaultNow(),
});

/**
 * S-16: contador persistente de rate limit (janela fixa), que sobrevive a deploy e reinício.
 * `chave` = "<balde>:<quem>" (ex.: "2fa:u:<id>"). Linhas vencidas são apagadas pela limpeza.
 */
export const limitesContagem = pgTable(
  'limites_contagem',
  {
    chave: text('chave').primaryKey(),
    n: integer('n').notNull().default(0),
    janelaFim: ts('janela_fim').notNull(),
  },
  (t) => [index('limites_contagem_fim_idx').on(t.janelaFim)],
);

/**
 * extra (D28): anotação pessoal do aluno numa questão, no concurso ativo em que ele a escreveu.
 * Só o dono lê e escreve (toda consulta filtra por `usuario_id` e `concurso_id`). Organizada por
 * disciplina e assunto da questão na tela "Minhas anotações".
 */
export const anotacoes = pgTable(
  'anotacoes',
  {
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    concursoId: uuid('concurso_id')
      .notNull()
      .references(() => concursos.id, { onDelete: 'cascade' }),
    questaoId: uuid('questao_id')
      .notNull()
      .references(() => questoes.id, { onDelete: 'cascade' }),
    texto: text('texto').notNull(),
    criadoEm: criadoEm(),
    atualizadoEm: atualizadoEm(),
  },
  (t) => [
    primaryKey({ columns: [t.usuarioId, t.concursoId, t.questaoId] }),
    index('anotacoes_usuario_concurso_atualizado_idx').on(
      t.usuarioId,
      t.concursoId,
      t.atualizadoEm,
    ),
    check('anotacoes_texto_ck', sql`char_length(${t.texto}) between 1 and 2000`),
  ],
);

/**
 * extra (D49): redação do aluno no preparatório (tema do banco, texto e a correção por IA).
 * Só o dono lê e escreve (toda consulta filtra por `usuario_id`). A cota de 3 correções por semana
 * conta `corrigido_em` na semana de São Paulo.
 */
export const redacoes = pgTable(
  'redacoes',
  {
    id: id(),
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    temaId: text('tema_id').notNull(),
    texto: text('texto').notNull().default(''),
    /** rascunho → corrigindo (IA em andamento) → corrigida. */
    status: text('status')
      .$type<'rascunho' | 'corrigindo' | 'corrigida'>()
      .notNull()
      .default('rascunho'),
    linhas: integer('linhas').notNull().default(0),
    nota: integer('nota'),
    correcao: jsonb('correcao').$type<Record<string, unknown>>(),
    criadoEm: criadoEm(),
    atualizadoEm: atualizadoEm(),
    corrigidoEm: ts('corrigido_em'),
  },
  (t) => [
    index('redacoes_usuario_atualizado_idx').on(t.usuarioId, t.atualizadoEm),
    index('redacoes_usuario_corrigido_idx').on(t.usuarioId, t.corrigidoEm),
    check('redacoes_texto_ck', sql`char_length(${t.texto}) <= 4000`),
  ],
);

/** D49: aulas interativas de redação concluídas pelo aluno (libera a próxima na trilha). */
export const redacaoAulas = pgTable(
  'redacao_aulas',
  {
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    aulaId: text('aula_id').notNull(),
    perfeita: boolean('perfeita').notNull().default(false),
    concluidaEm: criadoEm(),
  },
  (t) => [primaryKey({ columns: [t.usuarioId, t.aulaId] })],
);

/* ------------------------------------------------------------------ radar */

/** Cargo de um concurso achado pelo radar, como a IA leu do edital. */
export interface CargoRadarJson {
  nome: string;
  vagas: number | null;
  salarioCentavos: number | null;
  escolaridade: string | null;
}

/** Partes da nota de oportunidade (0 a 100 cada), para o painel explicar a nota. */
export interface NotaRadarJson {
  vagas: number;
  prazo: number;
  acervo: number;
  cobertura: number;
}

/**
 * Plano de expansão, frente 3: as fontes do radar (as do `fontes.json` do acervo). O job semanal
 * grava aqui o resultado da última coleta, para a aba "Fontes" do super admin.
 */
export const radarFontes = pgTable(
  'radar_fontes',
  {
    id: id(),
    /** O `id` da fonte no `fontes.json` (ex.: `pci-abertos`). */
    slug: text('slug').notNull().unique(),
    tipo: text('tipo').$type<TipoFonteRadar>().notNull(),
    nome: text('nome').notNull(),
    url: text('url').notNull(),
    /** Banca da fonte, quando a fonte é o site de uma banca. */
    banca: text('banca'),
    ativa: boolean('ativa').notNull().default(true),
    ultimaColetaEm: ts('ultima_coleta_em'),
    ultimoResultado: text('ultimo_resultado').$type<ResultadoColetaRadar>(),
    ultimoErro: text('ultimo_erro'),
    itensUltimaColeta: integer('itens_ultima_coleta').notNull().default(0),
    criadoEm: criadoEm(),
    atualizadoEm: atualizadoEm(),
  },
  (t) => [
    check(
      'radar_fontes_tipo_ck',
      sql`${t.tipo} in ('agregador', 'banca', 'pncp', 'diario_oficial')`,
    ),
    check(
      'radar_fontes_resultado_ck',
      sql`${t.ultimoResultado} is null or ${t.ultimoResultado} in ('ok', 'erro', 'bloqueada')`,
    ),
  ],
);

/**
 * Plano de expansão, frente 3: concursos abertos ou previstos achados pelo radar. Uma linha por
 * página de concurso (`chave` = hash da URL normalizada). A IA preenche os dados do edital e a
 * nota de oportunidade (0 a 100). Nada aqui aparece para o aluno.
 */
export const radarConcursos = pgTable(
  'radar_concursos',
  {
    id: id(),
    chave: text('chave').notNull().unique(),
    fonteId: uuid('fonte_id').references(() => radarFontes.id, { onDelete: 'set null' }),
    url: text('url').notNull(),
    titulo: text('titulo').notNull(),
    orgao: text('orgao'),
    municipio: text('municipio'),
    uf: varchar('uf', { length: 2 }),
    banca: text('banca'),
    editalUrl: text('edital_url'),
    cargos: jsonb('cargos').$type<CargoRadarJson[]>().notNull().default([]),
    /** Soma das vagas dos cargos (null se o edital não diz). */
    vagas: integer('vagas'),
    salarioMaxCentavos: integer('salario_max_centavos'),
    inscricoesAte: dia('inscricoes_ate'),
    dataProva: dia('data_prova'),
    /** Disciplinas do edital, como estão escritas nele. */
    disciplinas: text('disciplinas')
      .array()
      .notNull()
      .default(sql`'{}'::text[]`),
    /** Fatia das disciplinas do edital que o banco já cobre (0 a 100). */
    cobertura: smallint('cobertura'),
    nota: smallint('nota'),
    notaPartes: jsonb('nota_partes').$type<NotaRadarJson>(),
    status: text('status').$type<StatusRadar>().notNull().default('novo'),
    /** Quando o super admin abre no app (D53), o concurso criado. */
    concursoId: uuid('concurso_id').references(() => concursos.id, { onDelete: 'set null' }),
    /** Quando a IA leu o edital (null: só os dados da página da fonte). */
    extraidoEm: ts('extraido_em'),
    /** Semana (segunda-feira, em São Paulo) em que o radar achou o concurso. */
    semana: dia('semana').notNull(),
    descobertoEm: criadoEm(),
    atualizadoEm: atualizadoEm(),
  },
  (t) => [
    index('radar_concursos_semana_nota_idx').on(t.semana, t.nota),
    index('radar_concursos_status_idx').on(t.status),
    check(
      'radar_concursos_status_ck',
      sql`${t.status} in ('novo', 'na_fila', 'aberto_no_app', 'descartado')`,
    ),
    check('radar_concursos_nota_ck', sql`${t.nota} is null or ${t.nota} between 0 and 100`),
    check(
      'radar_concursos_cobertura_ck',
      sql`${t.cobertura} is null or ${t.cobertura} between 0 and 100`,
    ),
  ],
);

/** Intensivão: o que o aluno fez em cada dia da reta final. */
export const intensivoDias = pgTable(
  'intensivo_dias',
  {
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    dia: dia('dia').notNull(),
    blocosFeitos: jsonb('blocos_feitos').$type<string[]>().notNull().default([]),
    fechadoEm: ts('fechado_em'),
  },
  (t) => [primaryKey({ columns: [t.usuarioId, t.dia] })],
);
