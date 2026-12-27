/**
 * D53: o "pacote de dados" de um concurso. Tudo o que o app precisa saber de um edital para a
 * trilha, o foco (D46), o simulado e as questões autorais (D52) fica num `PacoteEdital`, em
 * `editais/<concurso>/`, registrado em `editais/index.ts` pelo slug do concurso (`concursos.slug`).
 * As regras daqui são as mesmas para todo concurso; o que muda de um para outro é só o pacote.
 */
import type { EditalPublico } from './editalPublico.js';
import { z } from 'zod';
import { Alternativa, AulaQuestao, ZLetra } from '../api/comum.js';
import { criarRng, embaralhar } from '../aleatorio.js';
import { AREAS_CARGO, type AreaCargo, type SlugDisciplina } from '../dominio.js';
import { profissaoDoNomeDeCargo, type Profissao } from '../profissoes.js';

export interface AssuntoAutoral {
  disciplina: SlugDisciplina;
  /** Slug do assunto no banco: igual à chave (assunto novo) ou o de um assunto que já existia. */
  slug: string;
  nome: string;
  /** Códigos do edital que estudam o assunto. */
  cargos: readonly number[] | 'todos';
}

/** Unidade própria das leis do município (ex.: "Leis de Palmital"), com os assuntos do prefixo. */
export interface UnidadeLeisLocais {
  /** Assuntos autorais cuja chave começa com isto vão para esta unidade. */
  prefixo: string;
  chave: string;
  titulo: string;
  area: AreaCargo;
  ordem: number;
}

export interface PacoteEdital {
  /** O `concursos.slug` do concurso. O município da lei local é o do concurso no banco. */
  slug: string;
  cargos: readonly { codigo: number; nome: string }[];
  areaDoCargo: Readonly<Record<number, AreaCargo>>;
  /** D46: profissões das provas de origem que alimentam o foco de cada cargo. */
  profissoesDoCargo: Readonly<Record<number, readonly Profissao[]>>;
  /** D52: a chave é o `assunto` dos arquivos `dados/autorais/<concurso>/*.json`. */
  assuntosAutorais: Readonly<Record<string, AssuntoAutoral>>;
  unidadeLeisLocais: UnidadeLeisLocais | null;
  /**
   * D54: slugs dos assuntos que o conteúdo programático pede de cada cargo, por disciplina. A
   * trilha põe estes temas primeiro e o simulado sorteia deles quando bastam. Cargo fora daqui
   * fica como antes.
   */
  temasDoEdital: Readonly<Record<number, Readonly<Record<SlugDisciplina, readonly string[]>>>>;
  /**
   * D58: bancas cujas questões de prova real o aluno deste concurso vê, com o nome como está em
   * `provas_origem.banca` (a comparação usa `chaveBanca`). Questão autoral aparece sempre.
   */
  bancasDoConcurso: readonly string[];
  /** D77: o edital público da página do concurso, quando `concursos.edital` está vazio. */
  edital?: EditalPublico;
}

/**
 * D58: chave para comparar nomes de banca. Toda banca que começa com a palavra "FAU" ("FAU",
 * "FAU-Unicentro", "Fau Unicentro") é a mesma: `fau`. As outras ficam sem acento, em minúsculas
 * e só com letras e números ("Instituto Mais" → `institutomais`). O SQL de `chaveBancaSql`, na
 * API, faz a mesma conta.
 */
