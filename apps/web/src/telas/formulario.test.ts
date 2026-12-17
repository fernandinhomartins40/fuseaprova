import { describe, expect, it } from 'vitest';
import { voltarSeguro } from './formulario';

describe('voltarSeguro (D77)', () => {
  const v = (x: string) => voltarSeguro(new URLSearchParams({ voltar: x }));
  it('aceita só caminho interno do site', () => {
    expect(v('/pagamento?concurso=abc')).toBe('/pagamento?concurso=abc');
    expect(v('//mal.com')).toBeNull();
    expect(v('/\\mal.com')).toBeNull();
    expect(v('https://mal.com')).toBeNull();
    expect(voltarSeguro(new URLSearchParams())).toBeNull();
  });
});
