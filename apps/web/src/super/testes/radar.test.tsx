/**
 * Radar de concursos no super admin (frente 3, D60 a D62): lista em ordem de nota com a decisão
 * sobre cada concurso, o pedido de coleta, a aba Fontes (liga e desliga, carregar o fontes.json)
 * e a aba IA (gasto do mês e chave que nunca volta para a tela).
 */
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BASE, renderizarSuper, simularFetch } from './ajuda';

const ID1 = '11111111-1111-4111-8111-111111111111';
const ID2 = '22222222-2222-4222-8222-222222222222';
const FONTE = '33333333-3333-4333-8333-333333333333';

function item(extra: Record<string, unknown> = {}) {
  return {
    id: ID1,
    url: 'https://www.pciconcursos.com.br/noticias/prefeitura-de-exemplo',
    titulo: 'Prefeitura de Exemplo - SP',
    orgao: 'Prefeitura de Exemplo',
    municipio: 'Exemplo',
    uf: 'SP',
    banca: 'FAU',
    editalUrl: null,
    cargos: [],
    vagas: 12,
    salarioMaxCentavos: null,
    inscricoesAte: '2027-01-10',
    dataProva: '2027-02-14',
    disciplinas: ['Português', 'Matemática'],
    cobertura: 100,
    nota: 81,
    notaPartes: { vagas: 60, prazo: 100, acervo: 75, cobertura: 100 },
    status: 'novo',
    concursoId: null,
    fonte: { slug: 'pci', nome: 'PCI Concursos' },
    extraidoEm: '2026-12-14T07:00:00.000Z',
    semana: '2026-12-14',
    descobertoEm: '2026-12-14T07:00:00.000Z',
    ...extra,
  };
}

const RADAR = {
  'GET /super/radar': {
    semana: '2026-12-14',
    semanas: ['2026-12-14', '2026-12-07'],
    itens: [item(), item({ id: ID2, titulo: 'Câmara de Outro Lugar - SP', banca: null, nota: null, notaPartes: null, status: 'na_fila' })],
  },
  'GET /super/radar/fila': {
    geradoEm: '2026-12-14T08:00:00.000Z',
    bancas: [{ chave: null, nome: 'Banca não informada', concursos: [{ id: ID2, titulo: 'Câmara de Outro Lugar - SP', url: 'https://x.com', editalUrl: null, nota: null }] }],
  },
  'GET /super/concursos': { itens: [{ id: '44444444-4444-4444-8444-444444444444', nome: 'Palmital' }] },
};

const FONTES = {
  'GET /super/radar/fontes': {
    itens: [
      {
        id: FONTE,
        slug: 'pci-sp',
        tipo: 'agregador',
        nome: 'PCI Concursos (SP)',
        url: 'https://www.pciconcursos.com.br/concursos/sp/',
        banca: null,
        ativa: true,
        ultimaColetaEm: '2026-12-14T07:00:00.000Z',
        ultimoResultado: 'erro',
        ultimoErro: 'HTTP 403',
        itensUltimaColeta: 0,
      },
    ],
  },
};

afterEach(() => vi.unstubAllGlobals());

describe('Radar: concursos', () => {
  it('mostra a semana em ordem de nota e manda um concurso para a fila', async () => {
    const { chamadas } = simularFetch({ ...BASE, ...RADAR, 'POST /super/radar/:id/status': { ok: true } });
    renderizarSuper('/super/radar');
    const tabela = await screen.findByRole('table', { name: 'Concursos do radar' });
    const linhas = within(tabela).getAllByRole('row').slice(1);
    expect(within(linhas[0]!).getByText('Prefeitura de Exemplo - SP')).toBeInTheDocument();
    expect(within(linhas[0]!).getByLabelText(/Nota 81/)).toBeInTheDocument();
    expect(within(linhas[1]!).getByText('Sem nota')).toBeInTheDocument();
    expect(within(linhas[1]!).getByText('Na fila de coleta')).toBeInTheDocument();
    expect(await screen.findByText('Banca não informada')).toBeInTheDocument();

    await userEvent.click(within(linhas[0]!).getByRole('button', { name: 'Mandar para a fila' }));
    await waitFor(() => expect(chamadas.some((c) => c.metodo === 'POST')).toBe(true));
    const post = chamadas.find((c) => c.metodo === 'POST')!;
    expect(post.caminho).toBe(`/super/radar/${ID1}/status`);
    expect(post.corpo).toEqual({ status: 'na_fila' });
  });

  it('abrir no app pede o concurso do app antes de salvar', async () => {
    const { chamadas } = simularFetch({ ...BASE, ...RADAR, 'POST /super/radar/:id/status': { ok: true } });
    renderizarSuper('/super/radar');
    const tabela = await screen.findByRole('table', { name: 'Concursos do radar' });
    await userEvent.click(within(within(tabela).getAllByRole('row')[1]!).getByRole('button', { name: 'Abrir no app' }));
    const dialogo = await screen.findByRole('dialog');
    expect(within(dialogo).getByRole('button', { name: 'Salvar' })).toBeDisabled();
    await within(dialogo).findByRole('option', { name: 'Palmital' });
    await userEvent.selectOptions(within(dialogo).getByLabelText('Concurso do app'), 'Palmital');
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Salvar' }));
    await waitFor(() => expect(chamadas.some((c) => c.metodo === 'POST')).toBe(true));
    expect(chamadas.find((c) => c.metodo === 'POST')!.corpo).toEqual({ status: 'aberto_no_app', concursoId: '44444444-4444-4444-8444-444444444444' });
  });
});

