/**
 * D86: "Encontre o seu cargo" para qualquer edital. Lê os requisitos como estão no edital público
 * (texto livre), monta as perguntas que mudam o resultado naquele concurso e compara o perfil com
 * cada cargo. Quem decide é esta regra, nunca uma IA.
 *
 * Na dúvida, não afirma: requisito que a regra não entende vira "confirmar", e a tela mostra sempre
 * o texto literal do edital. Sexo só é perguntado quando o edital separa as vagas ou a altura.
 *
 * Este arquivo só importa tipos: o site o usa sem carregar os pacotes dos editais.
 */
import type { AreaCargo } from '../dominio.js';
import type { CargoEdital } from './editalPublico.js';

/* --------------------------------------------------------------------------------- formações */

export interface Formacao {
  id: string;
  nome: string;
  nivel: 'tecnico' | 'superior';
  /** Aplicada ao texto sem acento e em minúsculas. */
  regra: RegExp;
}

const sup = (id: string, nome: string, regra: RegExp): Formacao => ({
  id,
  nome,
  nivel: 'superior',
  regra,
});
const tec = (id: string, nome: string, regra: RegExp): Formacao => ({
  id,
  nome,
  nivel: 'tecnico',
  regra,
});

export const FORMACOES: readonly Formacao[] = [
  sup('administracao', 'Administração', /\badministracao\b|\badministrador\b/),
  sup('agronomia', 'Agronomia', /agronom/),
  sup('arquitetura', 'Arquitetura e Urbanismo', /arquitet/),
  sup('arquivologia', 'Arquivologia', /arquivolog|arquivista/),
  sup('artes', 'Artes', /\bartes?\b|artes visuais|artes cenicas/),
  sup('biblioteconomia', 'Biblioteconomia', /bibliotec/),
  sup(
    'biologia',
    'Ciências Biológicas / Biologia',
    /biolog|ciencias naturais|ciencias da natureza|(licenciatura|professor)[^.;]{0,60}\bciencias\b(?! (contabe|sociais|da comp|economic|juridic|da relig|da informa|agrari|humana|exata|ambient))/,
  ),
  sup('biomedicina', 'Biomedicina', /biomedic/),
  sup('contabeis', 'Ciências Contábeis', /contabe|contabil|\bcontador/),
  sup('economia', 'Ciências Econômicas', /\beconomi(a|as|cas|sta)\b/),
  sup('sociais', 'Ciências Sociais / Sociologia', /sociolog|ciencias sociais/),
  sup('comunicacao', 'Comunicação / Jornalismo', /jornalis|comunicacao social|publicidade/),
  sup('design', 'Design', /\bdesign/),
  sup('direito', 'Direito', /\bdireito\b|advogad|ciencias juridicas/),
  sup('educacao_especial', 'Educação Especial', /educacao especial/),
  sup('educacao_fisica', 'Educação Física', /educacao fisica|\bcref\b/),
  sup('enfermagem', 'Enfermagem', /enferm|\bcoren\b/),
  sup('eng_ambiental', 'Engenharia Ambiental / Sanitária', /engenh[^.;]{0,30}(ambient|sanitar)|gestao ambiental/),
  sup('eng_civil', 'Engenharia Civil', /engenh[^.;]{0,20}civil/),
  sup('eng_eletrica', 'Engenharia Elétrica', /engenh[^.;]{0,20}eletric/),
  sup('eng_florestal', 'Engenharia Florestal', /engenh[^.;]{0,30}florest/),
  sup('eng_mecanica', 'Engenharia Mecânica', /engenh[^.;]{0,20}mecanic/),
  sup('eng_seguranca', 'Engenharia de Segurança do Trabalho', /engenh[^.;]{0,40}seguranca do trabalho/),
  sup('farmacia', 'Farmácia', /farmac/),
  sup('filosofia', 'Filosofia', /filosof/),
  sup(
    'fisica',
    'Física',
    /(?<!educacao |aptidao |atividade |capacidade |deficiencia |pessoa |avaliacao )\bfisica\b/,
  ),
  sup('fisioterapia', 'Fisioterapia', /fisioterap/),
  sup('fonoaudiologia', 'Fonoaudiologia', /fonoaudi/),
  sup('geografia', 'Geografia', /geograf/),
  sup('geologia', 'Geologia', /geolog/),
  sup('gestao_publica', 'Gestão Pública', /gestao publica|administracao publica/),
  sup('historia', 'História', /\bhistoria\b/),
  sup('letras_ingles', 'Letras – Inglês ou outra língua', /\bletras\b|ingles|espanhol|lingua estrangeira/),
  sup('letras', 'Letras – Português', /\bletras\b|lingua portuguesa|\bportugues\b/),
  sup('libras', 'Letras – Libras', /\blibras\b/),
  sup('matematica', 'Matemática', /matematic/),
  sup('medicina', 'Medicina', /\bmedicina\b(?! veterin)|\bmedic[oa]s?\b(?!\(a\))(?! veterin)|\bcrm\b/),
  sup('veterinaria', 'Medicina Veterinária', /veterin|\bcrmv\b/),
  sup('museologia', 'Museologia', /museolog/),
  sup('musica', 'Música', /\bmusica\b|musicaliz/),
  sup('nutricao', 'Nutrição', /nutric/),
  sup('odontologia', 'Odontologia', /odontolog|odontologo|dentista/),
  sup('pedagogia', 'Pedagogia', /pedagogia|normal superior/),
  sup('psicologia', 'Psicologia', /psicolog/),
  sup('psicopedagogia', 'Psicopedagogia', /psicopedagog/),
  sup('quimica', 'Química', /\bquimic[ao]\b/),
  sup('rh', 'Recursos Humanos', /recursos humanos/),
  sup('religiao', 'Ciências da Religião / Teologia', /ciencias? das? religi|ensino religioso|teolog/),
  sup('servico_social', 'Serviço Social', /servico social|assistente social|\bcress\b/),
  sup(
    'ti',
    'Tecnologia da Informação',
    /ciencias? da computacao|sistemas? de informacao|engenharia d[ae] computacao|tecnologia da informacao|processamento de dados|analise de sistemas|analise e desenvolvimento|(licenciatura|superior|graduacao) em informatica/,
  ),
  sup('terapia_ocupacional', 'Terapia Ocupacional', /terap(ia|euta) ocupacional/),
  sup('turismo', 'Turismo', /turismo/),

  tec('tec_administracao', 'Técnico em Administração', /administra|secretariado/),
  tec('tec_agricola', 'Técnico Agrícola / Agropecuária', /agricol|agropecu/),
  tec('tec_analises', 'Técnico em Análises Clínicas / Laboratório', /analises clinicas|laborator|patologia/),
  tec('tec_contabilidade', 'Técnico em Contabilidade', /contabil|\bcrc\b/),
  tec('tec_edificacoes', 'Técnico em Edificações / Topografia', /edificac|topogra|agrimens|desenh/),
  tec('tec_eletro', 'Técnico em Eletrotécnica / Eletrônica', /eletrotec|eletronic|eletricidade|eletromec/),
  tec('tec_enfermagem', 'Técnico em Enfermagem', /enferm|\bcoren\b/),
  tec('tec_farmacia', 'Técnico em Farmácia', /farmac/),
  tec('tec_informatica', 'Técnico em Informática', /tecnico (em|de) (informatica|ti\b|computa|redes)|processamento de dados/),
  tec('tec_magisterio', 'Magistério (curso normal)', /magisterio|curso normal|normal medio|modalidade normal/),
  tec('tec_ambiente', 'Técnico em Meio Ambiente', /meio ambiente|ambiental/),
  tec('tec_nutricao', 'Técnico em Nutrição', /nutric/),
  tec('tec_radiologia', 'Técnico em Radiologia', /radiolog|raio/),
  tec('tec_saude_bucal', 'Técnico em Saúde Bucal', /saude bucal|higiene dental|higiene bucal|\btsb\b|\bcro\b/),
  tec('tec_seguranca', 'Técnico em Segurança do Trabalho', /seguranca do trabalho/),
];

