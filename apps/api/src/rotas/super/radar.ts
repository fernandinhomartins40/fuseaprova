/**
 * /super/radar e /super/ia/radar (D62): o radar de concursos no super admin. A lista da semana em
 * ordem de nota, a decisão sobre cada concurso (fila de coleta, descartado, aberto no app), as
 * fontes e a chave da IA do radar (criptografada, com teto de gasto por mês).
 * Nada daqui aparece para o aluno.
 */
import { and, asc, desc, eq, sql } from 'drizzle-orm';
import {
  cifrarChaveIaRadar,
  gastoUsoIaRadar,
  gravarConfigIaRadar,
  lerConfigIaRadar,
  lerUsoIaRadar,
  resolverIaRadar,
  schema,
  sincronizarFontesRadar,
} from '@fuse/db';
import { mesSP } from '@fuse/shared';
import { chaveBanca } from '@fuse/shared/editais';
import type { RadarFonte, RadarIaResposta, RadarItem } from '@fuse/shared/api';
import type { Deps } from '../../contexto.js';
import { falha } from '../../http/erros.js';
import type { Registrador } from '../../http/registrar.js';
import { reconfirmar } from '../../servicos/doisfatores.js';
import { iso, isoOuNull, type Db } from '../../util.js';
import { auditarSuper } from './comum.js';

const { radarConcursos, radarFontes, concursos } = schema;

type LinhaRadar = typeof radarConcursos.$inferSelect;
type LinhaFonte = typeof radarFontes.$inferSelect;

function itemRadar(c: LinhaRadar, fonte: { slug: string; nome: string } | null): RadarItem {
  return {
    id: c.id,
    url: c.url,
    titulo: c.titulo,
    orgao: c.orgao,
    municipio: c.municipio,
    uf: c.uf,
    banca: c.banca,
    editalUrl: c.editalUrl,
    cargos: c.cargos,
    vagas: c.vagas,
    salarioMaxCentavos: c.salarioMaxCentavos,
    inscricoesAte: c.inscricoesAte,
    dataProva: c.dataProva,
    disciplinas: c.disciplinas,
    cobertura: c.cobertura,
    nota: c.nota,
    notaPartes: c.notaPartes ?? null,
    status: c.status,
    concursoId: c.concursoId,
    fonte,
    extraidoEm: isoOuNull(c.extraidoEm),
    semana: c.semana,
    descobertoEm: iso(c.descobertoEm),
  };
}

function itemFonte(f: LinhaFonte): RadarFonte {
  return {
    id: f.id,
    slug: f.slug,
    tipo: f.tipo,
    nome: f.nome,
    url: f.url,
    banca: f.banca,
    ativa: f.ativa,
    ultimaColetaEm: isoOuNull(f.ultimaColetaEm),
    ultimoResultado: f.ultimoResultado ?? null,
    ultimoErro: f.ultimoErro,
    itensUltimaColeta: f.itensUltimaColeta,
  };
}

async function buscarItem(db: Db, id: string): Promise<RadarItem | null> {
  const [l] = await db
    .select({ c: radarConcursos, slug: radarFontes.slug, nome: radarFontes.nome })
    .from(radarConcursos)
    .leftJoin(radarFontes, eq(radarFontes.id, radarConcursos.fonteId))
    .where(eq(radarConcursos.id, id));
  return l ? itemRadar(l.c, l.slug && l.nome ? { slug: l.slug, nome: l.nome } : null) : null;
}

async function listarFontes(db: Db): Promise<RadarFonte[]> {
  return (await db.select().from(radarFontes).orderBy(asc(radarFontes.tipo), asc(radarFontes.slug))).map(itemFonte);
}

