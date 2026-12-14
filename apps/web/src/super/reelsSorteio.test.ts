import { describe, expect, it } from 'vitest';
import { duracaoSorteio, nomesDoGiro, quadroEm } from './reelsSorteio';

describe('vídeo do sorteio', () => {
  const nomes = ['ana', 'bia', 'caio', 'davi'];
  const ganhadores = ['bia', 'davi', 'ana'];
  const giros = nomesDoGiro(nomes, ganhadores, Math.random);

  it('cada rodada para no ganhador e não mostra quem já ganhou', () => {
    giros.forEach((g, i) => {
      expect(g.at(-1)).toBe(ganhadores[i]);
      expect(g.slice(0, -1).some((n) => ganhadores.slice(0, i).includes(n))).toBe(false);
    });
  });

  it('abre, conta 3-2-1, gira, mostra os 3 e fecha', () => {
    expect(quadroEm(0, ganhadores, giros).fase).toBe('abertura');
    expect(quadroEm(2.1, ganhadores, giros)).toMatchObject({ fase: 'contagem', rodada: 0, numero: 3 });
    expect(quadroEm(4.5, ganhadores, giros)).toMatchObject({ fase: 'contagem', numero: 1 });
    expect(quadroEm(6, ganhadores, giros).fase).toBe('giro');
    expect(quadroEm(10, ganhadores, giros)).toMatchObject({ fase: 'mostra', nome: 'bia', revelados: 1 });
    expect(quadroEm(20, ganhadores, giros)).toMatchObject({ fase: 'mostra', nome: 'davi', revelados: 2 });
    expect(quadroEm(30, ganhadores, giros)).toMatchObject({ fase: 'mostra', nome: 'ana', revelados: 3 });
    expect(quadroEm(duracaoSorteio(3), ganhadores, giros)).toMatchObject({ fase: 'fim', revelados: 3, p: 1 });
  });

  it('o giro freia e termina exatamente no ganhador', () => {
    expect(quadroEm(9.49, ganhadores, giros)).toMatchObject({ fase: 'giro', nome: 'bia' });
  });
});
