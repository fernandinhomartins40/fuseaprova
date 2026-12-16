/**
 * Abre um concurso novo a partir dos dados de `@fuse/shared/montagens` (comando `concurso:montar`):
 * clona a trilha do modelo, grava os cargos do edital e liga o modo edital. O concurso fica INATIVO:
 * quem abre para os alunos é o dono, no painel. Rodar de novo só atualiza os dados e os cargos.
 */
import { and, eq } from 'drizzle-orm';
import { schema } from '@fuse/db';
import { MONTAGENS } from '@fuse/shared/montagens';
import type { Db } from '../util.js';
import { clonarConcurso } from './concursos.js';
import { publicarEdital, salvarEdital } from './edital.js';

const { concursos, cargos } = schema;

export const SLUG_MODELO = 'palmital-pr-2026';

class Desfazer extends Error {}

export interface ResumoMontagem {
  criado: boolean;
  nome: string;
  unidades: number | null;
  secoes: number | null;
  cargosDoEdital: string[];
}

export async function montarConcurso(
  db: Db,
  slug: string,
  agora: Date,
  { gravar }: { gravar: boolean },
): Promise<ResumoMontagem> {
  const m = MONTAGENS.find((x) => x.slug === slug);
  if (!m) throw new Error(`Não há dados de montagem para "${slug}". Há: ${MONTAGENS.map((x) => x.slug).join(', ')}.`);
  let resumo: ResumoMontagem | null = null;
  try {
    await db.transaction(async (tx) => {
      let [c] = await tx.select().from(concursos).where(eq(concursos.slug, slug));
      // Concurso aberto tem aluno: mudança nele é pelo painel, com conferência.
      if (c?.ativo) throw new Error(`O concurso ${slug} está ativo: mude os cargos pelo painel.`);
      let clone: { unidades: number; secoes: number } | null = null;
      if (!c) {
        const [modelo] = await tx.select().from(concursos).where(eq(concursos.slug, SLUG_MODELO));
        if (!modelo) throw new Error(`Não achei o concurso modelo ${SLUG_MODELO}.`);
        const { cargos: _, ...dados } = m;
        const r = await clonarConcurso(tx, modelo.id, dados, agora);
        c = r.concurso;
        clone = r;
      }
      await salvarEdital(
        tx,
        { concursoId: c.id, dataProva: m.dataProva, links: m.links, cargos: m.cargos, secoes: [] },
        null,
        agora,
        { origem: 'cli:concurso:montar' },
      );
      await publicarEdital(tx, c.id, null, agora);
      const doEdital = await tx
        .select({ nome: cargos.nome })
        .from(cargos)
        .where(and(eq(cargos.concursoId, c.id), eq(cargos.generico, false), eq(cargos.ativo, true)))
        .orderBy(cargos.ordem);
      resumo = {
        criado: clone !== null,
        nome: c.nome,
        unidades: clone?.unidades ?? null,
        secoes: clone?.secoes ?? null,
        cargosDoEdital: doEdital.map((k) => k.nome),
      };
      if (!gravar) throw new Desfazer();
    });
  } catch (e) {
    if (!(e instanceof Desfazer)) throw e;
  }
  return resumo!;
}
