/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/conisca-sp-2026/edital.json. Não edite à mão. */
import { describe, expect, it } from 'vitest';
import { AREAS_CARGO } from '../../dominio.js';
import { PROFISSOES } from '../../profissoes.js';
import { EditalPublicoSchema, totalDeVagas } from '../editalPublico.js';
import { pacoteDoConcurso } from '../index.js';
import { MONTAGENS } from '../montagens.js';
import { CARGOS_CONISCA } from './cargos.js';

describe('edital de Consórcio CONISCA (Lindoia-SP) (INDEPAC)', () => {
  it('passa no schema, com 10 cargos e 25 vagas imediatas', () => {
    const p = pacoteDoConcurso('conisca-sp-2026')!;
    const e = EditalPublicoSchema.parse(p.edital);
    expect(e.cargos).toHaveLength(10);
    expect(CARGOS_CONISCA).toHaveLength(10);
    expect(totalDeVagas(e)).toBe(25);
    expect(CARGOS_CONISCA.reduce((s, c) => s + (c.vagas ?? 0), 0)).toBe(25);
    expect(p.bancasDoConcurso).toEqual(['INDEPAC']);
  });

  it('todo cargo tem área, profissões válidas sem repetir, prova e conteúdo', () => {
    const m = MONTAGENS.find((x) => x.slug === 'conisca-sp-2026')!;
    expect(m.cargos.map((c) => c.nome)).toEqual(CARGOS_CONISCA.map((c) => c.nome));
    for (const c of CARGOS_CONISCA) {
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
