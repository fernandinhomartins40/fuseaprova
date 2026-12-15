# Plano: Intensivão (reta final de 30 dias)

Escrito em 14/12/2026 e revisado em 15/12/2026, com a divisão por agentes.

## Datas que mandam no plano
| Data | O que acontece |
|---|---|
| 27/12/2026 | Fim das inscrições de Palmital |
| **30/12/2026** | Código do intensivão pronto na main (escondido, desligado) |
| **05/01/2027** | Versão 1.5.0 enviada às lojas (Apple leva 1 a 3 dias, Google até 7) |
| 25/01/2027 (provável) | Lista dos inscritos (item 8.1 do edital) |
| **22/01/2027** | Intensivão liga sozinho (30 dias antes da prova) |
| 14/02/2027 | Congelamento: nenhum merge nem deploy até a prova |
| 21/02/2027 (provável), domingo | Prova objetiva |

O app 1.4.0 foi aprovado nas duas lojas em 15/12. O intensivão vai na **1.5.0**.

## O que é
É um modo de estudo à parte da trilha, para quem começou tarde ou quer acelerar no último mês.
- Não avança nem trava a trilha, e não mexe em vidas.
- Entra no plano normal sem custo extra (decisão do dono, 14/12). Em janeiro o plano custa R$ 297.
- Todo dia o servidor entrega um **plano do dia** pronto, calculado com:
  - os dias que faltam;
  - o peso de cada bloco na prova do cargo;
  - os pontos fracos do aluno;
  - **(novo)** o quanto cada tema cai nas provas da banca para aquele nível. A incidência vem de `provas_origem` e das questões publicadas.

### O plano do dia
O aluno abre o app e vê uma lista curta, com um visto em cada item feito:

1. **Específicos:** 15 questões dos temas mais fracos do cargo, com o foco do D46. Desempate pelo tema que mais cai.
2. **Base:** Português, Matemática e Gerais, na proporção da prova do nível (`distribuicaoDoNivel`).
3. **Erros:** os erros vencidos e os erros do intensivão.
4. **Revisão relâmpago:** um cartão por tema errado, com a `dica_bolso` e a mini-aula. Sem questão, para ler em 5 minutos.
5. **Domingo:** simulado completo às 9h, cronometrado com o tempo da prova. Na segunda, "refazer" (D65) só com os erros.

**Meta do dia** = questões prioritárias que faltam ÷ dias que faltam, limitada entre 30 e 80.
- A meta é recalculada todo dia. Quem perde um dia não acumula uma dívida impossível.
- **(Novo)** Quem fecha o dia ganha um selo no calendário do intensivão (30 quadradinhos). Não dá XP extra: a ofensiva já conta.

### Fases
| Fase | Quando | O que muda |
|---|---|---|
| normal | do dia 30 ao dia 4 antes da prova | o plano completo |
| leve | os 3 últimos dias | só revisão relâmpago e erros, sem conteúdo novo |
| véspera | o dia anterior | checklist da prova: documento com foto, caneta azul ou preta, local pelo edital de ensalamento, chegar cedo. Sem questões |
| dia da prova | o domingo | mensagem de boa sorte e o horário. Nada para estudar |

### (Novo) Mapa do edital
No topo da tela do intensivão aparece a contagem "Você já treinou 34 de 41 temas do seu edital". Um toque abre a lista dos que faltam, com TREINAR. Reaproveita a lista de temas não estudados do Desempenho (D65).

## Ligado pelo servidor, pronto nos apps
A interface vem dentro do pacote nativo. Por isso tudo vai na 1.5.0, **escondido**, e quem liga é o servidor:
- `concursos.intensivo_inicio` (data, opcional). O padrão é `data_prova` − 30 dias. Se a data da prova mudar, o intensivão acompanha sem lançar versão nova.
- `concursos.intensivo_ligado` (booleano, padrão verdadeiro): o superadmin desliga por concurso.
- A resposta do concurso ganha `intensivo: { ativo, fase, diaDoPlano, diasParaProva }`. Fora da janela, o app não mostra nada.
- Vale para qualquer concurso, porque a regra é dado do concurso, não código de Palmital.

