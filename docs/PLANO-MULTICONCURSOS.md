# Plano: vários concursos no app, sem confundir o aluno

Pedidos do dono em 17/12/2026. O artefato "Fuse Aprova: fluxo com vários concursos" só ilustra o caminho. **As telas de verdade seguem o padrão visual do app** (componentes de `apps/web/src/ui/`, `design/tokens.css` e as telas de `design/png`), no site e no app nativo. O documento para os agentes executarem é `docs/PROMPT-MULTICONCURSOS.md`.

## 1. Regras que não mudam

| Regra | O que quer dizer |
|---|---|
| Uma compra = um concurso | O aluno paga cada concurso. O acesso vale até a homologação daquele concurso ou 24 meses (D21, D33). Não há plano anual. |
| Uma banca por concurso | O concurso da banca X só mostra questões de provas da banca X (D58 e regra do dono de 16/12). |
| Cargo certo | No conteúdo específico, o aluno só vê questões de provas da profissão do cargo (D46, D64). |
| Palmital não muda | Quem já pagou continua igual. O teste de não regressão (D57) nunca é apagado. |
| Concurso só vende pronto | Só abre para venda depois de passar na auditoria (seção 7). |
| Venda só no site | Nada se vende dentro do app nativo (seção 3). |
| Edital sempre da fonte oficial | Todo concurso usa o edital e as retificações do site oficial (seção 6). |
| Questões da Quest guardadas | Backup cifrado em 3 lugares (seção 9). Nunca em repositório público. Só no Fuse Aprova e sem explicação de IA até o suporte da Quest confirmar. |

## 2. Experiência do aluno

| Tela | Onde | O que mostra |
|---|---|---|
| Concursos abertos | Site: seção logo depois do Hero da página inicial | Cartões com brasão, "Prefeitura de X – UF", banca, data da prova e prazo das inscrições. Cada cartão abre a página do concurso. |
| Página do concurso | Site: `/concursos/<slug>` | O edital "mastigado" (seção 4), botão "Descubra seu cargo" e botão de compra. |
| Descubra seu cargo | Site: `/concursos/<slug>/descubra-seu-cargo` | O que já existe para Palmital, de graça e sem cadastro, agora para todo concurso e com visual novo (seção 5). |
| Qual é o seu cargo? | Site, antes do pagamento | Só os cargos daquele edital, com quantas questões da profissão temos. Caixa "Você vai estudar para Enfermeiro no concurso da Prefeitura de Itapema". |
| Pagamento | Site (tela `Pagamento` que já existe) | Caixa "Você está comprando": brasão, concurso, cargo, banca e data da prova. O aluno marca "Conferi" para liberar o Pix. Cobrança e e-mail com o nome do concurso. |
| Faixa do concurso | Site e app, em todas as telas de estudo | Brasão, concurso, cargo e dias até a prova, com o botão "Trocar". |
| Meus concursos | Site e app (tela `MeusConcursos` que já existe) | Concursos comprados, com cargo e validade. Trocar de concurso pede confirmação. |

**Padrão visual:** tudo com os componentes do app (Botao3D, Chip, Campo, CartaoEstatistica, Modal, Capi, BannerUnidade), as fontes Nunito e Baloo 2 e as cores de `design/tokens.css`. Os cartões da seção de concursos usam o estilo dos cartões que já estão na landing (`apps/web/public/lp/landing.css`).

**Brasão:**
- só o brasão do município, nunca a logo da gestão;
- sempre o aviso "Curso preparatório independente, sem vínculo com a prefeitura ou com a banca";
- seguir a regra das campanhas: "preparatório pra você passar no concurso da Prefeitura de X";
- o dono confirma com o jurídico antes de abrir a venda.

## 3. Apple e Google Play: sem venda no app

As duas lojas exigem a cobrança delas para conteúdo digital vendido dentro do app, e o Fuse Aprova vende só no Pix pelo Asaas. Já é a regra da D20; ela vale para todo concurso novo.

| No app nativo | Pode | Não pode |
|---|---|---|
| Lista de concursos | Ver os concursos já liberados na conta | Vitrine de concursos à venda, preço, botão ou link de compra, texto do tipo "compre no site" |
| Concurso não liberado | Aparecer como "Este concurso ainda não está ativo na sua conta" | Mostrar preço ou caminho para pagar |
| Cadastro | Entrar com conta que já existe | Criar conta ou pagar |
| Página do concurso e Descubra seu cargo | Só no site | Abrir dentro do app |
| Aviso de independente | Na faixa do concurso e em "Meus concursos" | Brasão sem o aviso |

