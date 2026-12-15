/**
 * Intensivão (plano I3): o plano do dia e as sessões `intensivo` da reta final.
 *
 * Tudo vem do concurso e do cargo do aluno: a janela (`intensivoDoConcurso`), a distribuição da prova
 * (o cargo do edital) e o foco (D46, D64). A sessão `intensivo` segue as regras do reforço (D29): XP
 * só por acerto, sem gemas nem vidas, erros na revisão, conta para a ofensiva e não mexe na trilha.
 */
import { and, asc, count, eq, gte, inArray, isNotNull, lt, sql } from 'drizzle-orm';
import { schema } from '@fuse/db';
import {
  classificarTema,
  diaDaSemana,
  diaSP,
  diferencaDias,
  embaralhar,
  inicioDoDiaSP,
  JANELA_INTENSIVO,
  metaDoDia,
  planoDoDia,
  QUESTOES_ERROS,
  QUESTOES_RELAMPAGO,
  somarDias,
  sortearNovas,
  type BlocoPlano,
  type DistribuicaoBase,
  type FaseIntensivo,
  type Rng,
  type TipoBlocoIntensivo,
} from '@fuse/shared';
import { pacoteDoConcurso } from '@fuse/shared/editais';
import type { DicaLicao, IniciarSessaoResposta, IntensivoHojeResposta } from '@fuse/shared/api';
import type { Deps, Usuario } from '../contexto.js';
import { falha } from '../http/erros.js';
import { contar, type Db } from '../util.js';
import { estatisticasPorTema, temasDaTrilha } from './desempenho.js';
import { candidatasDoAssunto, respostaInicio, type SessaoEstudo } from './estudo.js';
import { focoNaArea, questaoForaDoFoco, revisaoNoFoco } from './foco.js';
import { intensivoDoConcurso } from './concursos.js';
import { questaoVisivel } from './questoes.js';
import { concursoDoUsuario } from './usuario.js';

const { assuntos, cargos, disciplinas, intensivoDias, questoes, revisoes, sessoesEstudo, simulados, tentativas } =
  schema;

const NAO_COMECOU = 'O Intensivão ainda não começou.';
const COMUNS = ['portugues', 'matematica', 'gerais'] as const;

const CHECKLIST_VESPERA = [
  'Documento oficial com foto',
  'Caneta azul ou preta',
  'Conferir o local da prova no edital de ensalamento',
  'Chegar cedo, antes de os portões fecharem',
];

interface Tema {
  assuntoId: string;
  nome: string;
  slug: string;
  disciplina: string;
  area: string | null;
  tentativas: number;
  acertos: number;
  valor: number | null;
  dica: DicaLicao | null;
}

