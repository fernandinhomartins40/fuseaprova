import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import axe from 'axe-core';
import { criarQueryClient, Rotas } from './App';

const ID = '00000000-0000-4000-8000-000000000001';
const aluno = {
  id: ID,
  nome: 'Aluno Teste',
  email: 'teste@x.com',
  celular: null,
  cargo: 'Agente Administrativo',
  criadoEm: '2026-12-15T12:00:00.000Z',
  situacao: 'teste',
  pagoEm: '2026-12-15T12:00:00.000Z',
  respostas: 10,
  acertos: 7,
  ultimaRespostaEm: null,
  bloqueado: false,
};

/** API simulada: `verificado` decide se a sessão já passou pelo 2FA. */
function montar(rota: string, o: { logado?: boolean; verificado?: boolean } = {}) {
  const { logado = true, verificado = true } = o;
  vi.stubGlobal('fetch', async (url: string) => {
    const u = new URL(url, 'http://x');
    const p = u.pathname.replace('/api/apostila/painel', '');
    const ok = (c: unknown) => new Response(JSON.stringify(c), { status: 200 });
    if (!logado)
      return new Response(JSON.stringify({ erro: 'Entre de novo.', codigo: 'nao_autenticado' }), {
        status: 401,
      });
    if (p === '/eu')
      return ok({
        nome: 'Dono',
        email: 'dono@x.com',
        doisFatoresConfigurado: true,
        doisFatoresVerificado: verificado,
      });
    if (p === '/resumo')
      return ok({
        alunos: 3,
        pagos: 1,
        contasTeste: 1,
        receitaCentavos: 9700,
        pixPendentes: 1,
        cadastros7d: 3,
        pagos7d: 1,
        ativos7d: 2,
        respostas: 10,
        acertos: 7,
        extras: [{ nome: '10 simulados', vendas: 2, receitaCentavos: 5800 }],
        dias: Array.from({ length: 14 }, (_, i) => ({
          dia: `2026-12-${String(i + 2).padStart(2, '0')}`,
          cadastros: i % 3,
          pagos: i % 2,
        })),
      });
    if (p === '/alunos') return ok({ alunos: [aluno], total: 1 });
    if (p === `/alunos/${ID}`)
      return ok({
        aluno,
        pedidos: [],
        disciplinas: [{ nome: 'Língua Portuguesa', respostas: 10, acertos: 7 }],
      });
    return new Response('{}', { status: 404 });
  });
  return render(
    <QueryClientProvider client={criarQueryClient()}>
      <MemoryRouter initialEntries={[rota]}>
        <Rotas />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('painel da Apostila Certa', () => {
  it('sem sessão, vai para entrar', async () => {
    montar('/', { logado: false });
    expect(await screen.findByRole('heading', { name: 'Entrar no painel' })).toBeInTheDocument();
  });

  it('sem o código do celular nesta sessão, pede o 2FA', async () => {
    montar('/', { verificado: false });
    expect(await screen.findByRole('heading', { name: 'Código do celular' })).toBeInTheDocument();
  });

  it('visão geral, alunos e ficha', async () => {
    const { container } = montar('/');
    expect(await screen.findByText('R$ 97,00')).toBeInTheDocument();
    expect(screen.getByText('50%')).toBeInTheDocument(); // 1 venda em 2 cadastros (sem a conta de teste)
    const r = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(r.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);

    await userEvent.click(screen.getAllByRole('link', { name: /Alunos/ })[0]!);
    await userEvent.click(await screen.findByRole('link', { name: 'Aluno Teste' }));
    expect(await screen.findByRole('heading', { name: 'Aluno Teste' })).toBeInTheDocument();
    expect(screen.getByText('Conta de teste')).toBeInTheDocument();
    expect(screen.getByText(/7 de 10/)).toBeInTheDocument();
  });
});

describe('senha no convite e no login', () => {
  it('o convite mostra a senha e confere a confirmação antes de enviar', async () => {
    montar('/convite/token-qualquer', { logado: false });
    const senha = await screen.findByLabelText('Senha (mínimo de 8 caracteres)');
    await userEvent.type(senha, 'senha-forte-1');
    expect(senha).toHaveAttribute('type', 'password');
    await userEvent.click(screen.getAllByRole('button', { name: 'Mostrar senha' })[0]!);
    expect(senha).toHaveAttribute('type', 'text');
    await userEvent.type(screen.getByLabelText('Confirmar senha'), 'outra-coisa-2');
    await userEvent.click(screen.getByRole('button', { name: 'Criar conta' }));
    expect(await screen.findByText('As senhas não coincidem.')).toBeInTheDocument();
  });
});
