import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { criarQueryClient } from '../api/consultas';
import { Rotas } from '../app/App';
import { abrirDb } from '../offline/db';
import { limparTudo } from '../offline/fila';
import { ligarApiSimulada } from '../test/apiSimulada';
import { violacoesSerias } from '../test/axe';
import { ProvedorToast } from '../ui';

let local = '';
function Espiao() {
  const l = useLocation();
  local = l.pathname + l.search;
  return null;
}

function abrir(rota: string) {
  return render(
    <QueryClientProvider client={criarQueryClient()}>
      <ProvedorToast>
        <MemoryRouter
          initialEntries={[rota]}
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          <Espiao />
          <Rotas />
        </MemoryRouter>
      </ProvedorToast>
    </QueryClientProvider>,
  );
}

describe('Intensivão (I4)', () => {
  beforeEach(async () => {
    await abrirDb();
    await limparTudo();
  });

  it('fase normal: contagem, mapa, blocos, calendário e início de um bloco', async () => {
    const api = ligarApiSimulada();
    await api.cenario('intensivoNormal');
    const { container } = abrir('/intensivao');
    expect(await screen.findByRole('region', { name: 'Contagem regressiva' })).toHaveTextContent(
      '27',
    );
    expect(screen.getByText(/Você já treinou \d+ de \d+ temas do seu edital/)).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Calendário do intensivão' }).children).toHaveLength(
      30,
    );
    expect(screen.getByText('Revisão relâmpago')).toBeInTheDocument();
    expect(await violacoesSerias(container)).toEqual([]);
    await userEvent.click(screen.getByRole('button', { name: /Você já treinou/ }));
    await userEvent.click(screen.getAllByRole('button', { name: /^Treinar / })[0]!);
    await waitFor(() => expect(local).toMatch(/^\/reforco\/praticar\?assunto=/));
  });

  it('o botão de um bloco abre a sessão do intensivão', async () => {
    const api = ligarApiSimulada();
    await api.cenario('intensivoNormal');
    abrir('/intensivao');
    await userEvent.click(await screen.findByRole('button', { name: /Continuar: Específicos/ }));
    await waitFor(() => expect(local).toBe('/intensivao/praticar?bloco=especificos'));
  });

  it('fase leve: só os blocos que vieram', async () => {
    const api = ligarApiSimulada();
    await api.cenario('intensivoLeve');
    const { container } = abrir('/intensivao');
    expect(await screen.findByText('Reta final: só revisão')).toBeInTheDocument();
    expect(screen.queryByText('Específicos do seu cargo')).not.toBeInTheDocument();
    expect(screen.getByText('Erros para revisar')).toBeInTheDocument();
    expect(await violacoesSerias(container)).toEqual([]);
  });

  it('véspera: checklist da prova, sem questões', async () => {
    const api = ligarApiSimulada();
    await api.cenario('intensivoVespera');
    const { container } = abrir('/intensivao');
    expect(await screen.findByText('Checklist da prova')).toBeInTheDocument();
    expect(screen.getByText('Caneta azul ou preta')).toBeInTheDocument();
    expect(screen.queryByText('COMEÇAR')).not.toBeInTheDocument();
    expect(await violacoesSerias(container)).toEqual([]);
  });

  it('dia da prova: mensagem de boa sorte', async () => {
    const api = ligarApiSimulada();
    await api.cenario('intensivoProva');
    const { container } = abrir('/intensivao');
    expect(await screen.findByText(/Boa sorte/)).toBeInTheDocument();
    expect(await violacoesSerias(container)).toEqual([]);
  });

  it('o banner do Aprender só aparece com intensivão', async () => {
    const api = ligarApiSimulada();
    await api.cenario('aluno');
    const a = abrir('/aprender');
    expect(await screen.findByText('Vamos avançar hoje?')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Abrir o Intensivão' })).not.toBeInTheDocument();
    // Fora da janela, quem paga nem chama a rota do intensivão.
    const urls = api.fn.mock.calls.map(([u]) => String(u));
    expect(urls.some((u) => u.includes('/concurso'))).toBe(true);
    expect(urls.some((u) => u.includes('/intensivo/hoje'))).toBe(false);
    a.unmount();
    await api.cenario('intensivoNormal');
    abrir('/aprender');
    expect(await screen.findByText('Faltam 27 dias')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Abrir o Intensivão' }));
    await waitFor(() => expect(local).toBe('/intensivao'));
  });

  it('amostra: vê o banner e o plano desfocado com o botão de pagar', async () => {
    const api = ligarApiSimulada();
    await api.cenario('intensivoAmostra');
    const a = abrir('/aprender');
    expect(await screen.findByText('Faltam 27 dias')).toBeInTheDocument();
    a.unmount();
    const { container } = abrir('/intensivao');
    const pagar = await screen.findByRole('button', { name: 'GARANTIR ACESSO COMPLETO' });
    expect(container.querySelector('[aria-hidden="true"] button:not(:disabled)')).toBeNull();
    expect(await violacoesSerias(container)).toEqual([]);
    await userEvent.click(pagar);
    await waitFor(() => expect(local).toBe('/pagamento'));
  });
});
