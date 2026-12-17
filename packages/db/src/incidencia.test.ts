import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { eq } from 'drizzle-orm';
import { recalcularIncidencia } from './conteudo/incidencia.js';
import * as s from './schema/index.js';
import { criarBancoTeste, type BancoTeste } from './teste.js';

/** D78: dados de teste próprios (provas e questões inventadas, nunca as da Quest). */
let banco: BancoTeste;
beforeAll(async () => {
  banco = await criarBancoTeste({ seed: { semCatalogo: true } });
}, 120_000);
afterAll(() => banco.fechar());

const alternativas = [
  { letra: 'A' as const, texto: 'um' },
  { letra: 'B' as const, texto: 'dois' },
];

describe('recalcularIncidencia (D78)', () => {
  it('conta provas da banca, iguais por hash, por profissão, sem as retiradas', async () => {
    const { db } = banco;
    const [esp] = await db
      .select()
      .from(s.disciplinas)
      .where(eq(s.disciplinas.slug, 'especificos'));
    const assuntosEsp = await db
      .select()
      .from(s.assuntos)
      .where(eq(s.assuntos.disciplinaId, esp!.id))
      .limit(2);
    const [a1, a2] = assuntosEsp;
    const prova = async (
      cargo: string,
      ano: number,
      banca = 'Banca Teste',
      status: 'ativa' | 'quarentena' | 'retirada' = 'ativa',
    ) => {
      const [p] = await db
        .insert(s.provasOrigem)
        .values({ banca, orgao: 'Prefeitura X', cargo, ano, status, fonte: 'pci' })
        .returning();
      return p!.id;
    };
    const p1 = await prova('Enfermeiro', 2022);
    const p2 = await prova('Enfermeiro Plantonista', 2024, 'Banca Teste', 'quarentena');
    const p3 = await prova('Agente Administrativo', 2025);
    const p4 = await prova('Enfermeiro', 2026, 'Banca Teste', 'retirada');
    const p5 = await prova('Enfermeiro', 2023, 'Outra Banca');
    const questao = async (
      provaId: string,
      numero: number,
      assuntoId: string,
      hash: string | null,
    ) => {
      const [q] = await db
        .insert(s.questoes)
        .values({
          provaOrigemId: provaId,
          numeroOrigem: numero,
          origem: 'fau_real',
          disciplinaId: esp!.id,
          assuntoId,
          areas: ['saude_superior'],
          enunciado: `Questão ${numero}`,
          alternativas,
          gabarito: 'A',
          status: 'publicada',
          hashTexto: hash,
        })
        .returning();
      return q!.id;
    };
    // A mesma questão em p1 e p2 (questoes_provas), igual pelo hash em p3; p4 retirada, p5 outra banca.
    const q1 = await questao(p1, 1, a1!.id, 'h1');
    await db.insert(s.questoesProvas).values([
      { questaoId: q1, provaOrigemId: p2 },
      { questaoId: q1, provaOrigemId: p4 },
    ]);
    const q2 = await questao(p3, 1, a1!.id, 'h1');
    const q3 = await questao(p5, 1, a1!.id, 'h1');
    const q4 = await questao(p3, 2, a2!.id, null);

    const r = await recalcularIncidencia(db);
    expect(r.questoes).toBeGreaterThan(0);
    const linhas = await db.select().from(s.incidenciaQuestao);
    const de = (id: string, banca = 'bancateste') =>
      linhas.find((l) => l.questaoId === id && l.banca === banca);
    expect(de(q1)).toMatchObject({ provas: 3, ultimoAno: 2025, porProfissao: { enfermagem: 2 } });
    expect(de(q2)).toMatchObject({ provas: 3 });
    expect(de(q3)).toMatchObject({ provas: 3 });
    expect(de(q3, 'outrabanca')).toMatchObject({ provas: 1, ultimoAno: 2023 });
    expect(de(q4)).toMatchObject({ provas: 1, porProfissao: { administrativo: 1 } });

    const ass = await db
      .select()
      .from(s.incidenciaAssunto)
      .where(eq(s.incidenciaAssunto.banca, 'bancateste'));
    const geral = (id: string) => ass.find((l) => l.assuntoId === id && l.area === '');
    // a1: o grupo h1 em p1, p2 e p3 (3 aparições); a2: 1. a1 é o que mais cai (percentil 0,5 de 2).
    expect(geral(a1!.id)).toMatchObject({ aparicoes: 3, provas: 3, percentil: 0.5 });
    expect(geral(a2!.id)).toMatchObject({ aparicoes: 1, percentil: 1 });
    expect(ass.find((l) => l.assuntoId === a1!.id && l.area === 'saude_superior')).toBeTruthy();

    // Rodar de novo (e dentro de outra transação) dá o mesmo resultado.
    await db.transaction(async (tx) => {
      await recalcularIncidencia(tx);
      await recalcularIncidencia(tx);
    });
    expect((await db.select().from(s.incidenciaQuestao)).length).toBe(linhas.length);
  });
});