describe('Radar: fontes e IA', () => {
  it('lista as fontes com o resultado e desliga uma', async () => {
    const { chamadas } = simularFetch({ ...BASE, ...RADAR, ...FONTES, 'POST /super/radar/fontes/:id/ativa': FONTES['GET /super/radar/fontes'].itens[0] });
    renderizarSuper('/super/radar');
    await userEvent.click(await screen.findByRole('tab', { name: 'Fontes' }));
    const tabela = await screen.findByRole('table', { name: 'Fontes do radar' });
    expect(within(tabela).getByText('Erro')).toBeInTheDocument();
    expect(within(tabela).getByText('HTTP 403')).toBeInTheDocument();
    await userEvent.click(within(tabela).getByRole('button', { name: 'Desligar' }));
    await waitFor(() => expect(chamadas.some((c) => c.metodo === 'POST')).toBe(true));
    expect(chamadas.find((c) => c.metodo === 'POST')!.corpo).toEqual({ ativa: false });
  });

  it('carrega o fontes.json colado e recusa texto que não é JSON', async () => {
    const { chamadas } = simularFetch({
      ...BASE,
      ...RADAR,
      ...FONTES,
      'POST /super/radar/fontes/importar': { total: 1, ativas: 1, desligadas: 0, itens: FONTES['GET /super/radar/fontes'].itens },
    });
    renderizarSuper('/super/radar');
    await userEvent.click(await screen.findByRole('tab', { name: 'Fontes' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Carregar fontes.json' }));
    const dialogo = await screen.findByRole('dialog');
    const area = within(dialogo).getByLabelText('Conteúdo do fontes.json');
    await userEvent.type(area, 'nada');
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Carregar' }));
    expect(await within(dialogo).findByText('O texto não é um JSON válido.')).toBeInTheDocument();
    await userEvent.clear(area);
    await userEvent.click(area);
    await userEvent.paste('[{"id":"pci-sp","tipo":"agregador","nome":"PCI","url":"https://www.pciconcursos.com.br/concursos/sp/"}]');
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Carregar' }));
    expect(await within(dialogo).findByText(/1 fontes carregadas: 1 ligadas/)).toBeInTheDocument();
    expect(chamadas.find((c) => c.metodo === 'POST')!.corpo).toEqual({
      fontes: [{ id: 'pci-sp', tipo: 'agregador', nome: 'PCI', url: 'https://www.pciconcursos.com.br/concursos/sp/' }],
    });
  });

  it('mostra o gasto do mês e salva sem mandar chave quando o campo fica vazio', async () => {
    const ia = {
      origem: 'painel',
      chaveFinal: 'a1b2',
      baseUrl: 'https://api.fusai.com.br/v1',
      modelo: 'fuse/deepseek-chat',
      tetoMensalCentavos: 3000,
      entradaPorMilhaoCentavos: 200,
      saidaPorMilhaoCentavos: 800,
      mes: '2026-12',
      gastoMesCentavos: 3000,
      chamadasMes: 40,
      tokensEntradaMes: 100000,
      tokensSaidaMes: 20000,
    };
    const { chamadas } = simularFetch({ ...BASE, ...RADAR, 'GET /super/ia/radar': ia, 'PUT /super/ia/radar': ia });
    renderizarSuper('/super/radar');
    await userEvent.click(await screen.findByRole('tab', { name: 'IA' }));
    expect(await screen.findByText(/Chave salva aqui \(termina em a1b2\)/)).toBeInTheDocument();
    expect(screen.getByText(/O teto do mês foi atingido/)).toBeInTheDocument();
    expect(screen.queryByDisplayValue(/a1b2/)).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Mudar' }));
    const dialogo = await screen.findByRole('dialog');
    await userEvent.type(within(dialogo).getByLabelText('Sua senha'), 'senha-do-dono');
    await userEvent.click(within(dialogo).getByRole('button', { name: 'Salvar' }));
    await waitFor(() => expect(chamadas.some((c) => c.metodo === 'PUT')).toBe(true));
    expect(chamadas.find((c) => c.metodo === 'PUT')!.corpo).toEqual({
      removerChave: false,
      baseUrl: 'https://api.fusai.com.br/v1',
      modelo: 'fuse/deepseek-chat',
      tetoMensalCentavos: 3000,
      entradaPorMilhaoCentavos: 200,
      saidaPorMilhaoCentavos: 800,
      confirmacao: { senha: 'senha-do-dono' },
    });
  });
});