/** Quem tem a graduação da mesma área de um curso técnico: vale confirmar com a banca. */
const GRADUACAO_DO_TECNICO: Record<string, string> = {
  tec_administracao: 'administracao',
  tec_contabilidade: 'contabeis',
  tec_enfermagem: 'enfermagem',
  tec_farmacia: 'farmacia',
  tec_informatica: 'ti',
  tec_magisterio: 'pedagogia',
  tec_nutricao: 'nutricao',
  tec_agricola: 'agronomia',
  tec_ambiente: 'eng_ambiental',
  tec_edificacoes: 'eng_civil',
  tec_eletro: 'eng_eletrica',
  tec_saude_bucal: 'odontologia',
};

export const nomeDaFormacao = (id: string): string =>
  FORMACOES.find((f) => f.id === id)?.nome ?? id;

/* ------------------------------------------------------------------------------------ perfil */

export const ESCOLARIDADES_PERFIL = [
  'fundamental_incompleto',
  'fundamental',
  'medio',
  'tecnico',
  'superior_cursando',
  'superior',
] as const;
export type EscolaridadePerfil = (typeof ESCOLARIDADES_PERFIL)[number];

export const CATEGORIAS_CNH = ['A', 'B', 'C', 'D', 'E'] as const;
export type CategoriaCnhPerfil = (typeof CATEGORIAS_CNH)[number];

