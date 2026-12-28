/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/angical-do-piaui-pi-2026/edital.json. Não edite à mão. */
import { describe, expect, it } from 'vitest';
import { AREAS_CARGO } from '../../dominio.js';
import { PROFISSOES } from '../../profissoes.js';
import { EditalPublicoSchema, totalDeVagas } from '../editalPublico.js';
import { pacoteDoConcurso } from '../index.js';
import { MONTAGENS } from '../montagens.js';
import { CARGOS_ANGICAL_DO_PIAUI } from './cargos.js';

describe('edital de Prefeitura de Angical do Piauí-PI (Legatus)', () => {
  it('passa no schema, com 12 cargos e 31 vagas imediatas', () => {
    const p = pacoteDoConcurso('angical-do-piaui-pi-2026')!;
    const e = EditalPublicoSchema.parse(p.edital);
    expect(e.cargos).toHaveLength(12);
    expect(CARGOS_ANGICAL_DO_PIAUI).toHaveLength(12);
    expect(totalDeVagas(e)).toBe(31);
    expect(CARGOS_ANGICAL_DO_PIAUI.reduce((s, c) => s + (c.vagas ?? 0), 0)).toBe(31);
    expect(p.bancasDoConcurso).toEqual(['Legatus']);
  });

  it('todo cargo tem área, profissões válidas sem repetir, prova e conteúdo', () => {
    const m = MONTAGENS.find((x) => x.slug === 'angical-do-piaui-pi-2026')!;
    expect(m.cargos.map((c) => c.nome)).toEqual(CARGOS_ANGICAL_DO_PIAUI.map((c) => c.nome));
    for (const c of CARGOS_ANGICAL_DO_PIAUI) {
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
