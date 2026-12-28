/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/angra-dos-reis-rj-2026/edital.json. Não edite à mão. */
import { describe, expect, it } from 'vitest';
import { AREAS_CARGO } from '../../dominio.js';
import { PROFISSOES } from '../../profissoes.js';
import { EditalPublicoSchema, totalDeVagas } from '../editalPublico.js';
import { pacoteDoConcurso } from '../index.js';
import { MONTAGENS } from '../montagens.js';
import { CARGOS_ANGRA_DOS_REIS } from './cargos.js';

describe('edital de Prefeitura de Angra dos Reis-RJ (IDIB)', () => {
  it('passa no schema, com 1 cargos e 200 vagas imediatas', () => {
    const p = pacoteDoConcurso('angra-dos-reis-rj-2026')!;
    const e = EditalPublicoSchema.parse(p.edital);
    expect(e.cargos).toHaveLength(1);
    expect(CARGOS_ANGRA_DOS_REIS).toHaveLength(1);
    expect(totalDeVagas(e)).toBe(200);
    expect(CARGOS_ANGRA_DOS_REIS.reduce((s, c) => s + (c.vagas ?? 0), 0)).toBe(200);
    expect(p.bancasDoConcurso).toEqual(['IDIB']);
  });

  it('todo cargo tem área, profissões válidas sem repetir, prova e conteúdo', () => {
    const m = MONTAGENS.find((x) => x.slug === 'angra-dos-reis-rj-2026')!;
    expect(m.cargos.map((c) => c.nome)).toEqual(CARGOS_ANGRA_DOS_REIS.map((c) => c.nome));
    for (const c of CARGOS_ANGRA_DOS_REIS) {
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