export type Sexo = 'feminino' | 'masculino';

export const INTERESSES = {
  administrativo: 'Escritório e atendimento',
  saude: 'Saúde',
  educacao: 'Educação',
  operacional: 'Obras, direção e segurança',
  servicos_gerais: 'Limpeza, cozinha e apoio',
  social_juridico: 'Social e jurídico',
} as const;
export type Interesse = keyof typeof INTERESSES;

export const interesseDaArea = (a: AreaCargo): Interesse =>
  a === 'saude_medio' || a === 'saude_superior' ? 'saude' : a;

export const PRIORIDADES = {
  salario: 'Ganhar mais',
  vagas: 'Ter mais vagas',
  carga: 'Trabalhar menos horas',
} as const;
export type Prioridade = keyof typeof PRIORIDADES;

/** `undefined` = ainda não perguntado; `null` = "não sei" ou "prefiro não dizer". */
export interface PerfilEdital {
  escolaridade?: EscolaridadePerfil;
  /** Ids de FORMACOES; `outro` quando o curso não está na lista. */
  formacoes?: string[];
  conselho?: boolean | null;
  pos?: boolean | null;
  cnh?: CategoriaCnhPerfil[];
  sexo?: Sexo | null;
  alturaCm?: number | null;
  idade?: number | null;
  experiencia?: boolean | null;
  residencia?: boolean | null;
  interesses?: Interesse[];
  prioridade?: Prioridade;
}

export type PerguntaPerfil = keyof PerfilEdital;

/* -------------------------------------------------------------------------------- requisitos */

export interface RequisitosLidos {
  escolaridade: 'fundamental_incompleto' | 'fundamental' | 'medio' | 'tecnico' | 'superior';
  /** Aceita quem ainda está cursando a faculdade. */
  aceitaCursando: boolean;
  /** Ids aceitos (basta um). Vazio: ver `qualquerFormacao`. */
  formacoes: string[];
  /** O edital aceita qualquer curso daquele nível. */
  qualquerFormacao: boolean;
  /** O texto traz alternativa ("ou"): reprovar por escolaridade vira "confirmar". */
  alternativa: boolean;
  /** Cada item é uma opção; dentro dela, todas as categorias são exigidas. */
  cnh: CategoriaCnhPerfil[][];
  /** Pede CNH sem dizer a categoria. */
  cnhSemCategoria: boolean;
  conselho: boolean;
  pos: boolean;
  experiencia: boolean;
  residencia: boolean;
  cursoExtra: boolean;
  sexo: Sexo | null;
  alturaCm: Partial<Record<Sexo, number>> | null;
  idadeMin: number | null;
  idadeMax: number | null;
  provaFisica: boolean;
  provaPratica: boolean;
}

export const semAcento = (t: string): string =>
  t
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const RE_CNH = /\bcnh\b|carteira nacional|carteira de (habilitacao|motorista)|habilitacao[^.;]{0,30}categoria/;
const LETRAS = `["“”'‘’(]*[A-E]{1,2}["“”'‘’)]*`;
const RE_CATEGORIA = new RegExp(
  `(?:[Cc]ategorias?(?:\\s+profissional)?|CATEGORIAS?|[Cc]lasse|[Tt]ipo|[Ll]etra|CNH|[Mm][ií]nim[ao])[\\s:–-]*(${LETRAS}(?:\\s*(?:/|,|\\+|-|e/ou|e|ou|E|OU)\\s*${LETRAS})*)(?![A-Za-zÀ-ú])`,
  'g',
);

/** "A e B" = [[A,B]]; "C ou D" = [[C],[D]]; "AB" = [[A,B]]; "D ou superior" = [[D]]. */
function lerCnh(texto: string): CategoriaCnhPerfil[][] {
  const opcoes: CategoriaCnhPerfil[][] = [];
  for (const m of texto.matchAll(RE_CATEGORIA)) {
    for (const parte of m[1]!.split(/\s*(?:e\/ou|\bou\b|\bOU\b)\s*/)) {
      const letras = [...new Set(parte.match(/[A-E]/g) ?? [])].sort() as CategoriaCnhPerfil[];
      if (letras.length && !opcoes.some((o) => o.join() === letras.join())) opcoes.push(letras);
    }
  }
  return opcoes;
}

