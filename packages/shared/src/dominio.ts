/**
 * Enumerações do domínio, compartilhadas entre banco (Drizzle), API e PWA.
 * Cada lista é a fonte única dos valores; o schema do banco importa daqui.
 */

export const STATUS_CONCURSO = [
  'aguardando_edital',
  'edital_publicado',
  'prova_realizada',
  'homologado',
] as const;
export type StatusConcurso = (typeof STATUS_CONCURSO)[number];

/** D77: situação de venda do concurso no site. A venda fecha também no fim do dia da prova. */
export const VENDAS_CONCURSO = ['em_preparacao', 'vendendo', 'vendas_encerradas'] as const;
export type VendaConcurso = (typeof VENDAS_CONCURSO)[number];

export const AREAS_CARGO = [
  'administrativo',
  'saude_medio',
  'saude_superior',
  'educacao',
  'operacional',
  'servicos_gerais',
  'social_juridico',
] as const;
export type AreaCargo = (typeof AREAS_CARGO)[number];

export const SLUGS_DISCIPLINA = ['portugues', 'matematica', 'gerais', 'especificos'] as const;
export type SlugDisciplina = (typeof SLUGS_DISCIPLINA)[number];

export const ESCOLARIDADES = ['fundamental', 'medio', 'tecnico', 'superior'] as const;
export type Escolaridade = (typeof ESCOLARIDADES)[number];

export const ORIGENS_QUESTAO = ['fau_real', 'autoral'] as const;
export type OrigemQuestao = (typeof ORIGENS_QUESTAO)[number];

export const STATUS_QUESTAO = ['rascunho', 'revisao', 'publicada', 'anulada', 'retirada'] as const;
export type StatusQuestao = (typeof STATUS_QUESTAO)[number];

/** Status em que a questão pode aparecer para o aluno. */
export const STATUS_QUESTAO_VISIVEL: readonly StatusQuestao[] = ['publicada'];

export const STATUS_PROVA_ORIGEM = ['ativa', 'retirada', 'quarentena'] as const;

/** D9: situação do certame no site da banca (o caderno só fica online enquanto não encerra). */
export const SITUACOES_CERTAME = ['aberto', 'andamento', 'encerrado'] as const;
export type SituacaoCertame = (typeof SITUACOES_CERTAME)[number];

/** D9: assunto provisório que o importador cria em cada disciplina; não pode ser publicado. */
export const SLUG_ASSUNTO_A_CLASSIFICAR = 'a-classificar';
export type StatusProvaOrigem = (typeof STATUS_PROVA_ORIGEM)[number];

export const LETRAS = ['A', 'B', 'C', 'D', 'E'] as const;
export type Letra = (typeof LETRAS)[number];

/**
 * D63: cada banca cobra de um jeito. Vale de 2 a 5 alternativas, de A em diante e em ordem;
 * certo/errado (Cebraspe) vira A) Certo e B) Errado.
 */
export function letrasEmOrdem(letras: readonly string[]): boolean {
  return (
    letras.length >= 2 &&
    letras.length <= 5 &&
    letras.join('') === LETRAS.slice(0, letras.length).join('')
  );
}

export const TIPOS_LICAO = ['normal', 'bau', 'desafio'] as const;
export type TipoLicao = (typeof TIPOS_LICAO)[number];

export const PAPEIS = ['aluno', 'admin', 'superadmin'] as const;
export type Papel = (typeof PAPEIS)[number];

export const NOMES_PAPEL: Record<Papel, string> = {
  aluno: 'Aluno',
  admin: 'Admin',
  superadmin: 'Superadmin',
};

/**
 * D24: autorização por capacidade, num lugar só. O aluno estuda; o admin cuida do conteúdo;
 * o superadmin cuida do conteúdo e do negócio. A equipe (admin e superadmin) não estuda.
 */
export function podeEstudar(papel: string | null | undefined): boolean {
  return papel === 'aluno';
}

/** D24: gestão de conteúdo (questões, trilhas, edital, importação, reports). */
export function podeGerirConteudo(papel: string | null | undefined): boolean {
  return papel === 'admin' || papel === 'superadmin';
}

/** D24: negócio (pagamentos, usuários, equipe, financeiro, Asaas, auditoria). */
export function podeGerirNegocio(papel: string | null | undefined): boolean {
  return papel === 'superadmin';
}

