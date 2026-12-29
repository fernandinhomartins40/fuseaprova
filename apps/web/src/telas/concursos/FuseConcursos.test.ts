import { describe, expect, it } from 'vitest';
import type { ConcursoVitrine } from '@fuse/shared/api';
import { inscricoesAbertas, textoPrazo } from './FuseConcursos';

const c = (slug: string, inicio: string, fim: string) =>
  ({ slug, inscricoes: { inicio, fim } }) as ConcursoVitrine;

describe('Fuse Concursos', () => {
  it('mostra só as inscrições abertas hoje, as que acabam antes primeiro', () => {
    const lista = [
      c('depois', '2026-12-01', '2027-01-10'),
      c('hoje', '2026-12-01', '2026-12-29'),
      c('acabou', '2026-12-01', '2026-12-28'),
      c('nao-abriu', '2026-12-30', '2027-01-20'),
      { slug: 'sem-data', inscricoes: null } as ConcursoVitrine,
    ];
    expect(inscricoesAbertas(lista, '2026-12-29').map((x) => x.slug)).toEqual(['hoje', 'depois']);
  });
  it('escreve o prazo', () => {
    expect(textoPrazo('2026-12-29', '2026-12-29')).toBe('Inscrição acaba hoje');
    expect(textoPrazo('2026-12-30', '2026-12-29')).toBe('Inscrição acaba amanhã');
    expect(textoPrazo('2027-01-04', '2026-12-29')).toBe('Inscrição até 04/01, faltam 6 dias');
  });
});
