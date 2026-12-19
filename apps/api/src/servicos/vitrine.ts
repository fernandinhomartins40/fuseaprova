/**
 * D77: vitrine pública dos concursos (landing e /concursos) e a página de cada um. Mostra só os
 * concursos `vendendo` ou `em_preparacao` que têm edital público (o de `concursos.edital` ou, sem
 * ele, o do pacote do edital); o concurso à venda com a prova já feita sai da vitrine.
 */
import { inArray } from 'drizzle-orm';
import { schema } from '@fuse/db';
import {
  EditalPublicoSchema,
  maiorSalario,
  pacoteDoConcurso,
  totalDeVagas,
  vendaEfetiva,
  type EditalPublico,
} from '@fuse/shared/editais';
import type { ConcursoPublicoResposta, ConcursoVitrine } from '@fuse/shared/api';
import { diaSP, diferencaDias, precoVigenteConcurso } from '@fuse/shared';
import { RE_GRUPO_WHATSAPP } from '@fuse/shared/api';
import type { Config } from '../config.js';
import { lerPrecos } from './precos.js';
import type { Db } from '../util.js';

type Global = { precoCentavos: number; precoDeCentavos: number | null };

/** D85: o grupo de estudos é o link de `concursos.links` com convite do WhatsApp. */
export const grupoDoConcurso = (links: Concurso['links']): string | null =>
  links.find((l) => RE_GRUPO_WHATSAPP.test(l.url))?.url ?? null;

const diasParaProva = (d: string | null, agora: Date) =>
  d ? Math.max(0, diferencaDias(d, diaSP(agora))) : null;

const { concursos } = schema;
type Concurso = typeof concursos.$inferSelect;

/** Nome do arquivo do brasão em ARQUIVOS_DIR/brasoes (o mesmo filtro da rota que o serve). */
export const RE_BRASAO = /^[a-z0-9][a-z0-9-]{0,80}\.(png|webp|jpg|svg)$/;

export const urlDoBrasao = (brasao: string | null): string | null =>
  brasao && RE_BRASAO.test(brasao) ? `/api/publico/brasoes/${brasao}` : null;

/** "Concurso da Prefeitura de Itapema – SC" (a regra das campanhas: nunca "curso da Prefeitura"). */
export function tituloDoConcurso(c: Pick<Concurso, 'orgao' | 'municipio' | 'uf'>): string {
  const camara = /c[aâ]mara/i.test(c.orgao);
  return `Concurso da ${camara ? 'Câmara' : 'Prefeitura'} de ${c.municipio} – ${c.uf}`;
}

/** O edital público do concurso: o do banco (corrigido no /super) ou o do pacote do edital. */
export function editalDoConcurso(c: Pick<Concurso, 'slug' | 'edital'>): EditalPublico | null {
  if (c.edital) {
    const r = EditalPublicoSchema.safeParse(c.edital);
    if (r.success) return r.data;
  }
  return pacoteDoConcurso(c.slug)?.edital ?? null;
}

function itemDaVitrine(c: Concurso, e: EditalPublico, global: Global, agora: Date): ConcursoVitrine {
  const preco = precoVigenteConcurso({ global, concurso: c, agora });
  return {
    id: c.id,
    slug: c.slug,
    titulo: tituloDoConcurso(c),
    nome: c.nome,
    orgao: c.orgao,
    banca: c.banca,
    municipio: c.municipio,
    uf: c.uf,
    dataProva: c.dataProva,
    diasParaProva: diasParaProva(c.dataProva, agora),
    venda: vendaEfetiva(c, agora),
    brasaoUrl: urlDoBrasao(c.brasao),
    inscricoes: e.inscricoes ?? null,
    cargos: e.cargos.length,
    vagas: totalDeVagas(e),
    maiorSalario: maiorSalario(e)?.texto ?? null,
    precoCentavos: preco.centavos,
    precoDeCentavos: preco.deCentavos,
    promoAte: preco.promoAte,
    grupoUrl: grupoDoConcurso(c.links),
  };
}

async function naVitrine(db: Db, agora: Date) {
  const lista = await db
    .select()
    .from(concursos)
    .where(inArray(concursos.venda, ['vendendo', 'em_preparacao']));
  return lista
    .map((c) => ({ c, e: editalDoConcurso(c) }))
    .filter(
      (x): x is { c: Concurso; e: EditalPublico } =>
        x.e !== null && vendaEfetiva(x.c, agora) !== 'vendas_encerradas',
    );
}

export async function vitrine(db: Db, config: Config, agora: Date): Promise<ConcursoVitrine[]> {
  const { valores } = await lerPrecos(db, config);
  return (await naVitrine(db, agora))
    .map(({ c, e }) => itemDaVitrine(c, e, valores, agora))
    .sort(
      (a, b) =>
        Number(b.venda === 'vendendo') - Number(a.venda === 'vendendo') ||
        (a.dataProva ?? '9999').localeCompare(b.dataProva ?? '9999'),
    );
}

export async function concursoPublico(
  db: Db,
  config: Config,
  slug: string,
  agora: Date,
): Promise<ConcursoPublicoResposta | null> {
  const x = (await naVitrine(db, agora)).find(({ c }) => c.slug === slug);
  return x ? { ...itemDaVitrine(x.c, x.e, (await lerPrecos(db, config)).valores, agora), edital: x.e } : null;
}
