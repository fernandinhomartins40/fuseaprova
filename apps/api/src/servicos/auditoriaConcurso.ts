/**
 * D77 (plano de vários concursos, seção 7): `concurso:auditar --concurso <slug>`. Por cargo, confere
 * o que o aluno vai estudar antes de o dono abrir a venda. Só lê o banco.
 */
import { eq, inArray } from 'drizzle-orm';
import { schema } from '@fuse/db';
import { criarRng, montarSimulado, type SlugDisciplina } from '@fuse/shared';
import {
  chaveBanca,
  chavesBancasDoConcurso,
  pacoteDoConcurso,
  temasDoEditalNo,
} from '@fuse/shared/editais';
import type { Db } from '../util.js';
import { planoDoSimulado } from './simulado.js';
import { modoEdital } from './usuario.js';

const { concursos, cargos, provasOrigem, questoesProvas } = schema;

export const MIN_QUESTOES_PROFISSAO = 200;
export const MIN_QUESTOES_TEMA_AUDITORIA = 5;
export const MIN_TEMAS_COBERTOS = 0.7;

export interface LinhaAuditoria {
  cargo: string;
  /** Questões do específico da área que vêm das provas da profissão (ou autorais do cargo). */
  profissao: number;
  /** Do específico que o aluno recebe (trilha sem foco ou simulado) sem ser do foco do cargo. */
  outraProfissao: number;
  /** Temas do edital no específico com 5 ou mais questões do foco / total de temas. */
  temasCobertos: number;
  temasDoEdital: number;
  simuladoMonta: boolean;
  simuladoFalta: string | null;
  /** Questões com prova (do foco e do simulado) que são da banca do concurso / total. */
  daBanca: number;
  comProva: number;
  passou: boolean;
  motivos: string[];
  /** D81: o que não reprova o cargo, mas o dono precisa ver (ex.: pacote sem os temas do edital). */
  avisos: string[];
}

export async function auditarConcurso(
  db: Db,
  slug: string,
  /** Audita também os cargos fechados, para saber quais já podem abrir a venda (D90). */
  { todos = false }: { todos?: boolean } = {},
): Promise<{ concurso: string; linhas: LinhaAuditoria[] }> {
  const [concurso] = await db.select().from(concursos).where(eq(concursos.slug, slug));
  if (!concurso) throw new Error(`Concurso ${slug} não existe.`);
  const edital = modoEdital(concurso);
  const pacote = pacoteDoConcurso(slug);
  const bancas = new Set(chavesBancasDoConcurso(pacote, concurso.banca));
  const lista = (await db.select().from(cargos).where(eq(cargos.concursoId, concurso.id)))
    .filter((c) => (todos || c.ativo) && (!edital || !c.generico))
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

  const linhas: LinhaAuditoria[] = [];
  // Português, Matemática e Gerais são as mesmas em todos os cargos: a banca de cada questão sai uma vez.
  const bancaDaQuestao = new Map<string, string[]>();
  for (const cargo of lista) {
    const plano = await planoDoSimulado(db, cargo, concurso, edital);
    const especificos = plano.cands.filter((c) => c.slug === 'especificos');
    const profissao = especificos.filter(plano.daProfissao).length;
    // Sem foco, a trilha mostra a área inteira: tudo que não é da profissão entra.
    const naTrilha = plano.foco
      ? []
      : especificos.filter((c) => c.prova !== null && !plano.doFoco(c));
    const montagem = montarSimulado(plano.porBloco, plano.dist, criarRng(`auditoria:${cargo.id}`));
    const doSimulado = montagem.ok ? new Set(montagem.questoes) : new Set<string>();
    const noSimuladoFora = especificos.filter((c) => doSimulado.has(c.id) && !plano.doFoco(c));
    // D86: prova sem específicos (ensino fundamental com prova prática): a trilha não mostra a área.
    const semEspecificos = plano.dist.especificos === 0;
    const outras = new Set(semEspecificos ? [] : [...naTrilha, ...noSimuladoFora].map((c) => c.id));
    const comunsDaProva = plano.cands.filter(
      (c) => c.slug !== 'especificos' && plano.dist[c.slug as SlugDisciplina] > 0,
    ).length;

    const temas = temasDoEditalNo(pacote, cargo.nome)?.especificos ?? [];
    const porTema = new Map<string, number>();
    for (const c of especificos)
      if (plano.doFoco(c)) porTema.set(c.assunto, (porTema.get(c.assunto) ?? 0) + 1);
    const cobertos = temas.filter(
      (t) => (porTema.get(t) ?? 0) >= MIN_QUESTOES_TEMA_AUDITORIA,
    ).length;

    // Banca: todas as provas em que caem as questões que o aluno recebe (a principal e as outras).
    const recebidas = plano.cands.filter(
      (c) =>
        (c.slug !== 'especificos' || plano.doFoco(c) || doSimulado.has(c.id)) && c.prova !== null,
    );
    await bancasDasQuestoes(
      db,
      recebidas
        .filter((c) => !bancaDaQuestao.has(c.id))
        .map((c) => ({ id: c.id, prova: c.prova! })),
      bancaDaQuestao,
    );
    const daBanca = recebidas.filter((c) =>
      (bancaDaQuestao.get(c.id) ?? []).some((b) => bancas.has(chaveBanca(b))),
    ).length;

    const motivos: string[] = [];
    const avisos: string[] = [];
    if (semEspecificos) {
      avisos.push(`a prova não tem específicos (${comunsDaProva} questões das outras matérias)`);
      if (comunsDaProva < MIN_QUESTOES_PROFISSAO)
        motivos.push(
          `${comunsDaProva} questões das matérias da prova (mínimo ${MIN_QUESTOES_PROFISSAO})`,
        );
    } else if (profissao < MIN_QUESTOES_PROFISSAO)
      motivos.push(`${profissao} questões da profissão (mínimo ${MIN_QUESTOES_PROFISSAO})`);
    if (outras.size > 0) motivos.push(`${outras.size} questões de outra profissão`);
    // D81: sem a lista de temas, não há o que medir: vira aviso e não trava a venda.
    if (semEspecificos) {
      // Sem específicos não há tema a medir.
    } else if (temas.length === 0)
      avisos.push('o pacote do edital não lista os temas do específico');
    else if (cobertos / temas.length < MIN_TEMAS_COBERTOS)
      motivos.push(
        `${cobertos} de ${temas.length} temas do edital com ${MIN_QUESTOES_TEMA_AUDITORIA}+ questões (mínimo 70%)`,
      );
    const falta = montagem.ok
      ? null
      : montagem.faltando.map((f) => `${f.bloco} ${f.disponiveis}/${f.necessarias}`).join(', ');
    if (falta) motivos.push(`simulado não monta (${falta})`);
    if (daBanca < recebidas.length)
      motivos.push(`${recebidas.length - daBanca} questões de outra banca`);
    linhas.push({
      cargo: cargo.nome,
      profissao,
      outraProfissao: outras.size,
      temasCobertos: cobertos,
      temasDoEdital: temas.length,
      simuladoMonta: montagem.ok,
      simuladoFalta: falta,
      daBanca,
      comProva: recebidas.length,
      passou: motivos.length === 0,
      motivos,
      avisos,
    });
  }
  return { concurso: concurso.nome, linhas };
}

