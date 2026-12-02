import { describe, expect, it } from 'vitest';
import { apurar, lerComentarios, sortear } from './apuracao';

const COLADO = `fuseaprova
Marque 3 amigos!
maria.silva
2 sem
@ana @bia @carla
Responder
joao_p: @ana @ana @bia
maria.silva
1 sem
@ana @dani @edu @fabi
pedro: @a @b @c
lu.costa: @maria.silva @lu.costa @fuseaprova @t1 @t2`;

describe('apuração do sorteio (D51)', () => {
  it('separa os comentários nos dois formatos e ignora tempo e botões', () => {
    const c = lerComentarios(COLADO);
    expect(c.map((x) => x.usuario)).toEqual(['fuseaprova', 'maria.silva', 'joao_p', 'maria.silva', 'pedro', 'lu.costa']);
  });

  it('cada comentário com 3 perfis novos e diferentes vale 1 chance', () => {
    const por = Object.fromEntries(apurar(COLADO, '@fuseaprova').map((p) => [p.usuario, p]));
    expect(Object.keys(por)).toEqual(['maria.silva', 'joao_p', 'pedro', 'lu.costa']);
    // 2º comentário repete @ana, mas ainda traz 3 novos (dani, edu, fabi)
    expect(por['maria.silva']).toMatchObject({ chances: 2, marcados: ['ana', 'bia', 'carla', 'dani', 'edu', 'fabi'] });
    expect(por['joao_p']!.chances).toBe(0); // só 2 diferentes
    expect(por['pedro']!.chances).toBe(1);
    // não conta a si mesmo nem o promotor: sobram 3 (maria.silva, t1, t2)
    expect(por['lu.costa']!.chances).toBe(1);
  });

  it('sorteia pessoas diferentes, com peso pelas chances', () => {
    const lista = [
      { usuario: 'a', chances: 3 },
      { usuario: 'b', chances: 1 },
      { usuario: 'c', chances: 0 },
    ];
    expect(sortear(lista, 3, () => 0)).toEqual(['a', 'b']);
    expect(sortear(lista, 1, () => 0.99)).toEqual(['b']);
  });
});
