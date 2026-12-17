/**
 * Pacote de conteúdo (D15): questões OFICIAIS de provas da banca, já com assunto, áreas,
 * dica, explicação e dica de bolso, num JSON que roda igual em dev e em produção.
 *
 *   pnpm --filter @fuse/db conteudo:aplicar <pacote.json> [--simular] [--status-prova <status>]
 *
 * O pacote é a fonte da verdade do texto: aplicar de novo atualiza as mesmas linhas
 * (ids determinísticos), nunca duplica. Uma questão que o admin `retirou` continua retirada.
 *
 * Quarentena (D57): a prova de origem nova entra `ativa` quando é da FAU e `quarentena`
 * quando é de outra banca (ou com o status de `--status-prova`). Prova em quarentena não
 * aparece para o aluno nem conta para montar a trilha. Aplicar de novo não muda o status de
 * uma prova que já existe: tirar da quarentena é uma decisão do dono, feita no painel.
 *
 * Vários concursos (D77): a prova com `fonte: 'quest'` entra sempre em quarentena (salvo
 * `--status-prova`). Toda questão ganha `hash_texto` e a lista das provas em que caiu
 * (`questoes_provas`: a principal e as `outrasProvas`). Se já existe questão publicada com o
 * mesmo texto em prova da mesma banca, a nova não é criada: a prova só entra na lista da que
 * existe e conta como `repetidas`.
 *
 * A trilha é montada a partir das questões publicadas:
 * - Português, Matemática e Gerais: uma unidade comum (área null) por disciplina;
 * - Específicos: uma unidade por área de cargo;
 * - uma seção por assunto com pelo menos `MIN_QUESTOES_SECAO` questões visíveis
 *   (das específicas, contando só as da área), na ordem dos assuntos do pacote;
 * - 3 lições normais e um baú por seção, e o desafio (10 questões) no fim da unidade.
 */
import { and, eq, isNull, ne, or, sql } from 'drizzle-orm';
import {
  AREAS_CARGO,
  FONTES_COLETA,
  hashTexto,
  letrasEmOrdem,
  SLUGS_DISCIPLINA,
  STATUS_PROVA_ORIGEM,
  type AreaCargo,
  type FonteColeta,
  type Letra,
  type SlugDisciplina,
  type StatusProvaOrigem,
} from '@fuse/shared';
import { chaveBanca, chavesBancasDoConcurso, pacoteDoConcurso } from '@fuse/shared/editais';
import type { BancoDados } from '../cliente.js';
import {
  assuntos,
  concursos,
  disciplinas,
  licoes,
  provasOrigem,
  questoes,
  questoesProvas,
  secoes,
  unidades,
} from '../schema/tabelas.js';
import { linhasProvasOrigem } from '../seed/catalogo.js';
import { idFixo } from '../seed/ids.js';

export const FORMATO_PACOTE = 'fuse-aprova/conteudo@1';
/** A banca das provas do pacote quando ele não diz qual é (os pacotes da FAU não dizem). */
export const BANCA_FAU = 'FAU-Unicentro';
export const MIN_QUESTOES_SECAO = 5;
export const LICOES_NORMAIS_POR_SECAO = 3;

const STATUS_PACOTE = ['publicada', 'revisao', 'rascunho', 'anulada'] as const;
type StatusPacote = (typeof STATUS_PACOTE)[number];

export interface AssuntoPacote {
  disciplina: SlugDisciplina;
  slug: string;
  nome: string;
  dicaTitulo?: string | null;
  dicaTexto?: string | null;
  dicaExemplo?: string | null;
}

export interface ProvaPacote {
  /** URL da página da prova (PCI). É a chave da prova. */
  url: string;
  cargo: string;
  ano: number | null;
  /** Como o PCI escreve, com a UF no fim: "Pref. Pinhalão/PR". */
  orgao: string;
  /** Banca da prova (D57). Sem ela, a prova é da FAU. */
  banca?: string;
  /** D77: de onde veio a prova (padrão `pci`). `quest` entra sempre em quarentena. */
  fonte?: FonteColeta;
  /** D77: município e UF da prova, quando o `orgao` não os traz no formato do PCI. */
  municipio?: string;
  uf?: string;
}

