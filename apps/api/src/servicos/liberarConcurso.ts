/**
 * D79: libera para um concurso as provas da Quest da banca dele (comando `concurso:liberar`).
 * As provas da Quest entram em quarentena (D77); liberar é decisão do dono, por concurso
 * (18/12/2026). Tira da quarentena só as provas `fonte = quest` das bancas do concurso (D58) e
 * remonta a trilha DESTE concurso. Nunca mexe na banca da FAU: Palmital continua igual.
 */
import { and, eq, inArray } from 'drizzle-orm';
import { aplicarPacote, FORMATO_PACOTE, schema, type PacoteConteudo } from '@fuse/db';
import { chaveBanca, chavesBancasDoConcurso, pacoteDoConcurso } from '@fuse/shared/editais';
import type { Db } from '../util.js';

const { concursos, provasOrigem, assuntos, disciplinas } = schema;

class Desfazer extends Error {}

export interface ResumoLiberacao {
  bancas: string[];
  provasLiberadas: number;
  unidades: number;
  secoes: number;
  licoes: number;
}

export async function liberarConcurso(
  db: Db,
  slug: string,
  { gravar }: { gravar: boolean },
): Promise<ResumoLiberacao> {
  let resumo: ResumoLiberacao | null = null;
  try {
    await db.transaction(async (tx) => {
      const [c] = await tx.select().from(concursos).where(eq(concursos.slug, slug));
      if (!c) throw new Error(`Concurso ${slug} não existe: rode concurso:montar antes.`);
      // Remontar a trilha de concurso aberto mexeria no progresso de quem já estuda.
      if (c.ativo) throw new Error(`O concurso ${slug} está ativo: libere antes de abrir.`);
      const chaves = chavesBancasDoConcurso(pacoteDoConcurso(slug), c.banca);
      if (chaves.includes(chaveBanca('FAU-Unicentro')))
        throw new Error('A banca da FAU (Palmital) não é liberada por este comando.');
      const nomes = (
        await tx
          .selectDistinct({ banca: provasOrigem.banca })
          .from(provasOrigem)
          .where(eq(provasOrigem.fonte, 'quest'))
      )
        .map((r) => r.banca)
        .filter((b): b is string => !!b && chaves.includes(chaveBanca(b)));
      const liberadas = nomes.length
        ? await tx
            .update(provasOrigem)
            .set({ status: 'ativa' })
            .where(
              and(
                eq(provasOrigem.fonte, 'quest'),
                eq(provasOrigem.status, 'quarentena'),
                inArray(provasOrigem.banca, nomes),
              ),
            )
            .returning({ id: provasOrigem.id })
        : [];
      // A trilha se remonta com um pacote vazio: só os assuntos que já existem, com o nome de hoje.
      const lista = await tx
        .select({ disciplina: disciplinas.slug, slug: assuntos.slug, nome: assuntos.nome })
        .from(assuntos)
        .innerJoin(disciplinas, eq(disciplinas.id, assuntos.disciplinaId))
        .orderBy(assuntos.criadoEm, assuntos.slug); // os do app primeiro, na ordem de sempre
      const pacote = {
        formato: FORMATO_PACOTE,
        assuntos: lista,
        provas: [],
        questoes: [],
      } as unknown as PacoteConteudo;
      const r = await aplicarPacote(
        tx as unknown as Parameters<typeof aplicarPacote>[0],
        pacote,
        slug,
      );
      resumo = {
        bancas: nomes,
        provasLiberadas: liberadas.length,
        unidades: r.unidades,
        secoes: r.secoes,
        licoes: r.licoes,
      };
      if (!gravar) throw new Desfazer();
    });
  } catch (e) {
    if (!(e instanceof Desfazer)) throw e;
  }
  return resumo!;
}
