/**
 * Plano da 2ª marca (M1): a apostila online. Reaproveita o conteúdo do Fuse Aprova: as matérias são os
 * temas da trilha do cargo (com o foco D46/D64 e as regras D52), o resumo são as mini-aulas do tema e
 * as questões são só as publicadas. O gabarito nunca vai junto da questão: sai só na resposta.
 */
import { and, asc, desc, eq, inArray, sql } from 'drizzle-orm';
import { schema } from '@fuse/db';
import type {
  ApostilaCargo,
  ApostilaMateriaResposta,
  ApostilaMateriaResumo,
  ApostilaMeResposta,
  ApostilaQuestao,
  ApostilaResponderResposta,
} from '@fuse/shared/api';
import { AulaQuestao } from '@fuse/shared/api';
import type { Letra } from '@fuse/shared';
import type { Usuario } from '../contexto.js';
import { falha } from '../http/erros.js';
import type { Db } from '../util.js';
import { comprouApostilas, precoDoProduto } from './apostilas.js';
import { consumirLimite } from './limitador.js';
import { focoNaArea, questaoDoFoco, type Foco } from './foco.js';
import { carregarQuestoes, questaoVisivel, type EscopoQuestoes } from './questoes.js';
import { estruturaDaTrilha, secaoNaTrilha } from './trilha.js';
import { concursoAtivo, modoEdital } from './usuario.js';

const { cargos, questoes, assuntos, provasOrigem, apostilaRespostas, usuarios } = schema;

/** exigirApostila: 402 sem o pedido `apostila_online` pago (quem pagou o Fuse Aprova não tem a apostila). */
export async function exigirApostila(db: Db, u: Pick<Usuario, 'id'>): Promise<void> {
  if (!(await comprouApostilas(db, u.id, 'apostila_online'))) {
    throw falha('sem_acesso', 'Sua apostila ainda não está liberada. Faça o Pix para abrir todas as matérias.');
  }
}

/** Cargos que o aluno pode escolher: os ativos do concurso; com o edital, só os do edital. */
export async function cargosDaApostila(db: Db): Promise<ApostilaCargo[]> {
  const concurso = await concursoAtivo(db);
  if (!concurso) return [];
  const lista = await db
    .select({ id: cargos.id, nome: cargos.nome, area: cargos.area, generico: cargos.generico })
    .from(cargos)
    .where(and(eq(cargos.concursoId, concurso.id), eq(cargos.ativo, true)))
    .orderBy(asc(cargos.nome));
  const edital = modoEdital(concurso);
  return lista.filter((c) => !(edital && c.generico)).map(({ id, nome, area }) => ({ id, nome, area }));
}

async function cargoDe(db: Db, u: Pick<Usuario, 'cargoId'>): Promise<ApostilaCargo | null> {
  if (!u.cargoId) return null;
  const [c] = await db.select({ id: cargos.id, nome: cargos.nome, area: cargos.area }).from(cargos).where(eq(cargos.id, u.cargoId));
  return c ?? null;
}

export async function apostilaMe(db: Db, u: Usuario): Promise<ApostilaMeResposta> {
  const [comprado, cargo, precoCentavos] = await Promise.all([
    comprouApostilas(db, u.id, 'apostila_online'),
    cargoDe(db, u),
    precoDoProduto(db, 'apostila_online'),
  ]);
  return { id: u.id, nome: u.nome, email: u.email, comprado, dadosCompletos: !!u.cpf && !!u.celular, cargo, precoCentavos };
}

/**
 * Segurança (16/12/2026): cada cargo mostra as suas 8 questões por matéria; trocar de cargo à vontade
 * abriria quase o banco inteiro. A 1ª escolha é livre; depois, até 3 trocas a cada 30 dias.
 */
export const TROCAS_DE_CARGO = { max: 3, janelaMs: 30 * 86_400_000 } as const;

/** PATCH /apostila/me: o cargo precisa ser da lista de `cargosDaApostila`. */
export async function trocarCargoApostila(db: Db, u: Usuario, cargoId: string, agora: Date): Promise<Usuario> {
  const cargo = (await cargosDaApostila(db)).find((c) => c.id === cargoId);
  if (!cargo) throw falha('validacao', 'Escolha um cargo da lista.', { cargoId: 'Escolha um cargo da lista.' });
  if (u.cargoId === cargo.id) return u;
  if (u.cargoId) {
    const r = await consumirLimite(db, `apostila-cargo:u:${u.id}`, TROCAS_DE_CARGO.max, TROCAS_DE_CARGO.janelaMs, agora);
    if (!r.permitido) {
      const data = r.janelaFim.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
      throw falha('conflito', `Você já trocou de cargo ${TROCAS_DE_CARGO.max} vezes neste período. Poderá trocar de novo a partir de ${data}.`, {
        cargoId: 'Limite de trocas de cargo atingido.',
      });
    }
  }
  const concurso = await concursoAtivo(db);
  const [novo] = await db
    .update(usuarios)
    .set({ cargoId: cargo.id, area: cargo.area, concursoId: concurso!.id })
    .where(eq(usuarios.id, u.id))
    .returning();
  return novo!;
}

