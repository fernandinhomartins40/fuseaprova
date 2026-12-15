# Plano: segunda marca (apostila online por R$ 97)

Escrito em 14/12/2026 a pedido do dono e revisado em 15/12/2026, com a divisão por agentes. Começa depois de 18/12/2026.

## A ideia
- Uma marca nova, com nome, logo e site próprios, para quem acha o Fuse Aprova caro (R$ 297 em janeiro).
- Vende uma **apostila online** por **R$ 97**: uma página por matéria, com o resumo e as questões em quiz logo abaixo. A pessoa clica na alternativa e vê na hora se acertou e por quê.
- É bem mais simples que o Fuse Aprova, de propósito.

Isso tem nome no mercado: **segunda marca** ou *fighting brand*. A empresa cria um produto mais barato com outra marca para atender quem não compraria o principal, sem baixar o preço dele. É prática comum e legal.

## O que a apostila tem e o que não tem
| Tem | Não tem (fica só no Fuse Aprova) |
|---|---|
| Página por matéria do edital, filtrada pelo cargo | Trilha, XP, ofensiva, vidas, liga |
| Resumo da matéria (texto da mini-aula) | Revisão espaçada e treino inteligente |
| Questões em quiz, com gabarito e explicação na hora | Simulado cronometrado e refazer |
| Marcação simples de "acertei / errei" por questão | Intensivão, desempenho por tema |
| Acesso pelo navegador (celular e computador) | App nas lojas, modo offline, push |
| | Redação com correção, IA do edital, videoaulas |

A diferença tem que ser visível. Se a apostila ficar boa demais, quem pagaria R$ 297 passa a pagar R$ 97 (canibalização). Por isso ela não tem nada de "jogo", nada de revisão e nada de simulado.

## Como fazer (reaproveitando o que já existe)
O conteúdo já está pronto no banco: as questões publicadas, as explicações, as dicas de bolso e as mini-aulas. A apostila só mostra isso de outro jeito.

1. **Mesmo servidor, mesma API, outro site.**
   - Novo app `apps/apostila` (Vite + React, pequeno), com a identidade da marca nova. Não usa a Capi nem os tokens do Fuse Aprova.
   - Caddy na VPS serve o domínio novo apontando para esse app e para a mesma API.
   - Sem infraestrutura nova e sem custo extra além do domínio.
2. **Produto novo no pagamento.**
   - `pedidos.produto` ganha `apostila_online` (hoje há `concurso` e `apostilas`).
   - Pix pelo mesmo Asaas, como as apostilas em PDF (D34). Preço editável no superadmin.
   - Guarda nova `exigirApostila` nas rotas `/apostila/*`, que responde 402 sem pagamento.
   - Quem paga o Fuse Aprova não ganha a apostila, e vice-versa.
3. **Rotas da API (só leitura de conteúdo):**
   - `GET /apostila/materias`: matérias do cargo do aluno.
   - `GET /apostila/materias/:id`: resumo e questões. Sem o gabarito embutido.
   - `POST /apostila/responder`: devolve certo ou errado e a explicação, e guarda a marcação.
4. **Conta separada por marca.**
   - Cadastro e login no domínio novo, com cookie próprio.
   - A mesma tabela de usuários, com a coluna `marca` (`fuse` ou `apostila`), para o aluno de uma marca não ver nada da outra.
   - O e-mail e o CPF passam a ser únicos **por marca**. Assim, a mesma pessoa pode ter as duas contas.
   - A amostra grátis do Fuse Aprova (D66) não vale na apostila. A apostila mostra **uma matéria aberta** de amostra, sem cadastro.
   - Superadmin, financeiro e LGPD continuam num lugar só.
5. **Testes:**
   - 402 sem pagamento;
   - não vaza gabarito antes da resposta;
   - aluno da apostila não acessa rota do Fuse Aprova;
   - webhook do Pix libera o produto certo.

Fica fora de propósito: app nativo (nada de análise da Apple e do Google), offline e push.

## Cuidados (de verdade, não burocracia)
- **CNPJ e Pix:** o Código de Defesa do Consumidor (Decreto 7.962/2013) exige que o site mostre razão social e CNPJ de quem vende. Há dois caminhos:
  - mesma empresa com outro nome fantasia: mais simples, mas o comprador vê o nome da sua empresa no Pix e no rodapé;
  - CNPJ novo (com subconta Asaas): marca totalmente separada, com custo de contador.

  Vale confirmar com seu contador qual compensa.
- **Honestidade na divulgação:** a marca nova pode ser vendida como mais barata e mais simples. Ela não pode:
  - dizer que é "melhor que o Fuse Aprova";
  - criar depoimento falso;
  - negar a ligação se alguém perguntar diretamente.

  Isso cai em propaganda enganosa (CDC art. 37) e, se vazar, mancha as duas marcas numa cidade onde todo mundo se conhece.
