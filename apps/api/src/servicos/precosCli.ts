/**
 * D85: `concurso:precos` aplica de uma vez o calendário de preços dos concursos (escada R$ 197 → R$ 297).
 * Mesma validação e mesma auditoria (`concurso.preco`) do PUT do /super, sem a reconfirmação de senha
 * (quem roda a CLI já está no servidor). A CLI não fala com o Asaas: concurso com Pix pendente é
 * pulado e deve ser mudado pelo /super, que refaz esses Pix.
 */
import { and, count, eq } from 'drizzle-orm';
import { schema } from '@fuse/db';
import { diaSP } from '@fuse/shared';
import { PrecoConcursoLoteItem } from '@fuse/shared/api';
import { auditar } from '../rotas/admin/comum.js';
import type { Db } from '../util.js';

const { concursos, pedidos } = schema;

export interface LinhaPrecoCli {
  slug: string;
  situacao: 'aplicado' | 'simulado' | 'pulado';
  motivo?: string;
}

export async function aplicarPrecosConcursos(
  db: Db,
  itens: unknown[],
  opcoes: { motivo: string; gravar: boolean; agora: Date },
): Promise<LinhaPrecoCli[]> {
  if (opcoes.motivo.trim().length < 5) throw new Error('Informe --motivo (pelo menos 5 letras).');
  const hoje = diaSP(opcoes.agora);
  const linhas: LinhaPrecoCli[] = [];
  for (const bruto of itens) {
    const r = PrecoConcursoLoteItem.safeParse(bruto);
    const slug = String((bruto as { slug?: unknown })?.slug ?? '?');
    if (!r.success) {
      linhas.push({ slug, situacao: 'pulado', motivo: r.error.issues.map((i) => i.message).join('; ') });
      continue;
    }
    const { slug: s, ...valores } = r.data;
    if (valores.promoAte !== null && valores.promoAte < hoje) {
      linhas.push({ slug: s, situacao: 'pulado', motivo: 'O último dia da promoção já passou.' });
      continue;
    }
    const [c] = await db.select().from(concursos).where(eq(concursos.slug, s));
    if (!c) {
      linhas.push({ slug: s, situacao: 'pulado', motivo: 'Concurso não encontrado.' });
      continue;
    }
    const [linha] = await db
      .select({ n: count() })
      .from(pedidos)
      .where(and(eq(pedidos.concursoId, c.id), eq(pedidos.status, 'pendente'), eq(pedidos.produto, 'concurso')));
    const n = linha?.n ?? 0;
    if (n > 0) {
      linhas.push({ slug: s, situacao: 'pulado', motivo: `${n} Pix pendente(s): mude pelo /super, que refaz os Pix.` });
      continue;
    }
    if (!opcoes.gravar) {
      linhas.push({ slug: s, situacao: 'simulado' });
      continue;
    }
    await db.update(concursos).set({ ...valores, atualizadoEm: opcoes.agora }).where(eq(concursos.id, c.id));
    await auditar(
      db,
      null,
      'concurso.preco',
      `concurso:${c.id}`,
      {
        motivo: opcoes.motivo,
        antes: { precoCentavos: c.precoCentavos, precoDeCentavos: c.precoDeCentavos, promoCentavos: c.promoCentavos, promoAte: c.promoAte, cartaoCentavos: c.cartaoCentavos, cartaoParcelas: c.cartaoParcelas },
        depois: { ...valores },
        detalhes: { slug: c.slug, via: 'cli concurso:precos' },
      },
      opcoes.agora,
    );
    linhas.push({ slug: s, situacao: 'aplicado' });
  }
  return linhas;
}
