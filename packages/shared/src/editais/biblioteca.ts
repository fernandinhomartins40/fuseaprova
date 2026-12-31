/**
 * D86: biblioteca de autorais por profissão. A mesma questão autoral serve à mesma profissão em
 * qualquer concurso, então a regra diz a profissão (não o código do edital) e `comBiblioteca` a
 * traduz para os cargos de cada pacote. Os arquivos ficam em `dados/autorais/` (os novos em
 * `dados/autorais/biblioteca/`) e entram com `autorais:biblioteca`.
 *
 * Só os concursos de `CONCURSOS_COM_BIBLIOTECA` usam: os outros seguem com as regras do pacote.
 */
import type { Profissao } from '../profissoes.js';
import type { AssuntoAutoral, PacoteEdital } from './pacote.js';

interface Item {
  nome: string;
  profissoes: readonly Profissao[];
  /** Assunto que já existia no banco (sem isto, o slug é a própria chave). */
  slug?: string;
}

const SAUDE_SUPERIOR: readonly Profissao[] = [
  'medicina',
  'ginecologia',
  'pediatria',
  'medicina_especialidade',
  'veterinaria',
  'enfermagem',
  'psicologia',
  'odontologia',
  'farmacia',
  'fisioterapia',
  'fonoaudiologia',
  'nutricao',
  'terapia_ocupacional',
];
const SAUDE_MEDIO: readonly Profissao[] = [
  'tecnico_enfermagem',
  'acs',
  'endemias',
  'vigilancia_saude',
  'radiologia',
  'farmacia_tecnico',
  'saude_bucal',
];
const MEDICOS: readonly Profissao[] = [
  'medicina',
  'ginecologia',
  'pediatria',
  'medicina_especialidade',
];
const EDUCACAO: readonly Profissao[] = [
  'professor',
  'educacao_fisica',
  'libras',
  'apoio_escolar',
  'gestao_escolar',
];
const OPERACIONAL: readonly Profissao[] = [
  'motorista',
  'operador_maquinas',
  'mecanico',
  'eletricista',
  'pedreiro',
  'vigia',
  'coletor',
  'servicos_gerais',
  'merenda',
  'encanador',
];
const CONTAS: readonly Profissao[] = ['contabilidade', 'controle_interno', 'administracao'];
/** Quem trabalha com direito público na prova: administrativo, fiscais, contas e jurídico. */
const GESTAO: readonly Profissao[] = [
  ...CONTAS,
  'administrativo',
  'licitacao',
  'fiscal_tributos',
  'fiscal_obras',
  'direito',
];

