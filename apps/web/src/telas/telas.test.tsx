import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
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
import { TRAVA_CONTINUAR_MS } from '../ui/FolhaFeedback';

let local = '';
function Espiao() {
  local = useLocation().pathname;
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

describe('telas do aluno contra a API simulada', () => {
  beforeEach(async () => {
    await abrirDb();
    await limparTudo();
  });

  it('cadastro valida com o schema compartilhado e mostra erros por campo', async () => {
    const api = ligarApiSimulada();
    await api.cenario('novo');
    const { container } = abrir('/cadastro');
    const botao = await screen.findByRole('button', { name: /Criar conta e começar grátis/ });
    await userEvent.type(screen.getByLabelText('Nome completo'), 'Marina');
    await userEvent.type(screen.getByLabelText('CPF'), '11111111111');
    await userEvent.click(botao);
    expect(await screen.findByText('Esse CPF não é válido.')).toBeInTheDocument();
    expect(screen.getByText('Informe seu nome completo (nome e sobrenome).')).toBeInTheDocument();
    expect(
      screen.getByText('Você precisa aceitar os Termos de uso e a Política de privacidade.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Termos de uso' })).toHaveAttribute('href', '/termos');
    expect(await violacoesSerias(container)).toEqual([]);
  });

  it('cadastro com senhas diferentes não envia e pede para repetir', async () => {
    const api = ligarApiSimulada();
    await api.cenario('novo');
    abrir('/cadastro');
    await userEvent.type(await screen.findByLabelText('Nome completo'), 'Marina Souza');
    await userEvent.type(screen.getByLabelText('E-mail'), 'nova@email.com');
    await userEvent.type(screen.getByLabelText('Celular'), '42998765432');
    await userEvent.type(screen.getByLabelText('CPF'), '52998224725');
    await userEvent.type(screen.getByLabelText('Senha'), 'senhaforte');
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: /Criar conta/ }));
    expect(await screen.findByText('Repita a senha para confirmar.')).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText('Confirmar senha'), 'senhaforTe');
    expect(screen.getByText('As senhas ainda não coincidem.')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /Criar conta/ }));
    expect(await screen.findByText('As senhas não coincidem.')).toBeInTheDocument();
    expect(local).toBe('/cadastro');
  });

  it('cadastro com e-mail existente mostra o link para o login', async () => {
    const api = ligarApiSimulada();
    await api.cenario('novo');
    abrir('/cadastro');
    await userEvent.type(await screen.findByLabelText('Nome completo'), 'Marina Souza');
    await userEvent.type(screen.getByLabelText('E-mail'), 'existe@email.com');
    await userEvent.type(screen.getByLabelText('Celular'), '42998765432');
    await userEvent.type(screen.getByLabelText('CPF'), '52998224725');
    await userEvent.type(screen.getByLabelText('Senha'), 'senhaforte');
    await userEvent.type(screen.getByLabelText('Confirmar senha'), 'senhaforte');
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: /Criar conta/ }));
    expect(
      await screen.findByText(/Já existe uma conta com este e-mail ou CPF/),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Entrar' }).length).toBeGreaterThan(0);
  });

  it('D51: sem pagamento estuda a amostra; no /pagamento o Pix só nasce no botão e pagar libera', async () => {
    const api = ligarApiSimulada();
    await api.cenario('semAcesso');
    const amostra = abrir('/aprender');
    await waitFor(() => expect(local).toBe('/onboarding'));
    amostra.unmount();
    abrir('/pagamento');
    // Com mais de um concurso aberto, o aluno escolhe antes de ver o Pix (D21).
    expect(await screen.findByText('Para qual concurso você vai estudar?')).toBeInTheDocument();
    await userEvent.click(
      screen.getByRole('button', { name: /Prefeitura Municipal de Cidade Exemplo/ }),
    );
    // D51: o Pix só nasce quando a pessoa toca em pagar.
    expect(screen.queryByAltText(/QR Code do Pix/)).not.toBeInTheDocument();
    // D77: o Pix só libera depois de conferir o concurso que está comprando.
    expect(await screen.findByText('VOCÊ ESTÁ COMPRANDO')).toBeInTheDocument();
    expect(screen.getByText('Concurso da Prefeitura de Cidade Exemplo – PR')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'PAGAR COM PIX' })).toBeDisabled();
    await userEvent.click(screen.getByRole('checkbox', { name: /Conferi/ }));
    await userEvent.click(await screen.findByRole('button', { name: 'PAGAR COM PIX' }));
    expect(await screen.findByAltText(/QR Code do Pix/)).toBeInTheDocument();
    expect(screen.getByText('Pix copia e cola')).toBeInTheDocument();
    expect(screen.getByText(/Quando o edital sair/)).toBeInTheDocument();
    expect(screen.getByText(/Não representa nenhuma entidade governamental/)).toBeInTheDocument();
    await api.fn('/api/__mock/pagar', { method: 'POST' });
    expect(
      await screen.findByText('Pagamento confirmado!', {}, { timeout: 6000 }),
    ).toBeInTheDocument();
  }, 10000);

  it('D51: o cadastro abre a amostra grátis, sem gerar Pix', async () => {
    const api = ligarApiSimulada();
    await api.cenario('novo');
    abrir('/cadastro');
    expect(await screen.findByText(/as primeiras 20 questões são grátis/)).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText('Nome completo'), 'Marina Souza');
    await userEvent.type(screen.getByLabelText('E-mail'), 'nova@email.com');
    await userEvent.type(screen.getByLabelText('Celular'), '42998765432');
    await userEvent.type(screen.getByLabelText('CPF'), '52998224725');
    await userEvent.type(screen.getByLabelText('Senha'), 'senhaforte');
    await userEvent.type(screen.getByLabelText('Confirmar senha'), 'senhaforte');
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: /Criar conta e começar grátis/ }));
    await waitFor(() => expect(local).toBe('/onboarding'));
    await limparTudo();
  });

  it('D32: o convite do app aparece só para quem pagou, no Android, até ser fechado', async () => {
    const api = ligarApiSimulada();
    const ua = vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue('Mozilla/5.0 (Linux; Android 14)');
    await api.cenario('semAcesso');
    const semPagar = abrir('/aprender');
    await waitFor(() => expect(local).toBe('/onboarding'));
    expect(screen.queryByText('Baixe o app no Google Play')).not.toBeInTheDocument();
    semPagar.unmount();
    await limparTudo();

    await api.cenario('aluno');
    const pago = abrir('/aprender');
    expect(await screen.findByText('Baixe o app no Google Play')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Baixar' })).toHaveAttribute('href', expect.stringContaining('play.google.com'));
    await userEvent.click(screen.getByRole('button', { name: 'Fechar o convite para baixar o app' }));
    expect(screen.queryByText('Baixe o app no Google Play')).not.toBeInTheDocument();
    pago.unmount();
    await limparTudo();
    localStorage.clear();
    ua.mockRestore();
  });

  it('D36: em Configurações, o aluno marca outra área para estudar junto até o edital', async () => {
    const api = ligarApiSimulada();
    await api.cenario('aluno');
    abrir('/configuracoes');
    const educacao = await screen.findByRole('checkbox', { name: 'Educação' });
    expect(educacao).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(educacao);
    await waitFor(() => expect(screen.getByRole('checkbox', { name: 'Educação' })).toHaveAttribute('aria-checked', 'true'));
    const me = (await (await api.fn('/api/me')).json()) as { areasExtras: string[] };
    expect(me.areasExtras).toEqual(['educacao']);
    await limparTudo();
  });

  it('1ª compra: escolher outro concurso muda o Pix para esse concurso, a R$ 397', async () => {
    const api = ligarApiSimulada();
    await api.cenario('semAcesso');
    abrir('/pagamento');
    const opcao = await screen.findByRole('button', {
      name: /Prefeitura Municipal de Vila Modelo/,
    });
    expect(opcao).toHaveTextContent('R$ 397,00');
    await userEvent.click(opcao);
    await userEvent.click(await screen.findByRole('checkbox', { name: /Conferi/ }));
    await userEvent.click(await screen.findByRole('button', { name: 'PAGAR COM PIX' }));
    expect(await screen.findByAltText(/QR Code do Pix/)).toBeInTheDocument();
    expect(
      screen.getByText(/Acesso ao Concurso Municipal de Vila Modelo 2026/),
    ).toBeInTheDocument();
    expect(screen.getAllByText('R$ 397').length).toBeGreaterThan(0);
  }, 10000);

  it('Meus concursos: adicionar um concurso custa R$ 197, e depois de pago dá para trocar entre eles', async () => {
    const api = ligarApiSimulada();
    await api.cenario('aluno');
    abrir('/meus-concursos');
    // o ativo e o outro concurso, já com o desconto de quem é aluno
    expect(await screen.findByText('Ativo')).toBeInTheDocument();
    expect(screen.getByText('Outros concursos')).toBeInTheDocument();
    expect(screen.getByText('R$ 197,00')).toBeInTheDocument();
    expect(screen.getByText(/desconto por já ser aluno/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Quero este concurso' }));
    const continuar = await screen.findByRole('button', { name: 'CONTINUAR PARA O PAGAMENTO' });
    expect(continuar).toBeDisabled();
    const cargo = await screen.findByRole('combobox', { name: 'Cargo' });
    await userEvent.selectOptions(cargo, within(cargo).getAllByRole('option')[1]!);
    expect(screen.getByText(/no concurso da Prefeitura de Vila Modelo – PR/)).toBeInTheDocument();
    await userEvent.click(continuar);
    // Pix do concurso adicional
    await waitFor(() => expect(local).toBe('/pagamento'));
    await userEvent.click(await screen.findByRole('checkbox', { name: /Conferi/ }));
    await userEvent.click(await screen.findByRole('button', { name: 'PAGAR COM PIX' }));
    expect(await screen.findByAltText(/QR Code do Pix/)).toBeInTheDocument();
    expect(screen.getAllByText('R$ 197').length).toBeGreaterThan(0);
    await api.fn('/api/__mock/pagar', { method: 'POST' });
    expect(
      await screen.findByText('Pagamento confirmado!', {}, { timeout: 6000 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/O concurso foi liberado/)).toBeInTheDocument();
    // o concurso novo vira o ativo e a trilha abre
    await waitFor(() => expect(local).toBe('/aprender'), { timeout: 6000 });
    abrir('/meus-concursos');
    await userEvent.click(await screen.findByRole('button', { name: 'Estudar este concurso' }));
    // D77: trocar de concurso pede confirmação.
    expect(await screen.findByText('Trocar de concurso?')).toBeInTheDocument();
    expect(screen.getAllByText(/sem vínculo com a prefeitura ou com a banca/).length).toBeGreaterThan(0);
    await userEvent.click(screen.getByRole('button', { name: 'TROCAR DE CONCURSO' }));
    await waitFor(() => expect(local).toBe('/aprender'), { timeout: 6000 });
    // D77: com 2 concursos, a trilha mostra a faixa do concurso ativo com o Trocar.
    const faixa = await screen.findByRole('region', { name: 'Concurso que você está estudando' });
    expect(within(faixa).getByText(/^Concurso da Prefeitura de /)).toBeInTheDocument();
    expect(within(faixa).getByRole('button', { name: 'Trocar' })).toBeInTheDocument();
  }, 20000);

  it('lição completa por teclado: dica, 5 questões, folhas, fim e ofensiva', async () => {
    const api = ligarApiSimulada();
    await api.cenario('aluno');
    const { container } = abrir('/aprender');
    await userEvent.click(
      await screen.findByRole('button', { name: /Continuar treino|Começar treino/ }),
    );
    await userEvent.click(await screen.findByRole('button', { name: 'ENTENDI, VAMOS LÁ' }));
    const verificar = await screen.findByRole('button', { name: 'VERIFICAR' });
    expect(verificar).toBeDisabled();
    expect(await violacoesSerias(container)).toEqual([]);
    let erros = 0;
    for (let i = 0; i < 5; i++) {
      await screen.findByText(`Questão ${i + 1} de 5`);
      await userEvent.keyboard('2');
      expect(screen.getByRole('button', { name: 'VERIFICAR' })).toBeEnabled();
      await userEvent.keyboard('{Enter}');
      const folha = await screen.findByRole('region', { name: 'Resultado da resposta' });
      expect(folha).toHaveTextContent(/\S/);
      // A folha ignora o toque logo que sobe (toque duplo no VERIFICAR não pula a correção).
      await new Promise((ok) => setTimeout(ok, TRAVA_CONTINUAR_MS + 50));
      if (screen.queryByRole('button', { name: 'ENTENDI' })) {
        erros += 1;
        expect(screen.getByText('Dica de bolso')).toBeInTheDocument();
        expect(screen.getByText('Essa questão volta na sua revisão amanhã')).toBeInTheDocument();
        await userEvent.click(screen.getByRole('button', { name: 'ENTENDI' }));
      } else {
        expect(screen.getByText('+10 XP')).toBeInTheDocument();
        await userEvent.click(screen.getByRole('button', { name: 'CONTINUAR' }));
      }
    }
    expect(await screen.findByText('Lição concluída!')).toBeInTheDocument();
    expect(screen.getByText('XP TOTAL')).toBeInTheDocument();
    expect(screen.getByText('PRECISÃO')).toBeInTheDocument();
    if (erros > 0)
      expect(screen.getByRole('button', { name: `REVISAR ERROS (${erros})` })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'CONTINUAR' }));
    expect(await screen.findByText(/de/, { selector: 'h1' })).toHaveTextContent('ofensiva!');
  }, 40000);

  it('Entenda o tema antes de responder, anotar na correção e achar em Minhas anotações', async () => {
    const api = ligarApiSimulada();
    await api.cenario('aluno');
    const { unmount } = abrir('/aprender');
    await userEvent.click(
      await screen.findByRole('button', { name: /Continuar treino|Começar treino/ }),
    );
    await userEvent.click(await screen.findByRole('button', { name: 'ENTENDI, VAMOS LÁ' }));
    await userEvent.click(await screen.findByRole('button', { name: /Entenda o tema/ }));
    const aula = await screen.findByRole('dialog', { name: 'Entenda o tema' });
    expect(within(aula).getByText(/não entrega a resposta/)).toBeInTheDocument();
    await userEvent.click(within(aula).getByRole('button', { name: 'VOLTAR PARA A QUESTÃO' }));

    await userEvent.keyboard('1');
    await userEvent.click(screen.getByRole('button', { name: 'VERIFICAR' }));
    await screen.findByRole('region', { name: 'Resultado da resposta' });
    expect(screen.getByRole('tab', { name: /Entenda o tema/ })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('tab', { name: /Anotar/ }));
    const campo = await screen.findByLabelText(/Minha anotação/);
    await waitFor(() => expect(campo).toBeEnabled());
    await userEvent.type(campo, 'Lembrar da regra');
    // Salva sozinha, sem botão: "Salvo" aparece logo depois de parar de digitar.
    expect(await screen.findByText(/^Salvo\./, {}, { timeout: 4000 })).toBeInTheDocument();
    unmount();

    // O atalho "Anotações" do cabeçalho leva à lista organizada por tema.
    const inicio = abrir('/aprender');
    await userEvent.click(await screen.findByRole('link', { name: /Anotações/ }));
    await waitFor(() => expect(local).toBe('/anotacoes'));
    inicio.unmount();
    abrir('/anotacoes');
    expect(await screen.findByText('Lembrar da regra')).toBeInTheDocument();
    await userEvent.click(screen.getByText('Lembrar da regra'));
    expect(await screen.findByText('Explicação da resposta')).toBeInTheDocument();
    expect(screen.getByText('Correta')).toBeInTheDocument();
  }, 30000);

  it('simulado (D106): verifica, trava a resposta, anota e volta com tudo salvo', async () => {
    const api = ligarApiSimulada();
    await api.cenario('aluno');
    const { container } = abrir('/simulado');
    const comecar = await screen.findByRole('button', { name: 'COMEÇAR SIMULADO' });
    await waitFor(() => expect(comecar).toBeEnabled());
    await userEvent.click(comecar);
    const verificar = await screen.findByRole('button', { name: 'VERIFICAR RESPOSTA' });
    expect(verificar).toBeDisabled();
    expect(screen.getByRole('button', { name: /provável de cair/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Anotar' })).toBeNull();
    const opcoes = screen.getAllByRole('radio');
    await userEvent.click(opcoes[0]!);
    await userEvent.click(verificar);
    expect(await screen.findByText(/^Você (acertou|errou)/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'VERIFICAR RESPOSTA' })).toBeNull();
    await userEvent.click(opcoes[1]!);
    expect(opcoes[0]).toHaveAttribute('aria-checked', 'true');
    expect(opcoes[1]).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(screen.getByRole('button', { name: 'Anotar' }));
    expect(await screen.findByLabelText(/Minha anotação/)).toBeInTheDocument();
    expect(await violacoesSerias(container)).toEqual([]);

    await userEvent.click(screen.getByRole('button', { name: 'PRÓXIMA' }));
    expect(screen.getByRole('button', { name: 'VERIFICAR RESPOSTA' })).toBeDisabled();
    const rota = local;
    await userEvent.click(screen.getByRole('button', { name: /^Sair do/ }));
    await waitFor(() => expect(local).toBe('/simulado'));
    abrir(rota);
    expect(await screen.findByText(/^Você (acertou|errou)/)).toBeInTheDocument();
  }, 30000);

  it('redação (D49): aula, tema, folha com contador, correção e nota', async () => {
    const api = ligarApiSimulada();
    await api.cenario('aluno');
    const { container } = abrir('/redacao');
    expect(await screen.findByText('Como a FAU corrige a sua redação')).toBeInTheDocument();
    expect(screen.getByText(/Correções desta semana/)).toBeInTheDocument();
    expect(await violacoesSerias(container)).toEqual([]);
    await userEvent.click(screen.getByRole('tab', { name: 'Simulado' }));
    expect(screen.getByText('Já cobrados pela FAU')).toBeInTheDocument();
    await userEvent.click(screen.getByText('O brincar como eixo da aprendizagem'));
    expect(await screen.findByText('Tema Fuse Aprova · no estilo da FAU')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'COMEÇAR A REDAÇÃO' }));
    const folha = await screen.findByLabelText(/Sua redação/);
    const envio = screen.getByRole('button', { name: 'ENVIAR PARA CORREÇÃO' });
    expect(envio).toBeDisabled();
    const paragrafo = 'O brincar organiza a aprendizagem da criança pequena e precisa de intenção pedagógica clara. '.repeat(6);
    await userEvent.click(folha);
    await userEvent.paste(`${paragrafo}
${paragrafo}
${paragrafo}`);
    expect(screen.getByText(/cerca de \d+ linhas · 20 a 30/)).toBeInTheDocument();
    await waitFor(() => expect(envio).toBeEnabled());
    await userEvent.click(envio);
    await userEvent.click(await screen.findByRole('button', { name: 'CORRIGIR' }));
    expect(await screen.findByText('62')).toBeInTheDocument();
    expect(screen.getByText(/não a nota da banca/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'REESCREVER COM AS MELHORIAS' })).toBeInTheDocument();
  }, 30000);

  it('redação (D49): aula com explicação, alternativa, lacuna, escrita avaliada e ordenar', async () => {
    const trava = () => new Promise((ok) => setTimeout(ok, TRAVA_CONTINUAR_MS + 50));
    const api = ligarApiSimulada();
    await api.cenario('aluno');
    abrir('/redacao');
    await userEvent.click(await screen.findByRole('button', { name: /Como a FAU corrige.*disponível/ }));
    expect(await screen.findByText('Os três aspectos da nota')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'ENTENDI, CONTINUAR' }));
    // alternativa: erra de propósito, a pergunta volta no fim
    await userEvent.click(await screen.findByText('Expressão'));
    await userEvent.click(screen.getByRole('button', { name: /VERIFICAR/ }));
    expect(await screen.findByText(/Esta pergunta volta no fim da aula/)).toBeInTheDocument();
    await trava();
    await userEvent.click(screen.getByRole('button', { name: 'ENTENDI' }));
    // lacuna
    await userEvent.click(await screen.findByRole('button', { name: 'No entanto' }));
    await userEvent.click(screen.getByRole('button', { name: /VERIFICAR/ }));
    expect(await screen.findByText('Mandou bem!')).toBeInTheDocument();
    await trava();
    await userEvent.click(screen.getByRole('button', { name: 'CONTINUAR' }));
    // escrever: a IA avalia o trecho, com checklist, sugestão e o exemplo
    await userEvent.type(await screen.findByLabelText('Sua resposta'), 'A família é decisiva para aprender bem.');
    await userEvent.click(screen.getByRole('button', { name: /AVALIAR MINHA RESPOSTA/ }));
    expect(await screen.findByText('Quase lá!')).toBeInTheDocument();
    expect(screen.getByText(/Falta anunciar o segundo motivo/)).toBeInTheDocument();
    expect(screen.getByText('Exemplo de resposta')).toBeInTheDocument();
    await trava();
    await userEvent.click(screen.getByRole('button', { name: 'CONTINUAR' }));
    // ordenar: toca os blocos na ordem certa
    for (const b of ['Introdução', 'Desenvolvimento', 'Conclusão'])
      await userEvent.click(await screen.findByRole('button', { name: b }));
    await userEvent.click(screen.getByRole('button', { name: /VERIFICAR/ }));
    await screen.findByRole('button', { name: 'CONTINUAR' });
    await trava();
    await userEvent.click(screen.getByRole('button', { name: 'CONTINUAR' }));
    // a alternativa errada volta; agora acerta e a aula termina
    await userEvent.click(await screen.findByText('Conteúdo'));
    await userEvent.click(screen.getByRole('button', { name: /VERIFICAR/ }));
    await screen.findByRole('button', { name: 'CONTINUAR' });
    await trava();
    await userEvent.click(screen.getByRole('button', { name: 'CONTINUAR' }));
    expect(await screen.findByText('Aula concluída!')).toBeInTheDocument();
    expect(await screen.findByText('5 XP')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'VER O RESUMO DA AULA' })).toBeInTheDocument();
  }, 30000);

  it('sair da lição pede confirmação', async () => {
    const api = ligarApiSimulada();
    await api.cenario('aluno');
    abrir('/aprender');
    await userEvent.click(
      await screen.findByRole('button', { name: /Continuar treino|Começar treino/ }),
    );
    await userEvent.click(await screen.findByRole('button', { name: 'Sair da lição' }));
    expect(screen.getByRole('dialog', { name: 'Quer mesmo sair?' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'SAIR' }));
    await waitFor(() => expect(local).toBe('/aprender'));
  });

  it('com 0 vidas a lição inicia normalmente: vidas não travam o treino', async () => {
    const api = ligarApiSimulada();
    await api.cenario('semVidas');
    abrir('/aprender');
    await userEvent.click(
      await screen.findByRole('button', { name: /Continuar treino|Começar treino/ }),
    );
    expect(
      await screen.findByRole('button', { name: /ENTENDI, VAMOS LÁ|VERIFICAR/ }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Suas vidas acabaram/)).not.toBeInTheDocument();
  });

  it('revisar, liga, perfil e simulado carregam sem violações sérias', async () => {
    const api = ligarApiSimulada();
    await api.cenario('aluno');
    for (const [rota, texto] of [
      ['/revisar', '12 questões para hoje'],
      ['/liga', 'Liga Bronze'],
      ['/perfil', 'Evolução por disciplina'],
      ['/simulado', 'COMEÇAR SIMULADO'],
    ] as const) {
      const { container, unmount } = abrir(rota);
      expect(await screen.findByText(texto)).toBeInTheDocument();
      expect(await violacoesSerias(container)).toEqual([]);
      unmount();
    }
  });

  it('Meu desempenho: cartão do treino, temas por classe e TREINO INTELIGENTE abre uma questão', async () => {
    const api = ligarApiSimulada();
    await api.cenario('aluno');
    const { container } = abrir('/desempenho');
    expect(await screen.findByRole('heading', { name: 'Meu desempenho' })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Treino inteligente' })).toBeInTheDocument();
    // Com erros vencidos, o próximo passo é a revisão (e o treino continua oferecido).
    expect(screen.getByRole('button', { name: /REVISAR ERROS/ })).toBeInTheDocument();
    expect(screen.getByText('Para aprimorar')).toBeInTheDocument();
    expect(screen.getByText('Mais ou menos')).toBeInTheDocument();
    expect(screen.getByText('Você está bem')).toBeInTheDocument();
    expect(screen.getByText('Pouco praticados')).toBeInTheDocument();
    expect(screen.getByText('Ainda não estudados')).toBeInTheDocument();
    expect(screen.getByText(/2 temas da sua trilha/)).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /^Treinar / })).toHaveLength(2);
    expect(await violacoesSerias(container)).toEqual([]);
    await userEvent.click(screen.getByRole('button', { name: /TREINO INTELIGENTE/ }));
    await waitFor(() => expect(local).toBe('/reforco/praticar'));
    expect(await screen.findByRole('button', { name: 'VERIFICAR' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Sair da lição' }));
    await userEvent.click(screen.getByRole('button', { name: 'SAIR' }));
    await waitFor(() => expect(local).toBe('/desempenho'));
  }, 20000);

  it('REFORÇAR um tema abre o reforço com a dica do tema', async () => {
    const api = ligarApiSimulada();
    await api.cenario('aluno');
    abrir('/desempenho');
    await userEvent.click(await screen.findByRole('button', { name: 'Reforçar Crase' }));
    await waitFor(() => expect(local).toBe('/reforco/praticar'));
    await userEvent.click(await screen.findByRole('button', { name: 'ENTENDI, VAMOS LÁ' }));
    expect(await screen.findByRole('button', { name: 'VERIFICAR' })).toBeInTheDocument();
  }, 20000);

  it('Encontre o seu cargo no app: perguntas uma a uma e ESTUDAR PARA ESTE CARGO leva à trilha', async () => {
    const api = ligarApiSimulada();
    await api.cenario('edital');
    abrir('/descubra-seu-cargo?cargo=406'); // Motorista
    expect(await screen.findByText('Pergunta 1 de 5')).toBeInTheDocument();
    for (let i = 2; i <= 6; i++) {
      const resposta = screen
        .getAllByRole('button')
        .find((b) => b.hasAttribute('aria-pressed'))!;
      await userEvent.click(resposta);
      if (i <= 5) expect(await screen.findByText(`Pergunta ${i} de 5`)).toBeInTheDocument();
    }
    await userEvent.click(await screen.findByRole('button', { name: 'ESTUDAR PARA ESTE CARGO' }));
    await waitFor(() => expect(local).toBe('/aprender'));
  }, 20000);

  it('modal "O edital saiu! Confirme seu cargo" aparece e some ao confirmar', async () => {
    const api = ligarApiSimulada();
    await api.cenario('edital');
    abrir('/aprender');
    expect(
      await screen.findByRole('dialog', { name: 'O edital saiu! Confirme seu cargo' }),
    ).toBeInTheDocument();
    await userEvent.click(await screen.findByRole('radio', { name: /Agente Administrativo/ }));
    await userEvent.click(screen.getByRole('button', { name: 'CONFIRMAR CARGO' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });

  it('D77: vitrine, página do concurso e Descubra seu cargo genérico levam ao Pix pelo cadastro', async () => {
    // Páginas sob demanda: a 1ª importação, com a máquina cheia, passava do prazo do findBy.
    await Promise.all([
      import('./concursos/Vitrine'),
      import('./concursos/ConcursoPublico'),
      import('./concursos/DescubraConcurso'),
    ]);
    const api = ligarApiSimulada();
    await api.cenario('novo');
    const v = abrir('/concursos');
    expect(await screen.findByText('Concurso da Prefeitura de Vila Modelo – PR')).toBeInTheDocument();
    expect(screen.getAllByText(/sem vínculo com a prefeitura ou com a banca/).length).toBeGreaterThan(0);
    v.unmount();
    abrir('/concursos/vila-modelo-pr-2026');
    expect(await screen.findByRole('heading', { name: 'Linha do tempo' })).toBeInTheDocument();
    // D95: o aviso do edital aparece no alto da página.
    expect(screen.getByRole('region', { name: 'Prova suspensa pela Justiça' })).toHaveTextContent(
      'Ainda não há nova data.',
    );
    // D94: a inscrição oficial leva à página da banca.
    const inscricao = screen.getByRole('heading', { name: 'Inscrição oficial' }).closest('section')!;
    expect(within(inscricao).getByRole('link')).toHaveAttribute(
      'href',
      'https://exemplo.invalid/concurso/1',
    );
    // Sem prazo de inscrição (suspenso), o botão não convida a se inscrever.
    expect(within(inscricao).getByRole('link')).toHaveTextContent('Página oficial do concurso');
    await userEvent.type(screen.getByLabelText('Buscar cargo'), 'motor');
    expect(screen.getByText('Motorista')).toBeInTheDocument();
    expect(screen.queryByText('Enfermeiro')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'DESCUBRA SEU CARGO' }));
    // D87: perguntas adaptadas ao edital, uma a uma, e o resultado por grupo.
    await userEvent.click(await screen.findByRole('button', { name: 'COMEÇAR' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Faculdade completa' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Enfermagem' }));
    await userEvent.click(screen.getByRole('button', { name: 'CONTINUAR' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Sim' })); // conselho
    await userEvent.click(await screen.findByRole('button', { name: 'Não tenho CNH' }));
    const tantoFaz = screen.queryByRole('button', { name: 'Tanto faz' });
    if (tantoFaz) await userEvent.click(tantoFaz);
    expect(await screen.findByText('Mais indicado para você')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /1\s*Você atende/ })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'ESTUDAR PARA ESTE CARGO' }));
    await waitFor(() => expect(local).toBe('/cadastro'));
  }, 60000);

  it('D77: concurso fora da vitrine dá página não encontrada', async () => {
    const api = ligarApiSimulada();
    await api.cenario('novo');
    abrir('/concursos/nao-existe');
    expect(await screen.findByRole('heading', { name: 'Página não encontrada' })).toBeInTheDocument();
  });
});
