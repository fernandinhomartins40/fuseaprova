/**
 * Abre um concurso novo a partir dos dados de `@fuse/shared/montagens` (comando `concurso:montar`):
 * grava os cargos do edital e liga o modo edital. O concurso fica INATIVO: quem abre para os alunos
 * é o dono, no painel. A trilha nasce vazia e quem a monta é o `conteudo:aplicar`, só com as questões
 * da banca do concurso (clonar a de outro concurso deixaria unidades em dobro). Rodar de novo só
 * atualiza os dados e os cargos.
 */
import { and, eq } from 'drizzle-orm';
import { schema } from '@fuse/db';
import { MONTAGENS } from '@fuse/shared/montagens';
import type { Db } from '../util.js';
import { publicarEdital, salvarEdital } from './edital.js';

const { concursos, cargos } = schema;

class Desfazer extends Error {}

export interface ResumoMontagem {
  criado: boolean;
  nome: string;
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
      const { cargos: doEdital, ...dados } = m;
      const [atual] = await tx.select().from(concursos).where(eq(concursos.slug, slug));
      // Concurso aberto tem aluno: mudança nele é pelo painel, com conferência.
      if (atual?.ativo) throw new Error(`O concurso ${slug} está ativo: mude os cargos pelo painel.`);
      // Sem criadoEm: o concurso padrão é o ativo mais antigo, e vale o relógio do banco.
      const c =
        atual ??
        (
          await tx
            .insert(concursos)
            .values({ ...dados, status: 'aguardando_edital', ativo: false })
            .returning()
        )[0]!;
      await salvarEdital(
        tx,
        { concursoId: c.id, dataProva: m.dataProva, links: m.links, cargos: doEdital, secoes: [] },
        null,
        agora,
        { origem: 'cli:concurso:montar' },
      );
      await publicarEdital(tx, c.id, null, agora);
      // D77: o edital público da página do concurso; a venda continua `em_preparacao`.
      if (m.edital) await tx.update(concursos).set({ edital: m.edital }).where(eq(concursos.id, c.id));
      const gravados = await tx
        .select({ nome: cargos.nome })
        .from(cargos)
        .where(and(eq(cargos.concursoId, c.id), eq(cargos.generico, false), eq(cargos.ativo, true)))
        .orderBy(cargos.ordem);
      resumo = { criado: !atual, nome: c.nome, cargosDoEdital: gravados.map((k) => k.nome) };
      if (!gravar) throw new Desfazer();
    });
  } catch (e) {
    if (!(e instanceof Desfazer)) throw e;
  }
  return resumo!;
}
