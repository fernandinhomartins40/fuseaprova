/**
 * D52: questões autorais (Leis de Palmital, Professor e comuns fracos), dos arquivos
 * `dados/autorais/**\/<assunto>.json`. Entram como `rascunho`: o dono revisa e publica no painel.
 * D53: tudo vale para o concurso do pacote do edital (`--concurso`, Palmital se omitido).
 *
 * - `garantirEstruturaAutoral`: os assuntos novos, a unidade "Leis de Palmital" e uma seção (3
 *   lições e o baú) por assunto, com os mesmos ids da migração 0023. A trilha só mostra a seção
 *   depois de uma lição de questões publicadas, e só para os cargos da regra (API, foco.ts).
 * - `importarAutorais`: valida (Zod do shared), mostra o antes e o depois e, com `confirmar`, grava.
 *   O id da questão vem do assunto e do enunciado: rodar de novo não duplica, e a questão que já
 *   existe não é tocada (pode já ter sido revisada no painel).
 */
import { createHash } from 'node:crypto';
import { and, count, eq, inArray, sql } from 'drizzle-orm';
import { AREAS_CARGO, type AreaCargo, type SlugDisciplina } from '@fuse/shared';
import {
  areasDoAssuntoAutoralNo,
  arquivoAutoralDo,
  cargosDivergentesNo,
  ordenarAlternativas,
  pacoteDoConcurso,
  type ArquivoAutoral,
  type AssuntoAutoral,
  type PacoteEdital,
} from '@fuse/shared/editais';
import type { BancoDados } from '../cliente.js';
import {
  assuntos,
  auditoria,
  concursos,
  disciplinas,
  licoes,
  questoes,
  secoes,
  unidades,
} from '../schema/tabelas.js';
import { idFixo } from '../seed/ids.js';
import {
  FORMATO_PACOTE,
  LICOES_NORMAIS_POR_SECAO,
  TITULO_AREA,
  TITULO_UNIDADE,
  validarPacote,
} from './pacote.js';

interface PlanoUnidade {
  chave: string;
  titulo: string;
  disciplina: SlugDisciplina;
  area: AreaCargo | null;
  ordem: number;
}

/** Palmital, o concurso dos comandos quando `--concurso` não vem. */
const SLUG_PADRAO = 'palmital-pr-2026';

/** Pacote do edital do concurso (erro claro quando o concurso ainda não tem pacote). */
export function pacoteDoImportador(slug: string = SLUG_PADRAO): PacoteEdital {
  const p = pacoteDoConcurso(slug);
  if (!p) throw new Error(`O concurso ${slug} não tem pacote em packages/shared/src/editais.`);
  return p;
}

/** Unidade da seção do assunto (as chaves e ordens são as do pacote de conteúdo). */
export function unidadeDoAssuntoAutoral(
  chave: string,
  a: AssuntoAutoral,
  p: PacoteEdital = pacoteDoImportador(),
): PlanoUnidade {
  if (a.disciplina !== 'especificos') {
    const i = (['portugues', 'matematica', 'gerais'] as const).indexOf(a.disciplina);
    return {
      chave: `trilha:${a.disciplina}`,
      titulo: TITULO_UNIDADE[a.disciplina],
      disciplina: a.disciplina,
      area: null,
      ordem: 10 + i,
    };
  }
  const leis = p.unidadeLeisLocais;
  if (leis && chave.startsWith(leis.prefixo))
    return {
      chave: leis.chave,
      titulo: leis.titulo,
      disciplina: 'especificos',
      area: leis.area,
      ordem: leis.ordem,
    };
  const area = areasDoAssuntoAutoralNo(p, a)[0]!;
  return {
    chave: `trilha:especificos:${area}`,
    titulo: TITULO_AREA[area],
    disciplina: 'especificos',
    area,
    ordem: 20 + AREAS_CARGO.indexOf(area),
  };
}

export interface ResumoEstrutura {
  assuntos: number;
  secoes: number;
  licoes: number;
}

