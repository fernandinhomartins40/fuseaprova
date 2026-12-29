/**
 * D46: foco no cargo. As questões de uma área vêm de provas de muitos cargos: a Saúde superior junta
 * médico, veterinário, psicólogo, dentista... Com o foco, a unidade específica da área do cargo
 * mostra só os temas que a FAU cobrou em provas da profissão do cargo, e as lições, o treino e o
 * simulado usam só as questões dessas provas.
 *
 * D64: o tema que o edital pede e que tem poucas questões da profissão usa as dos outros médicos (só
 * médicos) ou, se o tema for comum às profissões (SUS, vigilância), as de todos. Nunca as de outra
 * profissão num tema clínico. As revisões seguem a mesma regra.
 *
 * Cargo sem profissão conhecida, ou profissão com poucas questões no banco, fica sem foco, com a
 * área inteira. As áreas extras ("Estudar também para",
 * D36) e as unidades comuns (Português, Matemática e Gerais) não mudam.
 *
 * D77: a questão é de todas as provas em que caiu: a principal (`prova_origem_id`) e as de
 * `questoes_provas` (a mesma questão em provas de vários cargos).
 */
import { and, count, eq, inArray, isNotNull, notInArray, sql } from 'drizzle-orm';
import { schema } from '@fuse/db';
import {
  AREAS_CARGO,
  FAMILIA_MEDICA,
  profissaoDoNomeDeCargo,
  type AreaCargo,
  type Profissao,
} from '@fuse/shared';
import {
  EDITAIS,
  assuntoForaDoCargo,
  codigoDoCargo,
  pacoteDoConcurso,
  profissoesDoCargoNo,
  slugsComRegra,
  temasDoEditalNo,
} from '@fuse/shared/editais';
import type { Usuario } from '../contexto.js';
import { emUuids, type Db } from '../util.js';
import { questaoVisivel } from './questoes.js';
import { concursoDoUsuario, modoEdital, type Concurso } from './usuario.js';

const {
  assuntos,
  cargos,
  concursos,
  disciplinas,
  provasOrigem,
  questoes,
  questoesProvas,
  secoes,
  unidades,
  usuarios,
} = schema;

/** Questões do foco que um tema precisa ter para ficar na trilha: uma lição inteira (5). */
export const MIN_QUESTOES_TEMA = 5;
/** D64: o tema que o edital pede fica com menos que uma lição, para não sumir da trilha. */
export const MIN_QUESTOES_TEMA_EDITAL = 3;
/** Sem isto de questões no foco, ele não vale e fica a área inteira (temas: só cargo sem edital). */
export const MIN_TEMAS_FOCO = 3;
export const MIN_QUESTOES_FOCO = 20;
/** D105: com este tanto de questões da profissão, a trilha tem foco mesmo com um ou dois temas. */
export const MIN_QUESTOES_FOCO_POUCOS_TEMAS = 200;

/** Há questões e temas para a trilha ter foco? Com o edital, um tema da lista já basta. */
export function focoVale(temas: number, questoes: number, comEdital: boolean): boolean {
  // D105: sem a lista, um ou dois temas bastam se somam questões de sobra (Motorista: CTB e direção).
  const poucosTemas = comEdital || questoes >= MIN_QUESTOES_FOCO_POUCOS_TEMAS;
  return temas >= (poucosTemas ? 1 : MIN_TEMAS_FOCO) && questoes >= MIN_QUESTOES_FOCO;
}

export interface Foco {
  /** Área do cargo: o foco vale só nas unidades específicas dela. */
  area: AreaCargo;
  /** Provas de origem das profissões do cargo. */
  provas: string[];
  /** D64: provas de médico generalista e especialista, para os `temasDaFamilia` (vazio = o cargo não é de médico). */
  familia: string[];
  /** Temas do edital com poucas questões do cargo, completados com as da `familia`. */
  temasDaFamilia: string[];
  /** Temas do edital comuns às profissões (SUS), completados com as de todas as provas. */
  temasComuns: string[];
  /** Temas (assuntos) da área que ficam na trilha. */
  assuntos: ReadonlySet<string>;
  /** Questões do foco nesses temas. */
  questoes: number;
}

// O nome do cargo da prova não muda de profissão: a regra roda uma vez por nome.
const profissaoPorNome = new Map<string, Profissao | null>();
function profissaoDaProva(nome: string): Profissao | null {
  let p = profissaoPorNome.get(nome);
  if (p === undefined) {
    p = profissaoDoNomeDeCargo(nome);
    profissaoPorNome.set(nome, p);
  }
  return p;
}

/**
 * D64: temas de saúde com o mesmo conteúdo para toda profissão. Só neles a prova de outra profissão
 * serve. Ética, clínica, farmacologia e os demais mudam de profissão para profissão e ficam fora.
 */
