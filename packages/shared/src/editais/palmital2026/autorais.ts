/**
 * D52: questões autorais de Palmital e lei municipal de outras cidades.
 *
 * Uma questão autoral não tem prova de origem, então o foco do cargo (D46, pela profissão da prova)
 * não a alcança. Ela entra na trilha e no simulado pelo ASSUNTO: cada assunto autoral diz os cargos
 * do edital que o estudam. Os assuntos novos ("Leis de Palmital", Professor, comuns fracos) somem da
 * trilha dos outros cargos e enquanto tiverem menos de uma lição de questões publicadas.
 *
 * As questões de lei municipal de outras cidades (Lei Orgânica de Paula Freitas etc.) saem da
 * trilha e do simulado de Palmital, mas continuam no banco. As regras são as do pacote do edital
 * (D53, `../pacote.ts`); aqui ficam só os dados de Palmital.
 */
import type { AssuntoAutoral } from '../pacote.js';

const URBANISTICA = [103, 305, 307];

/** A chave é o `assunto` dos arquivos `dados/autorais/**\/*.json`. */
export const ASSUNTOS_AUTORAIS_PALMITAL: Readonly<Record<string, AssuntoAutoral>> = {
  // Leis de Palmital (unidade própria na área administrativa, onde estão os 4 cargos).
  'palmital-codigo-obras': {
    disciplina: 'especificos',
    slug: 'palmital-codigo-obras',
    nome: 'Código de Obras de Palmital',
    cargos: [103, 305],
  },
  'palmital-posturas': {
    disciplina: 'especificos',
    slug: 'palmital-posturas',
    nome: 'Código de Posturas de Palmital',
    cargos: [108, 305],
  },
  'palmital-zoneamento-parcelamento': {
    disciplina: 'especificos',
    slug: 'palmital-zoneamento-parcelamento',
    nome: 'Zoneamento e parcelamento do solo de Palmital',
    cargos: URBANISTICA,
  },
  'palmital-plano-diretor': {
    disciplina: 'especificos',
    slug: 'palmital-plano-diretor',
    nome: 'Plano Diretor de Palmital',
    cargos: URBANISTICA,
  },
  'palmital-lei-organica': {
    disciplina: 'especificos',
    slug: 'palmital-lei-organica',
    nome: 'Lei Orgânica de Palmital',
    cargos: [305],
  },
  // Conhecimentos Gerais de todos os cargos: "escala municipal".
  'palmital-historia-geografia': {
    disciplina: 'gerais',
    slug: 'palmital-historia-geografia',
    nome: 'Palmital: história, geografia e turismo',
    cargos: 'todos',
  },
  // Professor (201).
  'edu-novo-pne': {
    disciplina: 'especificos',
    slug: 'plano-nacional-de-educacao',
    nome: 'Plano Nacional de Educação (PNE)',
    cargos: [201],
  },
  'edu-referencial-pr': {
    disciplina: 'especificos',
    slug: 'edu-referencial-pr',
    nome: 'Referencial Curricular do Paraná',
    cargos: [201],
  },
  'edu-eca-digital': {
    disciplina: 'especificos',
    slug: 'edu-eca-digital',
    nome: 'ECA Digital (Lei 15.211/2025)',
    cargos: [201],
  },
  'edu-dcn-2013': {
    disciplina: 'especificos',
    slug: 'edu-dcn-2013',
    nome: 'Diretrizes Curriculares Nacionais da Educação Básica (2013)',
    cargos: [201],
  },
  // Comuns fracos.
  'comum-logica-proposicional': {
    disciplina: 'matematica',
    slug: 'raciocinio-logico',
    nome: 'Raciocínio lógico',
    cargos: 'todos',
  },
  'comum-conjuntos': {
    disciplina: 'matematica',
    slug: 'comum-conjuntos',
    nome: 'Conjuntos',
    cargos: 'todos',
  },
  'comum-regencia': {
    disciplina: 'portugues',
    slug: 'regencia',
    nome: 'Regência verbal e nominal',
    cargos: 'todos',
  },
  'comum-concordancia': {
    disciplina: 'portugues',
    slug: 'concordancia-verbal',
    nome: 'Concordância verbal',
    cargos: 'todos',
  },
  // Plano de 13/12/2026 (docs/plano-conteudo/06): comuns e Gerais fracos, para todos.
  'comum-ortografia': {
    disciplina: 'portugues',
    slug: 'ortografia',
    nome: 'Ortografia oficial',
    cargos: 'todos',
  },
  'comum-concordancia-nominal': {
    disciplina: 'portugues',
    slug: 'concordancia-nominal',
    nome: 'Concordância nominal',
    cargos: 'todos',
  },
  'comum-generos-textuais': {
    disciplina: 'portugues',
    slug: 'generos-textuais',
    nome: 'Tipologia e gêneros textuais',
    cargos: 'todos',
  },
  'comum-probabilidade': {
    disciplina: 'matematica',
    slug: 'probabilidade-e-contagem',
    nome: 'Probabilidade e contagem',
    cargos: 'todos',
  },
  'gerais-geografia-do-brasil': {
    disciplina: 'gerais',
    slug: 'geografia-do-brasil',
    nome: 'Geografia do Brasil',
    cargos: 'todos',
  },
  'gerais-etica-e-cidadania': {
    disciplina: 'gerais',
    slug: 'etica-e-cidadania',
    nome: 'Ética e cidadania',
    cargos: 'todos',
  },
  'gerais-historia-do-brasil': {
    disciplina: 'gerais',
    slug: 'historia-do-brasil',
    nome: 'História do Brasil',
    cargos: 'todos',
  },
  'gerais-ciencia-e-tecnologia': {
    disciplina: 'gerais',
    slug: 'ciencia-e-tecnologia',
    nome: 'Ciência e tecnologia',
    cargos: 'todos',
  },
  'gerais-atualidades': {
    disciplina: 'gerais',
    slug: 'atualidades',
    nome: 'Atualidades',
    cargos: 'todos',
  },
  // D64: ética de cada profissão num tema próprio, só para os cargos dela (nunca no tema geral da saúde).
  'saude-etica-medica': {
    disciplina: 'especificos',
    slug: 'saude-etica-medica',
    nome: 'Código de Ética Médica',
    cargos: [113, 114, 115, 116, 117],
  },
  'saude-etica-enfermagem': {
    disciplina: 'especificos',
    slug: 'saude-etica-enfermagem',
    nome: 'Ética e legislação da Enfermagem',
    cargos: [104, 105],
  },
  'saude-etica-tecnico-enfermagem': {
    disciplina: 'especificos',
    slug: 'saude-etica-tecnico-enfermagem',
    nome: 'Ética e legislação da Enfermagem (técnico)',
    cargos: [308],
  },
  'saude-etica-odontologia': {
    disciplina: 'especificos',
    slug: 'saude-etica-odontologia',
    nome: 'Código de Ética Odontológica',
    cargos: [119],
  },
  'saude-etica-saude-bucal': {
    disciplina: 'especificos',
    slug: 'saude-etica-saude-bucal',
    nome: 'Ética e legislação da saúde bucal',
    cargos: [402],
  },
  'saude-etica-nutricao': {
    disciplina: 'especificos',
    slug: 'saude-etica-nutricao',
    nome: 'Código de Ética do Nutricionista',
    cargos: [118],
  },
  'saude-etica-fisioterapia': {
    disciplina: 'especificos',
    slug: 'saude-etica-fisioterapia',
    nome: 'Código de Ética da Fisioterapia',
    cargos: [109],
  },
  'saude-etica-farmacia': {
    disciplina: 'especificos',
    slug: 'saude-etica-farmacia',
    nome: 'Código de Ética Farmacêutica',
    cargos: [107],
  },
  'saude-etica-psicologia': {
    disciplina: 'especificos',
    slug: 'saude-etica-psicologia',
    nome: 'Código de Ética do Psicólogo',
    cargos: [121],
  },
  'saude-etica-veterinaria': {
    disciplina: 'especificos',
    slug: 'saude-etica-veterinaria',
    nome: 'Código de Ética do Médico Veterinário',
    cargos: [112],
  },
  'saude-etica-fonoaudiologia': {
    disciplina: 'especificos',
    slug: 'saude-etica-fonoaudiologia',
    nome: 'Código de Ética da Fonoaudiologia',
    cargos: [110],
  },
  'saude-etica-radiologia': {
    disciplina: 'especificos',
    slug: 'saude-etica-radiologia',
    nome: 'Ética e legislação das técnicas radiológicas',
    cargos: [309],
  },

  // Plano 06, lotes C4 a C11 (14/12/2026): cada tema só para os cargos dele (D64).
  'saude-sus-leis': {
    disciplina: 'especificos',
    slug: 'saude-sus-leis',
    nome: 'SUS: Leis 8.080 e 8.142, Decreto 7.508 e organização',
    cargos: [101, 104, 105, 107, 109, 110, 113, 114, 115, 116, 117, 118, 119, 121, 128],
  },
  'saude-politicas-publicas': {
    disciplina: 'especificos',
    slug: 'saude-politicas-publicas',
    nome: 'Políticas de saúde: atenção básica, promoção, imunização e doenças crônicas',
    cargos: [101, 104, 105, 107, 109, 110, 113, 114, 115, 116, 117, 118, 119, 121, 128],
  },
  'saude-sus-basico': {
    disciplina: 'especificos',
    slug: 'saude-sus-basico',
    nome: 'SUS e saúde pública (nível médio e fundamental)',
    cargos: [301, 302, 308, 309, 401, 402],
  },
  'saude-enf-calculo-medicacao': {
    disciplina: 'especificos',
    slug: 'saude-enf-calculo-medicacao',
    nome: 'Cálculo de medicação e diluição',
    cargos: [104, 105, 308],
  },
  'saude-enf-assistencia': {
    disciplina: 'especificos',
    slug: 'saude-enf-assistencia',
    nome: 'Enfermagem: saúde mental, do trabalhador, visita domiciliar e segurança do paciente',
    cargos: [104, 105, 308],
  },
  'saude-psico-saude-mental': {
    disciplina: 'especificos',
    slug: 'saude-psico-saude-mental',
    nome: 'Saúde mental e Rede de Atenção Psicossocial (RAPS)',
    cargos: [121],
  },
  'saude-fisio-orto-neuro': {
    disciplina: 'especificos',
    slug: 'saude-fisio-orto-neuro',
    nome: 'Fisioterapia em ortopedia e neurologia',
    cargos: [109],
  },
  'saude-sanitario-saneamento': {
    disciplina: 'especificos',
    slug: 'saude-sanitario-saneamento',
    nome: 'Saneamento, meio ambiente e Código de Saúde do Paraná',
    cargos: [101],
  },
  'controle-contabilidade-publica': {
    disciplina: 'especificos',
    slug: 'controle-contabilidade-publica',
    nome: 'Controle interno: SIAFIC, TCE-PR e SIM-AM',
    cargos: [122, 123, 124, 125, 126, 127, 128, 129],
  },
  'controle-planejamento': {
    disciplina: 'especificos',
    slug: 'controle-planejamento',
    nome: 'Planejamento estratégico e gestão de projetos no setor público',
    cargos: [122, 123, 124, 125, 126, 127, 128, 129],
  },
  'fiscal-legislacao-tributaria': {
    disciplina: 'especificos',
    slug: 'fiscal-legislacao-tributaria',
    nome: 'Legislação tributária: CTN, LC 116, LC 123 e crimes contra a ordem tributária',
    cargos: [108],
  },
  'saude-farmacia-legislacao': {
    disciplina: 'especificos',
    slug: 'saude-farmacia-legislacao',
    nome: 'Farmácia: Portaria 344, RDC 222, Lei 13.021 e farmacotécnica',
    cargos: [107, 302],
  },
  'saude-acs-legislacao': {
    disciplina: 'especificos',
    slug: 'saude-acs-legislacao',
    nome: 'Agente Comunitário de Saúde: Lei 11.350 e atribuições',
    cargos: [301],
  },
  'saude-radiologia-protecao': {
    disciplina: 'especificos',
    slug: 'saude-radiologia-protecao',
    nome: 'Proteção radiológica e técnicas radiológicas',
    cargos: [309],
  },
  'arquiteto-legislacao': {
    disciplina: 'especificos',
    slug: 'arquiteto-legislacao',
    nome: 'Arquitetura: Lei 12.378 (CAU), acessibilidade (NBR 9050) e normas técnicas',
    cargos: [103],
  },
  'ambiental-legislacao': {
    disciplina: 'especificos',
    slug: 'ambiental-legislacao',
    nome: 'Legislação ambiental: Lei 9.605, Lei 12.305 e licenciamento',
    cargos: [307],
  },
  'jornalista-comunicacao': {
    disciplina: 'especificos',
    slug: 'jornalista-comunicacao',
    nome: 'Comunicação pública, assessoria de imprensa e ética jornalística',
    cargos: [111],
  },
  'educador-social-eca': {
    disciplina: 'especificos',
    slug: 'educador-social-eca',
    nome: 'Educador Social: ECA, SUAS e medidas socioeducativas',
    cargos: [303],
  },
  'assistente-social-legislacao': {
    disciplina: 'especificos',
    slug: 'assistente-social-legislacao',
    nome: 'Serviço Social: Lei 8.662, Código de Ética, LOAS e Estatuto da Igualdade Racial',
    cargos: [102],
  },
  'pedreiro-construcao': {
    disciplina: 'especificos',
    slug: 'pedreiro-construcao',
    nome: 'Construção civil: materiais, traços, alvenaria e segurança na obra',
    cargos: [408],
  },
  'mecanico-maquinas': {
    disciplina: 'especificos',
    slug: 'mecanico-maquinas',
    nome: 'Mecânica de máquinas pesadas: motor diesel, hidráulica e manutenção',
    cargos: [306],
  },
  'auxiliar-administrativo-rotinas': {
    disciplina: 'especificos',
    slug: 'auxiliar-administrativo-rotinas',
    nome: 'Rotinas administrativas: redação oficial, arquivo e atendimento',
    cargos: [403],
  },
};