export interface QuestaoPacote {
  prova: string;
  numero: number;
  disciplina: SlugDisciplina;
  assunto: string;
  areas: AreaCargo[];
  dificuldade: 1 | 2 | 3;
  textoApoio: string | null;
  enunciado: string;
  alternativas: { letra: Letra; texto: string }[];
  gabarito: Letra | null;
  status: StatusPacote;
  anuladaMotivo?: string | null;
  dica: string | null;
  explicacao: string | null;
  dicaBolso: string | null;
  /** D77: a mesma questão em outras provas do pacote (url da prova e número nela). */
  outrasProvas?: { prova: string; numero: number }[];
}

export interface PacoteConteudo {
  formato: typeof FORMATO_PACOTE;
  assuntos: AssuntoPacote[];
  provas: ProvaPacote[];
  questoes: QuestaoPacote[];
}

export const TITULO_UNIDADE: Record<Exclude<SlugDisciplina, 'especificos'>, string> = {
  portugues: 'Língua Portuguesa',
  matematica: 'Matemática e Raciocínio Lógico',
  gerais: 'Conhecimentos Gerais',
};

export const TITULO_AREA: Record<AreaCargo, string> = {
  administrativo: 'Específicos: Administrativo',
  saude_medio: 'Específicos: Saúde (nível médio)',
  saude_superior: 'Específicos: Saúde (nível superior)',
  educacao: 'Específicos: Educação',
  operacional: 'Específicos: Operacional',
  servicos_gerais: 'Específicos: Serviços gerais',
  social_juridico: 'Específicos: Social e jurídico',
};

/** Valida o JSON do pacote e devolve a lista de problemas (vazia = ok). */
export function validarPacote(p: unknown): string[] {
  const erros: string[] = [];
  const x = p as Partial<PacoteConteudo>;
  if (!x || x.formato !== FORMATO_PACOTE) return [`formato diferente de ${FORMATO_PACOTE}`];
  if (!Array.isArray(x.assuntos) || !Array.isArray(x.provas) || !Array.isArray(x.questoes))
    return ['assuntos, provas e questoes têm de ser listas'];
  const chavesAssunto = new Set<string>();
  for (const a of x.assuntos) {
    if (!SLUGS_DISCIPLINA.includes(a.disciplina))
      erros.push(`assunto ${a.slug}: disciplina inválida`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.slug ?? ''))
      erros.push(`assunto "${a.slug}": slug inválido`);
    if (!a.nome?.trim()) erros.push(`assunto ${a.slug}: sem nome`);
    chavesAssunto.add(`${a.disciplina}:${a.slug}`);
  }
  for (const p of x.provas) {
    if (p.banca !== undefined && !(typeof p.banca === 'string' && p.banca.trim()))
      erros.push(`prova ${p.url}: banca vazia`);
    if (p.fonte !== undefined && !FONTES_COLETA.includes(p.fonte))
      erros.push(`prova ${p.url}: fonte inválida`);
    if (p.uf !== undefined && !/^[A-Z]{2}$/.test(p.uf)) erros.push(`prova ${p.url}: UF inválida`);
  }
  const urls = new Set(x.provas.map((p) => p.url));
  const daQuest = new Set(x.provas.filter((p) => p.fonte === 'quest').map((p) => p.url));
  const vistas = new Set<string>();
  for (const q of x.questoes) {
    const ref = `${q.prova} #${q.numero}`;
    if (!urls.has(q.prova)) erros.push(`${ref}: prova fora da lista de provas`);
    for (const o of q.outrasProvas ?? []) {
      if (!urls.has(o.prova)) erros.push(`${ref}: outra prova ${o.prova} fora da lista de provas`);
      if (!Number.isInteger(o.numero)) erros.push(`${ref}: número inválido em outra prova`);
    }
    if (vistas.has(ref)) erros.push(`${ref}: repetida`);
    vistas.add(ref);
    if (!STATUS_PACOTE.includes(q.status)) erros.push(`${ref}: status inválido`);
    if (!chavesAssunto.has(`${q.disciplina}:${q.assunto}`))
      erros.push(`${ref}: assunto ${q.disciplina}:${q.assunto} fora da lista`);
    const letras = q.alternativas?.map((a) => a.letra) ?? [];
    if (!letrasEmOrdem(letras))
      erros.push(`${ref}: alternativas têm de ser de 2 a 5, de A em diante`);
    if (q.alternativas?.some((a) => !a.texto?.trim())) erros.push(`${ref}: alternativa vazia`);
    if (!q.enunciado?.trim()) erros.push(`${ref}: sem enunciado`);
    if (q.status !== 'anulada' && !(q.gabarito && letras.includes(q.gabarito)))
      erros.push(`${ref}: sem gabarito`);
    if (q.areas?.some((a) => !AREAS_CARGO.includes(a))) erros.push(`${ref}: área inválida`);
    if (q.disciplina === 'especificos' && !q.areas?.length)
      erros.push(`${ref}: específica sem área`);
    if (![1, 2, 3].includes(q.dificuldade)) erros.push(`${ref}: dificuldade inválida`);
    // PRD 7.4: nada é publicado sem dica, explicação (e revisão). D77 (plano §8): a questão da
    // Quest pode entrar sem eles; o aluno vê o gabarito oficial e a dica do assunto.
    if (
      q.status === 'publicada' &&
      !daQuest.has(q.prova) &&
      !(q.dica?.trim() && q.explicacao?.trim() && q.dicaBolso?.trim())
    )
      erros.push(`${ref}: publicada sem dica, explicação ou dica de bolso`);
  }
  return erros;
}