const CM_POR_EXTENSO: Record<string, number> = {
  cinquenta: 150,
  'cinquenta e cinco': 155,
  sessenta: 160,
  'sessenta e cinco': 165,
  setenta: 170,
};
const F = /mulher|feminin/;

function lerAltura(t: string): RequisitosLidos['alturaCm'] {
  if (!/altura|estatura/.test(t)) return null;
  const medida =
    /1[.,](\d{2})(?:\s*m\b)?(?:\s*\([^)]*\))?|um metro e (cinquenta e cinco|cinquenta|sessenta e cinco|sessenta|setenta)(?: centimetros)?/g;
  const alturas: Partial<Record<Sexo, number>> = {};
  let unica: number | null = null;
  for (const m of t.matchAll(medida)) {
    const cm = m[1] ? 100 + Number(m[1]) : CM_POR_EXTENSO[m[2]!]!;
    const quem = /^[\s,]*(?:para|se)?\s*(?:o sexo|as|os|a|o)?\s*(mulher|feminin|home[mn]|masculin)/.exec(
      t.slice(m.index + m[0].length),
    );
    if (quem) alturas[F.test(quem[1]!) ? 'feminino' : 'masculino'] ??= cm;
    else unica ??= cm;
  }
  if (alturas.feminino || alturas.masculino) return alturas;
  return unica ? { feminino: unica, masculino: unica } : null;
}

function lerSexo(nome: string, t: string): Sexo | null {
  const noNome = /\b(feminin|masculin)[oa]\b/.exec(nome);
  if (noNome) return noNome[1] === 'feminin' ? 'feminino' : 'masculino';
  const noTexto =
    /(?:so|somente|apenas|exclusiv\w*)[^.;]{0,50}(?:sexo (feminino|masculino)|(mulheres|homens))/.exec(t);
  if (!noTexto) return null;
  return F.test(noTexto[1] ?? noTexto[2]!) ? 'feminino' : 'masculino';
}

function lerIdade(t: string): { min: number | null; max: number | null } {
  const min =
    /idade(?: minima)?[^0-9.;]{0,30}(\d{2})(?: \([^)]*\))? anos/.exec(
      t.replace(/idade maxima[^;.]*/g, ''),
    ) ?? /maior de (\d{2}) anos/.exec(t);
  const max = /idade maxima[^0-9.;]{0,20}(\d{2})(?: \([^)]*\))? anos( incompletos)?/.exec(t);
  return {
    min: min ? Number(min[1]) : null,
    max: max ? Number(max[1]) - (max[2] ? 1 : 0) : null,
  };
}