export function chaveBanca(nome: string): string {
  if (/^\s*fau(?![a-z0-9])/i.test(nome)) return 'fau';
  return nome
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

/**
 * D58: chaves das bancas que alimentam o concurso: as do pacote do edital e sempre a banca do
 * próprio concurso (`concursos.banca`), para que nada que o concurso já via suma.
 */
export function chavesBancasDoConcurso(
  pacote: Pick<PacoteEdital, 'bancasDoConcurso'> | null,
  bancaDoConcurso: string,
): string[] {
  const nomes = pacote ? [...pacote.bancasDoConcurso, bancaDoConcurso] : [bancaDoConcurso];
  return [...new Set(nomes.map(chaveBanca).filter(Boolean))];
}

/**
 * Assuntos do banco só com lei municipal (provas da FAU de Paula Freitas, Tijucas do Sul...). Saem
 * da trilha e do simulado de um concurso quando não têm questão de prova do município dele.
 * shortcut: a regra vale para o assunto inteiro; se um dia o município do concurso tiver questões
 * aqui junto com as de outras cidades, filtrar por questão (pelo município da prova).
 */
export const ASSUNTOS_LEI_DE_OUTRO_MUNICIPIO: ReadonlySet<string> = new Set([
  'realidade-municipal',
  'lei-organica-municipal',
  'codigo-de-obras-e-posturas-municipal',
  'codigo-de-posturas',
]);

/** D54: os temas do edital de um cargo do app pelo nome (null = sem pacote, genérico ou sem dados). */
export function temasDoEditalNo(
  p: PacoteEdital | null,
  nome: string | null | undefined,
): Readonly<Record<SlugDisciplina, readonly string[]>> | null {
  const codigo = p && nome ? codigoDoCargo(p, nome) : null;
  return codigo === null ? null : (p!.temasDoEdital[codigo] ?? null);
}

/**
 * D54: os itens do edital primeiro, os outros depois, cada grupo na ordem em que veio (a trilha
 * não muda de ordem à toa: quem está no meio de uma unidade continua no mesmo ponto).
 */
export function primeiroOsDoEdital<T>(itens: readonly T[], doEdital: (item: T) => boolean): T[] {
  return [...itens.filter(doEdital), ...itens.filter((i) => !doEdital(i))];
}

/** D54: a primeira lista de candidatas que basta para `n` questões (senão, a última). */
export function primeiraQueBasta<T>(listas: readonly (readonly T[])[], n: number): readonly T[] {
  return listas.find((l) => l.length >= n) ?? listas[listas.length - 1] ?? [];
}

/** Código do edital pelo nome do cargo (null = cargo genérico, de antes do edital). */
export function codigoDoCargo(p: PacoteEdital, nome: string): number | null {
  return p.cargos.find((c) => c.nome === nome)?.codigo ?? null;
}

/**
 * Profissões de um cargo do app pelo nome: as do edital do concurso ou, num cargo genérico (antes
 * do edital, como "Médico" ou "Professor"), a do próprio nome. Sem profissão, fica a área inteira.
 */
export function profissoesDoCargoNo(p: PacoteEdital | null, nome: string): readonly Profissao[] {
  const codigo = p ? codigoDoCargo(p, nome) : null;
  if (codigo !== null) return p!.profissoesDoCargo[codigo] ?? [];
  const pelaRegra = profissaoDoNomeDeCargo(nome);
  return pelaRegra ? [pelaRegra] : [];
}

export function assuntoAutoralNoCargo(
  a: Pick<AssuntoAutoral, 'cargos'>,
  codigo: number | null,
): boolean {
  return a.cargos === 'todos' || (codigo !== null && a.cargos.includes(codigo));
}

/** Regra autoral de um assunto do banco no pacote (null = assunto sem questões autorais). */
export function regraAutoralNo(
  p: PacoteEdital,
  disciplina: string,
  slug: string,
): AssuntoAutoral | null {
  return (
    Object.values(p.assuntosAutorais).find((a) => a.disciplina === disciplina && a.slug === slug) ??
    null
  );
}

/** Assunto criado para as autorais do pacote (a chave é o próprio slug), não um que já existia. */
function assuntoNovo(p: PacoteEdital, disciplina: string, slug: string): boolean {
  const a = p.assuntosAutorais[slug];
  return a !== undefined && a.slug === slug && a.disciplina === disciplina;
}

/**
 * O assunto sai da trilha e do simulado do concurso (`pacote`) para este cargo? Sai a lei municipal
 * sem questão do município do concurso, o assunto autoral novo de outros cargos, o assunto autoral
 * com menos de `minimo` questões visíveis e o assunto autoral novo de OUTRO concurso (`todos`).
 */
export function assuntoForaDoCargo(
  pacote: PacoteEdital | null,
  todos: readonly PacoteEdital[],
  a: { disciplina: string; slug: string; visiveis: number; doMunicipio: number },
  codigo: number | null,
  minimo: number,
): boolean {
  if (ASSUNTOS_LEI_DE_OUTRO_MUNICIPIO.has(a.slug)) return a.doMunicipio === 0;
  const regra = pacote ? regraAutoralNo(pacote, a.disciplina, a.slug) : null;
  if (regra) {
    const novo = assuntoNovo(pacote!, a.disciplina, a.slug);
    return (novo && !assuntoAutoralNoCargo(regra, codigo)) || a.visiveis < minimo;
  }
  return todos.some((p) => p !== pacote && assuntoNovo(p, a.disciplina, a.slug));
}

/** Slugs de assunto que as regras acima podem tirar (para buscar no banco só estes). */
export function slugsComRegra(todos: readonly PacoteEdital[]): string[] {
  return [
    ...new Set([
      ...ASSUNTOS_LEI_DE_OUTRO_MUNICIPIO,
      ...todos.flatMap((p) => Object.values(p.assuntosAutorais).map((a) => a.slug)),
    ]),
  ];
}

/** Áreas gravadas na questão autoral: as dos cargos (específicos) ou nenhuma (comuns). */
export function areasDoAssuntoAutoralNo(p: PacoteEdital, a: AssuntoAutoral): AreaCargo[] {
  if (a.disciplina !== 'especificos') return [];
  if (a.cargos === 'todos') return [...AREAS_CARGO];
  return AREAS_CARGO.filter((area) =>
    (a.cargos as readonly number[]).some((c) => p.areaDoCargo[c] === area),
  );
}

const LETRAS_ALT = ['A', 'B', 'C', 'D', 'E'] as const;
const texto = z.string().trim().min(1);

/**
 * Questão de um arquivo autoral. As alternativas vêm como textos ou como {letra, texto}: 5, ou 4
 * (A a D) quando a banca do concurso cobra assim, como a Consulplan.
 */
export const QuestaoAutoralArquivo = z
  .object({
    enunciado: texto,
    textoApoio: texto.nullable().optional(),
    alternativas: z
      .union([
        z.array(Alternativa).min(4).max(5),
        z
          .array(texto)
          .min(4)
          .max(5)
          .transform((l) => l.map((t, i) => ({ letra: LETRAS_ALT[i]!, texto: t }))),
      ])
      .refine(
        (l) => l.every((a, i) => a.letra === LETRAS_ALT[i]),
        'As alternativas devem ser A, B, C, D (e E, se houver), em ordem.',
      ),
    gabarito: ZLetra,
    explicacao: texto,
    aula: AulaQuestao.nullable().optional(),
    /** Lei e artigo de onde saiu a questão. Nunca uma prova real. */
    fonte: texto,
    dica: texto.nullable().optional(),
    dicaBolso: texto.nullable().optional(),
    dificuldade: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
  })
  .refine((q) => q.alternativas.some((a) => a.letra === q.gabarito), {
    path: ['gabarito'],
    message: 'O gabarito não está entre as alternativas.',
  });
export type QuestaoAutoralArquivo = z.output<typeof QuestaoAutoralArquivo>;

/** Arquivo `dados/autorais/<concurso>/<assunto>.json` de um concurso. */
export function arquivoAutoralDo(p: PacoteEdital) {
  return z.object({
    assunto: z
      .string()
      .refine((s) => s in p.assuntosAutorais, `Assunto sem regra no pacote do edital ${p.slug}.`),
    nome: texto,
    /** 'todos', ['todos'] ou os códigos do edital (Palmital: 101 a 999; concursos novos: 1, 2...), em número ou texto. */
    cargos: z.union([
      z.literal('todos'),
      z.tuple([z.literal('todos')]).transform(() => 'todos' as const),
      z.array(z.coerce.number().int().min(1).max(999)).min(1),
    ]),
    questoes: z.array(QuestaoAutoralArquivo).min(1),
  });
}
export type ArquivoAutoral = z.output<ReturnType<typeof arquivoAutoralDo>>;

/** O arquivo pede cargos diferentes da regra? (a regra vale; o importador só avisa). */
export function cargosDivergentesNo(
  p: PacoteEdital,
  arquivo: Pick<ArquivoAutoral, 'assunto' | 'cargos'>,
): boolean {
  const regra = p.assuntosAutorais[arquivo.assunto]!.cargos;
  const ordena = (c: readonly number[] | 'todos') =>
    c === 'todos' ? c : [...c].sort((a, b) => a - b).join(',');
  return ordena(regra) !== ordena(arquivo.cargos);
}

/** Valor de uma alternativa só com número ("1929.", "R$ 1.250,50", "12%"); null se tiver texto. */
export function numeroDaAlternativa(texto: string): number | null {
  const t = texto
    .trim()
    .replace(/\.$/, '')
    .replace(/^R\$\s*/, '')
    .replace(/\s*%$/, '');
  if (!/^-?(\d{1,3}(\.\d{3})+|\d+)(,\d+)?$/.test(t)) return null;
  return Number(t.replace(/\./g, '').replace(',', '.'));
}

/** Alternativa que cita outra ("todas as anteriores", "A e B") não pode mudar de lugar. */
const citaOutra = (t: string) =>
  /\b(todas|nenhuma)\s+(as|das)\s+(anteriores|alternativas|acima)\b/i.test(t) ||
  /\b[Aa]lternativas?\s+[A-E]\b|\b[A-E]\s+e\s+[A-E]\b/.test(t);

/**
 * Os arquivos autorais repetem a sequência de gabaritos (E, C, A, D, B...). A ordem final sai de
 * um embaralhamento com semente no enunciado (mesma entrada, mesma ordem: idempotente); números
 * vão em ordem crescente, e quem cita outra alternativa fica como veio. O gabarito acompanha.
 */
export function ordenarAlternativas(
  alternativas: readonly { letra: string; texto: string }[],
  gabarito: string,
  semente: string,
): {
  alternativas: { letra: (typeof LETRAS_ALT)[number]; texto: string }[];
  gabarito: (typeof LETRAS_ALT)[number];
} {
  const certa = alternativas.find((a) => a.letra === gabarito)!;
  const numeros = alternativas.map((a) => numeroDaAlternativa(a.texto));
  let ordem: readonly { letra: string; texto: string }[];
  if (alternativas.some((a) => citaOutra(a.texto))) ordem = alternativas;
  else if (numeros.every((n) => n !== null))
    ordem = alternativas
      .map((a, i) => ({ a, n: numeros[i]! }))
      .sort((x, y) => x.n - y.n)
      .map((x) => x.a);
  else ordem = embaralhar(alternativas, criarRng(semente));
  return {
    alternativas: ordem.map((a, i) => ({ letra: LETRAS_ALT[i]!, texto: a.texto })),
    gabarito: LETRAS_ALT[ordem.indexOf(certa)]!,
  };
}