export function idQuestaoPacote(provaOrigemId: string, numero: number): string {
  return idFixo(`questao:prova:${provaOrigemId}:${numero}`);
}

export interface ResumoPacote {
  provas: number;
  assuntos: number;
  questoes: Record<StatusPacote, number>;
  retiradasMantidas: number;
  /** D77: questões com o mesmo texto de uma publicada da mesma banca (não criadas de novo). */
  repetidas: number;
  unidades: number;
  secoes: number;
  licoes: number;
  versaoConteudo: number;
}

/** D57: a banca é da FAU? (O nome no acervo pode vir como "FAU", "FAU-Unicentro"…) */
export function bancaEhFau(banca: string | undefined): boolean {
  return banca === undefined || /^fau\b/i.test(banca.trim());
}

/** D57: status com que uma prova NOVA entra no banco. D77: a da Quest sempre em quarentena. */
export function statusProvaNova(
  banca: string | undefined,
  statusProva?: StatusProvaOrigem,
  fonte?: FonteColeta,
): StatusProvaOrigem {
  if (statusProva) return statusProva;
  return bancaEhFau(banca) && fonte !== 'quest' ? 'ativa' : 'quarentena';
}

export interface OpcoesPacote {
  /** D57: status das provas novas; sem ele, `ativa` para a FAU e `quarentena` para as outras. */
  statusProva?: StatusProvaOrigem;
}