/** Tudo o que o plano de hoje precisa. Fora da janela (ou desligado): null. */
async function contextoDoDia(db: Db, u: Usuario, agora: Date) {
  const concurso = await concursoDoUsuario(db, u);
  if (!concurso?.dataProva) return null;
  const info = intensivoDoConcurso(concurso, agora);
  if (!info.ativo || info.diasParaProva === null) return null;
  const inicio = concurso.intensivoInicio ?? somarDias(concurso.dataProva, -JANELA_INTENSIVO);
  const janela = diferencaDias(concurso.dataProva, inicio);
  const hoje = diaSP(agora);

  const [{ temas: areas, foco }, stats] = await Promise.all([temasDaTrilha(db, u), estatisticasPorTema(db, u.id)]);
  const ids = [...areas.keys()];
  const linhas = ids.length
    ? await db
        .select({ id: assuntos.id, nome: assuntos.nome, slug: disciplinas.slug, disciplina: disciplinas.nome, dicaTitulo: assuntos.dicaTitulo, dicaTexto: assuntos.dicaTexto, dicaExemplo: assuntos.dicaExemplo })
        .from(assuntos)
        .innerJoin(disciplinas, eq(disciplinas.id, assuntos.disciplinaId))
        .where(inArray(assuntos.id, ids))
    : [];
  const porId = new Map(linhas.map((l) => [l.id, l]));
  // Na ordem da trilha.
  const temas: Tema[] = ids.flatMap((id) => {
    const l = porId.get(id);
    if (!l) return [];
    const d = stats.get(id)?.dominio ?? { valor: null, tentativas: 0, acertos: 0 };
    const texto = l.dicaTexto?.trim();
    return [
      {
        assuntoId: id,
        nome: l.nome,
        slug: l.slug,
        disciplina: l.disciplina,
        area: areas.get(id) ?? null,
        tentativas: d.tentativas,
        acertos: d.acertos,
        valor: d.valor,
        dica: texto ? { titulo: l.dicaTitulo?.trim() || l.nome, texto, exemplo: l.dicaExemplo?.trim() || null } : null,
      },
    ];
  });

  // Questões visíveis por tema (com o foco do cargo): as que vêm de prova (incidência) e as que o aluno não viu.
  const areasDoAluno = [...new Set([...areas.values()].filter((a): a is string => Boolean(a)))];
  const daArea = areasDoAluno.length
    ? sql`(${disciplinas.slug} <> 'especificos' or ${questoes.areas} && ${sql.raw(`'{${areasDoAluno.join(',')}}'`)}::text[])`
    : sql`${disciplinas.slug} <> 'especificos'`;
  const contagens = ids.length
    ? await db
        .select({
          assuntoId: questoes.assuntoId,
          slug: disciplinas.slug,
          total: count(),
          deProva: sql<number>`count(*) filter (where ${questoes.provaOrigemId} is not null)`,
          novas: sql<number>`count(*) filter (where not exists (select 1 from ${tentativas} t where t.usuario_id = ${u.id} and t.questao_id = ${questoes.id}))`,
        })
        .from(questoes)
        .innerJoin(disciplinas, eq(disciplinas.id, questoes.disciplinaId))
        .where(
          and(
            inArray(questoes.assuntoId, ids),
            questaoVisivel({ usuarioId: u.id }),
            daArea,
            foco ? sql`not (${questaoForaDoFoco(foco, u.areasExtras)})` : undefined,
          ),
        )
        .groupBy(questoes.assuntoId, disciplinas.slug)
    : [];
  const contagem = new Map(contagens.map((c) => [c.assuntoId, c]));

  // Distribuição da prova: a do cargo do edital; sem pacote, a proporção das questões comuns da trilha.
  let distribuicao: DistribuicaoBase = { portugues: 0, matematica: 0, gerais: 0 };
  const [cargo] = u.cargoId ? await db.select().from(cargos).where(eq(cargos.id, u.cargoId)) : [];
  if (pacoteDoConcurso(concurso.slug) && cargo) {
    distribuicao = { portugues: cargo.distribuicao.portugues, matematica: cargo.distribuicao.matematica, gerais: cargo.distribuicao.gerais };
  } else {
    for (const c of contagens) if (c.slug !== 'especificos') distribuicao[c.slug as (typeof COMUNS)[number]] += contar(c.total);
  }

  const especificos = temas.filter((t) => t.slug === 'especificos' && contar(contagem.get(t.assuntoId)?.total) > 0);
  const plano = planoDoDia({
    dias: info.diasParaProva,
    janela,
    distribuicao,
    desempenhoPorTema: Object.fromEntries(especificos.map((t) => [t.assuntoId, t.tentativas ? t.acertos / t.tentativas : 0])),
    incidenciaPorTema: Object.fromEntries(especificos.map((t) => [t.assuntoId, contar(contagem.get(t.assuntoId)?.deProva)])),
    diaDaSemana: diaDaSemana(hoje),
  });

  // Erros: as revisões ativas no foco (D64), as vencidas primeiro.
  const ativas = await db
    .select({ questaoId: revisoes.questaoId, assuntoId: questoes.assuntoId, venceEm: revisoes.venceEm })
    .from(revisoes)
    .innerJoin(questoes, eq(questoes.id, revisoes.questaoId))
    .innerJoin(disciplinas, eq(disciplinas.id, questoes.disciplinaId))
    .where(
      and(
        eq(revisoes.usuarioId, u.id),
        eq(revisoes.status, 'ativa'),
        questaoVisivel({ usuarioId: u.id }),
        await revisaoNoFoco(db, u.id),
      ),
    )
    .orderBy(asc(revisoes.venceEm), asc(revisoes.questaoId));
  const vencidas = ativas.filter((a) => a.venceEm <= agora).length;
  const temasErrados = [...new Set(ativas.map((a) => a.assuntoId))].filter((id) => areas.has(id));
  // Sem tema errado, o relâmpago lê os específicos mais fracos (desempate: o que mais cai).
  const maisFracos = especificos
    .map((t) => ({ id: t.assuntoId, taxa: t.tentativas ? t.acertos / t.tentativas : 0, cai: contar(contagem.get(t.assuntoId)?.deProva) }))
    .sort((x, y) => x.taxa - y.taxa || y.cai - x.cai)
    .map((t) => t.id);
  const relampago = (temasErrados.length ? temasErrados : maisFracos).slice(0, QUESTOES_RELAMPAGO);

  const prioritarias =
    vencidas +
    temas
      .filter((t) => classificarTema(t) !== 'forte')
      .reduce((s, t) => s + contar(contagem.get(t.assuntoId)?.novas), 0);

  // Bloco sem nada para fazer (sem tema, sem erro) sai do dia.
  const blocos = plano.blocos
    .map((b): BlocoPlano => {
      if (b.tipo === 'erros') return { ...b, questoes: Math.min(QUESTOES_ERROS, ativas.length) };
      if (b.tipo === 'relampago') return { ...b, questoes: relampago.length };
      if (b.tipo === 'simulado') return { ...b, questoes: 1 };
      return b;
    })
    .filter((b) => b.questoes > 0 && (b.tipo !== 'especificos' || (b.temas?.length ?? 0) > 0));

  return { concurso, info, inicio, janela, hoje, plano, blocos, temas, foco, contagem, ativas, relampago, prioritarias };
}