/** A IA do radar como o painel mostra (a chave nunca volta, só os 4 últimos caracteres). */
async function respostaIa(deps: Deps, agora: Date): Promise<RadarIaResposta> {
  const ia = await resolverIaRadar(deps.db, {
    segredoSessao: deps.config.segredoSessao,
    fusaiApiKey: deps.config.fusai.apiKey || undefined,
    fusaiBaseUrl: deps.config.fusai.baseUrl,
    fusaiModelo: deps.config.fusai.modelo,
  });
  const cfg = await lerConfigIaRadar(deps.db);
  const mes = mesSP(agora);
  const uso = await lerUsoIaRadar(deps.db, mes);
  return {
    origem: ia.origem,
    chaveFinal: cfg.apiKeyCifrada ? cfg.chaveFinal : null,
    baseUrl: ia.baseUrl,
    modelo: ia.modelo,
    tetoMensalCentavos: cfg.tetoMensalCentavos,
    entradaPorMilhaoCentavos: cfg.entradaPorMilhaoCentavos,
    saidaPorMilhaoCentavos: cfg.saidaPorMilhaoCentavos,
    mes,
    gastoMesCentavos: gastoUsoIaRadar(uso, cfg),
    chamadasMes: uso.chamadas,
    tokensEntradaMes: uso.tokensEntrada,
    tokensSaidaMes: uso.tokensSaida,
  };
}

