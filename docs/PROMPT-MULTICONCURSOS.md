# Prompt para os agentes: vários concursos no Fuse Aprova

Leia antes: `CLAUDE.md`, `docs/PLANO-MULTICONCURSOS.md` (o quê e por quê), `docs/DECISOES.md` (D20, D21, D33, D46, D53, D54, D57, D58, D59, D64, D74, D75, D76), `docs/NOVO-CONCURSO.md` e `docs/CONTROLE-CONCURSOS.md`.

## Regras inegociáveis

1. **No máximo 2 agentes ao mesmo tempo.** Cada frente abaixo é de um agente. O coordenador (sessão principal) revisa, testa e faz o merge.
2. **Questões da Quest nunca entram no Git** (`fuseaprova` e `fuseaprova-acervo` são públicos). Ficam só em `C:\FuseDev\quest-privado\quest.db`, no backup cifrado e, depois de importadas, no Postgres da produção. Pacote gerado a partir delas fica fora do repositório e é apagado depois de aplicado.
3. **Não perder nenhuma questão.** Nunca apagar, sobrescrever nem rodar VACUUM em `quest.db`. Antes de qualquer script que escreva nele, faça uma cópia. Depois de cada nova compra de questões, gere o backup cifrado nos três lugares (`docs/PLANO-MULTICONCURSOS.md`, seção 9).
4. **Produção:** antes de aplicar, backup com `pg_dump -Fc` em `C:/Users/fusea/Backups/fuseaprova/<data>/`, `--simular`, conferência do hash de Palmital e **OK do dono**. Prova nova entra em `quarentena`; a passagem para `ativa` é decisão do dono.
5. **Palmital não pode mudar.** `apps/api/test/nao-regressao-palmital.test.ts` nunca é apagado nem pulado.
6. **Uma banca por concurso.** Nunca misturar bancas.
7. **App nativo não vende** (D20). Tela de venda, preço, vitrine e link de compra só existem no build do site (`__APP_NATIVO__`).
8. **Padrão visual do app.** Use os componentes de `apps/web/src/ui/` e os tokens de `design/tokens.css`. Copie o padrão da tela desenhada mais parecida (`design/png`, `design/html`). O artefato do fluxo é só ilustração.
9. **Edital só da fonte oficial:** site da banca, Diário Oficial ou site da prefeitura. Site de notícias é pista, não fonte. Pegue todas as retificações.
10. **Português do Brasil**, fuso `America/Sao_Paulo`, erros `{ erro, codigo? }`, Zod do `packages/shared`.
11. Commits pequenos, em português. Nunca `git add .` ou `-A`: há muitos arquivos do Codex sem rastrear. Não mexa no ` M .gitignore`. Push na `main` dispara o deploy: só com os testes passando.
12. Coletor e agentes não contornam captcha nem login e respeitam o robots.txt. PCI e Provas Brasil não são baixados por robô.

## Frente A: base do app (agente 1)

Faça na ordem, com testes em cada passo:

1. **Migração** (uma só, só acrescenta):
   - `provas_origem.fonte` ganha `quest`;
   - tabela `questoes_provas` (questao_id, prova_origem_id, numero), com PK nas duas primeiras;
   - `questoes.hash_texto`, com índice;
   - `concursos.venda` (enum `em_preparacao`, `vendendo`, `vendas_encerradas`; padrão `em_preparacao`, e Palmital fica `vendendo`);
   - `concursos.brasao` (texto, caminho do arquivo);
   - `concursos.edital` (jsonb).