type ContextoDia = NonNullable<Awaited<ReturnType<typeof contextoDoDia>>>;

/** Questões já respondidas hoje por bloco, blocos marcados e o simulado entregue hoje. */
async function feitoHoje(db: Db, usuarioId: string, dia: string) {
  const ini = inicioDoDiaSP(dia);
  const fim = inicioDoDiaSP(somarDias(dia, 1));
  const [respondidas, [registro], [sim]] = await Promise.all([
    db
      .select({ bloco: sessoesEstudo.blocoIntensivo, n: count() })
      .from(tentativas)
      .innerJoin(sessoesEstudo, eq(sessoesEstudo.id, tentativas.sessaoEstudoId))
      .where(
        and(
          eq(tentativas.usuarioId, usuarioId),
          eq(sessoesEstudo.tipo, 'intensivo'),
          gte(tentativas.respondidaEm, ini),
          lt(tentativas.respondidaEm, fim),
        ),
      )
      .groupBy(sessoesEstudo.blocoIntensivo),
    db.select().from(intensivoDias).where(and(eq(intensivoDias.usuarioId, usuarioId), eq(intensivoDias.dia, dia))),
    db
      .select({ n: count() })
      .from(simulados)
      .where(and(eq(simulados.usuarioId, usuarioId), gte(simulados.entregueEm, ini), lt(simulados.entregueEm, fim))),
  ]);
  return {
    respondidas: new Map(respondidas.map((r) => [r.bloco, contar(r.n)])),
    marcados: new Set(registro?.blocosFeitos ?? []),
    fechado: Boolean(registro?.fechadoEm),
    simulado: contar(sim?.n) > 0,
  };
}

function blocosComFeito(ctx: ContextoDia, f: Awaited<ReturnType<typeof feitoHoje>>) {
  return ctx.blocos.map((b) => {
    const total = b.questoes;
    let feito: number;
    if (b.tipo === 'simulado') feito = f.simulado ? 1 : 0;
    else if (f.marcados.has(b.tipo)) feito = total;
    // Só a conclusão da sessão marca o bloco: até lá ele continua aberto.
    else feito = Math.min(f.respondidas.get(b.tipo) ?? 0, total - 1);
    return { tipo: b.tipo, feito, total };
  });
}

/** Fecha o dia quando todos os blocos do plano estão feitos (idempotente). */
async function fecharSeCompleto(db: Db, usuarioId: string, ctx: ContextoDia, agora: Date) {
  const f = await feitoHoje(db, usuarioId, ctx.hoje);
  const blocos = blocosComFeito(ctx, f);
  if (f.fechado || blocos.length === 0 || blocos.some((b) => b.feito < b.total)) return f.fechado;
  await db
    .insert(intensivoDias)
    .values({ usuarioId, dia: ctx.hoje, blocosFeitos: [...f.marcados], fechadoEm: agora })
    .onConflictDoUpdate({ target: [intensivoDias.usuarioId, intensivoDias.dia], set: { fechadoEm: agora } });
  return true;
}

function falaDaFase(fase: FaseIntensivo, dias: number, domingo: boolean): string {
  if (fase === 'prova') return 'É hoje! Respire fundo e confie no que você treinou. Boa sorte na prova!';
  if (fase === 'vespera') return 'Amanhã é a prova. Separe tudo hoje, descanse e durma cedo.';
  if (fase === 'leve') return 'Reta final: só revisão relâmpago e erros, sem conteúdo novo.';
  if (domingo) return 'Domingo é dia de simulado completo, com o tempo da prova.';
  return `Faltam ${dias} dias. Um bloco de cada vez: vamos fechar o dia?`;
}