export const BIBLIOTECA: Readonly<Record<string, Item>> = {
  // Trânsito
  'aut-uniao-transito-circulacao': {
    nome: 'Trânsito: sistema, sinalização e circulação',
    profissoes: ['motorista', 'operador_maquinas'],
  },
  'aut-uniao-transito-infracoes': {
    nome: 'Trânsito: habilitação, infrações e crimes',
    profissoes: ['motorista', 'operador_maquinas'],
  },
  'aut-uniao-direcao-defensiva': {
    nome: 'Direção defensiva',
    profissoes: ['motorista', 'operador_maquinas'],
  },
  'aut-uniao-primeiros-socorros': {
    nome: 'Primeiros socorros no trânsito e no trabalho',
    profissoes: ['motorista', 'operador_maquinas', 'guarda_municipal', 'vigia'],
  },
  'aut-uniao-veiculo-ambiente-cidadania': {
    nome: 'Funcionamento do veículo, meio ambiente e cidadania no trânsito',
    profissoes: ['motorista', 'operador_maquinas'],
  },

  // Guarda municipal
  'aut-paraiso-gcm-constituicao-leis': {
    nome: 'Constituição e leis para a Guarda Municipal',
    profissoes: ['guarda_municipal'],
  },
  'aut-paraiso-gcm-direitos-fundamentais': {
    nome: 'Direitos fundamentais',
    profissoes: ['guarda_municipal'],
  },
  'aut-paraiso-gcm-codigo-penal': { nome: 'Código Penal', profissoes: ['guarda_municipal'] },
  'aut-paraiso-gcm-flagrante-abuso': {
    nome: 'Prisão em flagrante e abuso de autoridade',
    profissoes: ['guarda_municipal'],
  },
  'aut-paraiso-gcm-estatuto-guardas': {
    nome: 'Estatuto Geral das Guardas Municipais',
    profissoes: ['guarda_municipal'],
  },
  'aut-paraiso-gcm-susp-direitos-humanos': {
    nome: 'SUSP e direitos humanos',
    profissoes: ['guarda_municipal'],
  },
  'aut-paraiso-gcm-eca-idoso': {
    nome: 'ECA e Estatuto do Idoso',
    profissoes: ['guarda_municipal'],
  },
  'aut-paraiso-gcm-estatuto-desarmamento': {
    nome: 'Estatuto do Desarmamento',
    profissoes: ['guarda_municipal'],
  },
  'aut-paraiso-gcm-transito': { nome: 'Trânsito', profissoes: ['guarda_municipal'] },

  // Saúde
  'saude-sus-leis': { nome: 'Leis do SUS', profissoes: SAUDE_SUPERIOR },
  'saude-politicas-publicas': { nome: 'Políticas públicas de saúde', profissoes: SAUDE_SUPERIOR },
  'saude-sus-basico': { nome: 'SUS: o básico', profissoes: SAUDE_MEDIO },
  'bib-saude-biosseguranca-vigilancia': {
    nome: 'Biossegurança, vigilância e humanização',
    profissoes: [...SAUDE_SUPERIOR, ...SAUDE_MEDIO],
  },
  'saude-enf-assistencia': {
    nome: 'Assistência de enfermagem',
    profissoes: ['enfermagem', 'tecnico_enfermagem'],
  },
  'saude-enf-calculo-medicacao': {
    nome: 'Cálculo de medicação',
    profissoes: ['enfermagem', 'tecnico_enfermagem'],
  },
  'saude-etica-enfermagem': { nome: 'Ética em enfermagem', profissoes: ['enfermagem'] },
  'saude-etica-tecnico-enfermagem': {
    nome: 'Ética do técnico em enfermagem',
    profissoes: ['tecnico_enfermagem'],
  },
  'saude-etica-medica': { nome: 'Ética médica', profissoes: MEDICOS },
  'bib-medico-clinica': { nome: 'Clínica médica', profissoes: MEDICOS },
  'bib-medico-urgencias-atencao': {
    nome: 'Urgências e atenção primária',
    profissoes: MEDICOS,
  },
  'saude-etica-farmacia': { nome: 'Ética farmacêutica', profissoes: ['farmacia'] },
  'saude-farmacia-legislacao': {
    nome: 'Legislação farmacêutica',
    profissoes: ['farmacia', 'farmacia_tecnico'],
  },
  'bib-farmacia-tecnico': {
    nome: 'Farmácia: estoque e dispensação',
    profissoes: ['farmacia_tecnico', 'farmacia'],
  },
  'saude-etica-fisioterapia': { nome: 'Ética em fisioterapia', profissoes: ['fisioterapia'] },
  'saude-fisio-orto-neuro': {
    nome: 'Fisioterapia ortopédica e neurológica',
    profissoes: ['fisioterapia'],
  },
  'saude-etica-fonoaudiologia': {
    nome: 'Ética em fonoaudiologia',
    profissoes: ['fonoaudiologia'],
  },
  'saude-etica-nutricao': { nome: 'Ética em nutrição', profissoes: ['nutricao'] },
  'saude-etica-odontologia': { nome: 'Ética odontológica', profissoes: ['odontologia'] },
  'saude-etica-saude-bucal': { nome: 'Ética em saúde bucal', profissoes: ['saude_bucal'] },
  'saude-etica-psicologia': { nome: 'Ética em psicologia', profissoes: ['psicologia'] },
  'saude-psico-saude-mental': { nome: 'Saúde mental', profissoes: ['psicologia'] },
  'saude-etica-veterinaria': { nome: 'Ética veterinária', profissoes: ['veterinaria'] },
  'saude-etica-radiologia': { nome: 'Ética em radiologia', profissoes: ['radiologia'] },
  'saude-radiologia-protecao': { nome: 'Proteção radiológica', profissoes: ['radiologia'] },
  'saude-acs-legislacao': {
    nome: 'Legislação do agente de saúde',
    profissoes: ['acs', 'endemias'],
  },
  'bib-acs-atribuicoes-territorio': {
    nome: 'Agente de saúde: território e visita domiciliar',
    profissoes: ['acs'],
  },
  'bib-acs-cuidado-familias': { nome: 'Cuidado com as famílias', profissoes: ['acs'] },
  'bib-endemias-controle-vetores': {
    nome: 'Controle do Aedes e de vetores',
    profissoes: ['endemias', 'acs', 'vigilancia_saude', 'saneamento'],
  },
  'bib-endemias-zoonoses-vigilancia': {
    nome: 'Zoonoses e vigilância em saúde',
    profissoes: ['endemias', 'acs', 'vigilancia_saude', 'saneamento', 'veterinaria'],
  },

  // Educação e social (assuntos que já existiam)
  'autoral-edu-ldb': { slug: 'ldb-lei-9394', nome: 'LDB (Lei 9.394/1996)', profissoes: EDUCACAO },
  'autoral-edu-eca': {
    slug: 'estatuto-da-crianca-eca',
    nome: 'Estatuto da Criança e do Adolescente (ECA)',
    profissoes: EDUCACAO,
  },
  'autoral-edu-legislacao': {
    slug: 'legislacao-educacional',
    nome: 'Legislação educacional',
    profissoes: EDUCACAO,
  },
  'autoral-edu-inclusao': {
    slug: 'educacao-especial-inclusiva',
    nome: 'Educação especial inclusiva',
    profissoes: EDUCACAO,
  },
  'autoral-edu-didatica': {
    slug: 'didatica-e-avaliacao',
    nome: 'Didática e avaliação',
    profissoes: EDUCACAO,
  },
  'autoral-edu-desenvolvimento': {
    slug: 'desenvolvimento-e-aprendizagem',
    nome: 'Desenvolvimento e aprendizagem',
    profissoes: EDUCACAO,
  },
  'autoral-edu-infantil': {
    slug: 'educacao-infantil',
    nome: 'Educação infantil',
    profissoes: EDUCACAO,
  },
  'autoral-edu-bncc': {
    slug: 'bncc',
    nome: 'BNCC (Base Nacional Comum Curricular)',
    profissoes: EDUCACAO,
  },
  'autoral-social-suas': {
    slug: 'politica-de-assistencia-suas',
    nome: 'Política de assistência social e SUAS',
    profissoes: ['servico_social', 'educador_social'],
  },
  'assistente-social-legislacao': {
    nome: 'Legislação do assistente social',
    profissoes: ['servico_social'],
  },
  'educador-social-eca': { nome: 'ECA para o educador social', profissoes: ['educador_social'] },

  // Administrativo, contas e jurídico
  'controle-planejamento': { nome: 'Planejamento e orçamento', profissoes: CONTAS },
  'bib-contabil-mcasp-demonstracoes': {
    nome: 'MCASP e balanços públicos',
    profissoes: ['contabilidade', 'controle_interno'],
  },
  'bib-contabil-lei-4320-orcamento': {
    nome: 'Orçamento público e Lei 4.320/1964',
    profissoes: [...CONTAS, 'fiscal_tributos'],
  },
  'bib-contabil-lrf': {
    nome: 'Lei de Responsabilidade Fiscal',
    profissoes: [...CONTAS, 'fiscal_tributos', 'licitacao'],
  },
  'bib-contabil-geral': { nome: 'Contabilidade geral', profissoes: ['contabilidade'] },
  'bib-controle-interno-auditoria': {
    nome: 'Controle interno e auditoria',
    profissoes: CONTAS,
  },
  'bib-adm-direito-administrativo': { nome: 'Direito administrativo', profissoes: GESTAO },
  'bib-adm-licitacoes-14133': {
    nome: 'Licitações e contratos (Lei 14.133/2021)',
    profissoes: [...GESTAO, 'almoxarife'],
  },
  'bib-adm-constitucional': { nome: 'Direito constitucional', profissoes: GESTAO },
  'bib-adm-redacao-arquivo-atendimento': {
    nome: 'Redação oficial, arquivo e atendimento',
    profissoes: ['administrativo', 'administracao', 'licitacao', 'almoxarife'],
  },
  'bib-adm-informatica': {
    nome: 'Informática para o trabalho',
    profissoes: ['administrativo', 'administracao', 'licitacao', 'almoxarife'],
  },
  'auxiliar-administrativo-rotinas': {
    nome: 'Rotinas administrativas',
    profissoes: ['administrativo', 'almoxarife'],
  },
  'bib-direito-civil-processo': {
    nome: 'Direito civil e processo civil',
    profissoes: ['direito'],
  },
  'bib-direito-tributario': {
    nome: 'Direito tributário',
    profissoes: ['direito', 'fiscal_tributos', 'contabilidade'],
  },
  'fiscal-legislacao-tributaria': {
    nome: 'Legislação tributária',
    profissoes: ['fiscal_tributos'],
  },
  'jornalista-comunicacao': { nome: 'Comunicação pública', profissoes: ['jornalismo'] },

  // Engenharia e arquitetura
  'bib-engenharia-obras-projetos': {
    nome: 'Obras, orçamento, estruturas e urbanismo',
    profissoes: ['engenharia_civil', 'arquitetura'],
  },

  // Operacional
  'bib-seguranca-trabalho-epi': {
    nome: 'Segurança no trabalho e EPI',
    profissoes: OPERACIONAL,
  },
  'mecanico-maquinas': { nome: 'Manutenção de máquinas', profissoes: ['mecanico'] },
  'bib-mecanico-motores-sistemas': { nome: 'Motores e sistemas', profissoes: ['mecanico'] },
  'bib-mecanico-chassi-manutencao': {
    nome: 'Freios, suspensão e manutenção',
    profissoes: ['mecanico'],
  },
  'pedreiro-construcao': { nome: 'Construção civil', profissoes: ['pedreiro'] },
  'bib-pedreiro-medidas-concreto': {
    nome: 'Medidas, fundação e concreto',
    profissoes: ['pedreiro'],
  },
  'bib-pedreiro-alvenaria-acabamento': {
    nome: 'Alvenaria, revestimento e piso',
    profissoes: ['pedreiro'],
  },
};

