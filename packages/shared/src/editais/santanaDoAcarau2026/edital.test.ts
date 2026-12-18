/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/santana-do-acarau-ce-2026/edital.json. Não edite à mão. */
import { describe, expect, it } from 'vitest';
import { AREAS_CARGO } from '../../dominio.js';
import { PROFISSOES } from '../../profissoes.js';
import { EditalPublicoSchema, totalDeVagas } from '../editalPublico.js';
import { pacoteDoConcurso } from '../index.js';
import { MONTAGENS } from '../montagens.js';
import { CARGOS_SANTANA_DO_ACARAU } from './cargos.js';

describe('edital de Prefeitura de Santana do Acaraú-CE (Objetiva)', () => {
  it('passa no schema, com 59 cargos e 158 vagas imediatas', () => {
    const p = pacoteDoConcurso('santana-do-acarau-ce-2026')!;
    const e = EditalPublicoSchema.parse(p.edital);
    expect(e.cargos).toHaveLength(59);
    expect(CARGOS_SANTANA_DO_ACARAU).toHaveLength(59);
    expect(totalDeVagas(e)).toBe(158);
    expect(CARGOS_SANTANA_DO_ACARAU.reduce((s, c) => s + (c.vagas ?? 0), 0)).toBe(158);
    expect(p.bancasDoConcurso).toEqual(['Objetiva']);
  });

  it('todo cargo tem área, profissões válidas sem repetir, prova e conteúdo', () => {
    const m = MONTAGENS.find((x) => x.slug === 'santana-do-acarau-ce-2026')!;
    expect(m.cargos.map((c) => c.nome)).toEqual(CARGOS_SANTANA_DO_ACARAU.map((c) => c.nome));
    for (const c of CARGOS_SANTANA_DO_ACARAU) {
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
