import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { itensDaFila, mesclarFila } from '../src/bancas/acervo.js';
import { catalogarBanca } from '../src/bancas/comandos.js';
import { obterAdaptador } from '../src/bancas/registro.js';
import type { AdaptadorBanca, CertameBanca } from '../src/bancas/tipos.js';
import type { ClienteHttp } from '../src/rede/cliente.js';

const certame: CertameBanca = {
  id: 'pm-x-2026',
  nome: 'Prefeitura X',
  orgao: 'Prefeitura de X',
  ano: 2026,
  urlPagina: 'https://banca.exemplo/x',
  documentos: [
    { tipo: 'caderno', titulo: 'Agente', url: 'https://banca.exemplo/a.pdf', cargo: 'Agente' },
    { tipo: 'caderno', titulo: 'Fiscal', url: 'https://banca.exemplo/f.pdf', cargo: 'Fiscal' },
    { tipo: 'caderno', titulo: 'Sem gab', url: 'https://banca.exemplo/s.pdf', cargo: 'Sem' },
    {
      tipo: 'gabarito_definitivo',
      titulo: 'Gab Agente',
      url: 'https://banca.exemplo/ga.pdf',
      cargo: 'Agente',
    },
    {
      tipo: 'gabarito_definitivo',
      titulo: 'Gab Fiscal',
      url: 'https://banca.exemplo/gf.pdf',
      cargo: 'Fiscal',
    },
    {
      tipo: 'gabarito_preliminar',
      titulo: 'Prel Sem',
      url: 'https://banca.exemplo/ps.pdf',
      cargo: 'Sem',
    },
  ],
};

describe('fila das bancas', () => {
  it('só entra caderno com gabarito definitivo do mesmo cargo', () => {
    const itens = itensDaFila('x', [certame], 't');
    expect(itens.map((i) => i.cargo)).toEqual(['Agente', 'Fiscal']);
    expect(itens[0]).toMatchObject({
      estado: 'descoberto',
      urlGabarito: 'https://banca.exemplo/ga.pdf',
    });
  });
  it('gabarito único sem cargo vale para todos os cadernos', () => {
    const c: CertameBanca = {
      ...certame,
      documentos: [
        { tipo: 'caderno', titulo: 'A', url: 'https://b/a.pdf' },
        { tipo: 'gabarito_definitivo', titulo: 'G', url: 'https://b/g.pdf' },
      ],
    };
    expect(itensDaFila('x', [c], 't')).toHaveLength(1);
  });
  it('mesclar preserva o estado dos itens existentes', () => {
    const [a] = itensDaFila('x', [certame], 't');
    const andado = { ...a!, estado: 'resolvido' as const };
    const { fila, adicionados } = mesclarFila([andado], itensDaFila('x', [certame], 't2'));
    expect(adicionados).toBe(1);
    expect(fila.find((i) => i.id === a!.id)?.estado).toBe('resolvido');
  });
});

describe('catalogar e registro', () => {
  const adaptador: AdaptadorBanca = {
    slug: 'x',
    nome: 'X',
    catalogar: async () => [certame],
  };
  it('grava o catálogo e a fila', async () => {
    const acervo = await mkdtemp(join(tmpdir(), 'acervo-'));
    const r = await catalogarBanca({ adaptador, cliente: {} as ClienteHttp, acervo });
    expect(r).toMatchObject({ certames: 1, documentos: 6, itensNovos: 2, itensNaFila: 2 });
    const r2 = await catalogarBanca({ adaptador, cliente: {} as ClienteHttp, acervo });
    expect(r2.itensNovos).toBe(0);
    expect(JSON.parse(await readFile(join(acervo, 'FILA.json'), 'utf8'))).toHaveLength(2);
    expect(
      JSON.parse(await readFile(join(acervo, 'catalogo', 'x.json'), 'utf8')).certames,
    ).toHaveLength(1);
  });
  it('banca sem coletor dá erro claro', () => {
    expect(() => obterAdaptador('nada', [adaptador])).toThrow(/sem coletor.*x/);
  });
});

describe('baixar', () => {
  it('baixa, grava só o sha256 e marca baixado; erro de bloqueio descarta o item', async () => {
    const { baixarBanca } = await import('../src/bancas/comandos.js');
    const { lerFila } = await import('../src/bancas/acervo.js');
    const { ErroBloqueio } = await import('../src/rede/bloqueio.js');
    const acervo = await mkdtemp(join(tmpdir(), 'acervo-'));
    const pasta = await mkdtemp(join(tmpdir(), 'pdfs-'));
    await catalogarBanca({
      adaptador: { slug: 'x', nome: 'X', catalogar: async () => [certame] },
      cliente: {} as ClienteHttp,
      acervo,
    });
    const pdf = Buffer.from('%PDF-1.4 teste');
    const cliente = {
      obterBinario: async (url: string) => {
        if (url.includes('/f.pdf')) throw new ErroBloqueio(url, { tipo: 'captcha', detalhe: 'x' });
        return { url, status: 200, dados: pdf, tipoConteudo: 'application/pdf' };
      },
    } as unknown as ClienteHttp;
    const r = await baixarBanca({ banca: 'x', cliente, acervo, pasta });
    expect(r.baixados).toBe(1);
    expect(r.falhas).toHaveLength(1);
    const fila = await lerFila(acervo);
    expect(fila.find((i) => i.cargo === 'Agente')).toMatchObject({ estado: 'baixado' });
    expect(fila.find((i) => i.cargo === 'Agente')?.sha256Caderno).toMatch(/^[0-9a-f]{64}$/);
    expect(fila.find((i) => i.cargo === 'Fiscal')?.estado).toBe('descartado');
  });
});
