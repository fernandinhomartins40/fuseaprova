/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/lages-sc-2026-ps/edital.json. Não edite à mão. */
import { describe, expect, it } from 'vitest';
import { AREAS_CARGO } from '../../dominio.js';
import { PROFISSOES } from '../../profissoes.js';
import { EditalPublicoSchema, totalDeVagas } from '../editalPublico.js';
import { pacoteDoConcurso } from '../index.js';
import { MONTAGENS } from '../montagens.js';
import { CARGOS_LAGES_PS } from './cargos.js';

describe('edital de Prefeitura de Lages-SC (IBAM)', () => {
  it('passa no schema, com 64 cargos e 43 vagas imediatas', () => {
    const p = pacoteDoConcurso('lages-sc-2026-ps')!;
    const e = EditalPublicoSchema.parse(p.edital);
    expect(e.cargos).toHaveLength(64);
    expect(CARGOS_LAGES_PS).toHaveLength(64);
    expect(totalDeVagas(e)).toBe(43);
    expect(CARGOS_LAGES_PS.reduce((s, c) => s + (c.vagas ?? 0), 0)).toBe(43);
    expect(p.bancasDoConcurso).toEqual(['IBAM']);
  });

  it('todo cargo tem área, profissões válidas sem repetir, prova e conteúdo', () => {
    const m = MONTAGENS.find((x) => x.slug === 'lages-sc-2026-ps')!;
    expect(m.cargos.map((c) => c.nome)).toEqual(CARGOS_LAGES_PS.map((c) => c.nome));
    for (const c of CARGOS_LAGES_PS) {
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
