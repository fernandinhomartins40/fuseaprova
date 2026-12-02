import { describe, expect, it } from 'vitest';
import { apurar, lerComentarios } from './apuracao';

const COLADO = `fuseaprova
Por que você quer passar? Comente!
maria.silva
2 sem
Quero passar para dar uma vida melhor para minha filha @ana @bia @carla
Responder
joao_p: quero muito @ana @ana @bia
maria.silva
1 sem
Segunda tentativa @x @y @z
pedro: @a @b @c
lu.costa: Porque sonho com estabilidade e com servir a minha cidade @maria.silva @lu.costa @fuseaprova @t1 @t2`;

describe('apuração do concurso cultural (D51)', () => {
  it('separa os comentários nos dois formatos e ignora tempo e botões', () => {
    const c = lerComentarios(COLADO);
    expect(c.map((x) => x.usuario)).toEqual(['fuseaprova', 'maria.silva', 'joao_p', 'maria.silva', 'pedro', 'lu.costa']);
    expect(c[1]!.texto).toContain('vida melhor');
  });

  it('confere 3 marcados diferentes, resposta, 1 participação por pessoa e ignora o promotor', () => {
    const r = apurar(COLADO, '@fuseaprova');
    const por = Object.fromEntries(r.map((p) => [p.usuario, p]));
    expect(Object.keys(por)).toEqual(['maria.silva', 'joao_p', 'pedro', 'lu.costa']);
    expect(por['maria.silva']).toMatchObject({ valida: true, marcados: ['ana', 'bia', 'carla'] });
    expect(por['joao_p']!.valida).toBe(false); // repetiu @ana: só 2 diferentes
    expect(por['pedro']!.motivo).toBe('sem resposta à pergunta');
    // não conta a si mesmo nem o promotor
    expect(por['lu.costa']).toMatchObject({ valida: true, marcados: ['maria.silva', 't1', 't2'] });
  });
});
