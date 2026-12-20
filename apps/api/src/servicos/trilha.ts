/**
 * Trilha do aluno (PRD 5.7 e 7.1): unidades comuns + específicas da área, intercaladas na
 * proporção da prova, com o estado de cada lição.
 */
import { and, asc, eq, gte, inArray, isNull, lt, or, sql } from 'drizzle-orm';
import { schema } from '@fuse/db';
import {
  alternarListas,
  areasDaTrilha,
  diaSP,
  estadoDaTrilha,
  focarSecoes,
  inicioDoDiaSP,
  intercalarSecoes,
  licoesAteOBau,
  somarDias,
  textoFaltamParaBau,
  type NoDaTrilha,
} from '@fuse/shared';
import type { TrilhaResposta, UnidadeTrilha } from '@fuse/shared/api';
import { pacoteDoConcurso, primeiroOsDoEdital, temasDoEditalNo } from '@fuse/shared/editais';
import type { Usuario } from '../contexto.js';
import { agrupar, type Db } from '../util.js';
import { assuntosForaDoAluno, focoDoAluno, type Foco } from './foco.js';
import { concursoDoUsuario, modoEdital, type Concurso } from './usuario.js';

const { unidades, secoes, licoes, disciplinas, progressoLicoes, assuntos, tentativas, questoes, revisoes, cargos } =
  schema;

export type Unidade = typeof schema.unidades.$inferSelect;
export type Secao = typeof schema.secoes.$inferSelect;
export type Licao = typeof schema.licoes.$inferSelect;
export type Disciplina = typeof schema.disciplinas.$inferSelect;

export interface EstruturaTrilha {
  concurso: Concurso;
  edital: boolean;
  /** D46: foco no cargo (null = a área inteira). As lições da área do cargo usam as provas dele. */
  foco: Foco | null;
  /** Unidades na ordem do aluno, com todas as seções (inclusive fora do edital). */
  unidades: UnidadeDaTrilha[];
  /**
   * A ordem de estudo: trechos seguidos de seções da mesma unidade. As comuns alternam seção a
   * seção (Português, Matemática, Gerais…), então uma unidade aparece em vários trechos.
   */
  trechos: UnidadeDaTrilha[];
}

type UnidadeDaTrilha = { unidade: Unidade; disciplina: Disciplina; secoes: { secao: Secao; licoes: Licao[] }[] };

type AlunoTrilha = Pick<Usuario, 'concursoId' | 'area'> & Partial<Pick<Usuario, 'areasExtras' | 'cargoId' | 'acesso'>>;

/** `semFoco`: a trilha da área inteira, como antes da D46 e da D52 (aceita pacote offline antigo). */
export interface OpcoesTrilha {
  semFoco?: boolean;
}

/**
 * Unidades visíveis ao aluno (comuns + da área do cargo + das áreas extras, D36/D45),
 * na ordem intercalada. D46: na unidade específica da área do cargo, só os temas do foco.
 */
