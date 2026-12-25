import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import axe from 'axe-core';
import { criarQueryClient, Rotas } from '../app/App';
import { guardarOrigemAnuncio, lerOrigemAnuncio } from '../app/origemAnuncio';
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
    expect(await screen.findByRole('heading', { name: 'Pagamento' })).toBeInTheDocument();
    expect(await screen.findByAltText(/QR code do Pix/)).toBeInTheDocument();
    expect(screen.getByLabelText('Pix copia e cola')).toHaveDisplayValue(/br\.gov\.bcb\.pix/);
  });

  it('o cartão abre a página do Asaas nas parcelas escolhidas', async () => {
    entrar();
    const aba = { location: { href: '' }, close: vi.fn() };
    const abrir = vi.spyOn(window, 'open').mockReturnValue(aba as unknown as Window);
    montar('/pagamento');
    const parcelas = await screen.findByLabelText('Parcelas');
    expect(parcelas).toHaveDisplayValue(/3x de R\$\s32,34 sem juros/);
    await userEvent.click(screen.getByRole('button', { name: 'Pagar no cartão' }));
    await waitFor(() => expect(aba.location.href).toBe('https://www.asaas.com/i/mock'));
    abrir.mockRestore();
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
    await userEvent.click(screen.getByRole('button', { name: 'Criar minha conta' }));
    expect(await screen.findByText('Informe o seu nome.')).toBeInTheDocument();
    expect(screen.getByText('Informe um e-mail válido.')).toBeInTheDocument();
    expect(screen.getByLabelText('WhatsApp com DDD')).toHaveAttribute('aria-invalid', 'true');
  });

  it('D92: o cadastro leva a origem do anúncio, e a política conta o que vai para a Meta', async () => {
    guardarOrigemAnuncio('?fbclid=abc&utm_campaign=500', Date.now());
    expect(lerOrigemAnuncio()).toMatchObject({ campanha: '500', fbc: expect.stringMatching(/^fb\.1\.\d+\.abc$/) });
    expect(lerOrigemAnuncio(Date.now() + 29 * 86400000)).toEqual({});
    montar('/cadastro');
    const envio = vi.spyOn(globalThis, 'fetch');
    await userEvent.type(screen.getByLabelText('Seu nome'), 'Maria');
    await userEvent.type(screen.getByLabelText('E-mail'), 'maria@exemplo.com.br');
    await userEvent.type(screen.getByLabelText('WhatsApp com DDD'), '42998765432');
    await userEvent.type(screen.getByLabelText('Crie uma senha'), 'senha-forte-123');
    await userEvent.click(screen.getByRole('button', { name: 'Criar minha conta' }));
    await screen.findByRole('button', { name: 'Continuar para o pagamento' });
    const cadastro = envio.mock.calls.find(([url]) => String(url).endsWith('/apostila/auth/cadastro'))!;
    expect(JSON.parse(String(cadastro[1]!.body)).origem.campanha).toBe('500');
    localStorage.clear();
    document.body.innerHTML = '';
    montar('/privacidade');
    expect(await screen.findByRole('heading', { name: 'Medição dos nossos anúncios' })).toBeInTheDocument();
  });

  it('D91: conta provisória sem CPF; o CPF é pedido só na hora de pagar', async () => {
    montar('/cadastro');
    expect(screen.queryByLabelText('CPF')).not.toBeInTheDocument();
    await userEvent.type(screen.getByLabelText('Seu nome'), 'Maria');
    await userEvent.type(screen.getByLabelText('E-mail'), 'maria@exemplo.com.br');
    await userEvent.type(screen.getByLabelText('WhatsApp com DDD'), '42998765432');
    expect(screen.getByLabelText('WhatsApp com DDD')).toHaveValue('(42) 99876-5432');
    await userEvent.type(screen.getByLabelText('Crie uma senha'), 'senha-forte-123');
    await userEvent.click(screen.getByRole('button', { name: 'Criar minha conta' }));

    const continuar = await screen.findByRole('button', { name: 'Continuar para o pagamento' });
    expect(screen.queryByAltText(/QR code do Pix/)).not.toBeInTheDocument();
    await userEvent.click(continuar);
    expect(await screen.findByText('Esse CPF não é válido.')).toBeInTheDocument();
    const nome = screen.getByLabelText('Nome completo');
    await userEvent.clear(nome);
    await userEvent.type(nome, 'Maria Souza');
    await userEvent.type(screen.getByLabelText('CPF'), '12345678909');
    expect(screen.getByLabelText('CPF')).toHaveValue('123.456.789-09');
    await userEvent.click(continuar);
    expect(await screen.findByAltText(/QR code do Pix/)).toBeInTheDocument();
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
  it('senha nova: mostra a senha, mede a força e confere a confirmação', async () => {
    montar('/redefinir/token-de-teste-com-mais-de-20-caracteres');
    const senha = await screen.findByLabelText('Nova senha');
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

  it('senha nova: sem a confirmação, não envia', async () => {
    montar('/redefinir/token-de-teste-com-mais-de-20-caracteres');
    await userEvent.type(await screen.findByLabelText('Nova senha'), 'senha-forte-123');
    await userEvent.click(screen.getByRole('button', { name: 'Salvar e entrar' }));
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
    expect(await screen.findByRole('heading', { name: 'Pagamento' })).toBeInTheDocument();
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

describe('loja e simulados (D72)', () => {
  const pagarLoja = () => simular('GET', '/api/__mock/pagar-loja', undefined);

  it('sem créditos, os simulados levam aos pacotes', async () => {
    entrar();
    pagar();
    montar('/simulados');
    expect(await screen.findByText(/Você não tem simulados disponíveis/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: 'Ver os pacotes de simulados' }));
    expect(await screen.findByRole('heading', { name: 'Pacotes de simulados' })).toBeInTheDocument();
    expect(screen.getByText('R$ 29,00')).toBeInTheDocument();
    expect(screen.getByText(/R\$ 2,90 por simulado/)).toBeInTheDocument();
  });

  it('o Pix do pacote pago volta aos simulados com os créditos', async () => {
    entrar();
    pagar();
    montar('/loja/apostila_simulados_10');
    expect(await screen.findByRole('heading', { name: 'Comprar 10 simulados' })).toBeInTheDocument();
    await screen.findByAltText(/QR code do Pix para pagar 10 simulados/);
    pagarLoja();
    expect(await screen.findByText(/Pagamento confirmado/, {}, { timeout: 9000 })).toBeInTheDocument();
    expect(await screen.findByText('Você tem 10 simulados disponíveis.')).toBeInTheDocument();
  });

  it('faz a prova, entrega e vê o gabarito', async () => {
    entrar();
    pagar();
    pagarLoja();
    montar('/simulados');
    await userEvent.click(await screen.findByRole('button', { name: 'Começar o simulado' }));
    expect(await screen.findByText('Questão 1 de 2')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /Alternativa B/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Próxima' }));
    await userEvent.click(screen.getByRole('button', { name: 'Entregar o simulado' }));
    expect(screen.getByText(/falta 1 questão/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Entregar e ver a nota' }));
    expect(await screen.findByText('Aprovado')).toBeInTheDocument();
    expect(screen.getByText('1 de 2', { selector: '.placar-numero' })).toBeInTheDocument();
    expect(screen.getByText('Questão 2: em branco')).toBeInTheDocument();
  });

  it('pedir simulado sem crédito mostra o aviso e o caminho da loja', () => {
    entrar();
    pagar();
    const r = simular('POST', '/api/apostila/simulados', { modo: 'prova' });
    expect(r.status).toBe(409);
    expect((r.corpo as { codigo: string }).codigo).toBe('sem_creditos');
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
  it('cadastro', () => rodar('/cadastro', 'Crie sua conta grátis'));
  it('dados que faltam na conta provisória', () => {
    simular('POST', '/api/apostila/auth/cadastro', {});
    return rodar('/pagamento', 'Falta só isto para pagar');
  });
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
  it('loja, simulados e prova', async () => {
    entrar();
    pagar();
    await rodar('/loja', 'Pacotes de simulados');
    document.body.innerHTML = '';
    simular('GET', '/api/__mock/pagar-loja', undefined);
    simular('POST', '/api/apostila/simulados', { modo: 'prova' });
    await rodar('/simulados', 'Simulados', 1);
    document.body.innerHTML = '';
    const { container } = montar('/simulados/00000000-0000-4000-8000-000000000060');
    await screen.findByText('Questão 1 de 2');
    const r = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(r.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
  });
});
