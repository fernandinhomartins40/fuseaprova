/* Gerado por dados/editais/gerar_pacote.py a partir de dados/editais/parintins-am-2026/edital.json. Não edite à mão. */
import { describe, expect, it } from 'vitest';
import { AREAS_CARGO } from '../../dominio.js';
import { PROFISSOES } from '../../profissoes.js';
import { EditalPublicoSchema, totalDeVagas } from '../editalPublico.js';
import { pacoteDoConcurso } from '../index.js';
import { MONTAGENS } from '../montagens.js';
import { CARGOS_PARINTINS } from './cargos.js';

describe('edital de Prefeitura de Parintins-AM (FGV)', () => {
  it('passa no schema, com 45 cargos e 301 vagas imediatas', () => {
    const p = pacoteDoConcurso('parintins-am-2026')!;
    const e = EditalPublicoSchema.parse(p.edital);
    expect(e.cargos).toHaveLength(45);
    expect(CARGOS_PARINTINS).toHaveLength(45);
    expect(totalDeVagas(e)).toBe(301);
    expect(CARGOS_PARINTINS.reduce((s, c) => s + (c.vagas ?? 0), 0)).toBe(301);
    expect(p.bancasDoConcurso).toEqual(['FGV']);
  });

  it('todo cargo tem área, profissões válidas sem repetir, prova e conteúdo', () => {
    const m = MONTAGENS.find((x) => x.slug === 'parintins-am-2026')!;
    expect(m.cargos.map((c) => c.nome)).toEqual(CARGOS_PARINTINS.map((c) => c.nome));
    for (const c of CARGOS_PARINTINS) {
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