- **Conteúdo:** usar só o que já é publicado no Fuse Aprova: questões de provas com a origem citada, como hoje, e autorais. Nunca atribuir questão autoral a prova real.

## Sugestões de nome (para o dono escolher)
Nomes curtos, sem "Fuse" e sem lembrar a Capi. Ver se o domínio .com.br está livre antes de decidir:

| Nome | Ideia |
|---|---|
| **Apostila Certa** | diz o que é; bom para busca no Google |
| **Passo Concursos** | simples e local; "um passo para a vaga" |
| **Resumo Aprova** | resumo mais questão; deixa claro que é leitura |
| **Gabarita Já** | foco no quiz com gabarito na hora |

## Divisão entre agentes
Regra da casa: **no máximo 2 agentes ao mesmo tempo**, cada um só nos seus arquivos. A onda 1 pode começar antes das decisões do dono. A onda 2 precisa do nome e do domínio.

| Onda | Agente | Parte | Arquivos que são dele | Depende de | Modelo | Pronto quando |
|---|---|---|---|---|---|---|
| 1 | **M1 Servidor** | `marca` no usuário, produto `apostila_online` no pagamento, guarda `exigirApostila`, rotas `/apostila/*`, cookie por marca | `packages/db` (migração), `packages/shared/src/api/apostila.ts`, `apps/api/src/rotas/apostila.ts`, `apps/api/src/servicos/apostilaOnline.ts`, ajuste em auth e pagamentos | nada | **Opus** | os 4 testes da seção 5 verdes; aluno do Fuse Aprova sem mudança nenhuma (testes de não regressão) |
| 1 | **M2 Site da apostila** | Novo `apps/apostila` (Vite + React): cadastro, Pix, lista de matérias, página da matéria com o resumo e o quiz, e uma matéria de amostra | `apps/apostila/**`, `pnpm-workspace` e `turbo.json` (só a entrada nova) | contrato do M1 (`apostila.ts` do shared) | Sonnet | roda com mock; axe sem violação; funciona bem no celular |
| 2 | **M3 Marca e página de venda** | Logo e ícones pelo Codex (skill imagegen), cores e fontes próprias, página de venda, termos e privacidade com a razão social e o CNPJ | `apps/apostila/src/marca/**`, `apps/apostila/public/**` | M2 e o nome escolhido | Sonnet | identidade sem nada do Fuse Aprova; rodapé com CNPJ (Decreto 7.962) |
| 2 | **M4 Infra e lançamento** | Domínio no Caddy da VPS, build no workflow, preço no superadmin, filtro por marca no financeiro, D68 no `DECISOES.md` | `infra/`, `.github/workflows/`, `apps/web/src/admin` e `apps/api/src/rotas/super` (só o filtro e o preço) | M1, M2, M3 e o domínio comprado | **Opus** | deploy verde; Pix de teste no sandbox libera só a apostila |

### Prompt base de cada agente
> Você é o agente `<AGENTE>` da segunda marca (apostila online por R$ 97) do Fuse Aprova (repositório `c:\FuseDev\fuseaprova`). Leia `CLAUDE.md`, `docs/PLANO-SEGUNDA-MARCA.md` (este plano) e `docs/DECISOES.md`. Faça só a sua parte da tabela "Divisão entre agentes", só nos arquivos que são seus. Regras:
> - quem paga o Fuse Aprova não ganha a apostila, e vice-versa;
> - nunca mande o gabarito antes da resposta;
> - a apostila não tem trilha, XP, revisão nem simulado, para não canibalizar;
> - interface em português do Brasil;
> - nada da identidade do Fuse Aprova (Capi e tokens);
> - nenhum serviço externo além do Asaas.
>
> Rode lint, typecheck e os testes, incluindo os de não regressão do Fuse Aprova. Faça commits pequenos (`feat(apostila): ...`) e push na main. Responda com o que fez, os testes e o que ficou pendente.

## Decisões do dono (pendentes)
1. Nome e domínio da marca nova (ver as sugestões acima).
2. Mesma empresa (nome fantasia) ou CNPJ novo?
3. A apostila cobre todos os 49 cargos ou só os de maior procura?
4. Quem comprou a apostila pode passar para o Fuse Aprova pagando a diferença (R$ 200)? Isso revela a ligação, mas recupera quem quer mais.
5. A apostila vale até o dia da prova, como o Fuse Aprova, ou por 12 meses?

## Decisões já tomadas (14/12)
- O intensivão entra no plano normal do Fuse Aprova, sem custo extra, que em janeiro será R$ 297.