/** Cria o que faltar (idempotente). Devolve o id do assunto de cada chave da regra. */
export async function garantirEstruturaAutoral(
  tx: BancoDados,
  p: PacoteEdital = pacoteDoImportador(),
): Promise<{ idAssunto: Map<string, string>; resumo: ResumoEstrutura }> {
  // Pelo slug: o concurso clonado no painel (D53) não tem o id fixo do seed.
  const [concurso] = await tx
    .select({ id: concursos.id })
    .from(concursos)
    .where(eq(concursos.slug, p.slug));
  if (!concurso)
    throw new Error(`Concurso ${p.slug} não existe: rode o seed ou crie no painel antes.`);
  const concursoId = concurso.id;
  const idDisciplina = new Map(
    (await tx.select({ id: disciplinas.id, slug: disciplinas.slug }).from(disciplinas)).map((d) => [
      d.slug,
      d.id,
    ]),
  );
  const resumo: ResumoEstrutura = { assuntos: 0, secoes: 0, licoes: 0 };
  const idAssunto = new Map<string, string>();
  const unidadesMexidas = new Set<string>();

  for (const [chave, a] of Object.entries(p.assuntosAutorais)) {
    const disciplinaId = idDisciplina.get(a.disciplina)!;
    const novos = await tx
      .insert(assuntos)
      .values({
        id: idFixo(`assunto:${a.disciplina}:${a.slug}`),
        disciplinaId,
        slug: a.slug,
        nome: a.nome,
      })
      .onConflictDoNothing()
      .returning({ id: assuntos.id });
    resumo.assuntos += novos.length;
    const [assunto] = await tx
      .select({ id: assuntos.id })
      .from(assuntos)
      .where(and(eq(assuntos.disciplinaId, disciplinaId), eq(assuntos.slug, a.slug)));
    idAssunto.set(chave, assunto!.id);

    const u = unidadeDoAssuntoAutoral(chave, a, p);
    const unidadeId = idFixo(`${u.chave}:${concursoId}`);
    await tx
      .insert(unidades)
      .values({
        id: unidadeId,
        concursoId,
        area: u.area,
        ordem: u.ordem,
        titulo: u.titulo,
        disciplinaId: idDisciplina.get(u.disciplina)!,
      })
      .onConflictDoNothing();
    const existentes = await tx.select().from(secoes).where(eq(secoes.unidadeId, unidadeId));
    if (existentes.some((s) => s.assuntoId === assunto!.id)) continue;
    const secaoId = idFixo(`secao:${unidadeId}:${assunto!.id}`);
    await tx.insert(secoes).values({
      id: secaoId,
      unidadeId,
      ordem: Math.max(0, ...existentes.map((s) => s.ordem)) + 1,
      titulo: a.nome,
      assuntoId: assunto!.id,
    });
    const plano = [
      ...Array.from({ length: LICOES_NORMAIS_POR_SECAO }, (_, k) => ({
        ordem: k + 1,
        tipo: 'normal' as const,
        titulo: `${a.nome} · Lição ${k + 1}`,
      })),
      { ordem: LICOES_NORMAIS_POR_SECAO + 1, tipo: 'bau' as const, titulo: 'Baú' },
    ];
    await tx.insert(licoes).values(
      plano.map((l) => ({
        id: idFixo(`licao:${secaoId}:${l.ordem}`),
        secaoId,
        tamanho: 5,
        ...l,
      })),
    );
    resumo.secoes++;
    resumo.licoes += plano.length;
    unidadesMexidas.add(unidadeId);
  }

  // O desafio fica depois da última seção da unidade (a trilha o puxa para a última visível).
  for (const unidadeId of unidadesMexidas) {
    const todas = await tx.select().from(secoes).where(eq(secoes.unidadeId, unidadeId));
    const ultima = todas.sort((a, b) => b.ordem - a.ordem)[0]!;
    const movidos = await tx
      .update(licoes)
      .set({ secaoId: ultima.id })
      .where(
        and(
          eq(licoes.tipo, 'desafio'),
          inArray(
            licoes.secaoId,
            todas.map((s) => s.id),
          ),
        ),
      )
      .returning({ id: licoes.id });
    if (movidos.length === 0) {
      const [u] = await tx
        .select({ titulo: unidades.titulo })
        .from(unidades)
        .where(eq(unidades.id, unidadeId));
      await tx.insert(licoes).values({
        id: idFixo(`desafio:${unidadeId}`),
        secaoId: ultima.id,
        ordem: 99,
        tipo: 'desafio',
        tamanho: 10,
        titulo: `Desafio: ${u!.titulo}`,
      });
      resumo.licoes++;
    }
  }
  if (unidadesMexidas.size) {
    // Invalida o pacote offline dos alunos, como o pacote de conteúdo.
    await tx
      .update(concursos)
      .set({ versaoConteudo: sql`${concursos.versaoConteudo} + 1` })
      .where(eq(concursos.id, concursoId));
  }
  return { idAssunto, resumo };
}

