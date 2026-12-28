/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/luislandia-mg-2026/edital.json. Não edite à mão. */
import { describe, expect, it } from 'vitest';
import { AREAS_CARGO } from '../../dominio.js';
import { PROFISSOES } from '../../profissoes.js';
import { EditalPublicoSchema, totalDeVagas } from '../editalPublico.js';
import { pacoteDoConcurso } from '../index.js';
import { MONTAGENS } from '../montagens.js';
import { CARGOS_LUISLANDIA } from './cargos.js';

describe('edital de Prefeitura de Luislândia-MG (Cotec-Fadenor)', () => {
  it('passa no schema, com 51 cargos e 87 vagas imediatas', () => {
    const p = pacoteDoConcurso('luislandia-mg-2026')!;
    const e = EditalPublicoSchema.parse(p.edital);
    expect(e.cargos).toHaveLength(51);
    expect(CARGOS_LUISLANDIA).toHaveLength(51);
    expect(totalDeVagas(e)).toBe(87);
    expect(CARGOS_LUISLANDIA.reduce((s, c) => s + (c.vagas ?? 0), 0)).toBe(87);
    expect(p.bancasDoConcurso).toEqual(['Cotec-Fadenor']);
  });

  it('todo cargo tem área, profissões válidas sem repetir, prova e conteúdo', () => {
    const m = MONTAGENS.find((x) => x.slug === 'luislandia-mg-2026')!;
    expect(m.cargos.map((c) => c.nome)).toEqual(CARGOS_LUISLANDIA.map((c) => c.nome));
    for (const c of CARGOS_LUISLANDIA) {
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
