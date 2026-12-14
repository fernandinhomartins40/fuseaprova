import { describe, expect, it } from 'vitest';
import { comentariosDoSorteio, postsDoSorteio } from '../src/servicos/sorteioInstagram.js';

const CFG = { url: 'http://painel.invalido/mcp', chave: 'k' };
function resposta(dados: unknown, sse = true) {
  const corpo = JSON.stringify({ jsonrpc: '2.0', id: 1, result: { content: [{ type: 'text', text: JSON.stringify(dados) }] } });
  return (async () => new Response(sse ? `event: message\ndata: ${corpo}\n\n` : corpo, { status: 200 })) as unknown as typeof fetch;
}

describe('sorteio pelo Instagram (D51)', () => {
  it('lista os posts', async () => {
    const itens = await postsDoSorteio(CFG, resposta([{ id: '181', data: '2026-12-06 23:01', tipo: 'Reels', legenda: 'SORTEIO', comentarios: 142, link: 'https://x' }]));
    expect(itens).toEqual([{ id: '181', data: '2026-12-06 23:01', tipo: 'Reels', legenda: 'SORTEIO', comentarios: 142, link: 'https://x' }]);
  });

  it('comentários do mais antigo ao mais novo, uma linha por comentário', async () => {
    const r = await comentariosDoSorteio(
      CFG,
      '181',
      resposta(
        [
          { autor: 'bia', texto: '@a @b\n@c', quando: '2026-12-13 14:00' },
          { autor: 'ana', texto: '@x @y @z', quando: '2026-12-07 10:00' },
          { autor: null, texto: 'sem autor', quando: '2026-12-08 10:00' },
        ],
        false,
      ),
    );
    expect(r).toEqual({ texto: 'ana: @x @y @z\nbia: @a @b @c', total: 2 });
  });

  it('sem a chave do painel, avisa em vez de chamar', async () => {
    await expect(postsDoSorteio({ ...CFG, chave: '' })).rejects.toThrow(/painel de campanhas/);
  });
});

describe('fotos dos sorteados', () => {
  it('embute a foto do CDN da Meta e recusa outro site', async () => {
    const { perfisDoSorteio } = await import('../src/servicos/sorteioInstagram.js');
    const fetchFn = (async (url: string) => {
      if (String(url).startsWith('http://painel'))
        return new Response(
          JSON.stringify({ result: { content: [{ text: JSON.stringify([
            { usuario: 'ana', nome: 'Ana', foto: 'https://scontent.cdninstagram.com/a.jpg' },
            { usuario: 'bia', nome: null, foto: 'https://malicioso.com/x.jpg' },
            { usuario: 'caio', nome: null, foto: null },
          ]) }] } }),
        );
      return new Response(new Uint8Array([1, 2, 3]), { headers: { 'content-type': 'image/jpeg' } });
    }) as unknown as typeof fetch;
    const r = await perfisDoSorteio(CFG, ['ana', 'bia', 'caio'], fetchFn);
    expect(r).toEqual([
      { usuario: 'ana', nome: 'Ana', foto: 'data:image/jpeg;base64,AQID' },
      { usuario: 'bia', nome: null, foto: null },
      { usuario: 'caio', nome: null, foto: null },
    ]);
  });
});