/** Id da questão autoral: o mesmo enunciado no mesmo assunto é a mesma questão. */
export function idQuestaoAutoral(assunto: string, enunciado: string): string {
  const texto = enunciado.normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim();
  return idFixo(`questao:autoral:${assunto}:${createHash('sha1').update(texto).digest('hex')}`);
}

export interface ArquivoLido {
  caminho: string;
  conteudo: unknown;
}

export interface LinhaImportacao {
  caminho: string;
  assunto: string;
  questoes: number;
  novas: number;
  existentes: number;
  repetidas: number;
  /** Os cargos do arquivo diferem da regra do shared (vale a regra). */
  cargosDivergentes: boolean;
}

export interface RelatorioImportacao {
  linhas: LinhaImportacao[];
  /** Questões autorais por status, antes e depois. */
  antes: Record<string, number>;
  depois: Record<string, number>;
  estrutura: ResumoEstrutura | null;
  gravado: boolean;
}

async function autoraisPorStatus(db: BancoDados): Promise<Record<string, number>> {
  const rows = await db
    .select({ status: questoes.status, n: count() })
    .from(questoes)
    .where(eq(questoes.origem, 'autoral'))
    .groupBy(questoes.status);
  return Object.fromEntries(rows.map((r) => [r.status, Number(r.n)]));
}

/** A questão como entra no banco: alternativas na ordem final e o gabarito que as acompanha. */
function questaoFinal(p: PacoteEdital, assunto: string, q: ArquivoAutoral['questoes'][number]) {
  const regra = p.assuntosAutorais[assunto]!;
  return {
    ...ordenarAlternativas(q.alternativas, q.gabarito, idQuestaoAutoral(assunto, q.enunciado)),
    regra,
    areas: areasDoAssuntoAutoralNo(p, regra),
    dificuldade: q.dificuldade ?? 2,
    textoApoio: q.textoApoio ?? null,
    enunciado: q.enunciado,
    // A fonte é a lei (nunca uma prova real): o aluno a vê no fim da explicação.
    explicacao: `${q.explicacao}

Fonte: ${q.fonte}`,
    aula: q.aula ?? null,
    dica: q.dica ?? q.aula?.macete ?? null,
    dicaBolso: q.dicaBolso ?? q.aula?.atencao ?? q.aula?.macete ?? null,
  };
}

/**
 * Valida os arquivos e devolve os problemas (vazio = ok): o Zod do formato e, depois, o mesmo
 * validador do `conteudo:aplicar`, com a questão já na forma final.
 */
export function validarArquivosAutorais(
  arquivos: readonly ArquivoLido[],
  p: PacoteEdital = pacoteDoImportador(),
): string[] {
  const ArquivoAutoral = arquivoAutoralDo(p);
  return arquivos.flatMap((a) => {
    const r = ArquivoAutoral.safeParse(a.conteudo);
    if (!r.success)
      return r.error.issues.map(
        (i) => `${a.caminho}: ${i.path.join('.') || '(arquivo)'}: ${i.message}`,
      );
    const regra = p.assuntosAutorais[r.data.assunto]!;
    const pacote = {
      formato: FORMATO_PACOTE,
      assuntos: [{ disciplina: regra.disciplina, slug: regra.slug, nome: regra.nome }],
      provas: [{ url: a.caminho, cargo: '', ano: null, orgao: '' }],
      questoes: r.data.questoes.map((q, i) => {
        const f = questaoFinal(p, r.data.assunto, q);
        return {
          ...f,
          prova: a.caminho,
          numero: i + 1,
          disciplina: regra.disciplina,
          assunto: regra.slug,
          status: 'rascunho' as const,
        };
      }),
    };
    return validarPacote(pacote).map((e) => `${a.caminho}: ${e}`);
  });
}