interface Materia extends ApostilaMateriaResumo {
  /** Área da unidade (null = matéria comum) e o foco que vale nela. */
  area: string | null;
  foco: Foco | null;
}

/** As matérias (temas) da trilha do aluno, na ordem da trilha, sem repetir. Sem cargo: só as comuns. */
async function materiasDe(db: Db, u: Pick<Usuario, 'concursoId' | 'area' | 'cargoId' | 'areasExtras'>): Promise<Materia[]> {
  const e = await estruturaDaTrilha(db, { concursoId: u.concursoId, area: u.area, cargoId: u.cargoId, areasExtras: [] });
  if (!e) return [];
  const ids = [...new Set(e.unidades.flatMap((x) => x.secoes.filter((s) => secaoNaTrilha(e, s.secao)).map((s) => s.secao.assuntoId)))];
  const nomes = ids.length
    ? new Map((await db.select({ id: assuntos.id, nome: assuntos.nome }).from(assuntos).where(inArray(assuntos.id, ids))).map((a) => [a.id, a.nome]))
    : new Map<string, string>();
  const vistas = new Set<string>();
  const lista: Materia[] = [];
  for (const x of e.unidades) {
    for (const s of x.secoes) {
      const id = s.secao.assuntoId;
      if (!secaoNaTrilha(e, s.secao) || vistas.has(id)) continue;
      vistas.add(id);
      const d = x.disciplina;
      lista.push({
        id,
        nome: nomes.get(id) ?? s.secao.titulo,
        disciplina: { id: d.id, slug: d.slug, nome: d.nome, cor: d.cor },
        area: x.unidade.area,
        foco: focoNaArea(e.foco, x.unidade.area),
      });
    }
  }
  return lista;
}

const resumoDaMateria = ({ id, nome, disciplina }: Materia): ApostilaMateriaResumo => ({ id, nome, disciplina });

export async function materiasDaApostila(db: Db, u: Usuario) {
  const [cargo, materias] = await Promise.all([cargoDe(db, u), materiasDe(db, u)]);
  return { cargo, materias: materias.map(resumoDaMateria) };
}

/** As questões da matéria que o aluno vê: publicadas, do concurso (D58), da área e do foco do cargo. */
function questoesDaMateriaSql(m: Materia, escopo: NonNullable<EscopoQuestoes>) {
  return and(
    eq(questoes.assuntoId, m.id),
    questaoVisivel(escopo),
    m.area ? sql`${questoes.areas} @> array[${m.area}]::text[]` : undefined,
    m.foco ? questaoDoFoco(m.foco) : undefined,
  );
}

/**
 * D72: a apostila de R$ 97 mostra até 8 questões por matéria; as demais ficam para os simulados e o
 * intensivão vendidos à parte. A escolha é estável: primeiro as da FAU (com fonte), depois as que têm
 * mini-aula, e o id desempata.
 */
export const QUESTOES_POR_MATERIA = 8;

async function idsDaMateria(db: Db, m: Materia, escopo: NonNullable<EscopoQuestoes>): Promise<string[]> {
  const rows = await db
    .select({ id: questoes.id })
    .from(questoes)
    .where(questoesDaMateriaSql(m, escopo))
    .orderBy(desc(sql`${questoes.origem} = 'fau_real'`), desc(sql`${questoes.aula} is not null`), asc(questoes.id))
    .limit(QUESTOES_POR_MATERIA);
  return rows.map((r) => r.id);
}

/** D72: as questões que a apostila mostra ao aluno (as 8 de cada matéria), fora dos simulados. */
export async function idsDaApostila(db: Db, u: Usuario): Promise<string[]> {
  const materias = await materiasDe(db, u);
  return (await Promise.all(materias.map((m) => idsDaMateria(db, m, { usuarioId: u.id })))).flat();
}