export const CONCURSOS_COM_BIBLIOTECA: ReadonlySet<string> = new Set([
  'imbuia-sc-2026',
  'camara-pinhao-pr-2026',
  'penapolis-sp-2026',
  'sao-goncalo-rj-2026',
  'nova-alianca-do-ivai-pr-2026',
  'paicandu-pr-2026',
  'curitibanos-sc-2026',
  'itaguaje-pr-2026',
  'borborema-sp-2026',
  'costa-rica-ms-2026',
  'cim-amfri-sc-2026',
  'divinolandia-sp-2026',
  'salto-do-lontra-pr-2026',
  'birigui-sp-2026',
  'riqueza-sc-2026',
  'mesopolis-sp-2026',
  'santa-teresa-es-2026',
  'piratini-rs-2026',
  'defensoria-df-2026',
  'sapucaia-do-sul-rs-2026',
  'conisca-sp-2026',
  'balneario-camboriu-sc-2026',
  'camara-cachoeiro-de-itapemirim-es-2026',
  'piranguinho-mg-2026',
  'itu-sp-2026',
  'claudio-mg-2026',
  'cascavel-pr-2026',
  'campina-grande-pb-2026',
  'gramado-rs-2026',
  'corumbaiba-go-2026',
  'campo-limpo-de-goias-go-2026',
  'itaitinga-ce-2026',
  'solonopole-ce-2026',
  'silvania-go-2026',
  'kalore-pr-2026',
  'guaraciaba-sc-2026',
  'parnaiba-pi-2026',
  'gloria-do-goita-pe-2026',
  'balneario-rincao-sc-2026',
  'capao-bonito-do-sul-rs-2026',
  'camara-cuiaba-mt-2026',
  'paraguacu-mg-2026',
  'uniao-pi-2026',
  'nova-mamore-ro-2026',
  'periquito-mg-2026',
  'jandira-sp-2026',
  'jandira-sp-2026-medio',
  'novo-sao-joaquim-mt-2026',
  'santa-rita-de-jacutinga-mg-2026',
  'agua-boa-mg-2026',
  'itueta-mg-2026',
  'caparao-mg-2026',
  'angra-dos-reis-rj-2026',
  'luislandia-mg-2026',
  'patis-mg-2026',
  'sena-madureira-ac-2026',
  'campinas-sp-2026',
  'osasco-sp-2026',
  'jurema-pe-2026',
  'angical-do-piaui-pi-2026',
  'elesbao-veloso-pi-2026',
  'duartina-sp-2026',
  'camara-taboao-da-serra-sp-2026',
  'aparecida-sp-2026',
  'sao-miguel-arcanjo-sp-2026',
  'santana-de-parnaiba-sp-2026',
  'parintins-am-2026',
  'custodia-pe-2026',
  'capela-do-alto-sp-2026',
  'aracati-ce-2026',
  'jaquirana-rs-2026',
  'lages-sc-2026-ps',
  'franca-sp-2026',
  'sorocaba-sp-2026',
  'sao-jose-do-divino-mg-2026',
  'nova-ponte-mg-2026',
  'santa-barbara-do-tugurio-mg-2026',
  'camara-petrolina-pe-2026',
  'tres-arroios-rs-2026',
  'hulha-negra-rs-2026',
]);

/** O pacote com os assuntos da biblioteca das profissões dos seus cargos (a regra do pacote vence). */
export function comBiblioteca(p: PacoteEdital): PacoteEdital {
  if (!CONCURSOS_COM_BIBLIOTECA.has(p.slug)) return p;
  const daBiblioteca: Record<string, AssuntoAutoral> = {};
  for (const [chave, item] of Object.entries(BIBLIOTECA)) {
    const cargos = p.cargos
      .filter((c) => p.profissoesDoCargo[c.codigo]?.some((x) => item.profissoes.includes(x)))
      .map((c) => c.codigo);
    if (cargos.length)
      daBiblioteca[chave] = {
        disciplina: 'especificos',
        slug: item.slug ?? chave,
        nome: item.nome,
        cargos,
      };
  }
  return { ...p, assuntosAutorais: { ...daBiblioteca, ...p.assuntosAutorais } };
}
