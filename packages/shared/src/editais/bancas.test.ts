import { describe, expect, it } from 'vitest';
import { EDITAIS, chaveBanca, chavesBancasDoConcurso, pacoteDoConcurso } from './index.js';

describe('bancas do concurso (D58)', () => {
  it('a FAU em qualquer grafia tem a mesma chave, e as outras não se confundem com ela', () => {
    for (const n of ['FAU', 'FAU-Unicentro', 'fau unicentro', ' Fau/Unicentro', 'FAU – Fundação'])
      expect(chaveBanca(n), n).toBe('fau');
    expect(chaveBanca('Faurgs')).toBe('faurgs');
    expect(chaveBanca('Instituto Mais')).toBe('institutomais');
    expect(chaveBanca('Fundação Getúlio Vargas')).toBe('fundacaogetuliovargas');
    expect(chaveBanca('IBFC')).toBe('ibfc');
  });

  it('Palmital só tem a FAU; a banca do próprio concurso sempre entra', () => {
    expect(pacoteDoConcurso('palmital-pr-2026')!.bancasDoConcurso).toEqual(['FAU-Unicentro']);
    expect(chavesBancasDoConcurso(pacoteDoConcurso('palmital-pr-2026'), 'FAU-Unicentro')).toEqual(['fau']);
    expect(chavesBancasDoConcurso(pacoteDoConcurso('palmital-pr-2026'), 'Outra')).toEqual(['fau', 'outra']);
    expect(chavesBancasDoConcurso(null, 'Instituto AOCP')).toEqual(['institutoaocp']);
    expect(chavesBancasDoConcurso({ bancasDoConcurso: ['IBFC', 'ibfc', 'FAU'] }, 'Fau')).toEqual([
      'ibfc',
      'fau',
    ]);
    expect(chavesBancasDoConcurso({ bancasDoConcurso: ['IBFC'] }, '')).toEqual(['ibfc']);
    for (const p of EDITAIS) expect(p.bancasDoConcurso.length, p.slug).toBeGreaterThan(0);
  });
});