async function montarMateria(db: Db, m: Materia, escopo: NonNullable<EscopoQuestoes>, usuarioId: string | null): Promise<ApostilaMateriaResposta> {
  const [assunto] = await db
    .select({ nome: assuntos.nome, dicaTitulo: assuntos.dicaTitulo, dicaTexto: assuntos.dicaTexto, dicaExemplo: assuntos.dicaExemplo })
    .from(assuntos)
    .where(eq(assuntos.id, m.id));
  const ids = await idsDaMateria(db, m, escopo);
  const rows = await db
    .select({
      id: questoes.id,
      origem: questoes.origem,
      ano: provasOrigem.ano,
      textoApoio: questoes.textoApoio,
      enunciado: questoes.enunciado,
      alternativas: questoes.alternativas,
      aula: questoes.aula,
    })
    .from(questoes)
    .leftJoin(provasOrigem, eq(provasOrigem.id, questoes.provaOrigemId))
    .where(and(questoesDaMateriaSql(m, escopo), inArray(questoes.id, ids.length ? ids : ['00000000-0000-0000-0000-000000000000'])))
    .orderBy(desc(sql`${questoes.origem} = 'fau_real'`), desc(sql`${questoes.aula} is not null`), asc(questoes.id));
  const marcas = usuarioId && rows.length
    ? new Map(
        (
          await db
            .select({ questaoId: apostilaRespostas.questaoId, acertou: apostilaRespostas.acertou })
            .from(apostilaRespostas)
            .where(and(eq(apostilaRespostas.usuarioId, usuarioId), inArray(apostilaRespostas.questaoId, rows.map((r) => r.id))))
        ).map((r) => [r.questaoId, r.acertou]),
      )
    : new Map<string, boolean>();
  // A dica do tema abre a matéria; cada questão traz a sua mini-aula (aula fora do contrato ou repetida fica de fora).
  const exemplo = assunto?.dicaExemplo?.trim();
  const dica = assunto?.dicaTexto?.trim()
    ? AulaQuestao.safeParse({ titulo: assunto.dicaTitulo?.trim() || assunto.nome, texto: assunto.dicaTexto, exemplos: exemplo ? [exemplo] : [] })
    : undefined;
  const introducao = dica?.success ? dica.data : null;
  const textos = new Set<string>(introducao ? [introducao.texto] : []);
  const questoesDaMateria: ApostilaQuestao[] = rows.map((r) => {
    const marca = marcas.get(r.id);
    const a = AulaQuestao.safeParse(r.aula);
    const aula = a.success && !textos.has(a.data.texto) ? a.data : null;
    if (aula) textos.add(aula.texto);
    return {
      id: r.id,
      origem: r.origem,
      ano: r.origem === 'fau_real' ? (r.ano ?? null) : null,
      textoApoio: r.textoApoio,
      enunciado: r.enunciado,
      alternativas: r.alternativas,
      marcacao: marca === undefined ? null : marca ? 'acertou' : 'errou',
      aula,
    };
  });
  return { materia: resumoDaMateria(m), introducao, questoes: questoesDaMateria };
}

export async function materiaDaApostila(db: Db, u: Usuario, materiaId: string): Promise<ApostilaMateriaResposta> {
  const m = (await materiasDe(db, u)).find((x) => x.id === materiaId);
  if (!m) throw falha('nao_encontrado', 'Esta matéria não é do seu cargo.');
  return montarMateria(db, m, { usuarioId: u.id }, u.id);
}

/** Corrige a questão (que precisa ser da matéria `m`) e devolve o gabarito e a explicação. */
async function corrigir(db: Db, m: Materia, escopo: NonNullable<EscopoQuestoes>, questaoId: string, letra: Letra) {
  const dela = (await idsDaMateria(db, m, escopo)).includes(questaoId);
  const q = dela ? (await carregarQuestoes(db, [questaoId], { soVisiveis: true, escopo })).get(questaoId) : undefined;
  if (!q) throw falha('nao_encontrado', 'Questão não encontrada.');
  return { acertou: letra === q.gabarito, gabarito: q.gabarito, explicacao: q.explicacao };
}

/** POST /apostila/responder: corrige e guarda a última marcação "acertei / errei". */
export async function responderApostila(db: Db, u: Usuario, questaoId: string, letra: Letra, agora: Date): Promise<ApostilaResponderResposta> {
  const [q] = await db.select({ assuntoId: questoes.assuntoId }).from(questoes).where(eq(questoes.id, questaoId));
  const m = q ? (await materiasDe(db, u)).find((x) => x.id === q.assuntoId) : undefined;
  if (!m) throw falha('nao_encontrado', 'Questão não encontrada.');
  const r = await corrigir(db, m, { usuarioId: u.id }, questaoId, letra);
  await db
    .insert(apostilaRespostas)
    .values({ usuarioId: u.id, questaoId, acertou: r.acertou, respondidaEm: agora })
    .onConflictDoUpdate({
      target: [apostilaRespostas.usuarioId, apostilaRespostas.questaoId],
      set: { acertou: r.acertou, respondidaEm: agora },
    });
  return r;
}

