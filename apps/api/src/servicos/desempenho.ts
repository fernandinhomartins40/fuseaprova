/**
 * D29: central de desempenho e treino inteligente. Guarda: exigirAcesso.
 *
 * Os temas são os assuntos da trilha do concurso ativo (com a área do cargo). O domínio de cada
 * um vem das últimas 30 tentativas (PRD 6.6). O treino inteligente e o reforço de um tema criam
 * uma sessão `reforco`: vale XP por acerto como a revisão, não mexe em vidas, os erros entram na
 * fila de revisão e as questões contam para a ofensiva como as da revisão.
 */
import { and, asc, inArray, or, sql, type SQL } from 'drizzle-orm';
import { schema } from '@fuse/db';
import {
  classificarTema,
  dominioDaDisciplina,
  dominioDoAssunto,
  embaralhar,
  LIMIARES_CHANCE,
  planejarTreino,
  proximoPasso,
  sortearNovas,
  TAMANHO_TREINO,
  type DominioAssunto,
  type SlugDisciplina,
} from '@fuse/shared';
import type { DesempenhoResposta, DicaLicao, IniciarSessaoResposta } from '@fuse/shared/api';
import type { Deps, Usuario } from '../contexto.js';
import { falha } from '../http/erros.js';
import { agrupar, consultar, contar, emUuids, iso, type Db } from '../util.js';
import { chanceAltaSql, contextoChance } from './chance.js';
import { candidatasDoAssunto, respostaInicio, revisoesVencidas } from './estudo.js';
import { focoNaArea, questaoDoFoco, type Foco } from './foco.js';
import { questaoVisivel } from './questoes.js';
import { calcularTrilha } from './trilha.js';

const { assuntos, disciplinas, questoes, sessoesEstudo } = schema;

interface TemasDaTrilha {
  /** assuntoId → área da unidade (filtro das questões do cargo). */
  temas: Map<string, string | null>;
  trilhaConcluida: boolean;
  /** D46: foco no cargo, para o treino sortear as questões das provas dele. */
  foco: Foco | null;
}

export async function temasDaTrilha(db: Db, u: Usuario): Promise<TemasDaTrilha> {
  const t = await calcularTrilha(db, u);
  if (!t) return { temas: new Map(), trilhaConcluida: false, foco: null };
  const temas = new Map<string, string | null>();
  for (const n of t.nos.values()) {
    if (!temas.has(n.secao.assuntoId)) temas.set(n.secao.assuntoId, n.unidade.area ?? null);
  }
  const nos = [...t.nos.values()];
  return {
    temas,
    trilhaConcluida: nos.length > 0 && nos.every((n) => n.estado === 'concluida'),
    foco: t.estrutura.foco,
  };
}

interface EstatisticaTema {
  dominio: DominioAssunto;
  ultimaEm: Date | null;
}

/** Domínio (últimas 30 tentativas) e a última resposta de cada assunto respondido. */
export async function estatisticasPorTema(db: Db, usuarioId: string): Promise<Map<string, EstatisticaTema>> {
  const linhas = await consultar<{ assunto_id: string; acertou: boolean; respondida_em: string | Date }>(
    db,
    sql`select assunto_id, acertou, respondida_em from (
          select q.assunto_id, t.acertou, t.respondida_em,
                 row_number() over (partition by q.assunto_id order by t.respondida_em desc) as rn
          from tentativas t join questoes q on q.id = t.questao_id
          where t.usuario_id = ${usuarioId}
        ) x where rn <= 30 order by respondida_em asc`,
  );
  const mapa = new Map<string, EstatisticaTema>();
  for (const [assuntoId, ts] of agrupar(linhas, (l) => l.assunto_id)) {
    mapa.set(assuntoId, {
      dominio: dominioDoAssunto(ts.map((t) => Boolean(t.acertou))),
      ultimaEm: new Date(ts[ts.length - 1]!.respondida_em),
    });
  }
  return mapa;
}

/**
 * D78: condição SQL das "Mais cobradas": questão visível dos temas da trilha (com a área e o foco do
 * cargo, como no treino), de chance alta de cair, que o aluno ainda não acertou.
 */