**Como garantir no código:** as telas de venda ficam só no build do site, separadas pela constante `__APP_NATIVO__` (D20), e um teste confere que o build do app não tem rota de pagamento nem preço. As fichas das lojas também levam o aviso de independente.

## 4. Página do concurso: dinâmica, sem mexer na landing

Hoje o edital de Palmital está escrito no código (`editalPalmital.ts`, `CARGOS_PALMITAL`, `EDITAL_PALMITAL`). Para cada concurso novo não exigir mudança na landing:

| Peça | Como fica |
|---|---|
| Dados do edital | Campo novo `concursos.edital` (JSON validado com Zod no `packages/shared`): órgão, número do edital, banca, links oficiais, cronograma, cargos (vagas, salário, carga horária, requisitos, nível, taxa), provas (matérias, número de questões, peso, nota mínima), títulos, redação e retificações. |
| Quem grava | O comando `concurso:montar` (D74), a partir do pacote do edital. O painel /super mostra e deixa corrigir. |
| Rotas públicas | `GET /api/publico/concursos` (vitrine) e `GET /api/publico/concursos/<slug>` (página), sem login e com cache. Só concursos `vendendo` ou `em_preparacao`. |
| Seção da landing | A landing (`apps/web/public/lp/`) ganha a seção "Concursos abertos" logo depois do Hero. O `landing.js` busca a vitrine e monta os cartões. Sem JavaScript, aparece um link para `/concursos`. |
| Página do concurso | Uma tela só do site, `/concursos/<slug>`, que lê da rota pública. |

**O edital mastigado:**

| Bloco | O que mostra |
|---|---|
| Resumo | Brasão, nome, banca, vagas, salário mais alto, data da prova e prazo das inscrições |
| Linha do tempo | Inscrições, isenção, prova, resultado, com "faltam X dias" |
| Cargos | Lista por nível, com busca; cada cargo abre vagas, salário, carga horária e requisitos |
| A prova | Matérias, número de questões, peso e o que é preciso para passar, em tabela |
| Atualizações | Retificações do edital, com data e o que mudou |
| Documentos | Links oficiais (edital e retificações no site da banca ou da prefeitura) |

## 5. Descubra seu cargo, para todo concurso e com visual novo

Hoje `DescubraCargo.tsx` (mais de 1.000 linhas) serve só Palmital. Ele passa a ler os cargos e os requisitos de `concursos.edital`.

| Melhoria | Como |
|---|---|
| Para todo concurso | Rota `/concursos/<slug>/descubra-seu-cargo`, com o mesmo passo a passo |
| Visual | Cartões grandes de cargo com nível e salário, filtro por escolaridade, resultado com a Capi e um Chip "Você atende" ou "Falta: …", seguindo as telas do app |
| Saída | "Estudar para este cargo" leva para a compra (só no site), já com concurso e cargo escolhidos |
| Palmital | A rota antiga `/descubra-seu-cargo` continua levando para o de Palmital |

## 6. Edital sempre da fonte oficial

Para **cada** concurso, antes de montar:

| Passo | O quê |
|---|---|
| 1 | Baixar o edital de abertura **do site oficial da banca** e, se houver, do Diário Oficial ou do site da prefeitura. Site de notícias só serve como pista. |
| 2 | Baixar **todas** as retificações, comunicados e anexos publicados até o dia, com a data de cada um. |
| 3 | Guardar os PDFs em `dados/editais/<concurso>/` e anotar a fonte e a data no `gerar.py` (como em Itapema, Belmonte e Vargem). |
| 4 | Conferir nos PDFs, e não em resumo, os cargos, as vagas, os salários, os requisitos, o cronograma, as provas e o conteúdo programático. |
| 5 | Depois de publicado, o Radar (D60 a D62) olha o site da banca toda semana. Saiu retificação: o pacote é atualizado e a página mostra a mudança em "Atualizações". |

## 7. O cargo certo: pacote do edital e auditoria

**Para cada concurso, o mesmo trabalho de Palmital:** o pacote do edital (`packages/shared/src/editais/<concurso>/`) traz os cargos, a área e **as profissões de cada cargo**, os temas do edital, a banca e o `edital` da seção 4. Toda profissão nova (médico auditor, musicoterapeuta, biomédico…) ganha regra e teste.

**Auditoria** (comando novo `concurso:auditar --concurso <slug>`), por cargo:

