import { describe, expect, it } from 'vitest';
import { duracaoSorteio, quadroEm } from './reelsSorteio';

describe('vídeo do sorteio', () => {
  const ganhadores = ['bia', 'davi', 'ana'];

  it('abre com a marca, conta 3-2-1, mostra o ganhador direto e fecha no pódio', () => {
    expect(quadroEm(0, ganhadores).fase).toBe('abertura');
    expect(quadroEm(3.1, ganhadores)).toMatchObject({ fase: 'contagem', rodada: 0, numero: 3 });
    expect(quadroEm(5.5, ganhadores)).toMatchObject({ fase: 'contagem', numero: 1 });
    expect(quadroEm(6.1, ganhadores)).toMatchObject({ fase: 'mostra', nome: 'bia', revelados: 1 });
    expect(quadroEm(13.1, ganhadores)).toMatchObject({ fase: 'mostra', nome: 'davi', revelados: 2 });
    expect(quadroEm(20.1, ganhadores)).toMatchObject({ fase: 'mostra', nome: 'ana', revelados: 3 });
    expect(quadroEm(duracaoSorteio(3), ganhadores)).toMatchObject({ fase: 'fim', revelados: 3, p: 1 });
  });

  it('nenhum quadro mostra nome antes da sua revelação', () => {
    for (let t = 0; t < duracaoSorteio(3); t += 0.1) {
      const q = quadroEm(t, ganhadores);
      if (q.fase === 'mostra') expect(q.nome).toBe(ganhadores[q.rodada]);
      if (q.fase === 'contagem') expect(q.revelados).toBe(q.rodada);
    }
  });
});