export async function estruturaDaTrilha(
  db: Db,
  u: AlunoTrilha,
  opcoes: OpcoesTrilha = {},
): Promise<EstruturaTrilha | null> {
  const concurso = await concursoDoUsuario(db, u);
  if (!concurso) return null;
  const edital = modoEdital(concurso);
  const areas = areasDaTrilha(u.area, u.areasExtras ?? []);
  // O foco é uma melhoria: se ele falhar, a trilha sai com a área inteira, como antes da D46.
  const foco = opcoes.semFoco ? null : await focoDoAluno(db, u, concurso).catch(() => null);
  // D52: lei de outra cidade e autoral de outro cargo saem (semFoco = a trilha de antes, inteira).
  const fora = opcoes.semFoco ? new Set<string>() : await assuntosForaDoAluno(db, concurso.id, u.cargoId);
  const semProva = opcoes.semFoco ? new Set<string>() : await materiasForaDaProva(db, concurso, u.cargoId);
  const todasUnidades = await db
    .select({ unidade: unidades, disciplina: disciplinas })
    .from(unidades)
    .innerJoin(disciplinas, eq(disciplinas.id, unidades.disciplinaId))
    .where(
      and(
        eq(unidades.concursoId, concurso.id),
        areas.length ? or(isNull(unidades.area), inArray(unidades.area, areas)) : isNull(unidades.area),
      ),
    )
    .orderBy(asc(unidades.ordem), asc(unidades.criadoEm));
  // D86: a prova sem específicos tira só a unidade da área do cargo (a área extra o aluno escolheu).
  const us = todasUnidades.filter(
    (x) => !semProva.has(x.disciplina.slug) || (x.unidade.area !== null && x.unidade.area !== u.area),
  );
  const idsU = us.map((x) => x.unidade.id);
  const ss = idsU.length
    ? await db.select().from(secoes).where(inArray(secoes.unidadeId, idsU)).orderBy(asc(secoes.ordem))
    : [];
  const idsS = ss.map((s) => s.id);
  const ls = idsS.length
    ? await db.select().from(licoes).where(inArray(licoes.secaoId, idsS)).orderBy(asc(licoes.ordem))
    : [];
  const licoesPorSecao = agrupar(ls, (l) => l.secaoId);
  // D54: os temas que o edital pede do cargo vêm primeiro (comuns e área do cargo; extras como antes).
  const temas = opcoes.semFoco ? null : await temasDoEditalDoAluno(db, concurso, u.cargoId);
  const slugDoAssunto = temas
    ? await slugsDosAssuntos(db, ss.map((s) => s.assuntoId))
    : new Map<string, string>();
  const secoesPorUnidade = agrupar(ss, (s) => s.unidadeId);
  const secoesCom = new Map<string, { secao: Secao; licoes: Licao[] }[]>();
  for (const x of us) {
    const todas = (secoesPorUnidade.get(x.unidade.id) ?? []).map((secao) => ({
      secao,
      licoes: licoesPorSecao.get(secao.id) ?? [],
    }));
    // D46: na área do cargo, só os temas do foco; o desafio vai para a última seção que ficou.
    const assuntosDoFoco = foco && x.unidade.area === foco.area ? foco.assuntos : null;
    const doCargo = temas && (x.unidade.area === null || x.unidade.area === u.area);
    const lista = doCargo ? new Set(temas[x.disciplina.slug]) : null;
    const doEdital = (s: Secao) => lista !== null && lista.has(slugDoAssunto.get(s.assuntoId) ?? '');
    // O foco já inclui os temas que o edital pede (D64).
    const secoesDaUnidade = focarSecoes(
      lista ? primeiroOsDoEdital(todas, (t) => doEdital(t.secao)) : todas,
      (s) =>
        !fora.has(s.assuntoId) &&
        (!assuntosDoFoco || assuntosDoFoco.has(s.assuntoId)),
    );
    // Unidade que ficou sem nenhum tema sai da trilha (a que não perdeu nada fica como antes).
    const filtrada = assuntosDoFoco !== null || secoesDaUnidade.length < todas.length;
    if (!filtrada || secoesDaUnidade.length > 0) secoesCom.set(x.unidade.id, secoesDaUnidade);
  }
  const visiveis = us.filter((x) => secoesCom.has(x.unidade.id));

  // Intercala por seção (3 comuns : 5 específicas). D65: as comuns alternam uma seção de cada
  // unidade (Português, Matemática, Gerais…); com áreas extras (D36), as específicas também.
  const secoesDe = (x: (typeof us)[number]) => secoesCom.get(x.unidade.id)!.map(() => x.unidade.id);
  const alternadas = (lista: typeof us) => alternarListas(lista.map(secoesDe));
  const especificas = alternarListas(
    areas.map((a) => visiveis.filter((x) => x.unidade.area === a).flatMap(secoesDe)),
  );
  const porId = new Map(visiveis.map((x) => [x.unidade.id, { ...x, secoes: secoesCom.get(x.unidade.id)! }]));
  const ordem = intercalarSecoes(alternadas(visiveis.filter((x) => x.unidade.area === null)), especificas);
  const trechos: UnidadeDaTrilha[] = [];
  const usadas = new Map<string, number>();
  for (const uid of ordem) {
    const x = porId.get(uid)!;
    const i = usadas.get(uid) ?? 0;
    usadas.set(uid, i + 1);
    const ultimo = trechos.at(-1);
    if (ultimo?.unidade.id === uid) ultimo.secoes.push(x.secoes[i]!);
    else trechos.push({ unidade: x.unidade, disciplina: x.disciplina, secoes: [x.secoes[i]!] });
  }
  // Unidade sem seção nenhuma (só acontece sem foco) entra no fim, como antes.
  for (const x of visiveis) if (!usadas.has(x.unidade.id)) trechos.push(porId.get(x.unidade.id)!);
  const ordemUnidades = [...new Set(trechos.map((t) => t.unidade.id))];
  return { concurso, edital, foco, unidades: ordemUnidades.map((id) => porId.get(id)!), trechos };
}