| Conferência | Para passar |
|---|---|
| Questões da profissão no específico | 200 ou mais; senão o cargo fica "em preparação" |
| Questões de outra profissão no específico | zero |
| Temas do edital com 5 ou mais questões | 70% ou mais |
| Simulado no formato do edital | monta inteiro |
| Banca | 100% da banca do concurso |

Depois, 20 questões sorteadas de cada cargo são conferidas à mão. Com tudo aprovado, o dono decide abrir a venda.

## 8. Questões da Quest no banco

| Passo | O que faz |
|---|---|
| 1. Origem | `provas_origem.fonte` ganha `quest`: tira tudo do ar com um comando, se a assinatura acabar. |
| 2. Todas as provas | Tabela nova `questoes_provas` (questão × prova), porque a mesma questão cai em provas de vários cargos e o foco do cargo precisa enxergar todas. |
| 3. Repetidas | Impressão digital do texto normalizado. O que já está no app não entra de novo. |
| 4. Matéria e assunto | Tabela de tradução por par (matéria, assunto) da Quest para os nossos assuntos. Par sem tradução vai para revisão. |
| 5. Imagens | Questão com imagem vai para revisão até a imagem ser baixada e conferida (D19). |
| 6. Pacote | Gerado no PC, um por banca, copiado direto para o container e apagado depois. Nunca no Git. |
| 7. Quarentena | Entra em `quarentena` (D57). Antes: backup, `--simular` e hash de Palmital. |
| 8. Liberar | Prova passa a `ativa` só depois da auditoria do concurso, com OK do dono. |

Sem explicação de IA, a questão mostra o gabarito oficial e a dica do assunto.

## 9. Backup das questões (feito em 17/12/2026)

| Onde | O que |
|---|---|
| PC do dono | `C:\FuseDev\quest-privado\quest.db` (o banco de trabalho) e `C:\FuseDev\quest-backup\` (cópia compactada e cifrada) |
| VPS | `/srv/quest-privado/`, só o root lê |
| GitHub | Repositório **privado** `quest-privado-backup`, na Release `v20261217` |

O arquivo é cifrado (AES-256), então quem abrir o GitHub sem a chave não lê nada. A chave fica no PC (`~/.quest-api/backup-chave.txt`) e na VPS (`/root/.quest-backup-chave`), nunca no GitHub. Ao fim de cada nova compra de questões, gera-se um backup novo nos três lugares.

## 10. Compra e acesso

| Mudança | Como |
|---|---|
| Situação de venda | Campo novo `concursos.venda`: `em_preparacao`, `vendendo`, `vendas_encerradas`. A vitrine e o Pix leem dele. |
| Brasão | Campo novo `concursos.brasao`, cadastrado no /super. O arquivo fica em `ARQUIVOS_DIR/brasoes` e é servido sem login. |
| Conferência antes do Pix | Caixa "Você está comprando" e confirmação obrigatória. |
| Compra no concurso errado | Ação no /super: transferir a compra para outro concurso em até 7 dias, sem estorno, com registro na auditoria. |
| Troca de cargo | Livre dentro do concurso, com confirmação. |
| Faixa do concurso | Componente `FaixaConcurso` nas telas de estudo do site e do app. |

## 11. Ordem do trabalho

| Ordem | O quê |
|---|---|
| 1 | Base: migrações, rotas públicas, seção da landing, página do concurso, Descubra seu cargo genérico, faixa, conferência antes do Pix, transferência no /super, regras do app nativo e `concurso:auditar`. Com o teste de não regressão de Palmital. |
| 2 | Importação da Quest em quarentena, banca por banca. |
| 3 | Itapema (FURB) e o reforço de Palmital (FAU): auditoria e abertura. |
| 4 | Concursos com prova a partir de 31/01, dos maiores para os menores. |
| 5 | Fevereiro, depois março e abril. |

## 12. Decisões do dono (17/12/2026)

| Pergunta | Decisão |
|---|---|
| Começar a implementar | Autorizado, com as frentes A e B em paralelo e OK do dono antes de mexer na produção |
| Brasão | Usar só o brasão, sempre com o aviso de curso independente; o dono confirma com o jurídico antes de abrir a venda |
| Até quando cada concurso vende | **Até o dia da prova** (a venda fecha no fim do dia da prova, em São Paulo) |
| Preço | Modelo da D21, com os valores da campanha vigente |
| Cargo "em preparação" | Mostrar com "avise-me", sem vender |
| Compra no concurso errado | Transferir em até 7 dias pelo /super |
