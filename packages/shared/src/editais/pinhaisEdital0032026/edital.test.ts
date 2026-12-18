/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/pinhais-2026-edital-003/edital.json. Não edite à mão. */
import { describe, expect, it } from 'vitest';
import { AREAS_CARGO } from '../../dominio.js';
import { PROFISSOES } from '../../profissoes.js';
import { EditalPublicoSchema, totalDeVagas } from '../editalPublico.js';
import { pacoteDoConcurso } from '../index.js';
import { MONTAGENS } from '../montagens.js';
import { CARGOS_PINHAIS_003 } from './cargos.js';

describe('edital de Prefeitura de Pinhais-PR (FAFIPA)', () => {
  it('passa no schema, com 6 cargos e 30 vagas imediatas', () => {
    const p = pacoteDoConcurso('pinhais-pr-2026-edital-003')!;
    const e = EditalPublicoSchema.parse(p.edital);
    expect(e.cargos).toHaveLength(6);
    expect(CARGOS_PINHAIS_003).toHaveLength(6);
    expect(totalDeVagas(e)).toBe(30);
    expect(CARGOS_PINHAIS_003.reduce((s, c) => s + (c.vagas ?? 0), 0)).toBe(30);
    expect(p.bancasDoConcurso).toEqual(['FAFIPA']);
  });

  it('todo cargo tem área, profissões válidas sem repetir, prova e conteúdo', () => {
    const m = MONTAGENS.find((x) => x.slug === 'pinhais-pr-2026-edital-003')!;
    expect(m.cargos.map((c) => c.nome)).toEqual(CARGOS_PINHAIS_003.map((c) => c.nome));
    for (const c of CARGOS_PINHAIS_003) {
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