/** D75/D86: matérias com zero questão na prova do cargo do edital (Belmonte não cobra Matemática). */
async function materiasForaDaProva(db: Db, concurso: Concurso, cargoId: string | null | undefined) {
  if (!cargoId || !modoEdital(concurso)) return new Set<string>();
  const [c] = await db
    .select({ distribuicao: cargos.distribuicao, generico: cargos.generico })
    .from(cargos)
    .where(eq(cargos.id, cargoId));
  if (!c || c.generico) return new Set<string>();
  return new Set<string>(
    (['portugues', 'matematica', 'gerais', 'especificos'] as const).filter((d) => c.distribuicao[d] === 0),
  );
}

/** D54: os temas do edital do cargo do aluno (null = sem pacote, cargo genérico ou sem cargo). */
async function temasDoEditalDoAluno(db: Db, concurso: Concurso, cargoId: string | null | undefined) {
  const pacote = pacoteDoConcurso(concurso.slug);
  if (!pacote || !cargoId) return null;
  const [c] = await db.select({ nome: cargos.nome }).from(cargos).where(eq(cargos.id, cargoId));
  return temasDoEditalNo(pacote, c?.nome);
}

async function slugsDosAssuntos(db: Db, ids: string[]): Promise<Map<string, string>> {
  if (ids.length === 0) return new Map();
  const rs = await db
    .select({ id: assuntos.id, slug: assuntos.slug })
    .from(assuntos)
    .where(inArray(assuntos.id, [...new Set(ids)]));
  return new Map(rs.map((r) => [r.id, r.slug]));
}

/** No modo edital, seções "Fora do edital" saem da trilha (continuam no Guia). */
export function secaoNaTrilha(e: Pick<EstruturaTrilha, 'edital'>, s: Secao): boolean {
  return !(e.edital && s.noEdital === false);
}

export interface TrilhaCalculada {
  estrutura: EstruturaTrilha;
  nos: Map<string, NoDaTrilha & { licao: Licao; secao: Secao; unidade: Unidade }>;
  ordem: string[];
  progresso: Map<string, { vezes: number; melhorPrecisao: number | null; concluidaEm: Date | null }>;
}

export async function calcularTrilha(
  db: Db,
  u: AlunoTrilha & Pick<Usuario, 'id'>,
  opcoes: OpcoesTrilha = {},
): Promise<TrilhaCalculada | null> {
  const estrutura = await estruturaDaTrilha(db, u, opcoes);
  if (!estrutura) return null;
  const lista: { licao: Licao; secao: Secao; unidade: Unidade }[] = [];
  for (const x of estrutura.trechos) {
    for (const s of x.secoes) {
      if (!secaoNaTrilha(estrutura, s.secao)) continue;
      for (const l of s.licoes) lista.push({ licao: l, secao: s.secao, unidade: x.unidade });
    }
  }
  const prog = await db
    .select()
    .from(progressoLicoes)
    .where(eq(progressoLicoes.usuarioId, u.id));
  const progresso = new Map(prog.map((p) => [p.licaoId, p]));
  const nos = estadoDaTrilha(
    lista.map((x) => ({ id: x.licao.id, tipo: x.licao.tipo })),
    Object.fromEntries(prog.map((p) => [p.licaoId, { vezes: p.vezes, concluidaEm: p.concluidaEm }])),
    u.acesso === true, // quem pagou pode treinar fora da ordem; a amostra grátis segue a ordem
  );
  const mapa = new Map(nos.map((n, i) => [n.id, { ...n, ...lista[i]! }]));
  return { estrutura, nos: mapa, ordem: nos.map((n) => n.id), progresso };
}

export function tituloDaLicao(l: Licao, s: Secao): string {
  if (l.titulo) return l.titulo;
  if (l.tipo === 'bau') return 'Baú';
  if (l.tipo === 'desafio') return 'Desafio da unidade';
  return `${s.titulo} · Lição ${l.ordem}`;
}