**Versão mínima (falta hoje e é obrigatória):**
- `GET /app/versao` devolve `{ minima, atual }`.
- Abaixo da mínima, o app nativo mostra uma tela com o botão da loja.
- O superadmin sobe a mínima para 1.5.0 quando as duas lojas aprovarem.
- Sem isso, quem não atualizar fica sem o intensivão.

## Implementação

### Shared (regras puras, 100% das linhas testadas)
- `faseIntensivo(diasParaProva)` devolve `fora | normal | leve | vespera | prova`.
- `metaDoDia(prioritariasRestantes, diasParaProva)`: limitada entre 30 e 80.
- `planoDoDia({ dias, distribuicao, desempenhoPorTema, incidenciaPorTema, diaDaSemana })`: devolve os blocos e a quantidade de cada um.
- Os schemas Zod de `/intensivo/*` e `/app/versao` vão em `packages/shared/src/api/intensivo.ts` e nas rotas em `rotas.ts`.

### Banco (uma migração)
- Em `concursos`: `intensivo_inicio date null` e `intensivo_ligado boolean default true`.
- Valor `intensivo` no enum `tipo_sessao_estudo`. Segue as regras da sessão `reforco`:
  - XP só por acerto, sem gemas e sem vidas;
  - os erros vão para a revisão;
  - conta para a ofensiva.
- Nova tabela `intensivo_dias (usuario_id, dia, blocos_feitos jsonb, fechado_em)`, com o dia no fuso de São Paulo.
- `config_app (chave, valor)`, ou a tabela de configuração que já existir, para guardar a `versao_minima`.

### API (toda rota de conteúdo com `exigirAcesso`)
- `GET /intensivo/hoje`: fase, meta, blocos, o que já foi feito, o mapa do edital e o calendário.
- `POST /intensivo/iniciar { bloco }`: monta a sessão. Reaproveita:
  - o sorteio do treino inteligente (`desempenho.ts`);
  - `candidatasDoAssunto`;
  - `revisaoNoFoco`.
- O fim da sessão marca o bloco em `intensivo_dias`.
- O cartão relâmpago reaproveita `dica_bolso` e a mini-aula, sem conteúdo novo.
- O simulado de domingo usa o simulado atual, e o refazer usa o do D65.
- `GET /app/versao` é pública. O superadmin edita a mínima e o `intensivo_*` do concurso.

### Worker
- Push às 7h ("Seu plano de hoje: 45 questões") e às 20h, só para quem não fechou o dia.
- Respeita o horário e o opt-in de lembretes que já existem.
- A rota `/intensivao` entra em `ROTAS_NOTIFICACAO` **já na 1.5.0**.

### Web e app
- Tela `/intensivao`:
  - contagem regressiva grande;
  - mapa do edital;
  - checklist do dia;
  - calendário de 30 dias;
  - a Capi com a fala da fase.
- No Aprender, durante a janela, um banner no topo ("Faltam 27 dias: abrir o Intensivão"). A trilha continua embaixo.
- Aluno da amostra (sem pagamento): vê o banner e a tela com o plano desfocado, e o botão leva ao pagamento.
- Offline: o plano do dia baixa com o pacote offline atual.
- Tela "Atualize o app", só no nativo.
- O visual segue a tela desenhada mais parecida (Aprender e Desempenho) e os tokens do kit.

### Testes
- Shared: fases, meta e distribuição, com 100% das linhas.
- API:
  - a janela abre e fecha pela data;
  - o desligado pelo superadmin esconde;
  - 402 sem pagamento;
  - a sessão não mexe em vidas nem na trilha;
  - o erro entra na revisão;
  - o bloco fica marcado;
  - a versão mínima.
- E2E: um dia inteiro do intensivão, a véspera e a tela de atualizar.
- Comparação visual da tela nova.

## Divisão entre agentes

Regra da casa: **no máximo 2 agentes ao mesmo tempo**. Cada agente só mexe nos arquivos dele. O contrato (tipos e rotas no shared) sai primeiro, para os outros não se esperarem.

