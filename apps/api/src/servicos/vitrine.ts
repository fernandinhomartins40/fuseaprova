/**
 * D77: vitrine pública dos concursos (landing e /concursos) e a página de cada um. Mostra só os
 * concursos `vendendo` ou `em_preparacao` que têm edital público (o de `concursos.edital` ou, sem
 * ele, o do pacote do edital); o concurso à venda com a prova já feita sai da vitrine.
 */
import { and, eq, inArray } from 'drizzle-orm';
import { schema } from '@fuse/db';
import {
  EditalPublicoSchema,
  maiorSalario,
  pacoteDoConcurso,
  totalDeVagas,
  vendaEfetiva,
  type EditalPublico,
} from '@fuse/shared/editais';
import type { CargoPreparatorio, ConcursoPublicoResposta, ConcursoVitrine } from '@fuse/shared/api';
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

const { concursos, cargos } = schema;
type Concurso = typeof concursos.$inferSelect;

/** Nome do arquivo do brasão em ARQUIVOS_DIR/brasoes (o mesmo filtro da rota que o serve). */
export const RE_BRASAO = /^[a-z0-9][a-z0-9-]{0,80}\.(png|webp|jpg|svg)$/;

const RE_OUTRO_ORGAO = /^(funda[cç][aã]o|universidade|instituto|defensoria|cons[oó]rcio)\b/i;

export const urlDoBrasao = (brasao: string | null): string | null =>
  brasao && RE_BRASAO.test(brasao) ? `/api/publico/brasoes/${brasao}` : null;

/**
 * "Concurso da Prefeitura de Itapema – SC" (a regra das campanhas: nunca "curso da Prefeitura").
 * Universidade, consórcio e órgão do estado usam o nome do concurso, sem o ano ("Concurso da
 * Defensoria Pública do DF").
 */
export function tituloDoConcurso(c: Pick<Concurso, 'orgao' | 'nome' | 'municipio' | 'uf'>): string {
  const camara = /c[aâ]mara/i.test(c.orgao);
  const orgao = !camara
    ? 'Prefeitura'
    : /prefeitura/i.test(c.orgao)
      ? 'Prefeitura e Câmara'
      : 'Câmara';
  if (!camara && RE_OUTRO_ORGAO.test(c.orgao)) return c.nome.replace(/\s+20\d\d(\/\d+)?$/, '');
  return `Concurso da ${orgao} de ${c.municipio} – ${c.uf}`;
}

/** O edital público do concurso: o do banco (corrigido no /super) ou o do pacote do edital. */
export function editalDoConcurso(c: Pick<Concurso, 'slug' | 'edital'>): EditalPublico | null {
  if (c.edital) {
    const r = EditalPublicoSchema.safeParse(c.edital);
    if (r.success) return r.data;
  }
  return pacoteDoConcurso(c.slug)?.edital ?? null;
}

type CargoDoApp = Omit<CargoPreparatorio, 'aberto'> & { ativo: boolean };

/** Os cargos do edital no app, por concurso (os genéricos de antes do edital ficam de fora). */
async function cargosPorConcurso(db: Db, ids: string[]): Promise<Map<string, CargoDoApp[]>> {
  const mapa = new Map<string, CargoDoApp[]>();
  if (!ids.length) return mapa;
  const linhas = await db
    .select({
      concursoId: cargos.concursoId,
      id: cargos.id,
      nome: cargos.nome,
      area: cargos.area,
      ativo: cargos.ativo,
    })
    .from(cargos)
    .where(and(inArray(cargos.concursoId, ids), eq(cargos.generico, false)))
    .orderBy(cargos.ordem, cargos.nome);
  for (const { concursoId, ...c } of linhas) {
    const lista = mapa.get(concursoId);
    if (lista) lista.push(c);
    else mapa.set(concursoId, [c]);
  }
  return mapa;
}

function itemDaVitrine(
  c: Concurso,
  e: EditalPublico,
  doApp: CargoDoApp[],
  global: Global,
  agora: Date,
): ConcursoVitrine {
  const venda = vendaEfetiva(c, agora);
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
    venda,
    brasaoUrl: urlDoBrasao(c.brasao),
    inscricoes: e.inscricoes ?? null,
    inscricoesEncerradas: !!e.inscricoes && diaSP(agora) > e.inscricoes.fim,
    cargos: e.cargos.length,
    cargosAbertos: venda === 'vendendo' ? doApp.filter((g) => g.ativo).length : 0,
    vagas: totalDeVagas(e),
    maiorSalario: maiorSalario(e)?.texto ?? null,
    precoCentavos: preco.centavos,
    precoDeCentavos: preco.deCentavos,
    promoAte: preco.promoAte,
    cartaoCentavos: preco.cartaoCentavos,
    parcelasMax: preco.parcelasMax,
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
  const lista = await naVitrine(db, agora);
  const doApp = await cargosPorConcurso(
    db,
    lista.map(({ c }) => c.id),
  );
  return lista
    .map(({ c, e }) => itemDaVitrine(c, e, doApp.get(c.id) ?? [], valores, agora))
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
  if (!x) return null;
  const doApp = (await cargosPorConcurso(db, [x.c.id])).get(x.c.id) ?? [];
  const item = itemDaVitrine(x.c, x.e, doApp, (await lerPrecos(db, config)).valores, agora);
  return {
    ...item,
    edital: x.e,
    preparatorio: doApp.map(({ ativo, ...g }) => ({
      ...g,
      aberto: ativo && item.venda === 'vendendo',
    })),
  };
}
