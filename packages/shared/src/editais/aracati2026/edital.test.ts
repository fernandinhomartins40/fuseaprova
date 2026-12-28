/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/aracati-ce-2026/edital.json. Não edite à mão. */
import { describe, expect, it } from 'vitest';
import { AREAS_CARGO } from '../../dominio.js';
import { PROFISSOES } from '../../profissoes.js';
import { EditalPublicoSchema, totalDeVagas } from '../editalPublico.js';
import { pacoteDoConcurso } from '../index.js';
import { MONTAGENS } from '../montagens.js';
import { CARGOS_ARACATI } from './cargos.js';

describe('edital de Prefeitura de Aracati-CE (FCPC)', () => {
  it('passa no schema, com 2 cargos e 60 vagas imediatas', () => {
    const p = pacoteDoConcurso('aracati-ce-2026')!;
    const e = EditalPublicoSchema.parse(p.edital);
    expect(e.cargos).toHaveLength(2);
    expect(CARGOS_ARACATI).toHaveLength(2);
    expect(totalDeVagas(e)).toBe(60);
    expect(CARGOS_ARACATI.reduce((s, c) => s + (c.vagas ?? 0), 0)).toBe(60);
    expect(p.bancasDoConcurso).toEqual(['FCPC']);
  });

  it('todo cargo tem área, profissões válidas sem repetir, prova e conteúdo', () => {
    const m = MONTAGENS.find((x) => x.slug === 'aracati-ce-2026')!;
    expect(m.cargos.map((c) => c.nome)).toEqual(CARGOS_ARACATI.map((c) => c.nome));
    for (const c of CARGOS_ARACATI) {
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