/**
 * D24: área (portal) de cada papel. Cada área tem a sua página de login: `aluno` = /entrar,
 * `conteudo` = /admin/entrar, `super` = /super/entrar.
 */
export const AREAS_CONTA = ['aluno', 'conteudo', 'super'] as const;
export type AreaConta = (typeof AREAS_CONTA)[number];

export const AREA_DO_PAPEL: Record<Papel, AreaConta> = {
  aluno: 'aluno',
  admin: 'conteudo',
  superadmin: 'super',
};

export const STATUS_PEDIDO = ['pendente', 'pago', 'vencido', 'estornado'] as const;
export type StatusPedido = (typeof STATUS_PEDIDO)[number];

/** D13: como o pedido foi pago. `asaas` = Pix pelo Asaas; `manual` = aprovado pelo superadmin. */
export const METODOS_PEDIDO = ['asaas', 'manual'] as const;
export type MetodoPedido = (typeof METODOS_PEDIDO)[number];

/** D34: o que o pedido compra: o preparatório de um concurso, as 4 apostilas em PDF ou a apostila online (2ª marca). */
/** D72: os extras da Apostila Certa (pacotes de simulados, intensivão e combo) são pedidos próprios. */
export const PRODUTOS_PEDIDO = [
  'concurso',
  'apostilas',
  'apostila_online',
  'apostila_simulados_10',
  'apostila_simulados_20',
  'apostila_simulados_30',
  'apostila_intensivo',
  'apostila_combo',
] as const;
export type ProdutoPedido = (typeof PRODUTOS_PEDIDO)[number];

/** Plano da 2ª marca: de qual marca é a conta. A conta de uma marca não entra na outra. */
export const MARCAS = ['fuse', 'apostila'] as const;
export type Marca = (typeof MARCAS)[number];

/** D13: forma do pagamento recebido por fora (aprovação manual). */
export const FORMAS_PAGAMENTO_MANUAL = [
  'transferencia',
  'dinheiro',
  'pix_direto',
  'outro',
] as const;
export type FormaPagamentoManual = (typeof FORMAS_PAGAMENTO_MANUAL)[number];

/** D23: cupom de desconto. `percentual` = % do preço; `fixo` = centavos a menos. */
export const TIPOS_CUPOM = ['percentual', 'fixo'] as const;
export type TipoCupom = (typeof TIPOS_CUPOM)[number];

export const NOMES_FORMA_PAGAMENTO_MANUAL: Record<FormaPagamentoManual, string> = {
  transferencia: 'Transferência bancária',
  dinheiro: 'Dinheiro',
  pix_direto: 'Pix direto na conta',
  outro: 'Outro',
};

/** D13: comunicação em massa (fila do worker). */
export const CANAIS_COMUNICACAO = ['email', 'push'] as const;
export type CanalComunicacao = (typeof CANAIS_COMUNICACAO)[number];

export const SEGMENTOS_COMUNICACAO = ['todos', 'pagos', 'inativos', 'sem_pagamento'] as const;
export type SegmentoComunicacao = (typeof SEGMENTOS_COMUNICACAO)[number];

export const NOMES_SEGMENTO_COMUNICACAO: Record<SegmentoComunicacao, string> = {
  todos: 'Todos os alunos',
  pagos: 'Alunos com acesso pago',
  inativos: 'Alunos pagos inativos há N dias',
  sem_pagamento: 'Cadastrados sem pagamento',
};

/** `pausada` (S-17): o disjuntor parou a fila por falha do SMTP; os envios seguem pendentes. */
export const STATUS_COMUNICACAO = [
  'na_fila',
  'enviando',
  'concluida',
  'cancelada',
  'pausada',
] as const;
export type StatusComunicacao = (typeof STATUS_COMUNICACAO)[number];

export const STATUS_ENVIO_COMUNICACAO = ['pendente', 'enviado', 'falhou', 'ignorado'] as const;
export type StatusEnvioComunicacao = (typeof STATUS_ENVIO_COMUNICACAO)[number];

export const TIPOS_SESSAO_ESTUDO = [
  'licao',
  'revisao',
  'desafio',
  'simulado',
  'reforco',
  'intensivo',
] as const;
export type TipoSessaoEstudo = (typeof TIPOS_SESSAO_ESTUDO)[number];