export async function importarAutorais(
  db: BancoDados,
  arquivos: readonly ArquivoLido[],
  opcoes: { confirmar: boolean; concurso?: string },
): Promise<RelatorioImportacao> {
  const p = pacoteDoImportador(opcoes.concurso);
  const ArquivoAutoral = arquivoAutoralDo(p);
  const erros = validarArquivosAutorais(arquivos, p);
  if (erros.length)
    throw new Error(
      `Arquivos inválidos (${erros.length} problemas):\n- ${erros.slice(0, 50).join('\n- ')}`,
    );
  const lidos = arquivos.map((a) => ({
    caminho: a.caminho,
    arq: ArquivoAutoral.parse(a.conteudo),
  }));
  const ids = lidos.flatMap((l) =>
    l.arq.questoes.map((q) => idQuestaoAutoral(l.arq.assunto, q.enunciado)),
  );
  const jaExistem = new Set(
    ids.length
      ? (await db.select({ id: questoes.id }).from(questoes).where(inArray(questoes.id, ids))).map(
          (r) => r.id,
        )
      : [],
  );
  const vistas = new Set<string>();
  const linhas: LinhaImportacao[] = [];
  const valores: {
    assunto: string;
    id: string;
    q: (typeof lidos)[number]['arq']['questoes'][number];
  }[] = [];
  for (const { caminho, arq } of lidos) {
    const linha: LinhaImportacao = {
      caminho,
      assunto: arq.assunto,
      questoes: arq.questoes.length,
      novas: 0,
      existentes: 0,
      repetidas: 0,
      cargosDivergentes: cargosDivergentesNo(p, arq),
    };
    for (const q of arq.questoes) {
      const id = idQuestaoAutoral(arq.assunto, q.enunciado);
      if (vistas.has(id)) linha.repetidas++;
      else if (jaExistem.has(id)) linha.existentes++;
      else {
        linha.novas++;
        valores.push({ assunto: arq.assunto, id, q });
      }
      vistas.add(id);
    }
    linhas.push(linha);
  }
  const antes = await autoraisPorStatus(db);
  if (!opcoes.confirmar) return { linhas, antes, depois: antes, estrutura: null, gravado: false };

  return db.transaction(async (tx) => {
    const { idAssunto, resumo } = await garantirEstruturaAutoral(tx, p);
    const idDisciplina = new Map(
      (await tx.select({ id: disciplinas.id, slug: disciplinas.slug }).from(disciplinas)).map(
        (d) => [d.slug, d.id],
      ),
    );
    for (const { assunto, id, q } of valores) {
      const { regra, ...f } = questaoFinal(p, assunto, q);
      await tx
        .insert(questoes)
        .values({
          id,
          origem: 'autoral',
          provaOrigemId: null,
          numeroOrigem: null,
          disciplinaId: idDisciplina.get(regra.disciplina)!,
          assuntoId: idAssunto.get(assunto)!,
          ...f,
          status: 'rascunho',
        })
        .onConflictDoNothing();
    }
    // D86: a questão que já existia passa a valer também na área dos cargos deste concurso. Só em
    // assunto criado para as autorais: a regra do pacote já o esconde de quem não é da profissão.
    for (const { arq } of lidos) {
      const regra = p.assuntosAutorais[arq.assunto]!;
      if (regra.slug !== arq.assunto || regra.disciplina !== 'especificos') continue;
      for (const area of areasDoAssuntoAutoralNo(p, regra))
        await tx
          .update(questoes)
          .set({ areas: sql`array_append(${questoes.areas}, ${area}::text)` })
          .where(
            and(
              eq(questoes.assuntoId, idAssunto.get(arq.assunto)!),
              eq(questoes.origem, 'autoral'),
              sql`not (${area}::text = any(${questoes.areas}))`,
            ),
          );
    }
    await tx.insert(auditoria).values({
      acao: 'autorais.importar',
      alvo: 'questoes',
      detalhes: {
        origem: 'cli:autorais:importar',
        concurso: p.slug,
        novas: valores.length,
        estrutura: resumo,
      },
      motivo: 'CLI autorais:importar',
      depois: { ids: valores.map((v) => v.id) },
    });
    return { linhas, antes, depois: await autoraisPorStatus(tx), estrutura: resumo, gravado: true };
  });
}

export function descreverImportacaoAutorais(r: RelatorioImportacao): string {
  const fmt = (x: Record<string, number>) =>
    Object.entries(x)
      .map(([k, v]) => `${k} ${v}`)
      .join(', ') || 'nenhuma';
  const saida = [`Questões autorais (D52): ${r.linhas.length} arquivos`];
  for (const l of r.linhas) {
    saida.push(
      `- ${l.caminho} · ${l.assunto}: ${l.questoes} questões, ${l.novas} novas, ${l.existentes} já no banco${l.repetidas ? `, ${l.repetidas} repetidas no arquivo` : ''}`,
    );
    if (l.cargosDivergentes)
      saida.push(
        '    AVISO: os cargos do arquivo diferem da regra do pacote do edital (vale a regra).',
      );
  }
  saida.push(`Antes: ${fmt(r.antes)}`);
  saida.push(`Depois: ${fmt(r.depois)}`);
  if (r.estrutura)
    saida.push(
      `Estrutura criada agora: ${r.estrutura.assuntos} assuntos, ${r.estrutura.secoes} seções, ${r.estrutura.licoes} lições.`,
    );
  return saida.join('\n');
}
