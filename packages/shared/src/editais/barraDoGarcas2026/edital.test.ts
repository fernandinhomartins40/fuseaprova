/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/barra-do-garcas-mt-2026/edital.json. Não edite à mão. */
import { describe, expect, it } from 'vitest';
import { AREAS_CARGO } from '../../dominio.js';
import { PROFISSOES } from '../../profissoes.js';
import { EditalPublicoSchema, totalDeVagas } from '../editalPublico.js';
import { pacoteDoConcurso } from '../index.js';
import { MONTAGENS } from '../montagens.js';
import { CARGOS_BARRA_DO_GARCAS } from './cargos.js';

describe('edital de Prefeitura de Barra do Garças-MT (Selecon)', () => {
  it('passa no schema, com 9 cargos e 393 vagas imediatas', () => {
    const p = pacoteDoConcurso('barra-do-garcas-mt-2026')!;
    const e = EditalPublicoSchema.parse(p.edital);
    expect(e.cargos).toHaveLength(9);
    expect(CARGOS_BARRA_DO_GARCAS).toHaveLength(9);
    expect(totalDeVagas(e)).toBe(393);
    expect(CARGOS_BARRA_DO_GARCAS.reduce((s, c) => s + (c.vagas ?? 0), 0)).toBe(393);
    expect(p.bancasDoConcurso).toEqual(['Selecon']);
  });

  it('todo cargo tem área, profissões válidas sem repetir, prova e conteúdo', () => {
    const m = MONTAGENS.find((x) => x.slug === 'barra-do-garcas-mt-2026')!;
    expect(m.cargos.map((c) => c.nome)).toEqual(CARGOS_BARRA_DO_GARCAS.map((c) => c.nome));
    for (const c of CARGOS_BARRA_DO_GARCAS) {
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
