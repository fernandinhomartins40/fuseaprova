import { describe, expect, it } from 'vitest';
import { ConcursoClonarEntrada, EditalEntrada } from '../api/index.js';
import { pacoteDoConcurso } from './index.js';
import { MONTAGENS } from './montagens.js';

/** Nota da prova objetiva no edital (Belmonte: operador e professor têm prova prática ou títulos). */
const NOTA: Record<string, number> = { 'Operador de Equipamentos Rodoviários': 3, 'Professor de Educação Física': 8 };

describe('montagens dos concursos', () => {
  it.each(MONTAGENS.map((m) => [m.slug, m] as const))('%s: dados válidos e iguais aos do pacote', (slug, m) => {
    const { cargos, ...concurso } = m;
    ConcursoClonarEntrada.parse(concurso);
    EditalEntrada.parse({ concursoId: '00000000-0000-4000-8000-000000000000', dataProva: m.dataProva, links: m.links, cargos });
    const p = pacoteDoConcurso(slug)!;
    // Uma banca por concurso (D74).
    expect(p.bancasDoConcurso).toEqual([m.banca]);
    expect(cargos.map((c) => c.nome)).toEqual(p.cargos.map((c) => c.nome));
    expect(new Set(p.cargos.map((c) => c.codigo)).size).toBe(cargos.length);
    expect(new Set(p.cargos.map((c) => c.nome)).size).toBe(cargos.length);
    for (const c of p.cargos) expect(p.profissoesDoCargo[c.codigo]?.length, c.nome).toBeGreaterThan(0);
    for (const c of cargos) {
      const d = c.distribuicao;
      const nota = (['portugues', 'matematica', 'gerais', 'especificos'] as const).reduce((s, b) => s + d[b] * d.pesos[b], 0);
      expect(Math.round(nota * 100) / 100, c.nome).toBe((slug.startsWith('belmonte') && NOTA[c.nome]) || 10);
      expect(c.conteudoProgramatico, c.nome).not.toContain('undefined');
      expect(c.conteudoProgramatico.length, c.nome).toBeGreaterThan(600);
    }
  });
});
