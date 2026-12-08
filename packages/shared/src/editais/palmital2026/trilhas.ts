/**
 * D54: o que o Anexo II do edital de Palmital pede de cada cargo, em slugs dos assuntos do banco.
 * A trilha põe estes temas primeiro e o resto depois, cada grupo na ordem das seções (nada sai por
 * esta regra);
 * o simulado sorteia destes temas quando há questões que bastem. Relatório e critérios:
 * docs/plano-conteudo/05-trilhas-x-edital.md.
 *
 * O edital não traz bibliografia: só o conteúdo programático (Anexo II), por nível (comuns) e por
 * cargo (específicos). As listas seguem a ordem do Anexo II, só para conferência.
 * Slug que não existe no banco (ex.: autoral ainda não importada) é ignorado.
 */
import type { SlugDisciplina } from '../../dominio.js';
import { CARGOS_PALMITAL, type NivelCargo } from './cargos.js';

type Comuns = Readonly<Record<Exclude<SlugDisciplina, 'especificos'>, readonly string[]>>;

/** Português de superior e médio (o mesmo texto no Anexo II). */
const PORTUGUES: readonly string[] = [
  'interpretacao-de-texto',
  'coesao-e-coerencia',
  'fonetica-e-fonologia',
  'ortografia',
  'acentuacao-grafica',
  'classes-de-palavras',
  'sintaxe',
  'concordancia-nominal',
  'concordancia-verbal',
  'regencia',
  'crase',
  'semantica',
  'generos-textuais',
  'pontuacao',
  'formacao-de-palavras',
];

/** Matemática/Raciocínio Lógico de superior e médio. */
const MATEMATICA: readonly string[] = [
  'raciocinio-logico',
  'comum-conjuntos',
  'porcentagem',
  'operacoes-e-problemas',
  'equacoes-e-funcoes',
  'razao-e-proporcao',
  'regra-de-tres',
  'sequencias',
  'probabilidade-e-contagem',
  'estatistica-basica',
  'geometria',
];

/** Conhecimentos Gerais de superior e médio: história, cultura, geografia, turismo e atualidades. */
const GERAIS: readonly string[] = [
  'palmital-historia-geografia',
  'historia-e-geografia-do-parana',
  'historia-do-brasil',
  'cultura-brasileira',
  'geografia-do-brasil',
  'atualidades',
  'politica-e-economia',
  'etica-e-cidadania',
  'ciencia-e-tecnologia',
  'meio-ambiente',
  'saude-publica-atualidades',
];

export const TEMAS_COMUNS_PALMITAL: Readonly<Record<NivelCargo, Comuns>> = {
  superior: { portugues: PORTUGUES, matematica: MATEMATICA, gerais: GERAIS },
  medio: { portugues: PORTUGUES, matematica: MATEMATICA, gerais: GERAIS },
  // O fundamental não cita coesão, sintaxe, crase nem pontuação; na Matemática, só problemas,
  // conjuntos, porcentagem, sequências e lógica; nos Gerais, só escala municipal e estadual.
  fundamental: {
    portugues: [
      'interpretacao-de-texto',
      'generos-textuais',
      'acentuacao-grafica',
      'ortografia',
      'classes-de-palavras',
      'regencia',
      'concordancia-verbal',
      'concordancia-nominal',
      'semantica',
      'formacao-de-palavras',
      'fonetica-e-fonologia',
    ],
    matematica: [
      'operacoes-e-problemas',
      'comum-conjuntos',
      'porcentagem',
      'sequencias',
      'raciocinio-logico',
    ],
    gerais: [
      'palmital-historia-geografia',
      'historia-e-geografia-do-parana',
      'politica-e-economia',
      'atualidades',
      'cultura-brasileira',
    ],
  },
};

const ENFERMAGEM: readonly string[] = [
  'promocao-da-saude',
  'seguranca-do-paciente',
  'atencao-basica-pnab',
  'visita-domiciliar',
  'planejamento-em-saude',
  'procedimentos-de-enfermagem',
  'calculo-de-medicacao',
  'biosseguranca-e-cme',
  'saude-do-trabalhador',
  'saude-da-crianca',
  'saude-da-mulher',
  'doencas-cronicas',
  'doencas-transmissiveis',
  'alimentacao-e-nutricao',
  'vigilancia-em-saude',
  'imunizacao',
  'saude-mental',
  'saude-mental-raps',
  'historia-da-saude-publica',
  'sus-principios-e-diretrizes',
  'sus-lei-8080-8142',
  'sistemas-de-informacao-e-sus',
  'urgencia-e-emergencia',
  'etica-profissional-saude',
];

