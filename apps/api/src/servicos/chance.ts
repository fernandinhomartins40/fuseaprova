/**
 * D78: chance de cair. Lê as tabelas que o job `incidencia` recalcula (`incidencia_questao` e
 * `incidencia_assunto`), só das bancas do concurso do aluno (D58, D74), e classifica com a regra
 * pura do @fuse/shared. D106: vai em toda questão mostrada ao aluno.
 */
import { eq, sql, type SQL } from 'drizzle-orm';
import { schema } from '@fuse/db';
import { LIMIARES_CHANCE, assuntoMaisCai, nivelChance, type Profissao } from '@fuse/shared';
import type { ChanceDeCair, QuestaoParaAluno } from '@fuse/shared/api';
import { consultar, emUuids, type Db } from '../util.js';
import { profissoesDoCargoNoConcurso } from './foco.js';
import { bancasDoEscopoSql } from './questoes.js';
import { concursoDoUsuario } from './usuario.js';

const { cargos, questoes, usuarios } = schema;

export interface ContextoChance {
  bancas: SQL;
  profissoes: readonly Profissao[];
  /** Área do cargo do aluno ('' sem área): o percentil do assunto no específico é o da área. */
  area: string;
}

export async function contextoChance(db: Db, usuarioId: string): Promise<ContextoChance> {
  const [u] = await db
    .select({ concursoId: usuarios.concursoId, area: usuarios.area, cargo: cargos.nome })
    .from(usuarios)
    .leftJoin(cargos, eq(cargos.id, usuarios.cargoId))
    .where(eq(usuarios.id, usuarioId));
  const concurso = u ? await concursoDoUsuario(db, u) : null;
  const profissoes =
    concurso && u?.cargo ? await profissoesDoCargoNoConcurso(db, concurso.id, u.cargo) : [];
  return { bancas: bancasDoEscopoSql({ usuarioId }), profissoes, area: u?.area ?? '' };
}

/** Expressões SQL sobre a linha de `questoes` da consulta de fora. */
function expressoes(c: ContextoChance) {
  const daBanca = sql`iq.questao_id = ${questoes.id} and iq.banca in (${c.bancas})`;
  const doCargo = c.profissoes.length
    ? sql.join(
        c.profissoes.map((p) => sql`coalesce((iq.por_profissao ->> ${p})::int, 0)`),
        sql` + `,
      )
    : sql`0`;
  return {
    provas: sql`(select coalesce(sum(iq.provas), 0) from incidencia_questao iq where ${daBanca})`,
    provasDoCargo: sql`(select coalesce(sum(${doCargo}), 0) from incidencia_questao iq where ${daBanca})`,
    ultimoAno: sql`(select max(iq.ultimo_ano) from incidencia_questao iq where ${daBanca})`,
    percentil: sql`(select min(ia.percentil) from incidencia_assunto ia
      where ia.assunto_id = ${questoes.assuntoId} and ia.banca in (${c.bancas})
        and ia.area = (case when ${questoes.disciplinaId} = (select d.id from disciplinas d where d.slug = 'especificos')
                       then ${c.area} else '' end))`,
  };
}

/** Condição SQL: a questão tem histórico na banca e chance alta (a mesma regra de `nivelChance`). */
export function chanceAltaSql(c: ContextoChance): SQL {
  const e = expressoes(c);
  const L = LIMIARES_CHANCE;
  return sql`(${e.provas} >= 1 and (${e.provas} >= ${L.altaProvas} or ${e.provasDoCargo} >= ${L.altaProvasDoCargo}
    or (${e.provas} >= ${L.altaProvasAssuntoQueCai} and coalesce(${e.percentil}, 1) <= ${L.assuntoMaisCai})
    or coalesce(${e.percentil}, 1) <= ${L.altaPercentilAssunto}))`;
}

/** A chance de cada questão. Sem histórico de prova na banca (`provas` 0), vale só o assunto. */
export async function chancesDasQuestoes(
  db: Db,
  usuarioId: string,
  ids: readonly string[],
): Promise<Map<string, ChanceDeCair>> {
  const mapa = new Map<string, ChanceDeCair>();
  if (ids.length === 0) return mapa;
  const e = expressoes(await contextoChance(db, usuarioId));
  const linhas = await consultar<{
    id: string;
    provas: unknown;
    cargo: unknown;
    ano: unknown;
    percentil: unknown;
  }>(
    db,
    sql`select ${questoes.id} as id, ${e.provas} as provas, ${e.provasDoCargo} as cargo,
          ${e.ultimoAno} as ano, ${e.percentil} as percentil
        from ${questoes} where ${emUuids(questoes.id, ids)}`,
  );
  for (const l of linhas) {
    const provas = Number(l.provas ?? 0);
    const provasDoCargo = Number(l.cargo ?? 0);
    const percentil = l.percentil == null ? null : Number(l.percentil);
    mapa.set(l.id, {
      nivel: nivelChance({ provas, provasDoCargo, percentilAssunto: percentil }),
      provas,
      provasDoCargo,
      ultimoAno: l.ano == null ? null : Number(l.ano),
      assuntoMaisCai: assuntoMaisCai(percentil),
    });
  }
  return mapa;
}

/** Campo `chance` da correção, lido pelo app anterior à D106: null sem histórico de prova. */
export function chanceNaCorrecao(c: ChanceDeCair | undefined): ChanceDeCair | null {
  return c && c.provas > 0 ? c : null;
}

export async function chanceDaQuestao(
  db: Db,
  usuarioId: string,
  id: string,
): Promise<ChanceDeCair | null> {
  return chanceNaCorrecao((await chancesDasQuestoes(db, usuarioId, [id])).get(id));
}

/** D106: põe a chance de cair na questão que o aluno vê. */
export async function porChance(
  db: Db,
  usuarioId: string,
  mapa: ReadonlyMap<string, { aluno: QuestaoParaAluno }>,
): Promise<void> {
  const chances = await chancesDasQuestoes(db, usuarioId, [...mapa.keys()]);
  for (const [id, q] of mapa) q.aluno.chance = chances.get(id);
}