async function condicaoMaisCobradas(db: Db, u: Usuario, t: TemasDaTrilha): Promise<SQL | null> {
  if (t.temas.size === 0) return null;
  const porArea = agrupar([...t.temas], ([, area]) => area ?? '');
  const dosTemas = [...porArea].map(([area, lista]) => {
    const foco = focoNaArea(t.foco, area || null);
    return and(
      emUuids(questoes.assuntoId, lista.map(([id]) => id)),
      area ? sql`${questoes.areas} @> array[${area}]::text[]` : undefined,
      foco ? questaoDoFoco(foco) : undefined,
    )!;
  });
  return and(
    questaoVisivel({ usuarioId: u.id }),
    or(...dosTemas),
    chanceAltaSql(await contextoChance(db, u.id)),
    sql`not exists (select 1 from tentativas t where t.usuario_id = ${u.id} and t.questao_id = ${questoes.id} and t.acertou)`,
  )!;
}

/** D78: assuntos entre os 20% que mais caem na banca do concurso (no específico, na área do cargo). */
async function assuntosQueMaisCaem(db: Db, u: Usuario, ids: readonly string[]): Promise<Set<string>> {
  if (ids.length === 0) return new Set();
  const c = await contextoChance(db, u.id);
  const linhas = await consultar<{ id: string }>(
    db,
    sql`select distinct ia.assunto_id as id from incidencia_assunto ia
          join assuntos a on a.id = ia.assunto_id join disciplinas d on d.id = a.disciplina_id
         where ${emUuids(sql`ia.assunto_id`, ids)} and ia.banca in (${c.bancas})
           and ia.area = (case when d.slug = 'especificos' then ${c.area} else '' end)
           and ia.percentil <= ${LIMIARES_CHANCE.altaPercentilAssunto}`,
  );
  return new Set(linhas.map((l) => l.id));
}

export async function montarDesempenho(deps: Deps, u: Usuario, agora: Date): Promise<DesempenhoResposta> {
  const { db } = deps;
  const [trilha, stats, vencidas, [totais]] = await Promise.all([
    temasDaTrilha(db, u),
    estatisticasPorTema(db, u.id),
    revisoesVencidas(db, u.id, agora),
    consultar<{ n: unknown; acertos: unknown }>(
      db,
      sql`select count(*) as n, count(*) filter (where acertou) as acertos from tentativas where usuario_id = ${u.id}`,
    ),
  ]);
  const { temas, trilhaConcluida } = trilha;
  const ids = [...temas.keys()];
  const condicao = await condicaoMaisCobradas(db, u, trilha);
  const [maisCaem, [cobradas]] = await Promise.all([
    assuntosQueMaisCaem(db, u, ids),
    condicao ? consultar<{ n: unknown }>(db, sql`select count(*) as n from ${questoes} where ${condicao}`) : [],
  ]);
  const nomes = ids.length
    ? await db
        .select({ id: assuntos.id, nome: assuntos.nome, slug: disciplinas.slug })
        .from(assuntos)
        .innerJoin(disciplinas, sql`${disciplinas.id} = ${assuntos.disciplinaId}`)
        .where(inArray(assuntos.id, ids))
    : [];
  const ds = await db.select().from(disciplinas).orderBy(asc(disciplinas.ordem));

  const listaTemas = nomes.map((a) => {
    const st = stats.get(a.id);
    const dominio = st?.dominio ?? { valor: null, tentativas: 0, acertos: 0 };
    return {
      assuntoId: a.id,
      nome: a.nome,
      disciplina: a.slug as SlugDisciplina,
      classe: classificarTema(dominio),
      dominio: dominio.valor,
      tentativas: dominio.tentativas,
      ultimaEm: st?.ultimaEm ? iso(st.ultimaEm) : null,
      maisCai: maisCaem.has(a.id),
      _d: dominio,
    };
  });
  const porDisc = agrupar(listaTemas, (t) => t.disciplina);
  const n = contar(totais?.n);
  const acertos = contar(totais?.acertos);
  return {
    resumo: {
      questoes: n,
      acertos,
      precisao: n ? Math.round((acertos / n) * 100) : null,
      temasNaTrilha: listaTemas.length,
      revisoesPendentes: vencidas.length,
      trilhaConcluida,
      maisCobradas: contar(cobradas?.n),
    },
    proximoPasso: proximoPasso({ revisoesPendentes: vencidas.length, trilhaConcluida }),
    disciplinas: ds
      .filter((d) => porDisc.has(d.slug))
      .map((d) => {
        const ts = porDisc.get(d.slug)!;
        return {
          slug: d.slug,
          nome: d.nome,
          dominio: dominioDaDisciplina(ts.map((t) => t._d)),
          tentativas: ts.reduce((s, t) => s + t.tentativas, 0),
        };
      }),
    temas: listaTemas.map(({ _d, ...t }) => t),
  };
}

