import { describe, expect, it, vi } from 'vitest';
import { LINK_FAVORITO, SCRIPT_FAVORITO } from './favorito';
import { apurar } from './apuracao';

function rodar(local: { hostname: string; pathname: string }, f: typeof fetch, alerta = vi.fn()) {
  return new Function('location', 'fetch', 'alert', `return ${SCRIPT_FAVORITO}`)(local, f, alerta) as Promise<void>;
}

describe('favorito "Copiar comentários" (D51)', () => {
  it('pagina os comentários do post e mostra no formato da apuração', async () => {
    const urls: string[] = [];
    const f = vi.fn(async (u: string) => {
      urls.push(u);
      const corpo = u.includes('min_id')
        ? { comments: [{ user: { username: 'bia' }, text: '@d @e @f' }] }
        : { comments: [{ user: { username: 'ana' }, text: 'bora\n@a @b @c' }], next_min_id: '{"x":1}' };
      return new Response(JSON.stringify(corpo));
    }) as unknown as typeof fetch;
    await rodar({ hostname: 'www.instagram.com', pathname: '/p/B/' }, f);
    // "B" = 1 no alfabeto do Instagram: o id do post vem do código do link.
    expect(urls[0]).toContain('/api/v1/media/1/comments/');
    expect(urls[1]).toContain(`min_id=${encodeURIComponent('{"x":1}')}`);
    const texto = document.querySelector<HTMLTextAreaElement>('#fuse-sorteio textarea')!.value;
    expect(texto).toBe('ana: bora @a @b @c\nbia: @d @e @f');
    expect(apurar(texto, '@fuseaprova').map((p) => p.chances)).toEqual([1, 1]);
    expect(LINK_FAVORITO.startsWith('javascript:')).toBe(true);
  });

  it('fora de um post do Instagram só avisa', async () => {
    const alerta = vi.fn();
    const f = vi.fn() as unknown as typeof fetch;
    await rodar({ hostname: 'example.com', pathname: '/p/B/' }, f, alerta);
    expect(alerta).toHaveBeenCalled();
    expect(f).not.toHaveBeenCalled();
  });
});