const CLINICO: readonly string[] = [
  'promocao-da-saude',
  'clinica-medica',
  'doencas-cronicas',
  'endocrinologia',
  'doencas-transmissiveis',
  'ortopedia-e-reumatologia',
  'neurologia',
  'urgencia-e-emergencia',
  'clinica-cirurgica',
  'dermatologia',
  'saude-mental',
  'imunizacao',
  'sus-lei-8080-8142',
  'sus-principios-e-diretrizes',
  'atencao-basica-pnab',
  'etica-profissional-saude',
];

const PEDIATRIA: readonly string[] = [
  'atencao-basica-pnab',
  'sus-principios-e-diretrizes',
  'etica-profissional-saude',
  'promocao-da-saude',
  'urgencia-e-emergencia',
  'anatomia-e-fisiologia',
  'farmacologia',
  'pediatria',
  'saude-da-crianca',
  'imunizacao',
  'neurologia',
  'doencas-transmissiveis',
];

/** Os Técnicos de Controle com o texto de "Administração Geral" do Anexo II. */
const CONTROLE: readonly string[] = [
  'teoria-geral-da-administracao',
  'orcamento-publico',
  'lei-responsabilidade-fiscal',
  'gestao-de-pessoas',
  'administracao-de-materiais',
  'licitacoes-lei-14133',
  'arquivologia',
  'contabilidade-publica',
  'controle-externo-tribunal-de-contas',
];

/** Auxiliar Administrativo; o Técnico de Controle de Finanças repete este texto e soma a tesouraria. */
const ADMINISTRATIVO: readonly string[] = [
  'etica-no-servico-publico',
  'atos-administrativos',
  'direito-administrativo',
  'licitacoes-lei-14133',
  'atendimento-ao-publico',
  'servidores-publicos',
  'redacao-oficial',
  'arquivologia',
  'relacoes-humanas-no-trabalho',
  'administracao-de-materiais',
  'nocoes-de-informatica',
];

const FARMACIA_MEDIO: readonly string[] = [
  'farmacotecnica',
  'farmacologia',
  'biosseguranca-e-cme',
  'legislacao-farmaceutica',
  'assistencia-farmaceutica',
  'gerenciamento-de-residuos',
  'seguranca-do-trabalho-nrs',
  'sus-principios-e-diretrizes',
  'sus-lei-8080-8142',
  'etica-profissional-saude',
];

/** Eletricista, Mecânico, Coletor e Lavador: o mesmo texto genérico do Anexo II. */
const OFICIO = ['ferramentas-e-manutencao', 'higiene-pessoal', 'seguranca-do-trabalho-nrs'];

const VIGIA: readonly string[] = [
  'vigilancia-patrimonial',
  'seguranca-patrimonial-vigia',
  'higiene-pessoal',
  'seguranca-do-trabalho-nrs',
  'prevencao-e-combate-a-incendio',
];

const TRANSITO = [
  'legislacao-de-transito-ctb',
  'direcao-defensiva',
  'mecanica-basica',
  'primeiros-socorros',
];

