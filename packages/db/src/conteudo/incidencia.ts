/**
 * D78: recalcula as tabelas da "Chance de cair" (`incidencia_questao` e `incidencia_assunto`).
 * Roda no job diário do worker e no fim do `conteudo:aplicar`. Só as provas (poucos milhares) passam
 * pela memória, para a profissão do cargo (regra em JS, D46) e a chave da banca; as questões
 * (centenas de milhares) ficam no SQL, numa transação: quem lê vê a tabela antiga até o fim.
 */
import { ne, sql } from 'drizzle-orm';
import { profissaoDoNomeDeCargo } from '@fuse/shared';
import { chaveBanca } from '@fuse/shared/editais';
import type { BancoDados, Transacao } from '../cliente.js';
import { provasOrigem } from '../schema/index.js';

export interface ResumoIncidencia {
  provas: number;
  questoes: number;
  assuntos: number;
}

const LOTE = 1000;

/** Questão ligada à prova: a principal e as de `questoes_provas`; iguais pelo `hash_texto` contam juntas. */
const LIGACOES = sql`
  select q.id, coalesce(q.hash_texto, q.id::text) as grupo, q.assunto_id, q.disciplina_id, q.areas,
         q.prova_origem_id as prova
    from questoes q where q.prova_origem_id is not null and q.status <> 'retirada'
  union
  select q.id, coalesce(q.hash_texto, q.id::text), q.assunto_id, q.disciplina_id, q.areas, qp.prova_origem_id
    from questoes_provas qp join questoes q on q.id = qp.questao_id where q.status <> 'retirada'`;

export async function recalcularIncidencia(db: BancoDados | Transacao): Promise<ResumoIncidencia> {
  // Retirada não conta; quarentena conta (é histórico real, D78).
  const provas = await db
    .select({
      id: provasOrigem.id,
      banca: provasOrigem.banca,
      cargo: provasOrigem.cargo,
      ano: provasOrigem.ano,
    })
    .from(provasOrigem)
    .where(ne(provasOrigem.status, 'retirada'));
  return db.transaction(async (tx) => {
    await tx.execute(sql`drop table if exists _inc_prova`);
    await tx.execute(sql`create temp table _inc_prova (
      prova_id uuid primary key, banca text not null, profissao text, ano integer) on commit drop`);
    for (let i = 0; i < provas.length; i += LOTE) {
      const linhas = provas
        .slice(i, i + LOTE)
        .map(
          (p) =>
            sql`(${p.id}::uuid, ${chaveBanca(p.banca)}, ${profissaoDoNomeDeCargo(p.cargo)}, ${p.ano}::integer)`,
        );
      await tx.execute(sql`insert into _inc_prova values ${sql.join(linhas, sql`, `)}`);
    }
    await tx.execute(sql`delete from incidencia_questao`);
    await tx.execute(sql`
      insert into incidencia_questao (questao_id, banca, provas, por_profissao, ultimo_ano)
      with ligacoes as (${LIGACOES}),
      grupo_prova as (select distinct grupo, prova from ligacoes),
      por_profissao as (
        select gp.grupo, p.banca, p.profissao, count(*)::int as n, max(p.ano) as ano
          from grupo_prova gp join _inc_prova p on p.prova_id = gp.prova
         group by gp.grupo, p.banca, p.profissao),
      por_grupo as (
        select grupo, banca, sum(n)::int as provas, max(ano) as ultimo_ano,
               coalesce(jsonb_object_agg(profissao, n) filter (where profissao is not null), '{}'::jsonb) as por_profissao
          from por_profissao group by grupo, banca)
      select q.id, g.banca, g.provas, g.por_profissao, g.ultimo_ano
        from questoes q join por_grupo g on g.grupo = coalesce(q.hash_texto, q.id::text)
       where q.status <> 'retirada'`);
    await tx.execute(sql`delete from incidencia_assunto`);
    await tx.execute(sql`
      insert into incidencia_assunto (banca, assunto_id, area, aparicoes, provas, percentil)
      with ligacoes as (${LIGACOES}),
      base as (
        select distinct p.banca, l.assunto_id, l.disciplina_id, l.areas, l.grupo, l.prova
          from ligacoes l join _inc_prova p on p.prova_id = l.prova),
      por_area as (
        select banca, assunto_id, disciplina_id, '' as area, grupo, prova from base
        union all
        select b.banca, b.assunto_id, b.disciplina_id, a.area, b.grupo, b.prova
          from base b join disciplinas d on d.id = b.disciplina_id and d.slug = 'especificos'
          cross join lateral unnest(b.areas) as a(area)),
      contagem as (
        select banca, assunto_id, disciplina_id, area,
               count(distinct (grupo, prova))::int as aparicoes, count(distinct prova)::int as provas
          from por_area group by banca, assunto_id, disciplina_id, area)
      select banca, assunto_id, area, aparicoes, provas,
             cume_dist() over (partition by banca, disciplina_id, area order by aparicoes desc)
        from contagem`);
    const total = async (tabela: string) =>
      Number(
        linhas<{ n: number }>(
          await tx.execute(sql.raw(`select count(*)::int as n from ${tabela}`)),
        )[0]?.n ?? 0,
      );
    return {
      provas: provas.length,
      questoes: await total('incidencia_questao'),
      assuntos: await total('incidencia_assunto'),
    };
  });
}

/** postgres.js devolve a lista; o PGlite, `{ rows }`. */
function linhas<T>(r: unknown): T[] {
  return (Array.isArray(r) ? r : (r as { rows: T[] }).rows) as T[];
}
