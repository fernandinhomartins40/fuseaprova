/**
 * D77: o edital "mastigado" que a página pública do concurso mostra (`concursos.edital`). Vem do
 * pacote do edital (fonte oficial, docs/PLANO-MULTICONCURSOS.md seção 6) e o /super pode corrigir.
 */
import { z } from 'zod';
import { diaSP } from '../datas.js';
import type { VendaConcurso } from '../dominio.js';

const dia = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Data no formato AAAA-MM-DD.');
const texto = z.string().trim().min(1);
const link = z.object({ titulo: texto, url: z.string().url() });

export const NIVEIS_EDITAL = ['fundamental', 'medio', 'tecnico', 'superior'] as const;

export const MateriaEditalSchema = z.object({
  nome: texto,
  questoes: z.number().int().nonnegative(),
  /** Pontos por questão; null quando o edital não fecha a conta (ver `nota`). */
  valor: z.number().nonnegative().nullable(),
  total: z.number().nonnegative().nullable(),
  nota: z.string().optional(),
});

export const FaseEditalSchema = z.object({
  /** objetiva, títulos, prática, redação… */
  nome: texto,
  carater: z.string().optional(),
  detalhe: z.string().optional(),
});

export const CargoEditalSchema = z.object({
  codigo: z.string().optional(),
  nome: texto,
  nivel: z.enum(NIVEIS_EDITAL),
  /** Como está no quadro: "02 + CR", "CR". */
  vagas: texto,
  /** Salário inicial, como no edital ("R$ 3.500,00"). */
  salario: texto,
  carga: z.string().optional(),
  taxa: z.string().optional(),
  requisitos: z.array(texto),
  /** Fases além da objetiva comum (títulos, prática, redação) e a nota para passar. */
  fases: z.array(FaseEditalSchema).default([]),
  notaMinima: z.string().optional(),
  /** Matérias da prova deste cargo; sem elas, valem as do nível em `provas`. */
  materias: z.array(MateriaEditalSchema).optional(),
});

export const EditalPublicoSchema = z.object({
  orgao: texto,
  /** "Concurso Público nº 01/2026". */
  numero: texto,
  banca: texto,
  publicacao: dia.optional(),
  regime: z.string().optional(),
  validade: z.string().optional(),
  /** Documentos oficiais: edital, anexos e página da banca. */
  links: z.array(link).min(1),
  cronograma: z.array(
    z.object({
      inicio: dia,
      fim: dia.optional(),
      texto: texto,
      provavel: z.boolean().optional(),
    }),
  ),
  /** D95: recado importante no alto da página do concurso (prova suspensa, por exemplo). */
  aviso: z.object({ titulo: texto, texto: texto }).optional(),
  /** Prazo das inscrições (para o cartão da vitrine). */
  inscricoes: z.object({ inicio: dia, fim: dia }).optional(),
  cargos: z.array(CargoEditalSchema).min(1),
  provas: z.array(
    z.object({ nivel: z.enum(NIVEIS_EDITAL), materias: z.array(MateriaEditalSchema).min(1) }),
  ),
  notaMinima: z.string().optional(),
  retificacoes: z.array(
    z.object({ data: dia, titulo: texto, resumo: texto, url: z.string().url().optional() }),
  ),
});

export type EditalPublico = z.infer<typeof EditalPublicoSchema>;
export type CargoEdital = z.infer<typeof CargoEditalSchema>;
export type MateriaEdital = z.infer<typeof MateriaEditalSchema>;
export type FaseEdital = z.infer<typeof FaseEditalSchema>;

/** Arquivo (edital, anexo, retificação) ou página de prefeitura: não é onde se faz a inscrição. */
const RE_ARQUIVO = /\.pdf(\?|$)|[?&]download=|\/download\/?$|\/edital-n-[^/]*$/i;
const RE_SITE_ORGAO = /\b(site|portal) d[ao] (prefeitura|c[âa]mara)\b/i;

/**
 * D94: onde o candidato faz a inscrição oficial (a página do concurso na banca), tirado dos links do
 * edital. Mais de um quando cada edital tem a sua página; sem página da banca, a do órgão.
 */
export function linksDeInscricao(e: Pick<EditalPublico, 'links'>): EditalPublico['links'] {
  const paginas = e.links.filter((l) => !RE_ARQUIVO.test(l.url));
  const daBanca = paginas.filter((l) => !RE_SITE_ORGAO.test(l.titulo));
  return daBanca.length ? daBanca : paginas;
}

/**
 * D77: o concurso está à venda agora? Só `vendendo` e até o fim do dia da prova (São Paulo).
 * Sem data de prova, vale a situação.
 */
export function vendaAberta(
  c: { venda: VendaConcurso; dataProva: string | null },
  agora: Date,
): boolean {
  return c.venda === 'vendendo' && (!c.dataProva || diaSP(agora) <= c.dataProva);
}

/** Situação de venda que o aluno vê: `vendendo` com a prova já feita vira encerrada. */
export function vendaEfetiva(
  c: { venda: VendaConcurso; dataProva: string | null },
  agora: Date,
): VendaConcurso {
  return c.venda === 'vendendo' && !vendaAberta(c, agora) ? 'vendas_encerradas' : c.venda;
}

/** Maior salário do edital, em centavos (0 se nenhum se lê). Para o resumo da página. */
export function maiorSalario(
  e: Pick<EditalPublico, 'cargos'>,
): { texto: string; centavos: number } | null {
  let melhor: { texto: string; centavos: number } | null = null;
  for (const c of e.cargos) {
    const m = /(\d{1,3}(?:\.\d{3})*),(\d{2})/.exec(c.salario);
    if (!m) continue;
    const centavos = Number(m[1]!.replace(/\./g, '')) * 100 + Number(m[2]);
    if (!melhor || centavos > melhor.centavos) melhor = { texto: c.salario, centavos };
  }
  return melhor;
}

/** Total de vagas imediatas (o número no começo de "02 + CR"); CR não conta. */
export function totalDeVagas(e: Pick<EditalPublico, 'cargos'>): number {
  return e.cargos.reduce((s, c) => s + Number(/^\s*(\d+)/.exec(c.vagas)?.[1] ?? 0), 0);
}