/** Conhecimentos Específicos de cada cargo (Anexo II), pelo código do edital. */
export const TEMAS_ESPECIFICOS_PALMITAL: Readonly<Record<number, readonly string[]>> = {
  101: [
    'vigilancia-em-saude',
    'saneamento-basico',
    'gerenciamento-de-residuos',
    'doencas-transmissiveis',
    'meio-ambiente',
    'imunizacao',
    'atendimento-ao-publico',
  ],
  102: [
    'metodologia-de-pesquisa',
    'servico-social-fundamentos',
    'seguridade-social',
    'politica-de-assistencia-suas',
    'loas-e-beneficios',
    'planejamento-social',
    'acolhimento-e-convivencia-familiar',
    'estatuto-da-crianca-eca',
    'estatuto-da-pessoa-idosa',
    'direitos-da-pessoa-com-deficiencia',
    'regulamentacao-profissao-servico-social',
    'etica-profissional-servico-social',
    'sus-lei-8080-8142',
  ],
  103: [
    'arquitetura-e-urbanismo',
    'desenho-tecnico-e-cad',
    'topografia',
    'acessibilidade-nbr-9050',
    'planejamento-urbano',
    'estatuto-da-cidade',
    'palmital-codigo-obras',
    'palmital-zoneamento-parcelamento',
    'palmital-plano-diretor',
    'direito-urbanistico-parcelamento-do-solo',
    'estruturas-e-fundacoes',
    'construcao-civil',
    'engenharia-civil',
  ],
  104: ENFERMAGEM,
  105: ENFERMAGEM,
  106: ['agronomia', 'zootecnia'],
  107: [
    'legislacao-farmaceutica',
    'assistencia-farmaceutica',
    'farmacotecnica',
    'calculo-de-medicacao',
    'administracao-de-materiais',
    'farmacologia',
    'sus-lei-8080-8142',
    'sus-principios-e-diretrizes',
    'atencao-basica-pnab',
    'etica-profissional-saude',
  ],
  108: [
    'direito-tributario',
    'direito-constitucional',
    'palmital-posturas',
    'auditoria',
    'contabilidade-geral',
  ],
  109: [
    'fisioterapia',
    'anatomia-e-fisiologia',
    'ortopedia-e-reumatologia',
    'neurologia',
    'saude-do-trabalhador',
    'etica-profissional-saude',
  ],
  // O Anexo II cita também a Lei 8.112/90 (servidor federal), que não tem tema na área da saúde.
  110: [
    'audiologia',
    'fonoaudiologia-linguagem',
    'motricidade-orofacial',
    'fonoaudiologia-voz',
    'fonoaudiologia',
  ],
  111: ['comunicacao-organizacional', 'jornalismo-e-assessoria'],
  112: [
    'medicina-veterinaria',
    'vigilancia-em-saude',
    'doencas-transmissiveis',
    'higiene-e-manipulacao-de-alimentos',
  ],
  113: CLINICO,
  114: CLINICO,
  115: [
    'atencao-basica-pnab',
    'promocao-da-saude',
    'ginecologia-e-obstetricia',
    'saude-da-mulher',
    'clinica-cirurgica',
  ],
  116: PEDIATRIA,
  117: PEDIATRIA,
  118: [
    'alimentacao-e-nutricao',
    'nutricao-clinica',
    'gestao-de-uan',
    'tecnica-dietetica',
    'higiene-e-manipulacao-de-alimentos',
    'alimentacao-escolar-pnae',
    'etica-profissional-saude',
  ],
  119: [
    'legislacao-profissional-odontologia',
    'biosseguranca-e-cme',
    'sus-principios-e-diretrizes',
    'sus-lei-8080-8142',
    'vigilancia-em-saude',
    'odontologia-clinica',
    'farmacologia',
  ],
  120: ['tecnologia-da-informacao', 'nocoes-de-informatica'],
  121: [
    'desenvolvimento-e-aprendizagem',
    'psicopatologia',
    'avaliacao-psicologica',
    'psicologia-clinica',
    'psicologia-organizacional-e-do-trabalho',
    'sus-principios-e-diretrizes',
    'sus-lei-8080-8142',
    'historia-da-saude-publica',
    'saude-mental-raps',
    'saude-mental',
    'psicologia-social',
    'etica-profissional-psicologia',
    'estatuto-da-crianca-eca',
    'politica-de-assistencia-suas',
  ],
  122: CONTROLE,
  123: CONTROLE,
  124: CONTROLE,
  125: CONTROLE,
  126: [
    ...ADMINISTRATIVO,
    'orcamento-publico',
    'contabilidade-publica',
    'controle-externo-tribunal-de-contas',
  ],
  127: [
    'direito-administrativo',
    'principios-administracao-publica',
    'contabilidade-publica',
    'licitacoes-lei-14133',
    'atos-administrativos',
    'lei-responsabilidade-fiscal',
    'orcamento-publico',
    'controle-externo-tribunal-de-contas',
    'nocoes-de-informatica',
  ],
  128: CONTROLE,
  129: CONTROLE,
  201: [
    'desenvolvimento-e-aprendizagem',
    'fundamentos-da-educacao',
    'plano-nacional-de-educacao',
    'ldb-lei-9394',
    'estatuto-da-crianca-eca',
    'edu-eca-digital',
    'didatica-e-avaliacao',
    'gestao-escolar',
    'alfabetizacao-e-letramento',
    'bncc',
    'edu-referencial-pr',
    'legislacao-educacional',
    'educacao-infantil',
    'edu-dcn-2013',
  ],
  // O Anexo II deu ao ACS o texto do Atendente de Farmácia (D44): ele primeiro, depois o do ACS.
  301: [
    ...FARMACIA_MEDIO,
    'agente-comunitario-atribuicoes',
    'visita-domiciliar',
    'territorializacao-e-mapeamento',
  ],
  302: FARMACIA_MEDIO,
  303: [
    'desenvolvimento-e-aprendizagem',
    'estatuto-da-crianca-eca',
    'lei-maria-da-penha',
    'educador-social',
    'acolhimento-e-convivencia-familiar',
    'direitos-da-pessoa-com-deficiencia',
    'saude-mental-raps',
    'estatuto-da-pessoa-idosa',
  ],
  304: ['eletricidade-basica', ...OFICIO],
  305: [
    'palmital-lei-organica',
    'palmital-zoneamento-parcelamento',
    'meio-ambiente-legislacao',
    'palmital-codigo-obras',
    'palmital-posturas',
    'palmital-plano-diretor',
    'desenho-tecnico-e-cad',
    'seguranca-do-trabalho-nrs',
    'estruturas-e-fundacoes',
    'licitacoes-lei-14133',
    'lei-responsabilidade-fiscal',
    'atos-administrativos',
    'direito-administrativo',
    'nocoes-de-informatica',
  ],
  306: ['mecanica-basica', 'eletrica-automotiva', ...OFICIO],
  307: [
    'meio-ambiente-legislacao',
    'gestao-ambiental',
    'palmital-plano-diretor',
    'palmital-zoneamento-parcelamento',
    'planejamento-urbano',
    'prevencao-e-combate-a-incendio',
    'engenharia-florestal',
  ],
  308: ENFERMAGEM,
  309: [
    'radiologia',
    'anatomia-e-fisiologia',
    'etica-profissional-saude',
    'sus-lei-8080-8142',
    'sus-principios-e-diretrizes',
    'biosseguranca-e-cme',
  ],
  401: [
    'processo-saude-doenca',
    'vigilancia-em-saude',
    'agente-de-endemias-atribuicoes',
    'doencas-transmissiveis',
  ],
  402: [
    'odontologia-clinica',
    'anatomia-e-fisiologia',
    'biosseguranca-e-cme',
    'gerenciamento-de-residuos',
    'imunizacao',
    'vigilancia-em-saude',
    'sus-principios-e-diretrizes',
    'atencao-basica-pnab',
  ],
  403: ADMINISTRATIVO,
  404: ['gerenciamento-de-residuos', 'limpeza-e-conservacao', ...OFICIO],
  405: ['limpeza-e-conservacao', ...OFICIO],
  406: TRANSITO,
  407: [...TRANSITO, 'operacao-de-maquinas'],
  // O Anexo II não traz conteúdo do Pedreiro: os temas saem das atribuições do Anexo I.
  408: ['construcao-civil', 'carpintaria', ...OFICIO],
  409: VIGIA,
  410: VIGIA,
};

/** Os temas do edital de cada cargo, por disciplina (comuns do nível + específicos do cargo). */
export const TEMAS_DO_EDITAL_PALMITAL: Readonly<
  Record<number, Readonly<Record<SlugDisciplina, readonly string[]>>>
> = Object.fromEntries(
  CARGOS_PALMITAL.map((c) => [
    c.codigo,
    { ...TEMAS_COMUNS_PALMITAL[c.nivel], especificos: TEMAS_ESPECIFICOS_PALMITAL[c.codigo] ?? [] },
  ]),
);
