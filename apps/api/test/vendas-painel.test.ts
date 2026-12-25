import { describe, expect, it, vi } from 'vitest';
import { avisarVenda, urlVendas } from '../src/servicos/vendasPainel.js';

const cfg = { url: 'https://painel.teste/campanhas/mcp', chave: 'zf_chave' };
const log = { warn: vi.fn() };

describe('D84: aviso de venda ao painel', () => {
  it('monta o endereço da central a partir do MCP', () => {
    expect(urlVendas(cfg.url)).toBe('https://painel.teste/campanhas/api/vendas/evento');
  });

  it('sem chave não chama nada', async () => {
    const f = vi.fn();
    expect(
      await avisarVenda(
        { ...cfg, chave: '' },
        log,
        { origem: 'fuseaprova', evento: 'cadastro', event_id: 'c1', cliente_id: 'u1' },
        { fetch: f },
      ),
    ).toBe(false);
    expect(f).not.toHaveBeenCalled();
  });

  it('manda o evento com a chave e a origem', async () => {
    const f = vi.fn(async () => new Response('{}', { status: 200 }));
    await avisarVenda(
      cfg,
      log,
      { origem: 'fuseaprova', evento: 'compra', event_id: 'compra-p1', cliente_id: 'u1', email: 'a@x.com', valor: 197 },
      { fetch: f },
    );
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://painel.teste/campanhas/api/vendas/evento');
    expect((init.headers as Record<string, string>).authorization).toBe('Bearer zf_chave');
    expect(JSON.parse(init.body as string)).toMatchObject({
      evento: 'compra',
      origem: 'fuseaprova',
      moeda: 'BRL',
      valor: 197,
    });
  });

  it('tenta de novo em falha de rede e desiste em erro 4xx', async () => {
    const rede = vi
      .fn()
      .mockRejectedValueOnce(new Error('fora do ar'))
      .mockResolvedValueOnce(new Response('{}', { status: 200 }));
    expect(
      await avisarVenda(
        cfg,
        log,
        { origem: 'fuseaprova', evento: 'cadastro', event_id: 'c1', cliente_id: 'u1' },
        { fetch: rede, pausaMs: 0 },
      ),
    ).toBe(true);
    expect(rede).toHaveBeenCalledTimes(2);
    const recusa = vi.fn(async () => new Response('{}', { status: 401 }));
    expect(
      await avisarVenda(
        cfg,
        log,
        { origem: 'fuseaprova', evento: 'cadastro', event_id: 'c2', cliente_id: 'u1' },
        { fetch: recusa, pausaMs: 0 },
      ),
    ).toBe(false);
    expect(recusa).toHaveBeenCalledTimes(1);
    expect(log.warn).toHaveBeenCalled();
  });
});
