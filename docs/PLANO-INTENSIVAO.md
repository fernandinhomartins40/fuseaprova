# Plano: Intensivão (reta final)

Escrito em 14/12/2026.

## Datas do edital de Palmital
- 27/12/2026: fim das inscrições.
- 25/01/2027 (provável): edital de deferimento, com a lista dos inscritos (item 8.1).
- 21/02/2027 (provável), domingo: prova objetiva (item 10.2).
- **O intensivão abre em 22/01/2027 (30 dias antes) e fecha no dia da prova.**

## O que é
É um modo de estudo à parte da trilha, para quem começou tarde ou quer acelerar no último mês.
- Não avança nem trava a trilha.
- Não mexe em vidas.
- Entrega um **plano do dia** pronto, calculado pelo servidor a partir de:
  - quantos dias faltam;
  - o peso de cada bloco na prova do cargo;
  - os pontos fracos do aluno.

O aluno abre o app e vê uma lista curta:

1. **Bloco de específicos**: 15 questões dos temas mais fracos do cargo, com o foco de cargo do D46.
2. **Bloco de base**: Português, Matemática e Gerais, proporcional ao número de questões e ao peso de cada bloco na prova do nível (`distribuicaoDoNivel`).
3. **Revisão de erros**: os erros vencidos e os erros do intensivão.
4. **Revisão relâmpago**: um cartão por tema errado, com a `dica_bolso` e a mini-aula. Sem questão, para ler em 5 minutos.
5. **Domingo**: simulado completo cronometrado às 9h, no horário provável da prova. Na segunda, "refazer" (D65) só com os erros.

A meta diária sai de (questões prioritárias que faltam) ÷ (dias que faltam), entre 30 e 80 questões por dia. Ela é recalculada todo dia: quem perde um dia não acumula dívida impossível.

Na reta final:
- **Últimos 3 dias:** modo leve, com só revisão relâmpago e erros, sem conteúdo novo.
- **Véspera:** checklist do dia da prova (documento com foto, caneta azul ou preta, horário e local pelo edital de ensalamento, chegar cedo). Sem questões.

## Por que fica pronto já nos apps nativos
A interface do app vem dentro do pacote nativo (`dist-app`). Por isso tudo vai na próxima versão das lojas, **escondido**, e quem liga é o servidor:
- `concursos.intensivo_inicio` (data, opcional; o padrão é `data_prova` − 30 dias). Se a data da prova mudar, o intensivão acompanha sem lançar versão nova.
- A resposta do concurso ganha `intensivo: { ativo, diaDoPlano, diasParaProva }`. Fora da janela, o app não mostra nada.
- O superadmin pode antecipar ou desligar por concurso (tela Concursos). Isso vale para os outros concursos também (regra como dado por concurso).

**Prazo das lojas:** mandar a versão com o intensivão até **05/01/2027**. A Apple costuma revisar em 1 a 3 dias e o Google em até 7, então sobram duas semanas de folga antes de 22/01.

**Versão mínima (falta hoje):** o app não tem aviso de "atualize o app". Sem isso, quem não atualizar não vê o intensivão. Entra junto:
- `GET /app/versao` devolve `{ minima }`;
- abaixo da mínima, o app mostra uma tela com o botão da loja.

## Implementação

### Shared (regras puras, testadas)
- `planoDoDia(diasParaProva, distribuicao, desempenhoPorTema)` devolve os blocos e a meta.
- `faseIntensivo(dias)` devolve `normal | leve | vespera`.

### Banco (uma migração)
- `concursos.intensivo_inicio date null`.
- Valor `intensivo` no enum `tipo_sessao_estudo`. Segue as regras da sessão `reforco`:
  - XP só por acerto, sem gemas e sem vidas;
  - os erros vão para a revisão;
  - conta para a ofensiva.
- `intensivo_dias (usuario_id, dia, blocos_feitos jsonb)`, para marcar o checklist do dia (fuso de São Paulo).

### API (toda rota com `exigirAcesso`)
- `GET /intensivo/hoje`: fase, meta, blocos e o que já foi feito.
- `POST /intensivo/iniciar { bloco }`: monta a sessão. Reaproveita:
  - o sorteio do treino inteligente (`desempenho.ts`);
  - `candidatasDoAssunto`;
  - `revisaoNoFoco`.
- O cartão de revisão relâmpago reaproveita `dica_bolso` e a mini-aula, sem nada novo no conteúdo.
- O simulado de domingo usa o simulado atual, e o refazer usa o do D65.

### Worker
- Push às 7h ("Seu plano de hoje: 45 questões") e às 20h, só para quem não fechou o dia.
- A rota `/intensivao` entra na lista fechada `ROTAS_NOTIFICACAO` **já nesta versão nativa**.

### Web e app
- Tela `/intensivao`:
  - contagem regressiva grande;
  - checklist do dia com os 4 ou 5 blocos;
  - a Capi com a fala da fase.
- Mudanças no Aprender:
  - na janela, um banner no topo ("Faltam 27 dias: abrir o Intensivão");
  - a trilha continua embaixo, para quem quiser.
- Aluno da amostra (sem pagamento): vê o banner e a tela com o plano desfocado, e o botão leva ao pagamento.
- Offline: o pacote do dia baixa junto com o pacote offline atual.

### Testes
- Shared: meta, distribuição e fases (100% das linhas).
- API:
  - janela abre e fecha pela data;
  - 402 sem pagamento;
  - a sessão não mexe em vidas nem na trilha;
  - o erro entra na revisão.
- E2E: um dia inteiro do intensivão.
- Comparação visual da tela nova.

## Venda para quem se inscreveu

**O que não fazer: mensagem individual a partir da lista de inscritos.** A lista é pública, mas foi publicada para conferência das inscrições:
- Pela LGPD (art. 7º, §§ 3º e 7º), usar o nome de lá para prospecção comercial é outra finalidade e expõe a empresa a denúncia na ANPD.
- Mandar mensagem em massa no Instagram ou no Facebook para quem não segue o perfil fere as regras da Meta e pode bloquear a conta @fuseaprova.

**O que fazer com a lista:**
- Contar os inscritos por cargo, dado agregado e sem nome, e usar na campanha: "312 pessoas disputam 5 vagas de Agente Comunitário. Faltam 27 dias."
- Anúncio pago no Meta para Palmital e cidades vizinhas a partir de 22/01, com o tema "Intensivão: 30 dias até a prova".
- O grupo de WhatsApp e os posts do ZapFuse passam a falar do intensivão.
- Quem já fez cadastro no app e não pagou (a amostra) recebe e-mail e push sobre o intensivão. Esses aceitaram contato.

## Decisões do dono (pendentes)
1. O intensivão entra no plano atual sem custo extra (recomendado: é argumento de venda) ou é vendido à parte?
2. Preço da campanha de janeiro.
3. Confirma a janela de 30 dias (22/01 a 21/02)?
