import { describe, expect, it } from 'vitest';
import { codigoDoLink, comentariosDoPost } from '../src/servicos/instagram.js';

const resposta = (corpo: unknown, status = 200) => new Response(JSON.stringify(corpo), { status });

describe('comentários do sorteio pelo link (D51)', () => {
  it('extrai o código do post de links com ou sem o perfil', () => {
    expect(codigoDoLink('https://www.instagram.com/p/DAbc_12-x/?igsh=1')).toBe('DAbc_12-x');
    expect(codigoDoLink('https://instagram.com/fuseaprova/reel/XYZ9/')).toBe('XYZ9');
    expect(codigoDoLink('https://example.com/p/abc')).toBeNull();
  });

  it('acha o post pelas páginas e junta comentários, respostas e páginas', async () => {
    const urls: string[] = [];
    const f = (async (u: string) => {
      urls.push(u);
      if (u.includes('/me/media') && !u.includes('after=')) return resposta({ data: [{ id: '1', shortcode: 'OUTRO' }], paging: { next: 'https://graph.instagram.com/me/media?after=2' } });
      if (u.includes('/me/media')) return resposta({ data: [{ id: '77', shortcode: 'ABC' }] });
      if (u.includes('/77/comments') && !u.includes('after=')) {
        return resposta({
          data: [{ username: 'ana', text: 'bora\n@a @b @c', replies: { data: [{ username: 'fuseaprova', text: 'boa sorte!' }] } }],
          paging: { next: 'https://graph.instagram.com/77/comments?after=x' },
        });
      }
      return resposta({ data: [{ username: 'bia', text: '@d @e @f' }, { username: 'sem_texto' }] });
    }) as typeof fetch;
    const r = await comentariosDoPost('tk', 'https://www.instagram.com/p/ABC/', f);
    expect(r).toEqual({ texto: 'ana: bora @a @b @c\nfuseaprova: boa sorte!\nbia: @d @e @f', comentarios: 3 });
    expect(urls).toHaveLength(4);
  });

  it('sem token, token recusado ou post de outro perfil viram erros claros', async () => {
    await expect(comentariosDoPost('', 'https://instagram.com/p/A/')).rejects.toMatchObject({ codigo: 'instagram_indisponivel' });
    const recusa = (async () => resposta({ error: {} }, 401)) as unknown as typeof fetch;
    await expect(comentariosDoPost('tk', 'https://instagram.com/p/A/', recusa)).rejects.toThrow(/recusou o token/);
    const vazio = (async () => resposta({ data: [] })) as unknown as typeof fetch;
    await expect(comentariosDoPost('tk', 'https://instagram.com/p/A/', vazio)).rejects.toMatchObject({ codigo: 'nao_encontrado' });
  });
});