export function lerRequisitos(
  cargo: Pick<CargoEdital, 'nome' | 'nivel' | 'requisitos'> & Partial<Pick<CargoEdital, 'fases'>>,
): RequisitosLidos {
  const literal = cargo.requisitos.join(' ; ');
  const t = semAcento(literal);
  const nome = semAcento(cargo.nome);
  const fases = semAcento((cargo.fases ?? []).map((f) => f.nome).join(' ; '));

  const soAlfabetizado =
    /alfabetizad|incomplet|anos iniciais|series iniciais|primario|4.? ?serie|5.? ?ano|ler e escrever/.test(t);
  // Cargo "técnico" que só pede o ensino médio não exige curso técnico.
  const pedeTecnico = /tecnic|curso|habilitacao legal|formacao|registro|magisterio/.test(t);
  const escolaridade: RequisitosLidos['escolaridade'] =
    cargo.nivel === 'fundamental'
      ? soAlfabetizado
        ? 'fundamental_incompleto'
        : 'fundamental'
      : cargo.nivel === 'tecnico' && !pedeTecnico
        ? 'medio'
        : cargo.nivel;

  let formacoes: string[] = [];
  let qualquerFormacao = escolaridade !== 'tecnico' && escolaridade !== 'superior';
  if (!qualquerFormacao) {
    const doNivel = FORMACOES.filter((f) => f.nivel === escolaridade);
    const achar = (x: string) => doNivel.filter((f) => f.regra.test(x)).map((f) => f.id);
    // A pós é outro requisito: "especialização em Psicopedagogia" não troca a graduação pedida.
    const semPos = t.replace(
      /(pos-? ?graduacao|especializacao|residencia(?: medica)?|titulo de especialista|mestrado|doutorado)[^.;,]*/g,
      ' ',
    );
    formacoes = achar(semPos);
    if (!formacoes.length) formacoes = achar(nome);
    if (!formacoes.length) formacoes = achar(t);
    if (
      escolaridade === 'superior' &&
      /\bengenharia\b(?! (civil|ambient|sanitar|eletric|mecanic|florest|agronom|d))/.test(semPos)
    ) {
      formacoes.push(...doNivel.filter((f) => f.id.startsWith('eng_')).map((f) => f.id));
    }
    // Professor dos anos iniciais "com licenciatura na área de atuação": a área é Pedagogia.
    if (
      !formacoes.length &&
      /professor/.test(nome) &&
      /infantil|anos iniciais|ensino fundamental$|1.? ao 5/.test(nome)
    )
      formacoes = ['pedagogia'];
    formacoes = [...new Set(formacoes)];
    const semCursoPedido =
      escolaridade === 'superior' &&
      !formacoes.length &&
      (/bacharelado ou licenciatura/.test(t) ||
        !/area|especific|disciplina|habilit|licenciatura|conselho|registro|orgao/.test(t));
    if (semCursoPedido || /qualquer (area|curso|graduacao|formacao)|em qualquer/.test(t)) {
      qualquerFormacao = true;
      formacoes = [];
    }
  }

  const temCnh = RE_CNH.test(t);
  const cnh = temCnh ? lerCnh(literal) : [];
  const idade = lerIdade(t);
  return {
    escolaridade,
    aceitaCursando: cargo.nivel === 'superior' && /cursando|matriculad|estudante/.test(t),
    formacoes,
    qualquerFormacao,
    alternativa: /\bou\b/.test(t),
    cnh,
    cnhSemCategoria: temCnh && cnh.length === 0,
    conselho:
      /conselho|orgao (de classe|fiscalizador|competente)|respectivo orgao|\boab\b|ordem dos advogados|\b(crm|coren|crea|cau|cro|crp|cref|crefito|crf|crn|cress|crc|crmv|cra|crq|crbio|crefono|crfa)\b|registro (profissional|ativo)/.test(
        t,
      ),
    pos: /pos-? ?graduac|especializac|residencia medica|\brqe\b|titulo de especialista|mestrado|doutorado/.test(t),
    experiencia:
      /experiencia|\d+ (\([^)]*\) )?anos? de (exercicio|atuacao|docencia)/.test(t) &&
      !/nao e exigida experiencia|sem experiencia/.test(t),
    residencia:
      /\bresid(ir|e|a|indo|ente)\b|residencia (na|no|em) (area|municipio|comunidade|local|bairro)|\bmorar\b/.test(t),
    cursoExtra:
      (escolaridade === 'medio' || escolaridade.startsWith('fundamental')) &&
      /\bcurso\b|treinamento|certificad|qualificac|nocoes|conhecimento/.test(t),
    sexo: lerSexo(nome, t),
    alturaCm: lerAltura(t),
    idadeMin: idade.min,
    idadeMax: idade.max,
    provaFisica: /aptidao fisica|capacidade fisica|\btaf\b/.test(fases),
    provaPratica: /pratica/.test(fases),
  };
}

/* --------------------------------------------------------------------------------- avaliação */

/**
 * `ok` atende; `falta` ainda dá para conseguir (CNH, registro…); `confirmar` a regra não garante;
 * `nao` o edital exclui.
 */
export type SituacaoPerfil = 'ok' | 'falta' | 'confirmar' | 'nao';

export interface ItemPerfil {
  id: PerguntaPerfil | 'curso_extra';
  situacao: SituacaoPerfil;
  texto: string;
}

export interface AvaliacaoPerfil {
  situacao: SituacaoPerfil;
  itens: ItemPerfil[];
}

const ORDEM: Record<SituacaoPerfil, number> = { ok: 0, falta: 1, confirmar: 2, nao: 3 };
const PRAZO = 'Veja no edital até quando precisa apresentar.';

