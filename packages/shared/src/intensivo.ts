/**
 * Intensivão (plano I1): regras puras da reta final. Nada fixo de concurso: tudo por parâmetro.
 * O servidor decide a fase, a meta e o plano; o cliente só exibe.
 */
import { diferencaDias, diaSP, type Dia } from './datas.js';

export const JANELA_INTENSIVO = 30;
export const META_MINIMA = 30;
export const META_MAXIMA = 80;
export const QUESTOES_ESPECIFICOS = 15;
export const QUESTOES_ERROS = 10;
export const QUESTOES_RELAMPAGO = 10;
export const QUESTOES_BASE_PADRAO = 30;

export type FaseIntensivo = 'fora' | 'normal' | 'leve' | 'vespera' | 'prova';
export type TipoBlocoIntensivo = 'especificos' | 'base' | 'erros' | 'relampago' | 'simulado';

/** Dias de São Paulo entre hoje e a prova (negativo depois da prova). */
export function diasParaProva(agora: Date, dataProva: Dia): number {
  return diferencaDias(dataProva, diaSP(agora));
}

export function faseIntensivo(dias: number, janela = JANELA_INTENSIVO): FaseIntensivo {
  if (dias < 0 || dias > janela) return 'fora';
  if (dias === 0) return 'prova';
  if (dias === 1) return 'vespera';
  if (dias <= 4) return 'leve';
  return 'normal';
}

/** Meta diária de questões prioritárias, recalculada a cada dia (sem dívida), entre 30 e 80. */
export function metaDoDia(prioritariasRestantes: number, dias: number): number {
  const bruta = Math.ceil(Math.max(0, prioritariasRestantes) / Math.max(1, dias));
  return Math.min(META_MAXIMA, Math.max(META_MINIMA, bruta));
}

export interface DistribuicaoBase {
  portugues: number;
  matematica: number;
  gerais: number;
}

export interface BlocoPlano {
  tipo: TipoBlocoIntensivo;
  questoes: number;
  /** Temas escolhidos (só nos específicos). */
  temas?: string[];
  /** Questões por disciplina (só na base). */
  porDisciplina?: DistribuicaoBase;
}

export interface EntradaPlanoDoDia {
  /** Dias até a prova. */
  dias: number;
  distribuicao: DistribuicaoBase;
  /** Taxa de acerto de 0 a 1 por tema; tema sem registro conta como 0. */
  desempenhoPorTema: Record<string, number>;
  /** Peso de incidência do tema na banca; desempata os mais fracos. */
  incidenciaPorTema: Record<string, number>;
  /** 0 = domingo (convenção de diaDaSemana). */
  diaDaSemana: number;
  janela?: number;
  /** Total do bloco base (padrão 30). */
  questoesBase?: number;
}

export interface PlanoDoDia {
  fase: FaseIntensivo;
  blocos: BlocoPlano[];
  /** Véspera: só checklist, sem questões. */
  checklist: boolean;
}

/** Reparte `total` na proporção dos pesos (maior resto). */
function repartir(total: number, d: DistribuicaoBase): DistribuicaoBase {
  const chaves = ['portugues', 'matematica', 'gerais'] as const;
  const soma = chaves.reduce((s, k) => s + d[k], 0);
  const out = { portugues: 0, matematica: 0, gerais: 0 };
  if (soma <= 0) return out;
  const restos = chaves.map((k) => {
    const exato = (total * d[k]) / soma;
    out[k] = Math.floor(exato);
    return { k, resto: exato - out[k] };
  });
  restos.sort((a, b) => b.resto - a.resto);
  let faltam = total - chaves.reduce((s, k) => s + out[k], 0);
  for (const r of restos) {
    if (faltam-- <= 0) break;
    out[r.k]++;
  }
  return out;
}

export function planoDoDia(e: EntradaPlanoDoDia): PlanoDoDia {
  const fase = faseIntensivo(e.dias, e.janela);
  if (fase === 'fora' || fase === 'prova') return { fase, blocos: [], checklist: false };
  if (fase === 'vespera') return { fase, blocos: [], checklist: true };
  const erros: BlocoPlano = { tipo: 'erros', questoes: QUESTOES_ERROS };
  const relampago: BlocoPlano = { tipo: 'relampago', questoes: QUESTOES_RELAMPAGO };
  if (fase === 'leve') return { fase, blocos: [relampago, erros], checklist: false };
  if (e.diaDaSemana === 0) {
    return { fase, blocos: [{ tipo: 'simulado', questoes: 0 }, erros], checklist: false };
  }
  const temas = Object.keys({ ...e.desempenhoPorTema, ...e.incidenciaPorTema })
    .sort(
      (a, b) =>
        (e.desempenhoPorTema[a] ?? 0) - (e.desempenhoPorTema[b] ?? 0) ||
        (e.incidenciaPorTema[b] ?? 0) - (e.incidenciaPorTema[a] ?? 0) ||
        a.localeCompare(b),
    )
    .slice(0, QUESTOES_ESPECIFICOS);
  const base = e.questoesBase ?? QUESTOES_BASE_PADRAO;
  return {
    fase,
    blocos: [
      { tipo: 'especificos', questoes: QUESTOES_ESPECIFICOS, temas },
      { tipo: 'base', questoes: base, porDisciplina: repartir(base, e.distribuicao) },
      erros,
      relampago,
    ],
    checklist: false,
  };
}
