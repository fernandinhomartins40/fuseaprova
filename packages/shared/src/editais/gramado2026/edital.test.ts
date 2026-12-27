/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/gramado-rs-2026/edital.json. Não edite à mão. */
import { describe, expect, it } from 'vitest';
import { AREAS_CARGO } from '../../dominio.js';
import { PROFISSOES } from '../../profissoes.js';
import { EditalPublicoSchema, totalDeVagas } from '../editalPublico.js';
import { pacoteDoConcurso } from '../index.js';
import { MONTAGENS } from '../montagens.js';
import { CARGOS_GRAMADO } from './cargos.js';

describe('edital de Prefeitura de Gramado-RS (Consulplan)', () => {
  it('passa no schema, com 18 cargos e 190 vagas imediatas', () => {
    const p = pacoteDoConcurso('gramado-rs-2026')!;
    const e = EditalPublicoSchema.parse(p.edital);
    expect(e.cargos).toHaveLength(18);
    expect(CARGOS_GRAMADO).toHaveLength(18);
    expect(totalDeVagas(e)).toBe(190);
    expect(CARGOS_GRAMADO.reduce((s, c) => s + (c.vagas ?? 0), 0)).toBe(190);
    expect(p.bancasDoConcurso).toEqual(['Consulplan']);
  });

  it('todo cargo tem área, profissões válidas sem repetir, prova e conteúdo', () => {
    const m = MONTAGENS.find((x) => x.slug === 'gramado-rs-2026')!;
    expect(m.cargos.map((c) => c.nome)).toEqual(CARGOS_GRAMADO.map((c) => c.nome));
    for (const c of CARGOS_GRAMADO) {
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
