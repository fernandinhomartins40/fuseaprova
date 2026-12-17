/**
 * Questões para o aluno. Regra de ouro: só `publicada`, de prova de origem ativa (ou autoral),
 * e o gabarito nunca vai junto antes da resposta (exceto cifrado no pacote offline).
 * D58: com escopo, a questão de prova só aparece se a banca dela alimenta o concurso.
 */
import { and, eq, isNull, or, sql, type SQL } from 'drizzle-orm';
import { schema } from '@fuse/db';
import { cifrarTexto, textoChipOrigem, type Letra, type SlugDisciplina } from '@fuse/shared';
import { chavesBancasDoConcurso, EDITAIS } from '@fuse/shared/editais';
import type { AulaQuestao, QuestaoParaAluno } from '@fuse/shared/api';
import { emUuids, type Db } from '../util.js';

const { questoes, provasOrigem, disciplinas, assuntos, concursos, usuarios } = schema;

/**
 * D58: de quem é a visão. `usuarioId`: o concurso do aluno (`usuarios.concurso_id`; sem ele, o
 * concurso ativo mais antigo, como em `concursoDoUsuario`). `concursoId`: um concurso dado.
 * `null`: todas as bancas (painel e rotinas que não são de um aluno).
 */
export type EscopoQuestoes = { usuarioId: string } | { concursoId: string } | null;

const ACENTOS = 'ÁÀÂÃÄÅÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇÑÝáàâãäåéèêëíìîïóòôõöúùûüçñý';
const SEM_ACENTO = 'AAAAAAEEEEIIIIOOOOOUUUUCNYaaaaaaeeeeiiiiooooouuuucny';

/** D58: a mesma conta de `chaveBanca` (shared), em SQL. */
export function chaveBancaSql(nome: SQL): SQL {
  return sql`(case when ${nome} ~* '^\\s*fau([^a-z0-9]|$)' then 'fau' else regexp_replace(lower(translate(${nome}, ${ACENTOS}, ${SEM_ACENTO})), '[^a-z0-9]', '', 'g') end)`;
}

/** Os pares (slug do concurso, chave da banca) dos pacotes de edital (D53, D58). */
function bancasDosEditais(): SQL {
  const pares = EDITAIS.flatMap((p) =>
    chavesBancasDoConcurso(p, '').map((chave) => sql`(${p.slug}::text, ${chave}::text)`),
  );
  return sql`(values ${sql.join(pares, sql`, `)})`;
}

function concursoDoEscopo(escopo: NonNullable<EscopoQuestoes>): SQL {
  if ('concursoId' in escopo) return sql`${escopo.concursoId}::uuid`;
  return sql`coalesce(
    (select uc.id from ${usuarios} uu join ${concursos} uc on uc.id = uu.concurso_id where uu.id = ${escopo.usuarioId}::uuid),
    (select ca.id from ${concursos} ca where ca.ativo order by ca.criado_em limit 1)
  )`;
}

/** D58: as chaves das bancas do concurso do escopo: as do pacote do edital e sempre a do próprio concurso. */
export function bancasDoEscopoSql(escopo: NonNullable<EscopoQuestoes>): SQL {
  const editais = bancasDosEditais();
  const cid = concursoDoEscopo(escopo);
  return sql`select eb.chave from ${concursos} cb join ${editais} as eb(slug, chave) on eb.slug = cb.slug where cb.id = ${cid}
    union all
    select ${chaveBancaSql(sql`cs.banca`)} from ${concursos} cs where cs.id = ${cid}`;
}

/** Condição SQL de questão visível ao aluno (D58: com escopo, só das bancas do concurso). */
export function questaoVisivel(escopo: EscopoQuestoes = null): SQL {
  const daBanca = escopo
    ? sql` and ${chaveBancaSql(sql`po.banca`)} in (${bancasDoEscopoSql(escopo)})`
    : sql``;
  return and(
    eq(questoes.status, 'publicada'),
    or(
      isNull(questoes.provaOrigemId),
      sql`exists (select 1 from ${provasOrigem} po where po.id = ${questoes.provaOrigemId} and po.status = 'ativa'${daBanca})`,
    ),
  )!;
}

export interface QuestaoCompleta {
  aluno: QuestaoParaAluno;
  /** Gabarito (em questão anulada sem letra, a 1ª alternativa só para cumprir o contrato). */
  gabarito: Letra;
  /** D9: null só em questão anulada importada sem letra. */
  gabaritoReal: Letra | null;
  explicacao: string;
  dicaBolso: string | null;
  /** Dica do botão DICA (da questão ou do assunto). */
  dica: string | null;
  visivel: boolean;
  status: string;
  disciplina: SlugDisciplina;
  assuntoId: string;
}