export async function hoje(deps: Deps, u: Usuario, agora: Date): Promise<IntensivoHojeResposta> {
  const { db } = deps;
  const ctx = await contextoDoDia(db, u, agora);
  if (!ctx) throw falha('nao_encontrado', NAO_COMECOU);
  // O simulado entregue (fora daqui) também pode completar o dia.
  await fecharSeCompleto(db, u.id, ctx, agora);
  const f = await feitoHoje(db, u.id, ctx.hoje);
  const fim = somarDias(ctx.inicio, ctx.janela - 1);
  const fechados = await db
    .select({ dia: intensivoDias.dia })
    .from(intensivoDias)
    .where(and(eq(intensivoDias.usuarioId, u.id), gte(intensivoDias.dia, ctx.inicio), sql`${intensivoDias.dia} <= ${fim}`, isNotNull(intensivoDias.fechadoEm)));
  const diasFechados = new Set(fechados.map((d) => d.dia));
  const treinados = ctx.temas.filter((t) => t.tentativas > 0).length;
  const fase = ctx.plano.fase;
  return {
    fase,
    meta: metaDoDia(ctx.prioritarias, ctx.info.diasParaProva!),
    blocos: blocosComFeito(ctx, f),
    mapa: {
      treinados,
      total: ctx.temas.length,
      faltam: ctx.temas.filter((t) => t.tentativas === 0).map((t) => ({ assuntoId: t.assuntoId, nome: t.nome, disciplina: t.disciplina })),
    },
    calendario: Array.from({ length: ctx.janela }, (_, i) => {
      const dia = somarDias(ctx.inicio, i);
      return { dia, fechado: diasFechados.has(dia) };
    }),
    falaCapi: falaDaFase(fase, ctx.info.diasParaProva!, diaDaSemana(ctx.hoje) === 0),
    checklist: ctx.plano.checklist ? CHECKLIST_VESPERA.map((texto) => ({ texto, feito: false })) : [],
  };
}

/** Sorteia `n` questões espalhadas pelos `temas` (na ordem: os primeiros recebem antes). */
async function sortearDosTemas(
  temas: readonly string[],
  n: number,
  candidatas: (assuntoId: string) => Promise<{ id: string; vezesRespondida: number; ultimaRespostaEm: Date | null }[]>,
  rng: Rng,
): Promise<string[]> {
  const escolhidas = new Set<string>();
  const cache = new Map<string, Awaited<ReturnType<typeof candidatas>>>();
  const cota = Math.max(1, Math.ceil(n / Math.max(1, temas.length)));
  for (let progresso = true; progresso && escolhidas.size < n; ) {
    progresso = false;
    for (const t of temas) {
      if (escolhidas.size >= n) break;
      if (!cache.has(t)) cache.set(t, await candidatas(t));
      const livres = cache.get(t)!.filter((c) => !escolhidas.has(c.id));
      for (const id of sortearNovas(livres, Math.min(cota, n - escolhidas.size), rng)) {
        escolhidas.add(id);
        progresso = true;
      }
    }
  }
  return [...escolhidas];
}

function mensagemForaDoPlano(fase: FaseIntensivo, bloco: TipoBlocoIntensivo): string {
  if (fase === 'vespera') return 'Na véspera não tem questão: confira o checklist da prova e descanse.';
  if (fase === 'prova') return 'Hoje é dia de prova: nada para estudar. Boa sorte!';
  if (fase === 'leve') return 'Na reta final, só valem a revisão relâmpago e os erros.';
  if (bloco === 'simulado') return 'O simulado é só no domingo.';
  return 'Esse bloco não faz parte do plano de hoje.';
}

