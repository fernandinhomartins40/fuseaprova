/* Gerado por dados/editais/gerar_pacote_c.py a partir de dados/editais/nova-alianca-do-ivai-pr-2026/edital.json. Não edite à mão. */
import { describe, expect, it } from 'vitest';
import { AREAS_CARGO } from '../../dominio.js';
import { PROFISSOES } from '../../profissoes.js';
import { EditalPublicoSchema, totalDeVagas } from '../editalPublico.js';
import { pacoteDoConcurso } from '../index.js';
import { MONTAGENS } from '../montagens.js';
import { CARGOS_NOVA_ALIANCA_DO_IVAI } from './cargos.js';

describe('edital de Prefeitura de Nova Aliança do Ivaí-PR (FAFIPA)', () => {
  it('passa no schema, com 1 cargos e 0 vagas imediatas', () => {
    const p = pacoteDoConcurso('nova-alianca-do-ivai-pr-2026')!;
    const e = EditalPublicoSchema.parse(p.edital);
    expect(e.cargos).toHaveLength(1);
    expect(CARGOS_NOVA_ALIANCA_DO_IVAI).toHaveLength(1);
    expect(totalDeVagas(e)).toBe(0);
    expect(CARGOS_NOVA_ALIANCA_DO_IVAI.reduce((s, c) => s + (c.vagas ?? 0), 0)).toBe(0);
    expect(p.bancasDoConcurso).toEqual(['FAFIPA']);
  });

  it('todo cargo tem área, profissões válidas sem repetir, prova e conteúdo', () => {
    const m = MONTAGENS.find((x) => x.slug === 'nova-alianca-do-ivai-pr-2026')!;
    expect(m.cargos.map((c) => c.nome)).toEqual(CARGOS_NOVA_ALIANCA_DO_IVAI.map((c) => c.nome));
    for (const c of CARGOS_NOVA_ALIANCA_DO_IVAI) {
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