const NIVEL_TEXTO: Record<RequisitosLidos['escolaridade'], string> = {
  fundamental_incompleto: 'Não exige o fundamental completo',
  fundamental: 'Ensino fundamental completo',
  medio: 'Ensino médio completo',
  tecnico: 'Curso técnico',
  superior: 'Curso superior',
};
const GRAU: Record<EscolaridadePerfil, number> = {
  fundamental_incompleto: 0,
  fundamental: 1,
  medio: 2,
  tecnico: 2,
  superior_cursando: 2,
  superior: 3,
};
const GRAU_CARGO: Record<RequisitosLidos['escolaridade'], number> = {
  fundamental_incompleto: 0,
  fundamental: 1,
  medio: 2,
  tecnico: 2,
  superior: 3,
};

/** A categoria E dirige o que pedem D, C e B; a A (moto) é à parte. */
function cnhAtende(tem: readonly CategoriaCnhPerfil[], opcoes: CategoriaCnhPerfil[][]): boolean {
  const maior = Math.max(-1, ...tem.filter((c) => c !== 'A').map((c) => CATEGORIAS_CNH.indexOf(c)));
  const vale = (c: CategoriaCnhPerfil) =>
    c === 'A' ? tem.includes('A') : CATEGORIAS_CNH.indexOf(c) <= maior;
  return opcoes.some((o) => o.every(vale));
}

export const textoCnh = (r: Pick<RequisitosLidos, 'cnh'>): string =>
  r.cnh.length ? `CNH ${r.cnh.map((o) => o.join(' e ')).join(' ou ')}` : 'CNH';

const metros = (cm: number) => `${(cm / 100).toFixed(2).replace('.', ',')} m`;

function avaliarEstudo(r: RequisitosLidos, p: PerfilEdital): ItemPerfil | null {
  const e = p.escolaridade;
  if (!e) return null;
  const item = (situacao: SituacaoPerfil, texto: string): ItemPerfil => ({
    id: 'escolaridade',
    situacao,
    texto,
  });
  const pede = NIVEL_TEXTO[r.escolaridade];
  if (GRAU[e] < GRAU_CARGO[r.escolaridade]) {
    if (r.escolaridade === 'superior' && e === 'superior_cursando')
      return r.aceitaCursando
        ? item('confirmar', 'Aceita quem está cursando: confira o período pedido')
        : item('falta', `${pede}: só se você se formar a tempo. ${PRAZO}`);
    // "Fundamental ou 6 meses de experiência": quem não tem o estudo pode ter a alternativa.
    if (r.alternativa && r.escolaridade !== 'superior' && r.experiencia)
      return item('confirmar', `${pede}, ou a alternativa que o edital aceita`);
    return item('nao', `Pede ${pede.toLowerCase()}`);
  }
  if (r.escolaridade !== 'tecnico' && r.escolaridade !== 'superior') return item('ok', pede);
  if (r.qualquerFormacao) return item('ok', `${pede} em qualquer área`);

  const nomes = r.formacoes.map(nomeDaFormacao);
  const lista = nomes.length > 3 ? `${nomes.slice(0, 3).join(', ')} e outros` : nomes.join(' ou ');
  const minhas = p.formacoes;
  if (!r.formacoes.length) return item('confirmar', `${pede} na área do cargo: confira o curso pedido`);
  if (!minhas) return item('confirmar', `Formação em ${lista}`);
  const achada = r.formacoes.find((f) => minhas.includes(f));
  if (achada) return item('ok', `Formação em ${nomeDaFormacao(achada)}`);
  if (r.formacoes.some((f) => minhas.includes(GRADUACAO_DO_TECNICO[f] ?? '')))
    return item('confirmar', `Pede ${lista}: pergunte à banca se a sua graduação vale`);
  if (minhas.includes('outro')) return item('confirmar', `Pede formação em ${lista}: compare com o seu curso`);
  return item('nao', `Pede formação em ${lista}`);
}