export async function iniciar(
  deps: Deps,
  u: Usuario,
  bloco: TipoBlocoIntensivo,
  agora: Date,
): Promise<IniciarSessaoResposta> {
  const { db, rng } = deps;
  const ctx = await contextoDoDia(db, u, agora);
  if (!ctx) throw falha('nao_encontrado', NAO_COMECOU);
  const b = ctx.blocos.find((x) => x.tipo === bloco);
  if (!b) {
    const doPlano = ctx.plano.blocos.some((x) => x.tipo === bloco);
    throw doPlano
      ? falha('questoes_insuficientes', 'Nada para fazer nesse bloco agora.')
      : falha('conflito', mensagemForaDoPlano(ctx.plano.fase, bloco));
  }
  // O simulado de domingo é o simulado de sempre (aba Simulados), sem sessão nova aqui.
  if (bloco === 'simulado') throw falha('conflito', 'O simulado de domingo fica na aba Simulados: comece por lá.');

  const areaDe = new Map(ctx.temas.map((t) => [t.assuntoId, t.area]));
  const candidatas = (assuntoId: string) => {
    const area = areaDe.get(assuntoId) ?? null;
    return candidatasDoAssunto(db, u.id, assuntoId, area, focoNaArea(ctx.foco, area));
  };
  const fraqueza = (t: Tema) => (t.tentativas ? t.acertos / t.tentativas : 0);
  let ids: string[] = [];
  let revisao = new Set<string>();
  let dica: DicaLicao | null = null;

  if (bloco === 'especificos') {
    ids = await sortearDosTemas(b.temas ?? [], b.questoes, candidatas, rng);
  } else if (bloco === 'base') {
    for (const slug of COMUNS) {
      const n = b.porDisciplina?.[slug] ?? 0;
      if (n <= 0) continue;
      const temas = ctx.temas
        .filter((t) => t.slug === slug && ctx.contagem.has(t.assuntoId))
        .sort((x, y) => fraqueza(x) - fraqueza(y))
        .map((t) => t.assuntoId);
      ids.push(...(await sortearDosTemas(temas, n, candidatas, rng)));
    }
  } else if (bloco === 'erros') {
    ids = ctx.ativas.slice(0, b.questoes).map((a) => a.questaoId);
    revisao = new Set(ids);
  } else {
    // Relâmpago: um cartão por tema errado, com a dica de bolso e a mini-aula (a questão leva as duas).
    // shortcut: o contrato só tem sessão de questões; o cartão sem questão pede um contrato novo.
    for (const assuntoId of ctx.relampago) {
      const cands = (await candidatas(assuntoId)).filter((c) => !ids.includes(c.id));
      if (cands.length === 0) continue;
      const comDica = new Set(
        (
          await db
            .select({ id: questoes.id })
            .from(questoes)
            .where(and(inArray(questoes.id, cands.map((c) => c.id)), isNotNull(questoes.dicaBolso)))
        ).map((q) => q.id),
      );
      const pool = comDica.size ? cands.filter((c) => comDica.has(c.id)) : cands;
      ids.push(...sortearNovas(pool, 1, rng));
    }
    dica = ctx.temas.find((t) => t.assuntoId === ctx.relampago[0])?.dica ?? null;
  }
  if (bloco !== 'erros') ids = embaralhar(ids, rng);
  if (ids.length === 0) throw falha('questoes_insuficientes', 'Ainda não há questões para esse bloco.');

  const [sessao] = await db
    .insert(sessoesEstudo)
    .values({ usuarioId: u.id, tipo: 'intensivo', blocoIntensivo: bloco, questoes: ids, total: ids.length, iniciadaEm: agora })
    .returning();
  return respostaInicio(db, u, sessao!, revisao, { licao: null, dica }, agora);
}

/**
 * Fim da sessão `intensivo` (gancho de `finalizarSessao`): marca o bloco no dia de São Paulo e fecha
 * o dia quando todos os blocos do plano estão feitos.
 */
export async function marcarBloco(tx: Db, u: Usuario, s: SessaoEstudo, agora: Date): Promise<void> {
  if (s.tipo !== 'intensivo' || !s.blocoIntensivo) return;
  const dia = diaSP(agora);
  const [atual] = await tx
    .select()
    .from(intensivoDias)
    .where(and(eq(intensivoDias.usuarioId, u.id), eq(intensivoDias.dia, dia)));
  const blocosFeitos = [...new Set([...(atual?.blocosFeitos ?? []), s.blocoIntensivo])];
  await tx
    .insert(intensivoDias)
    .values({ usuarioId: u.id, dia, blocosFeitos })
    .onConflictDoUpdate({ target: [intensivoDias.usuarioId, intensivoDias.dia], set: { blocosFeitos } });
  // Depois da prova (sessão aberta antes, concluída depois) não há plano: o bloco fica só marcado.
  const ctx = await contextoDoDia(tx, u, agora);
  if (ctx) await fecharSeCompleto(tx, u.id, ctx, agora);
}