2. **Schema Zod `EditalPublico`** em `packages/shared`, com os blocos da seção 4 do plano, e o de Palmital preenchido a partir de `palmital2026` (os dados de hoje, sem mudar nada).
3. **Foco do cargo com várias provas:** a profissão da questão passa a vir de todas as provas em `questoes_provas`, além de `prova_origem_id`. O teste de não regressão de Palmital tem de continuar idêntico.
4. **Rotas públicas** `GET /api/publico/concursos` e `/api/publico/concursos/:slug`, sem login, com cache curto, só `vendendo` e `em_preparacao`. Brasão servido sem login.
5. **Landing:** seção "Concursos abertos" logo depois do Hero em `apps/web/public/lp/index.html`, com cartões montados pelo `landing.js` a partir da rota pública, no estilo dos cartões que já existem em `landing.css`. Sem JavaScript, um link para `/concursos`.
6. **Página do concurso** `/concursos/:slug` (só no site), com os blocos do edital mastigado.
7. **Descubra seu cargo** genérico em `/concursos/:slug/descubra-seu-cargo`, a partir de `DescubraCargo.tsx`, lendo `concursos.edital`, com o visual novo da seção 5. `/descubra-seu-cargo` continua levando ao de Palmital.
8. **Compra:** escolha do cargo antes do Pix, caixa "Você está comprando" com confirmação obrigatória e a descrição da cobrança com o nome do concurso (já existe, conferir).
9. **`FaixaConcurso`** nas telas de estudo do site e do app; "Meus concursos" com brasão e validade; troca de concurso com confirmação.
10. **/super:** campos `venda`, `brasao` e `edital` do concurso, e a ação "transferir compra" (até 7 dias, auditoria).
11. **App nativo:** teste que confere que o build do app não tem rota de venda, preço nem vitrine.
12. **`concurso:auditar --concurso <slug>`**, com a tabela da seção 7 do plano, saída em tabela e código de saída diferente de zero quando algum cargo reprova.
13. Registrar a decisão nova em `docs/DECISOES.md`.

## Frente B: importação da Quest (agente 2)

Trabalha no PC, em `C:\FuseDev\quest-privado\`, fora do Git.

1. **Cópia de segurança** de `quest.db` antes de começar.
2. **Inventário:** por banca, contar as questões, quantas têm imagem, quantas são anuladas e quantas já estão no app (pelo `hash_texto` calculado da mesma forma que na Frente A).
3. **Tradução de matéria e assunto:** listar os pares (banca, matéria, assunto) distintos com a contagem e mandar o Codex propor o nosso assunto para cada par (`ls -td ~/.vscode/extensions/openai.chatgpt*/bin/*/codex.exe | head -1`, `exec --skip-git-repo-check --ignore-user-config -m gpt-6.1-sol`). O coordenador revisa a tabela antes do uso. Par sem tradução vai para revisão.
4. **Gerador de pacote** no formato do `conteudo:aplicar` (D57), um por banca, com a banca canônica do app, todas as provas de cada questão (`questoes_provas`), `fonte = quest`, origem de prova real, sem explicação de IA, status `publicada` só para quem tem tradução, gabarito e não tem imagem.
5. **Aplicação**, sempre com o coordenador: backup, `--simular`, hash de Palmital, OK do dono e aplicação em `quarentena`. Ordem: FURB e FAU, depois as bancas dos concursos com prova mais próxima.
6. Ao fim de cada banca, relatório: quantas entraram, quantas repetidas saíram e quantas foram para revisão.

## Frente C: um concurso de cada vez (agente 1 ou 2, depois das frentes A e B)

Para cada concurso da fila de `docs/CONTROLE-CONCURSOS.md`, na ordem do plano:

1. **Edital oficial:** baixar o edital e todas as retificações das fontes oficiais para `dados/editais/<concurso>/`. O Codex pode buscar e ler; o agente confere nos PDFs.
2. **Pacote do edital:** `packages/shared/src/editais/<concurso>/` (cargos, áreas, profissões, temas do edital, bancas e `edital` público), como em `itapema2026`, `belmonte2026` e `vargem2026`, registrado em `EDITAIS` e `MONTAGENS`. Profissão nova ganha regra e teste.
3. **Brasão:** imagem oficial do município (site da prefeitura ou Wikimedia Commons, com a fonte anotada).
4. **`concurso:montar --concurso <slug>`** em produção, só com OK do dono: o concurso nasce inativo e `em_preparacao`.
5. **`concurso:auditar`** e conferência manual de 20 questões por cargo. Cargo que reprova fica "em preparação".
6. **Relatório ao dono**, numa tabela: cargos aprovados, cargos em preparação e o motivo. O dono decide abrir a venda.

## Como o coordenador acompanha

| Ao fim de | Mostra ao dono |
|---|---|
| Cada passo da Frente A | O que mudou na tela, com captura, e os testes |
| Cada banca da Frente B | Entraram, repetidas e em revisão |
| Cada concurso da Frente C | Tabela de cargos aprovados e em preparação |

Toda pergunta ao dono vai pela ferramenta de perguntas, com opções e a recomendada primeiro.
