/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/uniao-do-oeste-sc-2026/edital.json. Não edite à mão. */
import { describe, expect, it } from 'vitest';
import { AREAS_CARGO } from '../../dominio.js';
import { PROFISSOES } from '../../profissoes.js';
import { EditalPublicoSchema, totalDeVagas } from '../editalPublico.js';
import { pacoteDoConcurso } from '../index.js';
import { MONTAGENS } from '../montagens.js';
import { CARGOS_UNIAO_DO_OESTE } from './cargos.js';

describe('edital de Prefeitura de União do Oeste-SC (Instituto Fucap)', () => {
  it('passa no schema, com 14 cargos e 10 vagas imediatas', () => {
    const p = pacoteDoConcurso('uniao-do-oeste-sc-2026')!;
    const e = EditalPublicoSchema.parse(p.edital);
    expect(e.cargos).toHaveLength(14);
    expect(CARGOS_UNIAO_DO_OESTE).toHaveLength(14);
    expect(totalDeVagas(e)).toBe(10);
    expect(CARGOS_UNIAO_DO_OESTE.reduce((s, c) => s + (c.vagas ?? 0), 0)).toBe(10);
    expect(p.bancasDoConcurso).toEqual(['Instituto Fucap']);
  });

  it('todo cargo tem área, profissões válidas sem repetir, prova e conteúdo', () => {
    const m = MONTAGENS.find((x) => x.slug === 'uniao-do-oeste-sc-2026')!;
    expect(m.cargos.map((c) => c.nome)).toEqual(CARGOS_UNIAO_DO_OESTE.map((c) => c.nome));
    for (const c of CARGOS_UNIAO_DO_OESTE) {
      expect(AREAS_CARGO, c.nome).toContain(c.area);
      expect(c.profissoes.length, c.nome).toBeGreaterThan(0);
      expect(new Set(c.profissoes).size, c.nome).toBe(c.profissoes.length);
      for (const x of c.profissoes) expect(PROFISSOES, c.nome).toContain(x);
    }
    for (const c of m.cargos) {
      expect(c.conteudoProgramatico, c.nome).not.toContain('undefined');
      const d = c.distribuicao;
      expect(d.portugues + d.matematica + d.gerais + d.especificos, c.nome).toBeGreaterThan(0);
    }
  });
});