/** Compara o perfil com os requisitos. O que ainda não foi perguntado não entra na lista. */
export function avaliarPerfil(r: RequisitosLidos, p: PerfilEdital): AvaliacaoPerfil {
  const itens: ItemPerfil[] = [];
  const add = (id: ItemPerfil['id'], situacao: SituacaoPerfil, texto: string) =>
    itens.push({ id, situacao, texto });
  /** Sim/não/não sei para o que dá para conseguir depois. */
  const simNao = (id: PerguntaPerfil, v: boolean | null | undefined, sim: string, nao: string) => {
    if (v === undefined) return;
    if (v === null) add(id, 'confirmar', nao);
    else add(id, v ? 'ok' : 'falta', v ? sim : nao);
  };

  const estudo = avaliarEstudo(r, p);
  if (estudo) itens.push(estudo);

  if (r.sexo && p.sexo !== undefined) {
    const nome = r.sexo === 'feminino' ? 'mulheres' : 'homens';
    if (p.sexo === null) add('sexo', 'confirmar', `Vagas só para ${nome}`);
    else add('sexo', p.sexo === r.sexo ? 'ok' : 'nao', `Vagas só para ${nome}`);
  }
  if (r.alturaCm && p.alturaCm !== undefined) {
    const { feminino, masculino } = r.alturaCm;
    const minima = p.sexo ? r.alturaCm[p.sexo] : feminino === masculino ? feminino : undefined;
    if (p.alturaCm === null || !minima) {
      const partes = [
        feminino ? `${metros(feminino)} para mulheres` : '',
        masculino ? `${metros(masculino)} para homens` : '',
      ].filter(Boolean);
      add(
        'alturaCm',
        'confirmar',
        `Altura mínima de ${feminino && feminino === masculino ? metros(feminino) : partes.join(' e ')}`,
      );
    } else add('alturaCm', p.alturaCm >= minima ? 'ok' : 'nao', `Altura mínima de ${metros(minima)}`);
  }
  if ((r.idadeMin || r.idadeMax) && p.idade !== undefined) {
    const faixa = [
      r.idadeMin ? `mínima de ${r.idadeMin} anos` : '',
      r.idadeMax ? `máxima de ${r.idadeMax} anos` : '',
    ]
      .filter(Boolean)
      .join(' e ');
    if (p.idade === null) add('idade', 'confirmar', `Idade ${faixa}`);
    else if (r.idadeMax && p.idade > r.idadeMax) add('idade', 'nao', `Idade ${faixa}`);
    else if (r.idadeMin && p.idade < r.idadeMin)
      add('idade', 'falta', `Idade ${faixa}: só se você completar a tempo. ${PRAZO}`);
    else add('idade', 'ok', `Idade ${faixa}`);
  }
  if ((r.cnh.length || r.cnhSemCategoria) && p.cnh) {
    if (!p.cnh.length) add('cnh', 'falta', `Precisa de ${textoCnh(r)}. ${PRAZO}`);
    else if (r.cnhSemCategoria) add('cnh', 'confirmar', 'Pede CNH: confira a categoria no edital');
    else if (cnhAtende(p.cnh, r.cnh)) add('cnh', 'ok', textoCnh(r));
    else add('cnh', 'falta', `Precisa de ${textoCnh(r)}. ${PRAZO}`);
  }
  if (r.conselho)
    simNao('conselho', p.conselho, 'Registro no conselho', `Precisa do registro no conselho. ${PRAZO}`);
  if (r.pos)
    simNao(
      'pos',
      // Ter "uma" pós não garante que seja a pedida.
      p.pos ? null : p.pos,
      '',
      p.pos === false ? 'Cita pós, especialização ou residência' : 'Confira se a sua pós é a pedida',
    );
  if (r.experiencia)
    simNao(
      'experiencia',
      p.experiencia ? null : p.experiencia,
      '',
      p.experiencia ? 'Confira o tempo de experiência pedido' : 'Cita experiência na função',
    );
  if (r.residencia && p.residencia !== undefined) {
    // Morar na área vale desde a publicação do edital: quem não mora não resolve depois.
    if (p.residencia === false) add('residencia', 'nao', 'Precisa morar na área de atuação');
    else add('residencia', 'confirmar', 'Confira se o seu bairro está na área do cargo');
  }
  if (r.cursoExtra && p.escolaridade)
    add('curso_extra', 'confirmar', 'Cita curso ou conhecimento específico: veja o texto do edital');

  const situacao = itens.reduce<SituacaoPerfil>(
    (s, i) => (ORDEM[i.situacao] > ORDEM[s] ? i.situacao : s),
    'ok',
  );
  return { situacao, itens };
}

/* --------------------------------------------------------------------------------- perguntas */

export interface CargoParaPerfil {
  cargo: CargoEdital;
  requisitos: RequisitosLidos;
  area: AreaCargo | null;
  /** O preparatório deste cargo está aberto. */
  aberto: boolean;
}

/**
 * As perguntas que mudam o resultado neste edital, na ordem. Olha só os cargos que as respostas
 * anteriores ainda não descartaram: quem tem o médio não responde sobre registro no conselho.
 */