| Onda | Agente | Parte | Arquivos que são dele | Depende de | Modelo | Pronto quando |
|---|---|---|---|---|---|---|
| 1 | **I1 Regras e contrato** | Regras puras e schemas | `packages/shared/src/intensivo.ts` (+ teste), `packages/shared/src/api/intensivo.ts`, entradas novas em `rotas.ts` | nada | Sonnet | 100% das linhas testadas; typecheck verde |
| 1 | **I2 Banco e versão mínima** | Migração, `/app/versao`, superadmin, tela "Atualize" | `packages/db` (schema e migração), `apps/api/src/rotas/app*.ts`, rotas do super para concurso e versão, `apps/web/src/telas/AtualizeApp.tsx`, `apps/web/src/admin` (campos novos) | nada | Sonnet | migração aplica e reverte no teste; tela aparece abaixo da mínima |
| 2 | **I3 API do intensivão** | `/intensivo/hoje`, `/intensivo/iniciar`, a sessão `intensivo` e a incidência por tema | `apps/api/src/servicos/intensivo.ts`, `apps/api/src/rotas/intensivo.ts`, `apps/api/test/intensivo.test.ts`, ganchos mínimos em `estudo.ts` | I1, I2 | **Opus** | testes da API da lista acima verdes; nada de Palmital fixo no código |
| 2 | **I4 Telas** | `/intensivao`, banner no Aprender, desfocado da amostra, mock | `apps/web/src/telas/intensivao/*`, `Aprender.tsx` (só o banner), `apps/web/mock/servidor.ts` (só o intensivo), `ROTAS_NOTIFICACAO` | I1 | Sonnet | telas passam axe e teste de tela; funciona no mock com cada fase |
| 3 | **I5 Worker, offline e E2E** | Push 7h e 20h, plano no pacote offline, Playwright e visual | `apps/worker/src/jobs/intensivo*.ts`, `apps/api/src/servicos/offline.ts` (só o plano), `e2e/intensivao*.spec.ts` | I3, I4 | Sonnet | E2E de um dia completo verde; push só para quem não fechou |
| 3 | **I6 Revisor e lançamento** | Revisão do todo, D67 no `DECISOES.md`, build 1.5.0, envio às lojas | revisão (corrige o que achar), `docs/DECISOES.md`, versão dos apps | I1 a I5 | **Opus** | lint, tipos e testes verdes; deploy verde; 1.5.0 enviada até 05/01 |

Depois da 1.5.0 aprovada: o dono (ou o I6) sobe a versão mínima para 1.5.0 no superadmin.

### Prompt base de cada agente
Cole no agente, trocando `<AGENTE>` pela linha da tabela:

> Você é o agente `<AGENTE>` do Intensivão do Fuse Aprova (repositório `c:\FuseDev\fuseaprova`). Leia `CLAUDE.md`, `docs/PLANO-INTENSIVAO.md` (este plano) e `docs/DECISOES.md`. Faça só a sua parte da tabela "Divisão entre agentes" e mexa só nos arquivos que são seus. Se precisar de algo de outra parte, use o contrato de `packages/shared/src/api/intensivo.ts` e não escreva a parte do outro. Regras:
> - o servidor é a fonte da verdade;
> - toda rota de conteúdo usa `exigirAcesso`;
> - o dia segue o fuso America/Sao_Paulo;
> - nenhuma regra fixa de Palmital: tudo vem do concurso;
> - interface em português do Brasil.
>
> Antes de terminar, rode lint, typecheck e os testes da sua parte. Faça commits pequenos (`feat(intensivo): ...`) e push na main: o deploy é automático e o intensivão fica desligado até 22/01. Responda com o que fez, os testes que rodou e o que ficou pendente.

## Venda para quem se inscreveu
**Decisão do dono (14/12):** o contato com os inscritos é manual. O dono chama quem conhece, pelo WhatsApp pessoal, um a um. Não há disparo em massa.

O que fazer:
- Contar os inscritos por cargo, só o número e sem nome, e usar na campanha: "312 pessoas disputam 5 vagas de Agente Comunitário. Faltam 27 dias."
- Anúncio pago no Meta para Palmital e vizinhas a partir de 22/01, com o tema "Intensivão: 30 dias até a prova".
- O grupo de WhatsApp e os posts do ZapFuse passam a falar do intensivão.
- Quem fez cadastro e não pagou (a amostra) recebe e-mail e push. Essas pessoas aceitaram contato.

## Decisões do dono
- **Decidido (14/12):** entra no plano normal sem custo extra.
- **Pendente:** confirmar a janela de 30 dias (22/01 a 21/02).
- **Pendente:** o simulado de domingo às 9h serve, ou o horário da prova do edital é outro?