/** Frase contextual da Capi. */
async function fraseDaCapi(db: Db, u: Pick<Usuario, 'id'>, agora: Date, ateBau: number | null, fim: boolean): Promise<string> {
  const ontem = somarDias(diaSP(agora), -1);
  const erros = await db
    .select({ assunto: assuntos.nome, n: sql<number>`count(*)::int` })
    .from(tentativas)
    .innerJoin(questoes, eq(questoes.id, tentativas.questaoId))
    .innerJoin(assuntos, eq(assuntos.id, questoes.assuntoId))
    .innerJoin(
      revisoes,
      and(eq(revisoes.usuarioId, tentativas.usuarioId), eq(revisoes.questaoId, tentativas.questaoId), eq(revisoes.status, 'ativa')),
    )
    .where(
      and(
        eq(tentativas.usuarioId, u.id),
        eq(tentativas.acertou, false),
        gte(tentativas.respondidaEm, inicioDoDiaSP(ontem)),
        lt(tentativas.respondidaEm, inicioDoDiaSP(diaSP(agora))),
      ),
    )
    .groupBy(assuntos.nome)
    .orderBy(sql`count(*) desc`)
    .limit(1);
  const e = erros[0];
  if (e && Number(e.n) >= 2) return `Você errou ${e.n} de ${e.assunto.toLowerCase()} ontem. Bora revisar?`;
  if (fim) return 'Você completou a trilha! Que tal um simulado?';
  if (ateBau !== null && ateBau > 0) return textoFaltamParaBau(ateBau);
  if (ateBau === 0) return 'O baú está liberado! Toque para abrir.';
  return 'Bora para a próxima lição?';
}

export async function montarTrilhaResposta(db: Db, u: Usuario, agora: Date): Promise<TrilhaResposta> {
  const t = await calcularTrilha(db, u);
  if (!t) {
    return { area: u.area, unidades: [], atual: null, fraseCapi: 'Bora para a próxima lição?', licoesAteBau: null, versaoConteudo: 1 };
  }
  const nos = t.ordem.map((id) => t.nos.get(id)!);
  let atual: TrilhaResposta['atual'] = null;
  const resp: UnidadeTrilha[] = [];
  const numeroDa = new Map(t.estrutura.unidades.map((x, i) => [x.unidade.id, i + 1]));
  const desafioDa = new Map(
    t.estrutura.unidades.map((x) => [x.unidade.id, x.secoes.flatMap((s) => s.licoes).find((l) => l.tipo === 'desafio')]),
  );
  // Um item por trecho: a mesma unidade pode voltar mais adiante (D65), com o mesmo id e número.
  t.estrutura.trechos.forEach((x) => {
    const secoesVisiveis = x.secoes.filter((s) => secaoNaTrilha(t.estrutura, s.secao));
    const desafio = desafioDa.get(x.unidade.id);
    resp.push({
      id: x.unidade.id,
      numero: numeroDa.get(x.unidade.id)!,
      ordem: x.unidade.ordem,
      titulo: x.unidade.titulo,
      area: x.unidade.area,
      disciplina: { id: x.disciplina.id, slug: x.disciplina.slug, nome: x.disciplina.nome, cor: x.disciplina.cor },
      coroada: Boolean(desafio && (t.progresso.get(desafio.id)?.melhorPrecisao ?? 0) >= 70),
      secoes: secoesVisiveis.map((s) => ({
        id: s.secao.id,
        ordem: s.secao.ordem,
        titulo: s.secao.titulo,
        assuntoId: s.secao.assuntoId,
        noEdital: t.estrutura.edital ? s.secao.noEdital : null,
        licoes: s.licoes.map((l) => {
          const n = t.nos.get(l.id)!;
          if (n.estado === 'atual' && !atual) atual = { unidadeId: x.unidade.id, secaoId: s.secao.id, licaoId: l.id };
          const p = t.progresso.get(l.id);
          return {
            id: l.id,
            ordem: l.ordem,
            tipo: l.tipo,
            tamanho: l.tamanho,
            titulo: tituloDaLicao(l, s.secao),
            estado: n.estado,
            vezes: n.vezes,
            anel: n.anel,
            podeAbrir: n.podeAbrir,
            melhorPrecisao: p?.melhorPrecisao ?? null,
          };
        }),
      })),
    });
  });
  const ateBau = licoesAteOBau(nos);
  return {
    area: u.area,
    unidades: resp,
    atual,
    fraseCapi: await fraseDaCapi(db, u, agora, ateBau, nos.length > 0 && !atual),
    licoesAteBau: ateBau,
    versaoConteudo: t.estrutura.concurso.versaoConteudo,
  };
}
