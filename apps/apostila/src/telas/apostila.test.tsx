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

describe('senha e conta', () => {
  it('cadastro: mostra a senha, mede a força e confere a confirmação', async () => {
    montar('/cadastro');
    const senha = await screen.findByLabelText('Senha');
    expect(senha).toHaveAttribute('type', 'password');
    await userEvent.type(senha, 'abc');
    expect(screen.getByText(/Força da senha: Muito fraca/)).toBeInTheDocument();
    await userEvent.click(screen.getAllByRole('button', { name: 'Mostrar senha' })[0]!);
    expect(senha).toHaveAttribute('type', 'text');
    const confirma = screen.getByLabelText('Confirmar senha');
    await userEvent.type(confirma, 'abx');
    expect(screen.getByText('As senhas ainda não coincidem.')).toBeInTheDocument();
    await userEvent.clear(confirma);
    await userEvent.type(confirma, 'abc');
    expect(screen.getByText(/As senhas coincidem/)).toBeInTheDocument();
  });

  it('cadastro: CPF e celular ganham máscara; confirmação errada não envia', async () => {
    montar('/cadastro');
    const cpf = await screen.findByLabelText('CPF');
    await userEvent.type(cpf, '12345678909');
    expect(cpf).toHaveValue('123.456.789-09');
    await userEvent.type(screen.getByLabelText('Celular com DDD'), '42998765432');
    expect(screen.getByLabelText('Celular com DDD')).toHaveValue('(42) 99876-5432');
    await userEvent.type(screen.getByLabelText('Senha'), 'senha-forte-123');
    await userEvent.click(screen.getByRole('button', { name: 'Criar conta' }));
    expect(await screen.findByText('Repita a senha para confirmar.')).toBeInTheDocument();
  });

  it('esqueci a senha: o link leva ao pedido e a resposta não diz se o e-mail existe', async () => {
    montar('/entrar');
    await userEvent.click(await screen.findByRole('link', { name: 'Esqueci minha senha' }));
    await userEvent.type(await screen.findByLabelText('E-mail'), 'aluno@exemplo.com.br');
    await userEvent.click(screen.getByRole('button', { name: 'Enviar o link' }));
    expect(await screen.findByText(/Se o e-mail estiver cadastrado/)).toBeInTheDocument();
  });

  it('o link do e-mail cria a senha nova e entra', async () => {
    montar('/redefinir/token-de-teste-com-mais-de-20-caracteres');
    await userEvent.type(await screen.findByLabelText('Nova senha'), 'nova-senha-456');
    await userEvent.type(screen.getByLabelText('Confirmar senha'), 'nova-senha-456');
    await userEvent.click(screen.getByRole('button', { name: 'Salvar e entrar' }));
    expect(await screen.findByRole('heading', { name: 'Pagamento por Pix' })).toBeInTheDocument();
  });

  it('minha conta: troca a senha e confere a atual', async () => {
    entrar();
    montar('/conta');
    await userEvent.type(await screen.findByLabelText('Senha atual'), 'errada-123');
    await userEvent.type(screen.getByLabelText('Nova senha'), 'nova-senha-456');
    await userEvent.type(screen.getByLabelText('Confirmar senha'), 'nova-senha-456');
    await userEvent.click(screen.getByRole('button', { name: 'Salvar a nova senha' }));
    expect(await screen.findByText('A senha atual não confere.')).toBeInTheDocument();
    await userEvent.clear(screen.getByLabelText('Senha atual'));
    await userEvent.type(screen.getByLabelText('Senha atual'), 'senha-atual-1');
    await userEvent.click(screen.getByRole('button', { name: 'Salvar a nova senha' }));
    expect(await screen.findByText(/Senha trocada/)).toBeInTheDocument();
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
  it('esqueci a senha', () => rodar('/recuperar', 'Esqueci minha senha'));
  it('nova senha', () => rodar('/redefinir/token-de-teste-com-mais-de-20-caracteres', 'Criar uma nova senha'));
  it('minha conta', () => {
    entrar();
    return rodar('/conta', 'Minha conta');
  });
  it('matérias e lição', async () => {
    entrar();
    pagar();
    await rodar('/materias', 'Suas matérias');
    document.body.innerHTML = '';
    await rodar('/materias/00000000-0000-4000-8000-000000000020', 'Concordância verbal', 1);
  });
});
