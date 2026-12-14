# Plano: segunda marca (apostila online por R$ 97)

Escrito em 14/12/2026 a pedido do dono. Começa depois de 18/12/2026.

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
   - A mesma tabela de usuários, com a marca de origem, para o aluno de uma marca não ver nada da outra.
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

## Decisões do dono (pendentes)
1. Nome e domínio da marca nova.
2. Mesma empresa (nome fantasia) ou CNPJ novo?
3. A apostila cobre todos os 49 cargos ou só os de maior procura?
4. Quem comprou a apostila pode passar para o Fuse Aprova pagando a diferença (R$ 200)? Isso revela a ligação, mas recupera quem quer mais.

## Decisões já tomadas (14/12)
- O intensivão entra no plano normal do Fuse Aprova, sem custo extra, que em janeiro será R$ 297.