const TEMAS_COMUNS_DA_SAUDE: ReadonlySet<string> = new Set([
  'sus-principios-e-diretrizes',
  'sus-lei-8080-8142',
  'sistemas-de-informacao-e-sus',
  'atencao-basica-pnab',
  'promocao-da-saude',
  'planejamento-em-saude',
  'historia-da-saude-publica',
  'vigilancia-em-saude',
  'doencas-transmissiveis',
  'visita-domiciliar',
  'gerenciamento-de-residuos',
  'biosseguranca-e-cme',
  'seguranca-do-trabalho-nrs',
  'atendimento-ao-publico',
]);

/** Fora da saúde, o tema do edital é legislação ou técnica, igual em qualquer prova. */
const temaComum = (area: AreaCargo, slug: string) =>
  !area.startsWith('saude') || TEMAS_COMUNS_DA_SAUDE.has(slug);

/** O foco para as questões de uma unidade da `area` (null = sem filtro). */
export function focoNaArea(foco: Foco | null | undefined, area: string | null): Foco | null {
  return foco && area === foco.area ? foco : null;
}

/**
 * Condição SQL: a questão veio de uma das `provas`, ou é autoral (sem prova). D52: a autoral entra
 * no foco pelo assunto; a de outro cargo some antes, com a seção (`assuntosForaDoCargo`).
 */
export function questaoDasProvas(provas: readonly string[]) {
  return sql`(${questoes.provaOrigemId} is null or ${questaoEmProvas(provas)})`;
}

/** D77: condição SQL: a questão caiu em uma das `provas` (a principal ou outra de `questoes_provas`). */
export function questaoEmProvas(provas: readonly string[]) {
  if (provas.length === 0) return sql`false`;
  return sql`(${emUuids(questoes.provaOrigemId, provas)} or exists (select 1 from ${questoesProvas}
    where ${questoesProvas.questaoId} = ${questoes.id} and ${emUuids(questoesProvas.provaOrigemId, provas)}))`;
}

/** D77: ids das questões que caíram em uma das `provas` além da principal (`questoes_provas`). */
export async function questoesNasOutrasProvas(
  db: Db,
  provas: readonly string[],
): Promise<Set<string>> {
  if (provas.length === 0) return new Set();
  const r = await db
    .select({ id: questoesProvas.questaoId })
    .from(questoesProvas)
    .where(emUuids(questoesProvas.provaOrigemId, provas));
  return new Set(r.map((x) => x.id));
}

/** Condição SQL: a questão específica pode ir para o aluno com este foco (D46, D64). */
export function questaoDoFoco(foco: Foco) {
  return sql`(${questaoDasProvas(foco.provas)}
    or (${emUuids(questoes.assuntoId, foco.temasDaFamilia)} and ${questaoEmProvas(foco.familia)})
    or ${emUuids(questoes.assuntoId, foco.temasComuns)})`;
}

/**
 * Condição SQL: a questão é específica da área do cargo e está fora do foco. Não vale para a questão
 * que também é de uma área extra do aluno (D36). Precisa do join com `disciplinas`.
 */
export function questaoForaDoFoco(foco: Foco, areasExtras: readonly AreaCargo[]) {
  const extras = areasExtras.filter((a) => a !== foco.area && AREAS_CARGO.includes(a));
  return and(
    eq(disciplinas.slug, 'especificos'),
    sql`${questoes.areas} @> array[${foco.area}]::text[]`,
    sql`not ${questaoDoFoco(foco)}`,
    extras.length
      ? sql`not (${questoes.areas} && ${sql.raw(`'{${extras.join(',')}}'`)}::text[])`
      : undefined,
  )!;
}

/**
 * D64: filtro das revisões do aluno. A questão errada antes do foco (ou antes de trocar de cargo)
 * continua guardada, mas não volta na revisão. Sem foco, não filtra nada.
 */
export async function revisaoNoFoco(db: Db, usuarioId: string) {
  const [u] = await db
    .select({
      concursoId: usuarios.concursoId,
      cargoId: usuarios.cargoId,
      area: usuarios.area,
      areasExtras: usuarios.areasExtras,
    })
    .from(usuarios)
    .where(eq(usuarios.id, usuarioId));
  const foco = u ? await focoAtualDoAluno(db, u) : null;
  return foco ? sql`not (${questaoForaDoFoco(foco, u!.areasExtras)})` : undefined;
}

/** D53: o concurso com o pacote do edital dele (null = concurso sem pacote). */
async function concursoComPacote(db: Db, concursoId: string) {
  const [c] = await db
    .select({ slug: concursos.slug, municipio: concursos.municipio, uf: concursos.uf })
    .from(concursos)
    .where(eq(concursos.id, concursoId));
  return { concurso: c ?? null, pacote: pacoteDoConcurso(c?.slug) };
}

