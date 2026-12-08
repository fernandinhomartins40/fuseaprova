/**
 * D52: questões autorais de Palmital e lei municipal de outras cidades.
 *
 * Uma questão autoral não tem prova de origem, então o foco do cargo (D46, pela profissão da prova)
 * não a alcança. Ela entra na trilha e no simulado pelo ASSUNTO: cada assunto autoral diz os cargos
 * do edital que o estudam. Os assuntos novos ("Leis de Palmital", Professor, comuns fracos) somem da
 * trilha dos outros cargos e enquanto tiverem menos de uma lição de questões publicadas.
 *
 * As questões de lei municipal de outras cidades (Lei Orgânica de Paula Freitas etc.) saem da
 * trilha e do simulado de Palmital, mas continuam no banco.
 */
import { z } from 'zod';
import { Alternativa, AulaQuestao, ZLetra } from '../../api/comum.js';
import { criarRng, embaralhar } from '../../aleatorio.js';
import { AREAS_CARGO, type AreaCargo, type SlugDisciplina } from '../../dominio.js';
import { AREA_DO_CARGO_PALMITAL } from './cargosApp.js';
import { CARGOS_PALMITAL } from './cargos.js';

export interface AssuntoAutoral {
  disciplina: SlugDisciplina;
  /** Slug do assunto no banco: igual à chave (assunto novo) ou o de um assunto que já existia. */
  slug: string;
  nome: string;
  /** Códigos do edital que estudam o assunto. */
  cargos: readonly number[] | 'todos';
}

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
};

/**
 * Assuntos só com lei municipal de outras cidades (provas da FAU de Paula Freitas, Tijucas do Sul...).
 * shortcut: vale o assunto inteiro, porque nenhuma questão deles é de Palmital; se um dia entrar
 * uma prova de Palmital nesses assuntos, filtrar pelo município da prova.
 */
export const ASSUNTOS_LEI_DE_OUTRO_MUNICIPIO: ReadonlySet<string> = new Set([
  'realidade-municipal',
  'lei-organica-municipal',
  'codigo-de-obras-e-posturas-municipal',
  'codigo-de-posturas',
]);

/** Código do edital pelo nome do cargo (null = cargo genérico, de antes do edital). */
export function codigoDoCargoPalmital(nome: string): number | null {
  return CARGOS_PALMITAL.find((c) => c.nome === nome)?.codigo ?? null;
}

export function assuntoAutoralNoCargo(
  a: Pick<AssuntoAutoral, 'cargos'>,
  codigo: number | null,
): boolean {
  return a.cargos === 'todos' || (codigo !== null && a.cargos.includes(codigo));
}

/** Regra autoral de um assunto do banco (null = assunto sem questões autorais). */
export function regraAutoralDoAssunto(disciplina: string, slug: string): AssuntoAutoral | null {
  return (
    Object.values(ASSUNTOS_AUTORAIS_PALMITAL).find(
      (a) => a.disciplina === disciplina && a.slug === slug,
    ) ?? null
  );
}

/**
 * O assunto sai da trilha e do simulado de Palmital para este cargo? Sai a lei de outra cidade, o
 * assunto autoral novo de outros cargos e o assunto autoral com menos de `minimo` questões visíveis.
 */
export function assuntoForaDoCargoPalmital(
  a: { disciplina: string; slug: string; visiveis: number },
  codigo: number | null,
  minimo: number,
): boolean {
  if (ASSUNTOS_LEI_DE_OUTRO_MUNICIPIO.has(a.slug)) return true;
  const regra = regraAutoralDoAssunto(a.disciplina, a.slug);
  if (!regra) return false;
  const novo = ASSUNTOS_AUTORAIS_PALMITAL[regra.slug] === regra;
  return (novo && !assuntoAutoralNoCargo(regra, codigo)) || a.visiveis < minimo;
}

/** Áreas gravadas na questão autoral: as dos cargos (específicos) ou nenhuma (comuns). */
export function areasDoAssuntoAutoral(a: AssuntoAutoral): AreaCargo[] {
  if (a.disciplina !== 'especificos') return [];
  if (a.cargos === 'todos') return [...AREAS_CARGO];
  return AREAS_CARGO.filter((area) =>
    (a.cargos as readonly number[]).some((c) => AREA_DO_CARGO_PALMITAL[c] === area),
  );
}

const LETRAS_ALT = ['A', 'B', 'C', 'D', 'E'] as const;
const texto = z.string().trim().min(1);

/** Questão de um arquivo autoral. As alternativas vêm como 5 textos ou como {letra, texto}. */
export const QuestaoAutoralArquivo = z.object({
  enunciado: texto,
  textoApoio: texto.nullable().optional(),
  alternativas: z
    .union([
      z.array(Alternativa).length(5),
      z
        .array(texto)
        .length(5)
        .transform((l) => l.map((t, i) => ({ letra: LETRAS_ALT[i]!, texto: t }))),
    ])
    .refine(
      (l) => l.map((a) => a.letra).join('') === 'ABCDE',
      'As alternativas devem ser A, B, C, D e E, em ordem.',
    ),
  gabarito: ZLetra,
  explicacao: texto,
  aula: AulaQuestao.nullable().optional(),
  /** Lei e artigo de onde saiu a questão. Nunca uma prova real. */
  fonte: texto,
  dica: texto.nullable().optional(),
  dicaBolso: texto.nullable().optional(),
  dificuldade: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
});
export type QuestaoAutoralArquivo = z.output<typeof QuestaoAutoralArquivo>;

/** Arquivo `dados/autorais/**\/<assunto>.json`. */
export const ArquivoAutoral = z.object({
  assunto: z
    .string()
    .refine(
      (s) => s in ASSUNTOS_AUTORAIS_PALMITAL,
      'Assunto sem regra em ASSUNTOS_AUTORAIS_PALMITAL.',
    ),
  nome: texto,
  /** 'todos', ['todos'] ou os códigos do edital, em número ou texto ("305"). */
  cargos: z.union([
    z.literal('todos'),
    z.tuple([z.literal('todos')]).transform(() => 'todos' as const),
    z.array(z.coerce.number().int().min(100).max(999)).min(1),
  ]),
  questoes: z.array(QuestaoAutoralArquivo).min(1),
});
export type ArquivoAutoral = z.output<typeof ArquivoAutoral>;

/** O arquivo pede cargos diferentes da regra? (a regra vale; o importador só avisa). */
export function cargosDivergentes(arquivo: Pick<ArquivoAutoral, 'assunto' | 'cargos'>): boolean {
  const regra = ASSUNTOS_AUTORAIS_PALMITAL[arquivo.assunto]!.cargos;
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