export function rotasSuperRadar(r: Registrador): void {
  r.rota('superRadar', async ({ deps, query }) => {
    const semanas = (
      await deps.db
        .selectDistinct({ semana: radarConcursos.semana })
        .from(radarConcursos)
        .orderBy(desc(radarConcursos.semana))
        .limit(12)
    ).map((s) => s.semana);
    const semana = query.semana ?? semanas[0] ?? null;
    if (!semana) return { semana: null, semanas, itens: [] };
    const filtros = [eq(radarConcursos.semana, semana)];
    if (query.status) filtros.push(eq(radarConcursos.status, query.status));
    const linhas = await deps.db
      .select({ c: radarConcursos, slug: radarFontes.slug, nome: radarFontes.nome })
      .from(radarConcursos)
      .leftJoin(radarFontes, eq(radarFontes.id, radarConcursos.fonteId))
      .where(and(...filtros))
      .orderBy(sql`${radarConcursos.nota} desc nulls last`, asc(radarConcursos.titulo))
      .limit(1000);
    return {
      semana,
      semanas,
      itens: linhas.map((l) => itemRadar(l.c, l.slug && l.nome ? { slug: l.slug, nome: l.nome } : null)),
    };
  });

  r.rota('superRadarStatus', async (ctx) => {
    const { deps, params, corpo, agora } = ctx;
    const antes = await buscarItem(deps.db, params.id);
    if (!antes) throw falha('nao_encontrado', 'Concurso do radar não encontrado.');
    let concursoId: string | null = null;
    if (corpo.status === 'aberto_no_app') {
      const [c] = await deps.db.select({ id: concursos.id }).from(concursos).where(eq(concursos.id, corpo.concursoId));
      if (!c) throw falha('nao_encontrado', 'Concurso do app não encontrado.');
      concursoId = c.id;
    }
    await deps.db
      .update(radarConcursos)
      .set({ status: corpo.status, concursoId, atualizadoEm: agora })
      .where(eq(radarConcursos.id, params.id));
    await auditarSuper(ctx, 'radar.status', `radar:${params.id}`, {
      antes: { status: antes.status, concursoId: antes.concursoId },
      depois: { status: corpo.status, concursoId },
    });
    return (await buscarItem(deps.db, params.id))!;
  });

  r.rota('superRadarFila', async ({ deps, agora }) => {
    const linhas = await deps.db
      .select()
      .from(radarConcursos)
      .where(eq(radarConcursos.status, 'na_fila'))
      .orderBy(sql`${radarConcursos.nota} desc nulls last`, asc(radarConcursos.titulo));
    const porBanca = new Map<string, { chave: string | null; nome: string | null; concursos: { id: string; titulo: string; url: string; editalUrl: string | null; nota: number | null }[] }>();
    for (const c of linhas) {
      const chave = c.banca ? chaveBanca(c.banca) || null : null;
      const k = chave ?? '';
      const grupo = porBanca.get(k) ?? { chave, nome: c.banca, concursos: [] };
      grupo.concursos.push({ id: c.id, titulo: c.titulo, url: c.url, editalUrl: c.editalUrl, nota: c.nota });
      porBanca.set(k, grupo);
    }
    // Bancas conhecidas primeiro (as sem banca, ainda não lidas pela IA, por último).
    const bancas = [...porBanca.values()].sort((a, b) => (a.chave === null ? 1 : 0) - (b.chave === null ? 1 : 0) || (a.chave ?? '').localeCompare(b.chave ?? ''));
    return { geradoEm: iso(agora), bancas };
  });

  r.rota('superRadarFontes', async ({ deps }) => ({ itens: await listarFontes(deps.db) }));

  r.rota('superRadarFontesImportar', async (ctx) => {
    const { deps, corpo, agora } = ctx;
    let resumo;
    try {
      resumo = await sincronizarFontesRadar(deps.db, corpo.fontes, agora);
    } catch (e) {
      throw falha('validacao', `O fontes.json não foi carregado: ${(e as Error).message.slice(0, 300)}`);
    }
    await auditarSuper(ctx, 'radar.fontes_importar', null, { depois: { ...resumo } });
    return { ...resumo, itens: await listarFontes(deps.db) };
  });

  r.rota('superRadarFonteAtiva', async (ctx) => {
    const { deps, params, corpo, agora } = ctx;
    const [f] = await deps.db
      .update(radarFontes)
      .set({ ativa: corpo.ativa, atualizadoEm: agora })
      .where(eq(radarFontes.id, params.id))
      .returning();
    if (!f) throw falha('nao_encontrado', 'Fonte do radar não encontrada.');
    await auditarSuper(ctx, 'radar.fonte_ativa', `radar_fonte:${f.slug}`, { depois: { ativa: corpo.ativa } });
    return itemFonte(f);
  });

  r.rota('superIaRadar', async ({ deps, agora }) => respostaIa(deps, agora));

  r.rota('superIaRadarSalvar', async (ctx) => {
    const { deps, corpo, usuario, agora } = ctx;
    await reconfirmar(deps, usuario, corpo.confirmacao, agora);
    const antes = await lerConfigIaRadar(deps.db);
    const novaChave = corpo.apiKey ?? null;
    const cfg = {
      apiKeyCifrada: novaChave ? cifrarChaveIaRadar(deps.config.segredoSessao, novaChave) : corpo.removerChave ? null : antes.apiKeyCifrada,
      chaveFinal: novaChave ? novaChave.slice(-4) : corpo.removerChave ? null : antes.chaveFinal,
      baseUrl: corpo.baseUrl.replace(/\/+$/, ''),
      modelo: corpo.modelo,
      tetoMensalCentavos: corpo.tetoMensalCentavos,
      entradaPorMilhaoCentavos: corpo.entradaPorMilhaoCentavos,
      saidaPorMilhaoCentavos: corpo.saidaPorMilhaoCentavos,
    };
    await gravarConfigIaRadar(deps.db, cfg, usuario.id, agora);
    // A auditoria nunca leva a chave, só se ela mudou.
    const semChave = ({ apiKeyCifrada: _c, ...resto }: typeof cfg) => resto;
    await auditarSuper(ctx, 'ia.radar_salvar', 'configuracao:radar_ia', {
      antes: { ...semChave(antes), temChave: !!antes.apiKeyCifrada },
      depois: { ...semChave(cfg), temChave: !!cfg.apiKeyCifrada, chaveTrocada: !!novaChave, chaveRemovida: corpo.removerChave },
    });
    return respostaIa(deps, agora);
  });
}