/**
 * D52/D53: assuntos que saem da trilha e do simulado do concurso para o cargo: lei municipal sem
 * questão de prova do município do concurso, assunto autoral de outros cargos ou de outro concurso
 * e assunto autoral sem uma lição de questões publicadas.
 */
export async function assuntosForaDoCargo(
  db: Db,
  concursoId: string,
  nomeDoCargo: string | null,
): Promise<Set<string>> {
  const { concurso, pacote } = await concursoComPacote(db, concursoId);
  const codigo = pacote && nomeDoCargo ? codigoDoCargo(pacote, nomeDoCargo) : null;
  const doMunicipio = concurso
    ? sql`lower(${provasOrigem.municipio}) = lower(${concurso.municipio}) and coalesce(${provasOrigem.uf}, ${concurso.uf}) = ${concurso.uf}`
    : sql`false`;
  const visiveis = db
    .select({
      assuntoId: questoes.assuntoId,
      n: count().as('n'),
      local: sql<number>`count(*) filter (where ${doMunicipio})`.as('local'),
    })
    .from(questoes)
    .leftJoin(provasOrigem, eq(provasOrigem.id, questoes.provaOrigemId))
    .where(
      and(
        questaoVisivel({ concursoId }),
        // Só os assuntos com regra: contar todas as questões do concurso ficava lento com a Quest.
        inArray(
          questoes.assuntoId,
          db
            .select({ id: assuntos.id })
            .from(assuntos)
            .where(inArray(assuntos.slug, slugsComRegra(EDITAIS))),
        ),
      ),
    )
    .groupBy(questoes.assuntoId)
    .as('visiveis');
  const rows = await db
    .select({
      id: assuntos.id,
      slug: assuntos.slug,
      disciplina: disciplinas.slug,
      n: visiveis.n,
      local: visiveis.local,
    })
    .from(assuntos)
    .innerJoin(disciplinas, eq(disciplinas.id, assuntos.disciplinaId))
    .leftJoin(visiveis, eq(visiveis.assuntoId, assuntos.id))
    .where(inArray(assuntos.slug, slugsComRegra(EDITAIS)));
  return new Set(
    rows
      .filter((r) =>
        assuntoForaDoCargo(
          pacote,
          EDITAIS,
          { ...r, visiveis: Number(r.n ?? 0), doMunicipio: Number(r.local ?? 0) },
          codigo,
          MIN_QUESTOES_TEMA,
        ),
      )
      .map((r) => r.id),
  );
}

/** Os assuntos fora do cargo do aluno no concurso (sem cargo: só os que saem para todos). */
export async function assuntosForaDoAluno(
  db: Db,
  concursoId: string,
  cargoId: string | null | undefined,
): Promise<Set<string>> {
  const [cargo] = cargoId
    ? await db.select({ nome: cargos.nome }).from(cargos).where(eq(cargos.id, cargoId))
    : [];
  return assuntosForaDoCargo(db, concursoId, cargo?.nome ?? null);
}

/** Profissões do cargo pelo pacote do edital do concurso (D53). */
export async function profissoesDoCargoNoConcurso(
  db: Db,
  concursoId: string,
  nomeDoCargo: string,
): Promise<readonly Profissao[]> {
  return profissoesDoCargoNo((await concursoComPacote(db, concursoId)).pacote, nomeDoCargo);
}

/** Provas de origem das profissões de um cargo (vazio = cargo sem profissão conhecida). */
export async function provasDoCargo(
  db: Db,
  concursoId: string,
  nomeDoCargo: string,
): Promise<string[]> {
  return provasDasProfissoes(db, await profissoesDoCargoNoConcurso(db, concursoId, nomeDoCargo));
}

async function provasDasProfissoes(db: Db, profissoes: readonly Profissao[]): Promise<string[]> {
  if (profissoes.length === 0) return [];
  return (
    await db
      .select({ id: provasOrigem.id, cargo: provasOrigem.cargo })
      .from(provasOrigem)
      .where(isNotNull(provasOrigem.cargo))
  )
    .filter((p) => {
      const profissao = profissaoDaProva(p.cargo!);
      return profissao !== null && profissoes.includes(profissao);
    })
    .map((p) => p.id);
}