/**
 * D28: a mini-aula da questão; sem ela, uma montada com a dica do assunto (a mesma do cartão
 * "Dica da lição"), para nenhuma questão ficar sem "Entenda o tema".
 */
export function aulaDaQuestao(
  q: { aula: AulaQuestao | null },
  a: { nome: string; dicaTitulo: string | null; dicaTexto: string | null; dicaExemplo: string | null },
): AulaQuestao | null {
  if (q.aula?.texto?.trim()) return q.aula;
  const texto = a.dicaTexto?.trim();
  if (!texto) return null;
  const exemplo = a.dicaExemplo?.trim();
  return { titulo: a.dicaTitulo?.trim() || a.nome, texto, exemplos: exemplo ? [exemplo] : [] };
}

/** Carrega questões por id (com os dados do chip de origem). `soVisiveis` filtra no SQL. */
export async function carregarQuestoes(
  db: Db,
  ids: readonly string[],
  opcoes: { soVisiveis?: boolean; revisao?: ReadonlySet<string>; escopo?: EscopoQuestoes } = {},
): Promise<Map<string, QuestaoCompleta>> {
  const mapa = new Map<string, QuestaoCompleta>();
  if (ids.length === 0) return mapa;
  const escopo = opcoes.escopo ?? null;
  const filtro = opcoes.soVisiveis
    ? and(emUuids(questoes.id, ids), questaoVisivel(escopo))
    : emUuids(questoes.id, ids);
  const rows = await db
    .select({
      q: questoes,
      d: disciplinas,
      a: {
        id: assuntos.id,
        nome: assuntos.nome,
        dicaTitulo: assuntos.dicaTitulo,
        dicaTexto: assuntos.dicaTexto,
        dicaExemplo: assuntos.dicaExemplo,
      },
      p: { orgao: provasOrigem.orgao, ano: provasOrigem.ano, cargo: provasOrigem.cargo, status: provasOrigem.status },
      visivel: sql<boolean>`${questaoVisivel(escopo)}`,
    })
    .from(questoes)
    .innerJoin(disciplinas, eq(disciplinas.id, questoes.disciplinaId))
    .innerJoin(assuntos, eq(assuntos.id, questoes.assuntoId))
    .leftJoin(provasOrigem, eq(provasOrigem.id, questoes.provaOrigemId))
    .where(filtro);
  for (const r of rows) {
    const dica = r.q.dica?.trim() || r.a.dicaTexto?.trim() || null;
    const prova = r.q.origem === 'fau_real' && r.p ? r.p : null;
    mapa.set(r.q.id, {
      aluno: {
        id: r.q.id,
        origem: r.q.origem,
        chipOrigem: textoChipOrigem({ origem: r.q.origem, orgao: prova?.orgao, ano: prova?.ano }),
        provaOrigem: prova ? { orgao: prova.orgao, ano: prova.ano, cargo: prova.cargo } : null,
        disciplina: { id: r.d.id, slug: r.d.slug, nome: r.d.nome, cor: r.d.cor },
        assunto: { id: r.a.id, nome: r.a.nome },
        dificuldade: r.q.dificuldade,
        textoApoio: r.q.textoApoio,
        enunciado: r.q.enunciado,
        alternativas: r.q.alternativas,
        temDica: Boolean(dica),
        aula: aulaDaQuestao(r.q, r.a),
        videoaula: r.q.videoaula,
        revisao: opcoes.revisao?.has(r.q.id) ?? false,
      },
      gabarito: r.q.gabarito ?? r.q.alternativas[0]?.letra ?? 'A',
      gabaritoReal: r.q.gabarito,
      // D77: questão da Quest sem explicação mostra o gabarito oficial e a dica do assunto.
      explicacao:
        r.q.explicacao?.trim() ||
        (r.q.gabarito ? `Gabarito oficial: ${r.q.gabarito}.${dica ? ` ${dica}` : ''}` : ''),
      dicaBolso: r.q.dicaBolso,
      dica,
      visivel: Boolean(r.visivel),
      status: r.q.status,
      disciplina: r.d.slug,
      assuntoId: r.a.id,
    });
  }
  return mapa;
}

/** Gabarito, explicação e dicas cifrados (JSON de `GabaritoOfflineClaro`, AAD = id da questão). */
export function cifrarCorrecao(chave: string, q: QuestaoCompleta): Promise<string> {
  const claro = JSON.stringify({ gabarito: q.gabarito, explicacao: q.explicacao, dicaBolso: q.dicaBolso, dica: q.dica });
  return cifrarTexto(chave, q.aluno.id, claro);
}

/** Na ordem pedida, só as encontradas. */
export function emOrdem<T>(ids: readonly string[], mapa: Map<string, T>): T[] {
  return ids.flatMap((id) => {
    const v = mapa.get(id);
    return v ? [v] : [];
  });
}
