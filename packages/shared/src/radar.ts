/**
 * Radar de concursos (plano de expansão, frente 3; D60 e D61). Regras puras: a chave de uma
 * página, o que a IA pode devolver ao ler um edital, a cobertura das disciplinas e a nota de
 * oportunidade. O job do worker (`apps/worker/src/jobs/radar.ts`) usa tudo daqui.
 */
import { z } from 'zod';
import { diaSP, diferencaDias, ehDiaValido, type Dia } from './datas.js';

/* --------------------------------------------------------------------- chave da página */

const PARAMETROS_DE_RASTREIO = /^(utm_|fbclid$|gclid$|ref$)/i;

/**
 * Chave de uma página de concurso: a URL normalizada (https, host sem `www.` e em minúsculas,
 * sem fragmento, sem parâmetros de rastreio e sem barra no fim). A mesma página achada em duas
 * coletas vira a mesma linha.
 */
export function chaveRadar(url: string): string {
  const u = new URL(url);
  const host = u.hostname.toLowerCase().replace(/^www\./, '');
  const params = [...u.searchParams.entries()]
    .filter(([k]) => !PARAMETROS_DE_RASTREIO.test(k))
    .sort(([a], [b]) => a.localeCompare(b));
  const busca = params.length ? `?${new URLSearchParams(params).toString()}` : '';
  const caminho = u.pathname.replace(/\/+$/, '') || '';
  return `https://${host}${u.port ? `:${u.port}` : ''}${caminho}${busca}`;
}

/* ---------------------------------------------------------------- o que a IA devolve */

const DiaOuNulo = z
  .string()
  .nullable()
  .transform((d) => (d && ehDiaValido(d) ? d : null));

const TextoCurto = (max: number) =>
  z
    .string()
    .nullable()
    .transform((t) => (t && t.trim() ? t.trim().slice(0, max) : null));