/** Foco da trilha de um cargo do concurso. */
export async function focoDoCargo(
  db: Db,
  cargo: { nome: string; area: AreaCargo; concursoId: string },
  edital: boolean,
  /** `assuntosForaDoCargo` do cargo, quando quem chama já calculou (o simulado). */
  foraDoCargo?: ReadonlySet<string>,
): Promise<Foco | null> {
  const { pacote } = await concursoComPacote(db, cargo.concursoId);
  const profissoes = profissoesDoCargoNo(pacote, cargo.nome);
  const provas = await provasDasProfissoes(db, profissoes);
  if (provas.length === 0) return null;
  const familia = profissoes.some((p) => FAMILIA_MEDICA.includes(p))
    ? await provasDasProfissoes(db, FAMILIA_MEDICA)
    : [];
  const doEdital = new Set(temasDoEditalNo(pacote, cargo.nome)?.especificos ?? []);
  const fora = foraDoCargo ?? (await assuntosForaDoCargo(db, cargo.concursoId, cargo.nome));

  // Temas das seções da área neste concurso (no modo edital, sem as "Fora do edital").
  const temasDaArea = db
    .select({ assuntoId: secoes.assuntoId })
    .from(secoes)
    .innerJoin(unidades, eq(unidades.id, secoes.unidadeId))
    .where(
      and(
        eq(unidades.concursoId, cargo.concursoId),
        eq(unidades.area, cargo.area),
        edital ? sql`${secoes.noEdital} is distinct from false` : undefined,
      ),
    );
  const doCargo = questaoDasProvas(provas);
  const porTema = await db
    .select({
      id: questoes.assuntoId,
      slug: assuntos.slug,
      todas: count(),
      doCargo: sql<number>`count(*) filter (where ${doCargo})`,
      daFamilia: sql<number>`count(*) filter (where ${doCargo} or ${questaoEmProvas(familia)})`,
    })
    .from(questoes)
    .innerJoin(assuntos, eq(assuntos.id, questoes.assuntoId))
    .where(
      and(
        questaoVisivel({ concursoId: cargo.concursoId }),
        // `= any` e não `@>`: com o `@>` o Postgres usava o índice GIN e lia o heap do disco (62 s
        // num cargo); assim lê só questoes_assunto_cobertura_idx (1 s). Mesmo resultado.
        sql`${cargo.area} = any(${questoes.areas})`,
        inArray(questoes.assuntoId, temasDaArea),
        // D52: sem lei de outra cidade nem autoral de outro cargo.
        fora.size ? notInArray(questoes.assuntoId, [...fora]) : undefined,
      ),
    )
    .groupBy(questoes.assuntoId, assuntos.slug);
  const temas: string[] = [];
  const temasDaFamilia: string[] = [];
  const temasComuns: string[] = [];
  let total = 0;
  for (const t of porTema) {
    const [n, daFamilia, todas] = [Number(t.doCargo), Number(t.daFamilia), Number(t.todas)];
    let usa = n;
    // D64: tema do edital com poucas questões do cargo: outros médicos, ou todos se o tema é comum.
    if (n < MIN_QUESTOES_TEMA && doEdital.has(t.slug)) {
      const comum = temaComum(cargo.area, t.slug);
      if (daFamilia > n && (daFamilia >= MIN_QUESTOES_TEMA || !comum)) {
        temasDaFamilia.push(t.id);
        usa = daFamilia;
      } else if (comum) {
        temasComuns.push(t.id);
        usa = todas;
      }
    }
    if (usa < (doEdital.has(t.slug) ? MIN_QUESTOES_TEMA_EDITAL : MIN_QUESTOES_TEMA)) continue;
    temas.push(t.id);
    total += usa;
  }
  // Com o edital, a lista de temas já diz o que é do cargo, mesmo que sejam só um ou dois.
  if (!focoVale(temas.length, total, doEdital.size > 0)) return null;
  return {
    area: cargo.area,
    provas,
    familia,
    temasDaFamilia,
    temasComuns,
    assuntos: new Set(temas),
    questoes: total,
  };
}

/** Foco do cargo do aluno no concurso da trilha (null = área inteira, como antes da D46). */
export async function focoDoAluno(
  db: Db,
  u: { cargoId?: string | null | undefined; area: AreaCargo | null },
  concurso: Pick<Concurso, 'id' | 'status' | 'editalPublicadoEm'>,
): Promise<Foco | null> {
  if (!u.cargoId || !u.area) return null;
  const [cargo] = await db
    .select({ nome: cargos.nome, area: cargos.area, concursoId: cargos.concursoId })
    .from(cargos)
    .where(eq(cargos.id, u.cargoId));
  // Só o cargo do concurso da trilha e da mesma área dela (dado incoerente = sem foco).
  if (!cargo || cargo.concursoId !== concurso.id || cargo.area !== u.area) return null;
  return focoDoCargo(db, cargo, modoEdital(concurso));
}

/** Foco do aluno no concurso dele (para quem não tem a trilha montada à mão, como o sync). */
export async function focoAtualDoAluno(
  db: Db,
  u: Pick<Usuario, 'concursoId' | 'cargoId' | 'area'>,
): Promise<Foco | null> {
  const concurso = await concursoDoUsuario(db, u);
  return concurso ? focoDoAluno(db, u, concurso) : null;
}
