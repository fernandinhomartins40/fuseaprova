import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import axe from 'axe-core';
import { criarQueryClient, Rotas } from '../app/App';
import { reiniciar, simular } from '../../mock/servidor';

/** O fetch do teste fala com a API simulada (a mesma do dev:mock), sem rede. */
function montar(rota: string) {
  vi.stubGlobal('fetch', async (url: string, init?: RequestInit) => {
    const r = simular(
      init?.method ?? 'GET',
      url,
      init?.body ? JSON.parse(String(init.body)) : undefined,
    );
    return new Response(JSON.stringify(r.corpo), { status: r.status });
  });
  return render(
    <QueryClientProvider client={criarQueryClient()}>
      <MemoryRouter initialEntries={[rota]}>
        <Rotas />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}
const entrar = () => simular('POST', '/api/apostila/auth/login', {});
const pagar = () => simular('GET', '/api/__mock/pagar', undefined);

beforeEach(() => reiniciar());

describe('amostra', () => {
  it('abre sem login, esconde o gabarito e mostra a explicação depois de responder', async () => {
    montar('/amostra');
    expect(await screen.findByRole('heading', { name: /Matéria de amostra/ })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /Alternativa/ })).toHaveLength(4);
    expect(screen.queryByText(/Gabarito/)).not.toBeInTheDocument();
    expect(screen.queryByText(/plural/)).not.toBeInTheDocument();

    await userEvent.click(screen.getAllByRole('button', { name: /Alternativa B/ })[0]!);
    expect(await screen.findByText(/Você acertou!/)).toBeInTheDocument();
    expect(screen.getByText(/O sujeito "os alunos" é plural/)).toBeInTheDocument();
  });

  it('mostra o erro e o gabarito quando a alternativa está errada', async () => {
    montar('/amostra');
    await userEvent.click((await screen.findAllByRole('button', { name: /Alternativa A/ }))[0]!);
    expect(await screen.findByText(/Você errou\./)).toBeInTheDocument();
    expect(screen.getByText(/alternativa B\./)).toBeInTheDocument();
  });
});

describe('acesso e pagamento', () => {
  it('sem pagamento, a lista de matérias leva ao Pix', async () => {
    entrar();
    montar('/materias');
    expect(await screen.findByRole('heading', { name: 'Pagamento por Pix' })).toBeInTheDocument();
    expect(await screen.findByAltText(/QR code do Pix/)).toBeInTheDocument();
    expect(screen.getByLabelText('Pix copia e cola')).toHaveDisplayValue(/br\.gov\.bcb\.pix/);
  });

  it('sem login, a lista leva à tela de entrar', async () => {
    montar('/materias');
    expect(await screen.findByRole('heading', { name: 'Entrar' })).toBeInTheDocument();
  });

  it('o Pix pago libera a lista de matérias sozinho', async () => {
    entrar();
    montar('/pagamento');
    await screen.findByAltText(/QR code do Pix/);
    pagar();
    await waitFor(
      () => expect(screen.getByRole('heading', { name: 'Suas matérias' })).toBeInTheDocument(),
      {
        timeout: 9000,
      },
    );
  });

  it('o cadastro mostra o erro de cada campo', async () => {
    montar('/cadastro');
    await userEvent.click(screen.getByRole('button', { name: 'Criar conta' }));
    expect(await screen.findByText('Esse CPF não é válido.')).toBeInTheDocument();
    expect(screen.getByLabelText('CPF')).toHaveAttribute('aria-invalid', 'true');
  });
});

describe('matéria do aluno', () => {
  it('abre a matéria com resumo e quiz e guarda a marcação', async () => {
    entrar();
    pagar();
    montar('/materias');
    await userEvent.click(await screen.findByRole('link', { name: 'Concordância verbal' }));
    expect(await screen.findByRole('heading', { name: 'Resumo' })).toBeInTheDocument();
    expect(screen.queryByText(/Gabarito/)).not.toBeInTheDocument();
    await userEvent.click(screen.getAllByRole('button', { name: /Alternativa A/ })[0]!);
    expect(await screen.findByText(/Você errou\./)).toBeInTheDocument();
  });

  it('na volta, a questão mostra a marcação salva', async () => {
    entrar();
    pagar();
    montar('/materias');
    await userEvent.click(await screen.findByRole('link', { name: 'Concordância verbal' }));
    await userEvent.click((await screen.findAllByRole('button', { name: /Alternativa B/ }))[0]!);
    await screen.findByText(/Você acertou!/);
    document.body.innerHTML = '';
    montar('/materias');
    await userEvent.click(await screen.findByRole('link', { name: 'Concordância verbal' }));
    expect(await screen.findByText(/Na última vez você acertou/)).toBeInTheDocument();
  });
});

describe('acessibilidade (axe)', () => {
  const rodar = async (rota: string, espera: RegExp | string) => {
    const { container } = montar(rota);
    await screen.findByRole('heading', { name: espera });
    // Contraste não é calculável no jsdom; as cores da marca foram escolhidas com contraste AA.
    const r = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(r.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
  };
  it('início', () => rodar('/', /Estude só o que cai/));
  it('amostra', () => rodar('/amostra', /amostra/));
  it('cadastro', () => rodar('/cadastro', 'Criar conta'));
  it('entrar', () => rodar('/entrar', 'Entrar'));
});
