import { beforeEach, describe, expect, it } from 'vitest';
import { guardarOrigemAnuncio, lerOrigemAnuncio } from './origemAnuncio';

describe('D84: origem do anúncio', () => {
  beforeEach(() => localStorage.clear());

  it('guarda fbclid como fbc e a campanha do link', () => {
    guardarOrigemAnuncio('?fbclid=abc&utm_campaign=500', 1000);
    expect(lerOrigemAnuncio(2000)).toEqual({ fbc: 'fb.1.1000.abc', campanha: '500' });
  });

  it('link sem anúncio não apaga a origem anterior', () => {
    guardarOrigemAnuncio('?fbclid=abc', 1000);
    guardarOrigemAnuncio('?cupom=X', 1500);
    expect(lerOrigemAnuncio(2000).fbc).toBe('fb.1.1000.abc');
  });

  it('vence em 28 dias', () => {
    guardarOrigemAnuncio('?utm_campaign=500', 0);
    expect(lerOrigemAnuncio(29 * 86400000)).toEqual({});
  });
});