export function perguntasDoPerfil(
  cargos: readonly CargoParaPerfil[],
  p: PerfilEdital,
): PerguntaPerfil[] {
  const lista: PerguntaPerfil[] = ['escolaridade'];
  const antes: PerfilEdital = { escolaridade: p.escolaridade };
  const possiveis = () =>
    cargos.filter((c) => avaliarPerfil(c.requisitos, antes).situacao !== 'nao');
  const incluir = <K extends PerguntaPerfil>(k: K, precisa: (c: CargoParaPerfil) => boolean) => {
    if (!possiveis().some(precisa)) return;
    lista.push(k);
    antes[k] = p[k];
  };
  if (!p.escolaridade) return lista;
  if (p.escolaridade === 'superior' || p.escolaridade === 'tecnico')
    incluir('formacoes', (c) => c.requisitos.formacoes.length > 0);
  incluir('conselho', (c) => c.requisitos.conselho);
  incluir('pos', (c) => c.requisitos.pos);
  incluir('cnh', (c) => c.requisitos.cnh.length > 0 || c.requisitos.cnhSemCategoria);
  incluir(
    'sexo',
    (c) =>
      !!c.requisitos.sexo ||
      (!!c.requisitos.alturaCm &&
        c.requisitos.alturaCm.feminino !== c.requisitos.alturaCm.masculino),
  );
  incluir('alturaCm', (c) => !!c.requisitos.alturaCm);
  incluir('idade', (c) => !!(c.requisitos.idadeMin || c.requisitos.idadeMax));
  incluir('experiencia', (c) => c.requisitos.experiencia);
  incluir('residencia', (c) => c.requisitos.residencia);
  const restam = possiveis();
  if (new Set(restam.flatMap((c) => (c.area ? [interesseDaArea(c.area)] : []))).size >= 2)
    lista.push('interesses');
  if (restam.length >= 4) lista.push('prioridade');
  return lista;
}

/** Formações que aparecem nos cargos deste edital, para a lista da pergunta. */
export function formacoesDoEdital(
  cargos: readonly CargoParaPerfil[],
  escolaridade: EscolaridadePerfil,
): Formacao[] {
  const pedidas = new Set(cargos.flatMap((c) => c.requisitos.formacoes));
  return FORMACOES.filter(
    (f) => pedidas.has(f.id) && (f.nivel === 'tecnico' || escolaridade === 'superior'),
  );
}

/* ----------------------------------------------------------------------------------- ranking */

export function salarioEmCentavos(salario: string): number {
  const m = /(\d{1,3}(?:\.\d{3})*|\d+),(\d{2})/.exec(salario);
  return m ? Number(m[1]!.replace(/\./g, '')) * 100 + Number(m[2]) : 0;
}

/** Vagas imediatas (o número do começo de "02 + CR"); só cadastro reserva é 0. */
export const vagasImediatas = (vagas: string): number => Number(/^\s*(\d+)/.exec(vagas)?.[1] ?? 0);

/** Horas por semana; null quando o edital não dá um número (hora-aula, plantão). */
export function horasSemanais(carga: string | undefined): number | null {
  const m = /^\D{0,6}(\d{1,2})\s*(h|hora)/i.exec(carga ?? '');
  return m ? Number(m[1]) : null;
}

export interface SugestaoPerfil extends CargoParaPerfil {
  avaliacao: AvaliacaoPerfil;
  /** Está numa área que a pessoa escolheu (true também quando não escolheu nenhuma). */
  doInteresse: boolean;
}

/** Todos os cargos avaliados, do que mais combina para o que menos combina. */
export function sugerirPorPerfil(
  cargos: readonly CargoParaPerfil[],
  p: PerfilEdital,
): SugestaoPerfil[] {
  const peso = (c: CargoParaPerfil): number => {
    if (p.prioridade === 'vagas') return vagasImediatas(c.cargo.vagas);
    if (p.prioridade === 'carga') return -(horasSemanais(c.cargo.carga) ?? 99);
    return salarioEmCentavos(c.cargo.salario);
  };
  return cargos
    .map((c) => ({
      ...c,
      avaliacao: avaliarPerfil(c.requisitos, p),
      doInteresse:
        !p.interesses?.length || (!!c.area && p.interesses.includes(interesseDaArea(c.area))),
    }))
    .sort(
      (a, b) =>
        ORDEM[a.avaliacao.situacao] - ORDEM[b.avaliacao.situacao] ||
        Number(b.doInteresse) - Number(a.doInteresse) ||
        peso(b) - peso(a) ||
        salarioEmCentavos(b.cargo.salario) - salarioEmCentavos(a.cargo.salario) ||
        a.cargo.nome.localeCompare(b.cargo.nome, 'pt-BR'),
    );
}