/** Resposta da IA ao ler a página ou o edital de um concurso. Campo que ela não achou: null. */
export const EditalRadarIa = z.object({
  banca: TextoCurto(120),
  orgao: TextoCurto(200),
  municipio: TextoCurto(120),
  uf: z
    .string()
    .nullable()
    .transform((u) => (u && /^[A-Za-z]{2}$/.test(u.trim()) ? u.trim().toUpperCase() : null)),
  cargos: z
    .array(
      z.object({
        nome: z.string().trim().min(1).max(200),
        vagas: z.number().int().min(0).max(100_000).nullable(),
        salarioCentavos: z.number().int().min(0).max(10_000_000).nullable(),
        escolaridade: TextoCurto(60),
      }),
    )
    .max(300),
  inscricoesAte: DiaOuNulo,
  dataProva: DiaOuNulo,
  disciplinas: z.array(z.string().trim().min(1).max(120)).max(80),
  editalUrl: z
    .string()
    .nullable()
    .transform((u) => (u && /^https?:\/\//i.test(u) ? u : null)),
});
export type EditalRadarIa = z.output<typeof EditalRadarIa>;

/* ------------------------------------------------------------------------- cobertura */

const PALAVRAS_VAZIAS = new Set([
  'conhecimentos',
  'nocoes',
  'basicas',
  'basicos',
  'gerais',
  'especificos',
  'lingua',
  'sobre',
  'para',
  'cargo',
  'cargos',
]);

function normalizar(t: string): string {
  return t
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function palavras(t: string): string[] {
  return normalizar(t)
    .split(' ')
    .filter((p) => p.length >= 5 && !PALAVRAS_VAZIAS.has(p));
}

/** Termos que o banco cobre sempre, além dos nomes dos assuntos (as 4 disciplinas do app). */
export const VOCABULARIO_BASE_RADAR: readonly string[] = [
  'Língua Portuguesa',
  'Português',
  'Matemática',
  'Raciocínio Lógico',
  'Conhecimentos Gerais',
  'Atualidades',
  'Informática',
  'Legislação',
  'Direito Administrativo',
  'Direito Constitucional',
];

/**
 * Fatia (0 a 100) das disciplinas do edital que o banco cobre: a disciplina conta quando
 * divide uma palavra significativa (5 letras ou mais) com algum termo do vocabulário (nomes
 * dos assuntos com questão publicada e o `VOCABULARIO_BASE_RADAR`). Sem disciplinas: null.
 */
export function coberturaDisciplinas(disciplinas: readonly string[], vocabulario: readonly string[]): number | null {
  const lista = [...new Set(disciplinas.map(normalizar).filter(Boolean))];
  if (!lista.length) return null;
  const conhecidas = new Set(vocabulario.flatMap(palavras));
  const cobertas = lista.filter((d) => palavras(d).some((p) => conhecidas.has(p)));
  return Math.round((cobertas.length / lista.length) * 100);
}

/* ------------------------------------------------------------- nota de oportunidade */

export interface EntradaNotaRadar {
  /** Soma das vagas (null: o edital não diz ou ainda não foi lido). */
  vagas: number | null;
  dataProva: Dia | null;
  hoje: Dia;
  /** Questões publicadas da banca no banco. */
  questoesDaBanca: number;
  /** 0 a 100, ou null. */
  cobertura: number | null;
}

export interface NotaRadar {
  nota: number;
  partes: { vagas: number; prazo: number; acervo: number; cobertura: number };
}

/** Pesos das partes da nota (somam 100). */
export const PESOS_NOTA_RADAR = { vagas: 30, prazo: 25, acervo: 25, cobertura: 20 } as const;

/** Questões da banca a partir das quais o acervo conta inteiro. */
export const ACERVO_CHEIO_RADAR = 2000;

/** Pontos (0 a 100) do prazo até a prova: dá tempo de vender e de estudar. */
export function pontosPrazo(dataProva: Dia | null, hoje: Dia): number {
  if (!dataProva) return 50;
  const dias = diferencaDias(dataProva, hoje);
  if (dias < 0) return 0;
  if (dias < 20) return 20;
  if (dias < 45) return 60;
  if (dias <= 120) return 100;
  if (dias <= 240) return 70;
  return 40;
}

/** Pontos (0 a 100) das vagas, em escala log: 100 vagas ou mais contam inteiro. */
export function pontosVagas(vagas: number | null): number {
  if (vagas === null) return 30;
  if (vagas <= 0) return 0;
  return Math.min(100, Math.round((Math.log10(vagas + 1) / Math.log10(101)) * 100));
}

/** Nota de oportunidade (0 a 100) e as partes, para o painel explicar a nota. */
export function notaOportunidade(e: EntradaNotaRadar): NotaRadar {
  const partes = {
    vagas: pontosVagas(e.vagas),
    prazo: pontosPrazo(e.dataProva, e.hoje),
    acervo: Math.min(100, Math.round((Math.max(0, e.questoesDaBanca) / ACERVO_CHEIO_RADAR) * 100)),
    cobertura: e.cobertura ?? 0,
  };
  const nota = Math.round(
    (partes.vagas * PESOS_NOTA_RADAR.vagas +
      partes.prazo * PESOS_NOTA_RADAR.prazo +
      partes.acervo * PESOS_NOTA_RADAR.acervo +
      partes.cobertura * PESOS_NOTA_RADAR.cobertura) /
      100,
  );
  return { nota, partes };
}

/** Soma das vagas dos cargos (null se nenhum cargo diz as vagas). */
export function somaVagas(cargos: readonly { vagas: number | null }[]): number | null {
  const com = cargos.filter((c) => c.vagas !== null);
  return com.length ? com.reduce((s, c) => s + (c.vagas ?? 0), 0) : null;
}

/* ---------------------------------------------------------------------------- fontes */

/**
 * Uma fonte do `fontes.json` do acervo (as chaves a mais, como `o_que_tem` e `observacoes`,
 * são ignoradas). O radar só lê fontes `html`; as de outro formato ficam desligadas.
 */
export const FonteRadarArquivo = z.object({
  id: z
    .string()
    .trim()
    .regex(/^[a-z0-9][a-z0-9-]{1,79}$/),
  tipo: z.enum(['agregador', 'banca', 'pncp', 'diario_oficial']),
  nome: z.string().trim().min(1).max(200),
  url: z
    .string()
    .trim()
    .regex(/^https?:\/\//i)
    .max(500),
  banca: z.string().trim().min(1).max(80).nullish(),
  formato: z.string().trim().max(20).nullish(),
});
export type FonteRadarArquivo = z.output<typeof FonteRadarArquivo>;

/** O radar sabe ler a fonte? Só listas em HTML de agregadores e de bancas. */
export function fonteRadarLegivel(f: { tipo: string; formato?: string | null }): boolean {
  return (f.tipo === 'agregador' || f.tipo === 'banca') && (f.formato ?? 'html') === 'html';
}

/* ------------------------------------------------------------------------ IA do radar */

/** Padrões da IA do radar (a Fusai, D44); o super admin muda tudo no painel (D62). */
export const IA_RADAR_PADRAO = {
  baseUrl: 'https://api.fusai.com.br/v1',
  modelo: 'fuse/deepseek-chat',
  /** Teto de gasto por mês, em centavos de real. */
  tetoMensalCentavos: 3000,
  /** Preço estimado por milhão de tokens, em centavos (conservador; ajuste no painel). */
  entradaPorMilhaoCentavos: 200,
  saidaPorMilhaoCentavos: 800,
} as const;

/** Gasto estimado (centavos, arredondado para cima) pelos tokens que a IA informou. */
export function custoIaCentavos(
  tokensEntrada: number,
  tokensSaida: number,
  precos: { entradaPorMilhaoCentavos: number; saidaPorMilhaoCentavos: number },
): number {
  const bruto = Math.max(0, tokensEntrada) * precos.entradaPorMilhaoCentavos + Math.max(0, tokensSaida) * precos.saidaPorMilhaoCentavos;
  return Math.ceil(bruto / 1_000_000);
}

/** Mês (AAAA-MM) em São Paulo, para somar o gasto da IA. */
export function mesSP(instante: Date): string {
  return diaSP(instante).slice(0, 7);
}