export const STATUS_REVISAO = ['ativa', 'dominada'] as const;
export type StatusRevisao = (typeof STATUS_REVISAO)[number];

export const DIVISOES = ['bronze', 'prata', 'ouro', 'safira', 'diamante'] as const;
export type Divisao = (typeof DIVISOES)[number];

export const NOMES_DIVISAO: Record<Divisao, string> = {
  bronze: 'Bronze',
  prata: 'Prata',
  ouro: 'Ouro',
  safira: 'Safira',
  diamante: 'Diamante',
};

export const RESULTADOS_LIGA = ['subiu', 'ficou', 'desceu'] as const;
export type ResultadoLiga = (typeof RESULTADOS_LIGA)[number];

export const TIPOS_REPORT = [
  'gabarito_errado',
  'enunciado_com_erro',
  'explicacao_confusa',
  'outro',
] as const;
export type TipoReport = (typeof TIPOS_REPORT)[number];

export const NOMES_TIPO_REPORT: Record<TipoReport, string> = {
  gabarito_errado: 'Gabarito errado',
  enunciado_com_erro: 'Enunciado com erro',
  explicacao_confusa: 'Explicação confusa',
  outro: 'Outro',
};

export const STATUS_REPORT = ['aberto', 'resolvido', 'descartado'] as const;
export type StatusReport = (typeof STATUS_REPORT)[number];

export const TIPOS_XP_EVENTO = [
  'acerto',
  'licao_concluida',
  'licao_perfeita',
  'desafio_aprovado',
  'simulado_acerto',
  'simulado_aprovado',
] as const;
export type TipoXpEvento = (typeof TIPOS_XP_EVENTO)[number];

export const STATUS_IMPORTACAO = [
  'baixado',
  'extraido',
  'confrontado',
  'concluido',
  'erro',
] as const;
export type StatusImportacao = (typeof STATUS_IMPORTACAO)[number];

export const TIPOS_ARQUIVO_COLETA = ['edital', 'caderno', 'gabarito', 'recursos', 'outro'] as const;
export type TipoArquivoColeta = (typeof TIPOS_ARQUIVO_COLETA)[number];

/** `quest`: questões da assinatura Quest (D77), retiráveis de uma vez pela fonte. */
export const FONTES_COLETA = ['fau', 'pci', 'manual', 'quest'] as const;
export type FonteColeta = (typeof FONTES_COLETA)[number];

/** Radar (plano de expansão, frente 3): de onde vêm os concursos novos. Mesmos tipos do `fontes.json`. */
export const TIPOS_FONTE_RADAR = ['agregador', 'banca', 'pncp', 'diario_oficial'] as const;
export type TipoFonteRadar = (typeof TIPOS_FONTE_RADAR)[number];

/** Resultado da última coleta de uma fonte do radar. */
export const RESULTADOS_COLETA_RADAR = ['ok', 'erro', 'bloqueada'] as const;
export type ResultadoColetaRadar = (typeof RESULTADOS_COLETA_RADAR)[number];

/** Radar: novo → (na fila de coleta | aberto no app | descartado). */
export const STATUS_RADAR = ['novo', 'na_fila', 'aberto_no_app', 'descartado'] as const;
export type StatusRadar = (typeof STATUS_RADAR)[number];

export const METAS_DIARIAS = [1, 2, 3] as const;
export type MetaDiaria = (typeof METAS_DIARIAS)[number];

export const NOMES_AREA: Record<AreaCargo, string> = {
  administrativo: 'Administrativo',
  saude_medio: 'Saúde (nível médio e técnico)',
  saude_superior: 'Saúde (nível superior)',
  educacao: 'Educação',
  operacional: 'Operacional',
  servicos_gerais: 'Serviços gerais',
  social_juridico: 'Social, jurídico e contábil',
};

export const NOMES_DISCIPLINA: Record<SlugDisciplina, string> = {
  portugues: 'Língua Portuguesa',
  matematica: 'Matemática e Raciocínio Lógico',
  gerais: 'Conhecimentos Gerais',
  especificos: 'Conhecimentos Específicos',
};

export const NOMES_STATUS_CONCURSO: Record<StatusConcurso, string> = {
  aguardando_edital: 'Edital em elaboração',
  edital_publicado: 'Edital publicado',
  prova_realizada: 'Prova realizada',
  homologado: 'Concurso homologado',
};