/** D53: `slugConcurso` é o slug do concurso da trilha (Palmital se omitido). */
export async function aplicarPacote(
  db: BancoDados,
  pacote: PacoteConteudo,
  slugConcurso = 'palmital-pr-2026',
  opcoes: OpcoesPacote = {},
): Promise<ResumoPacote> {
  if (opcoes.statusProva && !STATUS_PROVA_ORIGEM.includes(opcoes.statusProva))
    throw new Error(`Status de prova inválido: ${opcoes.statusProva}`);
  const erros = validarPacote(pacote);
  if (erros.length) throw new Error(`Pacote inválido:\n- ${erros.slice(0, 30).join('\n- ')}`);

  return db.transaction(async (tx) => {
    // Pelo slug: o concurso clonado no painel (D53) não tem o id fixo do seed.
    const [concurso] = await tx.select().from(concursos).where(eq(concursos.slug, slugConcurso));
    if (!concurso) throw new Error(`Concurso ${slugConcurso} não existe: rode o seed antes.`);
    const concursoId = concurso.id;
    const idDisciplina = Object.fromEntries(
      (await tx.select({ id: disciplinas.id, slug: disciplinas.slug }).from(disciplinas)).map(
        (d) => [d.slug, d.id],
      ),
    ) as Record<SlugDisciplina, string>;

    /* ------------------------------------------------------------ provas */
    const linhas = linhasProvasOrigem({
      certames: [],
      provas_pci_amostra: pacote.provas.map((p) => ({ ...p, ano: p.ano ?? 0 })),
    });
    for (const [i, l] of linhas.entries()) {
      const prova = pacote.provas[i]!;
      const ano = prova.ano;
      const banca = prova.banca?.trim() || BANCA_FAU;
      // O status só vale para a prova nova: o conflito abaixo não mexe nele.
      const status = statusProvaNova(prova.banca, opcoes.statusProva, prova.fonte);
      const local = {
        ...(prova.municipio ? { municipio: prova.municipio } : {}),
        ...(prova.uf ? { uf: prova.uf } : {}),
      };
      await tx
        .insert(provasOrigem)
        .values({ ...l, ...local, fonte: prova.fonte ?? l.fonte, banca, ano, status })
        .onConflictDoUpdate({
          target: provasOrigem.id,
          set: {
            cargo: l.cargo,
            ano,
            orgao: l.orgao,
            uf: sql`coalesce(${prova.uf ?? l.uf}, ${provasOrigem.uf})`,
            ...(prova.municipio ? { municipio: prova.municipio } : {}),
            urlPagina: l.urlPagina,
          },
        });
    }
    const idProva = new Map(pacote.provas.map((p, i) => [p.url, linhas[i]!.id]));
    const bancaDaProva = new Map(
      pacote.provas.map((p) => [p.url, chaveBanca(p.banca?.trim() || BANCA_FAU)]),
    );

    /* ---------------------------------------------------------- assuntos */
    for (const a of pacote.assuntos) {
      const dica = {
        dicaTitulo: a.dicaTitulo ?? null,
        dicaTexto: a.dicaTexto ?? null,
        dicaExemplo: a.dicaExemplo ?? null,
      };
      await tx
        .insert(assuntos)
        .values({
          id: idFixo(`assunto:${a.disciplina}:${a.slug}`),
          disciplinaId: idDisciplina[a.disciplina],
          slug: a.slug,
          nome: a.nome,
          ...dica,
        })
        .onConflictDoUpdate({
          target: [assuntos.disciplinaId, assuntos.slug],
          // A dica do assunto só é trocada quando o pacote traz uma.
          set: {
            nome: a.nome,
            ...(a.dicaTexto ? dica : {}),
          },
        });
    }
    const idAssunto = new Map(
      (
        await tx
          .select({ id: assuntos.id, slug: assuntos.slug, d: assuntos.disciplinaId })
          .from(assuntos)
      ).map((a) => [`${a.d}:${a.slug}`, a.id]),
    );

    /* ---------------------------------------------------------- questões */
    const contagem: Record<StatusPacote, number> = {
      publicada: 0,
      revisao: 0,
      rascunho: 0,
      anulada: 0,
    };
    let retiradasMantidas = 0;
    let repetidas = 0;
    const agora = new Date();
    for (const q of pacote.questoes) {
      const provaOrigemId = idProva.get(q.prova)!;
      const disciplinaId = idDisciplina[q.disciplina];
      const id = idQuestaoPacote(provaOrigemId, q.numero);
      const hash = await hashTexto(q.enunciado, q.alternativas);
      const provasDaQuestao = [
        { provaOrigemId, numero: q.numero },
        ...(q.outrasProvas ?? []).map((o) => ({
          provaOrigemId: idProva.get(o.prova)!,
          numero: o.numero,
        })),
      ];
      const [atual] = await tx
        .select({ status: questoes.status, publicadoEm: questoes.publicadoEm })
        .from(questoes)
        .where(eq(questoes.id, id));
      if (!atual) {
        // D77: mesma questão já publicada em prova da mesma banca? Só acrescenta a prova.
        const iguais = await tx
          .select({ id: questoes.id, banca: provasOrigem.banca })
          .from(questoes)
          .innerJoin(provasOrigem, eq(provasOrigem.id, questoes.provaOrigemId))
          .where(and(eq(questoes.hashTexto, hash), eq(questoes.status, 'publicada')));
        const igual = iguais.find((x) => chaveBanca(x.banca) === bancaDaProva.get(q.prova));
        if (igual) {
          await tx
            .insert(questoesProvas)
            .values(provasDaQuestao.map((p) => ({ questaoId: igual.id, ...p })))
            .onConflictDoNothing();
          repetidas++;
          continue;
        }
      }
      const conteudo = {
        disciplinaId,
        assuntoId: idAssunto.get(`${disciplinaId}:${q.assunto}`)!,
        areas: q.areas,
        dificuldade: q.dificuldade,
        textoApoio: q.textoApoio,
        enunciado: q.enunciado,
        alternativas: q.alternativas,
        gabarito: q.gabarito,
        dica: q.dica,
        explicacao: q.explicacao,
        dicaBolso: q.dicaBolso,
        hashTexto: hash,
        anuladaMotivo:
          q.status === 'anulada'
            ? (q.anuladaMotivo ?? 'Anulada pela banca no gabarito definitivo.')
            : null,
      };
      const status = atual?.status === 'retirada' ? 'retirada' : q.status;
      if (status === 'retirada') retiradasMantidas++;
      else contagem[q.status]++;
      const publicadoEm = status === 'publicada' ? (atual?.publicadoEm ?? agora) : null;
      await tx
        .insert(questoes)
        .values({
          id,
          origem: 'fau_real',
          provaOrigemId,
          numeroOrigem: q.numero,
          ...conteudo,
          status,
          publicadoEm,
        })
        .onConflictDoUpdate({
          target: questoes.id,
          set: {
            ...conteudo,
            status,
            publicadoEm,
            versao: sql`${questoes.versao} + 1`,
            atualizadoEm: agora,
          },
        });
      await tx
        .insert(questoesProvas)
        .values(provasDaQuestao.map((p) => ({ questaoId: id, ...p })))
        .onConflictDoNothing();
    }

    /* ------------------------------------------------------------ trilha */
    // Prova em quarentena não conta (D57). A retirada continua contando como antes, para a
    // trilha que já existe não mudar. D58: só contam as provas das bancas deste concurso.
    const bancasDoConcurso = new Set(
      chavesBancasDoConcurso(pacoteDoConcurso(concurso.slug), concurso.banca),
    );
    const linhasVisiveis = await tx
      .select({
        assuntoId: questoes.assuntoId,
        disciplinaId: questoes.disciplinaId,
        areas: questoes.areas,
        banca: provasOrigem.banca,
      })
      .from(questoes)
      .leftJoin(provasOrigem, eq(provasOrigem.id, questoes.provaOrigemId))
      .where(
        and(
          eq(questoes.status, 'publicada'),
          eq(questoes.origem, 'fau_real'),
          or(isNull(questoes.provaOrigemId), ne(provasOrigem.status, 'quarentena')),
        ),
      );
    const visiveis = linhasVisiveis.filter(
      (q) => q.banca === null || bancasDoConcurso.has(chaveBanca(q.banca)),
    );
    const ordemAssunto = new Map(
      pacote.assuntos.map((a, i) => [`${idDisciplina[a.disciplina]}:${a.slug}`, i]),
    );
    const slugDoAssunto = new Map([...idAssunto].map(([k, v]) => [v, k]));
    const nomeAssunto = new Map(
      pacote.assuntos.map((a) => [`${idDisciplina[a.disciplina]}:${a.slug}`, a.nome]),
    );

    const planos: {
      chave: string;
      titulo: string;
      disciplina: SlugDisciplina;
      area: AreaCargo | null;
      ordem: number;
    }[] = [
      ...(['portugues', 'matematica', 'gerais'] as const).map((d, i) => ({
        chave: `trilha:${d}`,
        titulo: TITULO_UNIDADE[d],
        disciplina: d,
        area: null,
        ordem: 10 + i,
      })),
      ...AREAS_CARGO.map((a, i) => ({
        chave: `trilha:especificos:${a}`,
        titulo: TITULO_AREA[a],
        disciplina: 'especificos' as const,
        area: a,
        ordem: 20 + i,
      })),
    ];
    let nUnidades = 0;
    let nSecoes = 0;
    let nLicoes = 0;
    for (const u of planos) {
      const disciplinaId = idDisciplina[u.disciplina];
      const porAssunto = new Map<string, number>();
      for (const v of visiveis) {
        if (v.disciplinaId !== disciplinaId) continue;
        if (u.area && !(v.areas ?? []).includes(u.area)) continue;
        porAssunto.set(v.assuntoId, (porAssunto.get(v.assuntoId) ?? 0) + 1);
      }
      const escolhidos = [...porAssunto]
        .filter(([, n]) => n >= MIN_QUESTOES_SECAO)
        .map(([id]) => id)
        .sort(
          (a, b) =>
            (ordemAssunto.get(slugDoAssunto.get(a)!) ?? 999) -
            (ordemAssunto.get(slugDoAssunto.get(b)!) ?? 999),
        );
      if (!escolhidos.length) continue;

      const unidadeId = idFixo(`${u.chave}:${concursoId}`);
      await tx
        .insert(unidades)
        .values({
          id: unidadeId,
          concursoId,
          area: u.area,
          ordem: u.ordem,
          titulo: u.titulo,
          disciplinaId,
        })
        .onConflictDoUpdate({ target: unidades.id, set: { titulo: u.titulo, ordem: u.ordem } });
      nUnidades++;

      // Seções já criadas mantêm a ordem; as novas entram no fim.
      const existentes = await tx.select().from(secoes).where(eq(secoes.unidadeId, unidadeId));
      let proxima = Math.max(0, ...existentes.map((s) => s.ordem)) + 1;
      for (const assuntoId of escolhidos) {
        const secaoId = idFixo(`secao:${unidadeId}:${assuntoId}`);
        const ja = existentes.find((s) => s.id === secaoId);
        if (!ja) {
          await tx.insert(secoes).values({
            id: secaoId,
            unidadeId,
            ordem: proxima++,
            titulo: nomeAssunto.get(slugDoAssunto.get(assuntoId)!) ?? 'Seção',
            assuntoId,
          });
        }
        nSecoes++;
        const titulo = nomeAssunto.get(slugDoAssunto.get(assuntoId)!) ?? 'Seção';
        const plano = [
          ...Array.from({ length: LICOES_NORMAIS_POR_SECAO }, (_, k) => ({
            ordem: k + 1,
            tipo: 'normal' as const,
            tamanho: 5 as const,
            titulo: `${titulo} · Lição ${k + 1}`,
          })),
          {
            ordem: LICOES_NORMAIS_POR_SECAO + 1,
            tipo: 'bau' as const,
            tamanho: 5 as const,
            titulo: 'Baú',
          },
        ];
        await tx
          .insert(licoes)
          .values(plano.map((l) => ({ id: idFixo(`licao:${secaoId}:${l.ordem}`), secaoId, ...l })))
          .onConflictDoNothing();
        nLicoes += plano.length;
      }
      // O desafio fica sempre depois da última lição da última seção da unidade.
      const todas = await tx.select().from(secoes).where(eq(secoes.unidadeId, unidadeId));
      const ultima = todas.sort((a, b) => b.ordem - a.ordem)[0]!;
      await tx
        .insert(licoes)
        .values({
          id: idFixo(`desafio:${unidadeId}`),
          secaoId: ultima.id,
          ordem: 99,
          tipo: 'desafio',
          tamanho: 10,
          titulo: `Desafio: ${u.titulo}`,
        })
        .onConflictDoUpdate({
          target: licoes.id,
          set: { secaoId: ultima.id, titulo: `Desafio: ${u.titulo}` },
        });
      nLicoes++;
    }

    // Invalida o pacote offline dos alunos (PRD 7.4, retirada rápida).
    const [c] = await tx
      .update(concursos)
      .set({ versaoConteudo: sql`${concursos.versaoConteudo} + 1` })
      .where(eq(concursos.id, concursoId))
      .returning({ v: concursos.versaoConteudo });

    return {
      provas: pacote.provas.length,
      assuntos: pacote.assuntos.length,
      questoes: contagem,
      retiradasMantidas,
      repetidas,
      unidades: nUnidades,
      secoes: nSecoes,
      licoes: nLicoes,
      versaoConteudo: c!.v,
    };
  });
}
