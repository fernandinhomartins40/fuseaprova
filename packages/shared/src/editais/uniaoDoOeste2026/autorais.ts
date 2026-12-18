/**
 * D82: autorais de União do Oeste-SC 2026 (Fucap) e temas do edital (D54), à mão. O bloco de
 * trânsito (CTB, direção defensiva, primeiros socorros, funcionamento do veículo, meio ambiente e
 * transporte de emergência) é o mesmo nos cargos 7, 12, 13 e 14; as 200 autorais
 * (dados/autorais/uniao-do-oeste-sc-2026/) servem aos quatro.
 */
import type { AssuntoAutoral, PacoteEdital } from '../pacote.js';
import type { SlugDisciplina } from '../../dominio.js';

const TRANSITO = [7, 12, 13, 14];
const novo = (slug: string, nome: string): AssuntoAutoral => ({
  disciplina: 'especificos',
  slug,
  nome,
  cargos: TRANSITO,
});

export const ASSUNTOS_AUTORAIS_UNIAO_DO_OESTE: PacoteEdital['assuntosAutorais'] = {
  'aut-uniao-transito-circulacao': novo(
    'aut-uniao-transito-circulacao',
    'Trânsito: sistema, sinalização e circulação',
  ),
  'aut-uniao-transito-infracoes': novo(
    'aut-uniao-transito-infracoes',
    'Trânsito: habilitação, infrações e crimes',
  ),
  'aut-uniao-direcao-defensiva': novo('aut-uniao-direcao-defensiva', 'Direção defensiva'),
  'aut-uniao-primeiros-socorros': novo(
    'aut-uniao-primeiros-socorros',
    'Primeiros socorros no trânsito e no trabalho',
  ),
  'aut-uniao-veiculo-ambiente-cidadania': novo(
    'aut-uniao-veiculo-ambiente-cidadania',
    'Funcionamento do veículo, meio ambiente e cidadania no trânsito',
  ),
};

const AUT_TRANSITO = Object.keys(ASSUNTOS_AUTORAIS_UNIAO_DO_OESTE);

/** Português e o bloco "Informática; Legislação, ética e postura" (gerais) são iguais nos níveis. */
const comuns = (
  especificos: readonly string[],
): Readonly<Record<SlugDisciplina, readonly string[]>> => ({
  portugues: [
    'interpretacao-de-texto',
    'ortografia',
    'pontuacao',
    'acentuacao-grafica',
    'formacao-de-palavras',
    'classes-de-palavras',
    'semantica',
    'regencia',
    'crase',
    'concordancia-verbal',
    'concordancia-nominal',
  ],
  matematica: [],
  gerais: ['etica-e-cidadania'],
  especificos,
});

const PSICOLOGIA = [
  'sus-lei-8080-8142',
  'atencao-basica-pnab',
  'promocao-da-saude',
  'saude-mental',
  'desenvolvimento-e-aprendizagem',
  'estatuto-da-crianca-eca',
  'avaliacao-psicologica',
  'psicologia-clinica',
  'psicopatologia',
  'psicologia-social',
];

/** Anexo do edital 001/2026: conteúdo específico de cada cargo, em slugs do banco. */
export const TEMAS_DO_EDITAL_UNIAO_DO_OESTE: PacoteEdital['temasDoEdital'] = {
  1: comuns([
    'servico-social-fundamentos',
    'regulamentacao-profissao-servico-social',
    'etica-profissional-servico-social',
    'planejamento-social',
    'politica-de-assistencia-suas',
    'loas-e-beneficios',
    'acolhimento-e-convivencia-familiar',
    'lei-maria-da-penha',
    'estatuto-da-pessoa-idosa',
    'estatuto-da-crianca-eca',
  ]),
  2: comuns([
    'educacao-especial-inclusiva',
    'direitos-da-pessoa-com-deficiencia',
    'libras-legislacao-e-historia',
    'libras-linguistica',
  ]),
  3: comuns(PSICOLOGIA),
  4: comuns(PSICOLOGIA),
  5: comuns([
    'agente-comunitario-atribuicoes',
    'territorializacao-e-mapeamento',
    'visita-domiciliar',
    'sistemas-de-informacao-e-sus',
    'imunizacao',
    'primeiros-socorros',
    'doencas-transmissiveis',
    'doencas-cronicas',
    'saude-da-crianca',
    'saude-do-adolescente',
    'saude-do-homem',
    'saude-do-idoso',
    'saude-acs-legislacao',
    'sus-lei-8080-8142',
    'atencao-basica-pnab',
  ]),
  6: comuns([
    'sus-lei-8080-8142',
    'agente-de-endemias-atribuicoes',
    'saude-acs-legislacao',
    'seguranca-do-trabalho-nrs',
    'visita-domiciliar',
    'saneamento-basico',
    'vigilancia-em-saude',
    'doencas-transmissiveis',
  ]),
  7: comuns([
    'administracao-de-materiais',
    'atendimento-ao-publico',
    'arquivologia',
    'defesa-civil',
    ...AUT_TRANSITO,
  ]),
  8: comuns([
    'atendimento-ao-publico',
    'relacoes-humanas-no-trabalho',
    'redacao-oficial',
    'arquivologia',
    'etica-no-servico-publico',
    'principios-administracao-publica',
    'atos-administrativos',
    'direito-constitucional',
    'licitacoes-lei-14133',
    'lei-responsabilidade-fiscal',
  ]),
  9: comuns([
    'radiologia',
    'odontologia-clinica',
    'biosseguranca-e-cme',
    'gerenciamento-de-residuos',
  ]),
  10: comuns([
    'educacao-infantil',
    'desenvolvimento-e-aprendizagem',
    'higiene-pessoal',
    'primeiros-socorros',
    'estatuto-da-crianca-eca',
  ]),
  11: comuns([
    'limpeza-e-conservacao',
    'gerenciamento-de-residuos',
    'seguranca-do-trabalho-nrs',
    'primeiros-socorros',
    'prevencao-e-combate-a-incendio',
  ]),
  12: comuns(AUT_TRANSITO),
  13: comuns(AUT_TRANSITO),
  14: comuns(AUT_TRANSITO),
};