/** Grava em `out` as bancas de todas as provas de cada questão (a principal e as de `questoes_provas`). */
async function bancasDasQuestoes(
  db: Db,
  qs: readonly { id: string; prova: string }[],
  out: Map<string, string[]>,
): Promise<void> {
  if (qs.length === 0) return;
  const ids = [...new Set(qs.map((q) => q.prova))];
  const extras = [];
  // shortcut: lotes de 5 mil ids no IN; se um concurso passar de ~50 mil questões, trocar por join.
  for (let i = 0; i < qs.length; i += 5000) {
    const lote = qs.slice(i, i + 5000).map((q) => q.id);
    extras.push(
      ...(await db
        .select({ id: questoesProvas.questaoId, prova: questoesProvas.provaOrigemId })
        .from(questoesProvas)
        .where(inArray(questoesProvas.questaoId, lote))),
    );
  }
  const todas = [...new Set([...ids, ...extras.map((e) => e.prova)])];
  const banca = new Map<string, string>();
  for (let i = 0; i < todas.length; i += 5000) {
    for (const p of await db
      .select({ id: provasOrigem.id, banca: provasOrigem.banca })
      .from(provasOrigem)
      .where(inArray(provasOrigem.id, todas.slice(i, i + 5000))))
      banca.set(p.id, p.banca);
  }
  for (const q of qs) out.set(q.id, [banca.get(q.prova) ?? '']);
  for (const e of extras) out.get(e.id)?.push(banca.get(e.prova) ?? '');
}

export function descreverAuditoria(r: {
  concurso: string;
  linhas: readonly LinhaAuditoria[];
}): string {
  const cab = ['Cargo', 'Profissão', 'Outra prof.', 'Temas 5+', 'Simulado', 'Banca', 'Resultado'];
  const linhas = r.linhas.map((l) => [
    l.cargo,
    String(l.profissao),
    String(l.outraProfissao),
    `${l.temasCobertos}/${l.temasDoEdital}`,
    l.simuladoMonta ? 'monta' : 'NÃO',
    l.comProva ? `${Math.floor((l.daBanca / l.comProva) * 100)}%` : '—',
    l.passou ? 'PASSOU' : 'FALHOU',
  ]);
  const larguras = cab.map((c, i) => Math.max(c.length, ...linhas.map((l) => l[i]!.length)));
  const fmt = (l: string[]) => l.map((x, i) => x.padEnd(larguras[i]!)).join(' | ');
  const saida = [
    `Auditoria de ${r.concurso} (${r.linhas.length} cargos)`,
    fmt(cab),
    larguras.map((w) => '-'.repeat(w)).join('-+-'),
  ];
  saida.push(...linhas.map(fmt));
  for (const l of r.linhas.filter((x) => !x.passou))
    saida.push(`- ${l.cargo}: ${l.motivos.join('; ')}`);
  const comAviso = r.linhas.filter((x) => x.avisos.length).length;
  if (comAviso)
    saida.push(
      `Aviso em ${comAviso} cargos: ${r.linhas.find((x) => x.avisos.length)!.avisos.join('; ')}.`,
    );
  const ok = r.linhas.filter((l) => l.passou).length;
  saida.push(`${ok} de ${r.linhas.length} cargos passaram.`);
  return saida.join('\n');
}
