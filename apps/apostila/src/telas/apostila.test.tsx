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

describe('sem amostra grátis', () => {
  it('a rota /amostra não existe mais', async () => {
    montar('/amostra');
    expect(
      await screen.findByRole('heading', { name: 'Página não encontrada' }),
    ).toBeInTheDocument();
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

describe('matéria do aluno: ensina e pergunta', () => {
  const abrir = async () => {
    entrar();
    pagar();
    montar('/materias');
    await userEvent.click(await screen.findByRole('link', { name: 'Concordância verbal' }));
  };

  it('abre com a dica do tema, depois a aula e só então a questão', async () => {
    await abrir();
    expect(
      await screen.findByRole('heading', { name: 'Concordância verbal', level: 2 }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Alternativa/ })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Começar →' }));
    expect(screen.getByRole('heading', { name: 'Aula da questão 30' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Entendi, ver a questão →' }));
    expect(screen.getAllByRole('button', { name: /Alternativa/ })).toHaveLength(2);
    expect(screen.queryByText(/Gabarito/)).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /Alternativa A/ }));
    expect(await screen.findByText(/Você errou\./)).toBeInTheDocument();
    expect(screen.getByText(/alternativa B\./)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Continuar →' }));
    expect(screen.getByRole('heading', { name: 'Aula da questão 31' })).toBeInTheDocument();
  });

  it('ao terminar mostra o placar e, na volta, continua da questão pendente', async () => {
    await abrir();
    await userEvent.click(await screen.findByRole('button', { name: 'Começar →' }));
    await userEvent.click(screen.getByRole('button', { name: 'Entendi, ver a questão →' }));
    await userEvent.click(screen.getByRole('button', { name: /Alternativa B/ }));
    expect(await screen.findByText(/Você acertou!/)).toBeInTheDocument();

    document.body.innerHTML = '';
    montar('/materias');
    await userEvent.click(await screen.findByRole('link', { name: 'Concordância verbal' }));
    // Volta direto na aula da 2ª questão; a 1ª aparece como acertada.
    expect(await screen.findByRole('heading', { name: 'Aula da questão 31' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Questão 1, acertou' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Entendi, ver a questão →' }));
    await userEvent.click(screen.getByRole('button', { name: /Alternativa A/ }));
    expect(await screen.findByText('2 de 2')).toBeInTheDocument();
    expect(screen.getByText(/Gabaritou!/)).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Questão 1, acertou' }));
    await userEvent.click(screen.getByRole('button', { name: 'Entendi, ver a questão →' }));
    expect(screen.getByText(/Na última vez você acertou/)).toBeInTheDocument();
  });
});

describe('acessibilidade (axe)', () => {
  const rodar = async (rota: string, espera: RegExp | string, level?: number) => {
    const { container } = montar(rota);
    await screen.findByRole('heading', { name: espera, level });
    // Contraste não é calculável no jsdom; as cores da marca foram escolhidas com contraste AA.
    const r = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(r.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
  };
  it('início', () => rodar('/', /Estude só o que cai/));
  it('cadastro', () => rodar('/cadastro', 'Criar conta'));
  it('entrar', () => rodar('/entrar', 'Entrar'));
  it('matérias e lição', async () => {
    entrar();
    pagar();
    await rodar('/materias', 'Suas matérias');
    document.body.innerHTML = '';
    await rodar('/materias/00000000-0000-4000-8000-000000000020', 'Concordância verbal', 1);
  });
});