/** Sessão `reforco`: sem assunto, o treino inteligente; com assunto, 10 questões do tema. */
export async function iniciarReforco(
  deps: Deps,
  u: Usuario,
  corpo: { assuntoId?: string | undefined; maisCobradas?: boolean | undefined },
  agora: Date,
): Promise<IniciarSessaoResposta> {
  const { db, rng } = deps;
  const trilha = await temasDaTrilha(db, u);
  const { temas, foco } = trilha;
  const candidatas = (assuntoId: string) => {
    const area = temas.get(assuntoId) ?? null;
    return candidatasDoAssunto(db, u.id, assuntoId, area, focoNaArea(foco, area));
  };
  let ids: string[] = [];
  let revisao = new Set<string>();
  let dica: DicaLicao | null = null;

  if (corpo.maisCobradas) {
    // D78: as de chance alta do cargo ainda não acertadas; sessão `reforco` (sem vidas, XP da revisão).
    const condicao = await condicaoMaisCobradas(db, u, trilha);
    const linhas = condicao
      ? await db.select({ id: questoes.id }).from(questoes).where(condicao).orderBy(asc(questoes.id))
      : [];
    ids = embaralhar(linhas.map((l) => l.id), rng).slice(0, TAMANHO_TREINO);
  } else if (corpo.assuntoId) {
    if (!temas.has(corpo.assuntoId)) throw falha('nao_encontrado', 'Esse tema não está na sua trilha.');
    ids = sortearNovas(await candidatas(corpo.assuntoId), TAMANHO_TREINO, rng);
    const [a] = await db.select().from(assuntos).where(sql`${assuntos.id} = ${corpo.assuntoId}`);
    if (a?.dicaTexto?.trim()) {
      dica = { titulo: a.dicaTitulo?.trim() || a.nome, texto: a.dicaTexto.trim(), exemplo: a.dicaExemplo?.trim() || null };
    }
  } else {
    const [stats, vencidas] = await Promise.all([estatisticasPorTema(db, u.id), revisoesVencidas(db, u.id, agora)]);
    const plano = planejarTreino({
      vencidas: vencidas.map((v) => v.questaoId),
      temas: [...temas.keys()].map((assuntoId) => {
        const st = stats.get(assuntoId);
        const d = st?.dominio ?? { valor: null, tentativas: 0, acertos: 0 };
        return { assuntoId, classe: classificarTema(d), valor: d.valor, ultimaEm: st?.ultimaEm ?? null };
      }),
      agora,
      rng,
    });
    revisao = new Set(plano.revisao);
    const escolhidas = new Set(plano.revisao);
    for (const item of plano.temas) {
      const cands = (await candidatas(item.assuntoId)).filter((c) => !escolhidas.has(c.id));
      for (const id of sortearNovas(cands, item.quantidade, rng)) escolhidas.add(id);
    }
    ids = embaralhar([...escolhidas], rng);
  }
  if (ids.length === 0) throw falha('questoes_insuficientes', 'Ainda não há questões para esse treino.');

  const [sessao] = await db
    .insert(sessoesEstudo)
    .values({ usuarioId: u.id, tipo: 'reforco', questoes: ids, total: ids.length, iniciadaEm: agora })
    .returning();
  return respostaInicio(db, u, sessao!, revisao, { licao: null, dica }, agora);
}
