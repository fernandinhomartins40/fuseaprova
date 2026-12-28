/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/santana-de-parnaiba-sp-2026/edital.json. Não edite à mão. */
import { describe, expect, it } from 'vitest';
import { AREAS_CARGO } from '../../dominio.js';
import { PROFISSOES } from '../../profissoes.js';
import { EditalPublicoSchema, totalDeVagas } from '../editalPublico.js';
import { pacoteDoConcurso } from '../index.js';
import { MONTAGENS } from '../montagens.js';
import { CARGOS_SANTANA_DE_PARNAIBA } from './cargos.js';

describe('edital de Prefeitura de Santana de Parnaíba-SP (Instituto Mais)', () => {
  it('passa no schema, com 29 cargos e 14 vagas imediatas', () => {
    const p = pacoteDoConcurso('santana-de-parnaiba-sp-2026')!;
    const e = EditalPublicoSchema.parse(p.edital);
    expect(e.cargos).toHaveLength(29);
    expect(CARGOS_SANTANA_DE_PARNAIBA).toHaveLength(29);
    expect(totalDeVagas(e)).toBe(14);
    expect(CARGOS_SANTANA_DE_PARNAIBA.reduce((s, c) => s + (c.vagas ?? 0), 0)).toBe(14);
    expect(p.bancasDoConcurso).toEqual(['Instituto Mais']);
  });

  it('todo cargo tem área, profissões válidas sem repetir, prova e conteúdo', () => {
    const m = MONTAGENS.find((x) => x.slug === 'santana-de-parnaiba-sp-2026')!;
    expect(m.cargos.map((c) => c.nome)).toEqual(CARGOS_SANTANA_DE_PARNAIBA.map((c) => c.nome));
    for (const c of CARGOS_SANTANA_DE_PARNAIBA) {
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
