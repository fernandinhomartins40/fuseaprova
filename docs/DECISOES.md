# Decisões de implementação

Registro das decisões tomadas onde o PRD, o CLAUDE.md e os pacotes de design divergem ou não cobrem o caso.

## D1. Direção visual: nova linguagem 4K (23/10/2026, decisão do dono)
- O visual segue `Fuse_Aprova_Assets_4K/` e `Telas_referencia/`, e não as telas de `design/png` / `design/html`.
- **Paleta:** petróleo `#00545D`, turquesa `#008A92`, laranja `#FF6A16`, marfim `#FAF8F2`, texto `#123F42` (veja `Guias_visuais/10_Paleta_de_cores.png`). Os tokens do kit (`design/tokens.css`) são reescritos com essa paleta em `apps/web/src/styles/tokens.css`, mantendo os papéis semânticos (acerto verde, erro vermelho, seleção azul, simulado roxo, XP dourado) do `docs/DESIGN-SYSTEM.md`.
- **Tipografia:** continua com Baloo 2 e Nunito auto-hospedadas (`design/fonts`), conforme `Guias_visuais/11_Guia_tipografico.png` quando houver diferença de peso/tamanho.
- **Mascote e ícones:** os PNGs 4K são as matrizes. Um script gera versões WebP redimensionadas (nunca se serve o PNG 4K). A Capi em SVG de `design/mascote` não é usada.
- **Layouts:** cada tela usa a composição da tela correspondente em `Telas_referencia/`. Telas do PRD sem referência nova (Simulado e as ✏️) usam a composição de `design/html` restilizada com a nova paleta e os novos assets.
- **Comportamento:** continua 100% o PRD. Ex.: a tela `/aprender` (referência `04_Inicio.png`) mantém a trilha em zigue-zague com nós concluída/atual/bloqueada/baú/troféu, abaixo do bloco de saudação, estatísticas, "Seu próximo treino" e meta do dia.
- **Navegação inferior:** Início · Revisar · Simulados · Liga · Perfil, com os ícones 4K da navegação.
- **Critério de aceite visual:** a comparação de 2% com `design/png` não se aplica mais. Os mockups de `Telas_referencia` são imagens de composição geradas por IA (365 px de largura, sem pixel exato), então o teste Playwright gera um snapshot por tela em 390×844 como linha de base de regressão (tolerância 2%) e um relatório lado a lado com a referência para revisão humana.

## D2. Estrutura do repositório
- O conteúdo de `fuse-aprova-kit/` foi movido para a raiz (`CLAUDE.md`, `docs/`, `design/`, `dados/`), como manda o README do kit.

## D3. Banco nos testes
- Os testes de integração da API e do banco rodam com PGlite (Postgres em WebAssembly, in-process) usando as mesmas migrações Drizzle, para não depender do Docker no ambiente de desenvolvimento. Em produção é PostgreSQL 16 no Docker Compose.

## D4. Monorepo: TypeScript sem build entre pacotes
- Todos os pacotes são ESM (`"type": "module"`), TypeScript estrito (`tsconfig.base.json`, `moduleResolution: NodeNext`, imports relativos com `.js`).
- Os pacotes internos (`@fuse/shared`, `@fuse/db`) exportam o código-fonte pela condição `@fuse/source` (`exports` → `src/*.ts`) e o build (`dist/`) como padrão. TypeScript (`customConditions`), Vite/Vitest (`vitest.shared.ts`) e tsx (`--conditions=@fuse/source`) usam o código-fonte direto; em produção, `pnpm build` gera `dist/`.
- O drizzle-kit roda via tsx (`pnpm --filter @fuse/db generate`), porque o carregador próprio dele não resolve imports `.js` → `.ts`.

## D5. Seed de desenvolvimento: `SEED_DEV_PUBLICAR`
- As questões de exemplo do seed são **autorais**, sem prova de origem, e entram como `rascunho` (CLAUDE.md). Como o app não mostra rascunho, `SEED_DEV_PUBLICAR=1 pnpm --filter @fuse/db seed` (ou `semear(db, { publicarAutorais: true })`) marca **só as autorais do seed** como `publicada`, para desenvolvimento.
- O seed recusa essa opção com `NODE_ENV=production`. Em produção, publicar exige revisão humana no painel (PRD 7.4).
- O seed é idempotente: ids determinísticos (UUID v5 a partir de chaves legíveis), `ON CONFLICT DO NOTHING` no conteúdo (não sobrescreve edições do admin) e `ON CONFLICT DO UPDATE` só nos campos de catálogo de `provas_origem`.
- As unidades de Lei Orgânica e Estatuto de Palmital têm só questões genéricas da Constituição Federal (arts. 29–31, 37, 39, 41). **TODO:** obter o texto vigente na Câmara Municipal de Palmital-PR e escrever as questões específicas.
- Estrutura das unidades do seed: 3 lições normais por seção (mínimo do PRD 7.1), baú a cada 3 lições e desafio de 10 questões no fim da unidade. Português e Administrativo têm 10 questões por seção (2 lições inteiras sem repetir); Matemática e Conhecimentos Gerais têm 5 por seção, e as lições seguintes reaproveitam as questões menos vistas.
- `provas_origem` recebe os 246 certames do catálogo FAU e também as 51 provas da amostra do PCI (`fonte = 'pci'`). O catálogo não traz UF: os certames com `relevancia_palmital = true` (Paraná, 2022+) recebem `uf = 'PR'`; os demais ficam sem UF até o coletor confirmar. O `slug_fau` não é único no catálogo (6 páginas FAU têm 2 certames), por isso não há unique nele.

## D6. Banco: colunas e tabelas além da seção 9 do PRD
Marcadas com "extra" em `packages/db/src/schema/tabelas.ts`. As principais:
- `concursos.slug`, `versao_conteudo` (invalida cache do service worker e o pacote offline), `edital_publicado_em`.
- `cargos.generico`, `conteudo_programatico`, `ordem`, `ativo` (edital por cargo, PRD 5.17). `distribuicao` aceita `pesos` opcionais se o edital mudar 2,0/2,8.
- `provas_origem.nome`, `tipo`, `regime`, `data_prova`, `url_pagina`, `relevancia_palmital`, `fonte` e `status` (`ativa`/`retirada`, retirada rápida de uma prova inteira).
- `questoes.dica` (a dica do botão DICA, que o editor do admin pede; sem ela usa a do assunto), `atualizado_em`; unique `(prova_origem_id, numero_origem)` e check que obriga `fau_real` a ter prova e `autoral` a não ter.
- `licoes.titulo` e `dica_*` (dica própria da lição, PRD 5.17 "definindo a dica de cada lição").
- `usuarios.notificacoes`, `asaas_customer_id`, `onboarding_concluido_em`, `ultimo_push_em`, `atualizado_em`; `cpf` e `senha_hash` anuláveis para a anonimização (LGPD).
- `sessoes_estudo.questoes` (sorteio), `sessao_origem_id` (REVISAR ERROS), `id_cliente` (offline).
- `tentativas.offline`; `simulados.distribuicao`, `entrega_automatica`, `xp_ganho`; `xp_eventos.sessao_estudo_id`/`simulado_id`.
- `ligas_membros.semana` (unique por usuário e semana), `posicao_final`, `resultado_visto_em` (modal semanal); `ligas_grupos.fechado_em`.
- `reports.nota`/`resolvido_em`; `pedidos.reembolso_solicitado_em`/`estornado_em`; `webhook_eventos.erro`.
- Tabelas novas: `arquivos_coletados` (hash dos arquivos do coletor) e `importacoes` (fila de importação do painel).
- Enums do Postgres gerados a partir das listas de `@fuse/shared` (fonte única).

## D7. Regras de jogo onde o PRD não detalha
- **Desafio da unidade** é uma lição: soma +10 por acerto, +5 de conclusão, +10 se perfeito e +30 com 70%+ (coroa). Não gasta vida.
- **Revisão** dá só +10 por acerto (não é "concluir lição") e +1 vida por acerto. Contar 10 questões de revisão no dia vale a ofensiva.
- **Vencimento da revisão**: "+N dias" vence às 00:00 (São Paulo) de hoje + N, para a questão errada à noite já aparecer de manhã ("volta na sua revisão amanhã"). Acertar um item antes de vencer (por exemplo, numa lição nova) não avança a etapa.
- **Vidas**: `vidas_atualizado_em` é a referência da recarga (+1 a cada 4 h). Perder vida com o estoque cheio inicia a contagem na hora da perda. A normalização (meia-noite e recarga) é preguiçosa, feita a cada leitura, além do job das 00:00.
- **Ofensiva**: `ultimo_dia_estudo` guarda o último dia coberto (estudado ou salvo por protetor). Cada dia perdido consome 1 protetor; se não houver protetores para todos os dias perdidos, a ofensiva zera e nenhum protetor é gasto. Marcos 7/30/100 dão gemas sempre que atingidos.
- **Liga**: da Diamante não se sobe; `alcancado_em` muda a cada ganho de XP (empate: quem chegou primeiro). Novo membro vai para o grupo com vaga mais cheio.
- **Lição**: 4 novas + 1 revisão vencida (nunca a primeira); faltando novas, completa com revisões. Novas priorizam as nunca respondidas e depois as vistas há mais tempo.
- **Protetor de ofensiva**: compra por `POST /me/protetores` (o PRD lista o custo, mas não a rota).
- **Gabarito offline**: AES-GCM com chave por pacote, enviada no próprio pacote (a cifra evita gabarito legível em cache; a fonte da verdade continua o servidor, que recalcula tudo no sync).
- **Rotas além da tabela do PRD 10**: `POST /me/senha`, `POST /me/protetores`, `POST /licoes/:id/abrir-bau`, `POST /liga/resultado/visto`, `GET /push/chave` e as rotas `/admin/**` detalhadas em `packages/shared/src/api/rotas.ts`.

## D8. API e worker: decisões de implementação (23/10/2026)
- **Migração 0001** `sessoes_estudo.dicas_usadas uuid[]`: questões em que o aluno comprou a dica na sessão. A dica não é cobrada duas vezes e a tentativa grava `usou_dica`.
- **Rotas fora do registro `ROTAS`**: `GET /api/saude` (healthcheck do compose, faz `select 1`) e `GET /api/arquivos/uploads/:nome` (imagens dos enunciados enviadas pelo admin; exige login e acesso, ou papel admin).
- **Sessão**: o banco guarda o HMAC-SHA256 do token com `SESSION_SECRET`. A renovação dos 60 dias acontece no máximo a cada 10 min por sessão, para não gravar a cada requisição. `COOKIE_SECURE=0` desliga o `Secure` (só para dev em http fora de localhost).
- **Admin criado pela CLI** (`pnpm --filter api cli admin:criar`) nasce com `acesso = true` (é o dono). `exigirAcesso` não abre exceção para o papel admin.
- **Webhook**: grava o evento com `ON CONFLICT DO NOTHING`; se o processamento falhar, apaga o evento e responde 500 para o Asaas reenviar. E-mails saem em segundo plano, então a resposta não espera o SMTP.
- **Pix**: a validade é o `expirationDate` do QR do Asaas (horário de Brasília, UTC−3). Um pendente expirado vira `vencido` ao gerar outro. A consulta direta ao Asaas no status, depois de 60 s, acontece no máximo a cada 15 s por pedido. O cliente HTTP manda `access_token` e `User-Agent: FuseAprova/1.0`.
- **XP**: o +10 de cada acerto é creditado na resposta. Os bônus de conclusão, lição perfeita e desafio são creditados no concluir. O total continua o de `xpDaSessao` (45/65). Concluir exige todas as questões respondidas.
- **Ordem da trilha**: as seções comuns e específicas são intercaladas com `intercalarSecoes` (3:5), e as unidades seguem a ordem da primeira aparição. Assim cada unidade fica contígua, o que mantém "UNIDADE n · SEÇÃO n".
- **Desafio** conclui sempre (libera o caminho). A coroa exige `melhor_precisao >= 70`.
- **Ofensiva**: "Sua ofensiva zerou" também aparece quando o job das 00:05 já tinha zerado a ofensiva. "O protetor salvou" só aparece quando o protetor é consumido no próprio registro, antes do job. O sync offline não registra a ofensiva em dia anterior ao último dia coberto.
- **Simulado**: as respostas viram tentativas numa `sessoes_estudo` do tipo `simulado`, o que alimenta o domínio e as estatísticas. Só as respostas erradas entram na revisão (em branco não entra). A entrega automática registra `entregue_em = termina_em`. Ela é verificada em toda leitura e por uma varredura de 60 s no processo da API (`entregarExpirados`). Simulado em andamento é reaproveitado ao chamar `POST /simulados` de novo. No modo edital, ficam de fora os assuntos que só aparecem em seções "Fora do edital".
- **Reports**: a auto-retirada conta alunos distintos com report aberto (3 ou mais), para um aluno sozinho não tirar a questão do ar.
- **Sync offline**: o servidor recalcula o acerto com o próprio gabarito. Ficam de fora a questão retirada (rejeitada), a sessão desconhecida (rejeitada) e o `id_cliente` repetido (duplicada). Vidas não são descontadas no sync (o aparelho já aplicou a regra offline). O XP do sync entra na liga da semana em que o sync acontece.
- **Excluir conta (LGPD)**: anonimiza nome, e-mail, CPF, celular e senha; apaga sessões, inscrições de push, links de senha e participações na liga; mantém pedidos, tentativas e simulados sem dados pessoais.
- **Mensagens do Zod em pt-BR**: `instalarMensagensPtBr()` (de `@fuse/shared/api`) define o mapa global. A API chama ao subir, e a PWA pode chamar também. Ele não sobrepõe as mensagens próprias dos schemas nem o `required_error`. Não use `safeParse(v, { errorMap })`, porque o mapa por chamada passa por cima do `required_error`.
- **Lacunas do painel admin**:
  1. `ImportacaoDetalhe.confronto[].gabaritoExtraido` (letra lida no PDF do gabarito para aquele número; null se anulada ou ausente). O caderno impresso não marca resposta.
  2. Não foram criados os status `aprovada` e `descartada`, porque mudariam `STATUS_IMPORTACAO`, que a PWA usa em `Record<StatusImportacao, …>`. Continua assim: aprovar = lote de questões + `concluido`; descartar = lote `retirar` + `erro`.
  3. Não há DELETE de concurso, cargo ou prova: valem `ativo = false` e `status = 'retirada'`, para manter o histórico e as origens.
  4. `POST /admin/questoes/retirar-origem` marca a prova (ou todas as provas da banca) como `retirada` junto com as questões `fau_real`.
  5. `PUT /admin/edital`: cargos não genéricos fora da lista ficam `ativo = false`; os genéricos não mudam. Cargo enviado sem `id` com nome já existente no concurso é atualizado (upsert por concurso e nome).
  6. `QuestaoAdmin.prova` traz o resumo da prova de origem (null para autoral).
  7. Mensagens do Zod em pt-BR (acima).
  8. `QuestoesLoteEntrada` exige `motivo` (3+ caracteres) para `retirar` e `anular`.

## D9. Lacunas do coletor (migração 0002, 23/10/2026)
1. `questoes.gabarito` aceita null **só** em `anulada` (check `questoes_gabarito_ck`). O importador grava null quando a banca anula sem letra. `QuestaoAdmin.gabarito` e `QuestaoPreviaResposta.gabarito` passam a aceitar null. Para o aluno nada muda: questão anulada não aparece. Num simulado em que ela foi anulada depois do início, a questão conta como acerto, e o campo `gabarito` traz a 1ª alternativa só para cumprir o contrato (`anulada: true` indica o caso). Responder uma questão anulada sem letra numa sessão aberta dá 409, e o sync a rejeita.
2. Assunto `a-classificar` (`SLUG_ASSUNTO_A_CLASSIFICAR` em `@fuse/shared`): publicar uma questão nele responde **422** `assunto_a_classificar` (código novo em `CODIGOS_ERRO`). O lote `publicar` a ignora com o motivo. A reclassificação é o `PUT /admin/questoes/:id` com outro `assuntoId`.
3. `importacoes.cargo` e `importacoes.arquivo_preliminar`. No `confronto`, cada item ganha `letraPreliminar` e `statusGravado`, além de `gabaritoExtraido` (D8). O importador do coletor (`packages/crawler/src/importacao/importar.ts`) já preenche tudo.
4. `arquivos_coletados` continua com um `prova_origem_id` (a prova que motivou o download). O PDF de gabarito com vários cargos é ligado a cada prova pela linha de `importacoes` (`arquivo_gabarito`), e o hash evita baixar de novo. Uma tabela N:N não traria ganho agora.
5. `provas_origem.situacao_certame` (enum `aberto` · `andamento` · `encerrado`, opcional), exposto em `ProvaOrigemAdmin` e editável em `ProvaOrigemEntrada`.

## D10. Web do aluno e PWA (23/10/2026)
- **Manifesto:** `theme_color #00545D` e `background_color #FAF8F2`, seguindo a paleta D1 em vez do `#D9480F`/`#FFFFFF` do PRD 8.4.
- **Contraste AA:** o fundo dos botões turquesa usa `#007C83`, porque branco sobre `#008A92` dá 4,2:1. Laranja em texto usa `#C44C0A` ou `#B84308`.
- **Mascote:** não há pose 4K triste ou dormindo; usamos a pose "incentivando".
- **Cache da API no service worker:** `/concurso` e `/guia/*` usam stale-while-revalidate. As rotas de estado (`/me`, `/trilha`, `/revisao`, `/liga`, `/perfil/estatisticas`, `/simulados`) usam NetworkFirst, porque o servidor é a fonte da verdade e o SWR mostraria a trilha velha logo depois de uma lição.
- **Offline:** não há dica (ela gasta gemas no servidor), e XP, vidas e gemas não aparecem até o sync.
- **Suporte:** o contato vem de `VITE_SUPORTE_WHATSAPP` e `VITE_SUPORTE_EMAIL` no build, já que não existe rota para isso.
- **Baú:** um baú com status `atual` e `podeAbrir` aparece como "abrir". O marco de ofensiva mostra "você ganhou gemas", sem a quantidade, porque `ConcluirSessaoResposta` não a traz.

## D11. Testes fim a fim (Playwright, 23/10/2026)
- **Pacote `e2e/`** (`@fuse/e2e`, no `pnpm-workspace.yaml`). Na raiz: `pnpm e2e` (build da web + testes), `pnpm e2e:atualizar` (regrava a linha de base visual) e `pnpm e2e:relatorio` (relatório lado a lado). `E2E_SEM_BUILD=1` reaproveita `apps/web/dist`. O script do pacote chama `e2e`, e não `test`, para o `pnpm -r test` continuar rápido.
- **Servidores sem Docker:** o Playwright sobe `e2e/servidor.ts` (porta 3100), que é a API real (`criarApp`) sobre um PGlite **novo em memória** a cada execução (migrações + seed com `publicarAutorais`, equivalente a `SEED_DEV_PUBLICAR=1`), e a PWA de produção (`vite build` + `vite preview`, porta 4173) com o proxy de `/api` para ela. `reuseExistingServer: false` garante banco limpo.
- **Asaas falso, webhook real:** o servidor usa `criarAsaasFalso` (sem rede). O teste confirma o pagamento com `POST /api/webhooks/asaas` de verdade, com o token de teste `token-webhook-e2e` e o `paymentId` gerado pelo falso. O mesmo caminho cobre token errado (401), repetição (5×) e estorno.
- **Rotas de controle `/__e2e/*`** existem só nesse servidor e ficam fora de `/api` (o proxy não as expõe): relógio, semente do sorteio, último pedido do usuário, gabarito pelo enunciado, criar admin, ajustar vidas e e-mails enviados. Não há nada disso na API de produção.
- **Determinismo:** o relógio da API anda junto com o tempo real a partir de um instante escolhido por teste (cada arquivo usa uma semana própria, para a liga não misturar alunos), e o do navegador é o mesmo (`page.clock.install`). O sorteio usa `criarRng` com semente, reiniciada no teste visual. Os testes rodam em série (1 worker), porque o relógio é um só. Para o sorteio depender só da semente, as consultas de candidatas da lição e do simulado ganharam `ORDER BY id` (antes a ordem física das linhas mudava depois de um UPDATE).
- **Respostas certas ou erradas** vêm do gabarito do banco, buscado pelo enunciado que está na tela. Assim o teste não depende de qual questão foi sorteada.
- **Service worker bloqueado** nos testes (a rede é a fonte da verdade), exceto no teste offline, que precisa do shell em cache e do pacote em IndexedDB.
- **Visual (D1):** uma captura por tela em 390×844 com `toHaveScreenshot` (`maxDiffPixelRatio 0.02`, animações desligadas). A linha de base fica em `e2e/testes/__capturas__/<plataforma>/`, porque a fonte renderiza diferente no Windows e no Linux do CI. Num sistema sem linha de base (por exemplo, a 1ª execução no CI), o teste grava a captura e segue, com a anotação "linha de base criada". Ficam mascarados os avatares (a cor vem do id), a contagem e o copia e cola do Pix e o tempo da lição. O confete (canvas aleatório) fica oculto. O relatório `e2e/relatorio-visual/index.html` põe cada captura ao lado da imagem de `Telas_referencia/`, para revisão humana. A tela 13 (Simulado) não tem referência nova.
- **Acessibilidade:** o axe-core vem do `node_modules` (sem CDN) e roda nas telas reais. Falha com violação `serious` ou `critical` (WCAG 2.0/2.1 A e AA).

## D12. Deploy: GitHub Actions → VPS compartilhada, nginx e imagens por digest (23/10/2026)
- **nginx no lugar do Caddy.** A VPS 72.60.10.112 é compartilhada com o fusai.com.br, cujo nginx do host já ocupa as portas 80/443 e emite o TLS com o certbot. Por isso o TLS do Fuse Aprova também fica no nginx do host (`deploy/nginx-host/fuseaprova.com.br`), que faz proxy de `www.fuseaprova.com.br` para `127.0.0.1:3600`. O apex `fuseaprova.com.br` dá 301 para o www, mas só se resolver para a VPS. O `infra/Caddyfile` e o `infra/docker-compose.yml` antigos foram removidos. O PRD 8.x cita o Caddy, mas o que ele exige (HTTPS, HSTS, CSP `'self'` com `img-src data:`, sem CDN) continua igual, agora em `infra/nginx/`.
- **A web vira imagem própria** (`fuseaprova-web` = nginx + estático, `infra/docker/web.Dockerfile`), em vez de copiar o estático de uma imagem de build para um volume. É o mais simples: uma imagem por digest, o rollback troca tudo junto e o `nginx -t` roda no build. A base é `nginxinc/nginx-unprivileged:1.28-alpine` (a variante oficial sem root do nginx; uid 101, porta 8080), para que nenhum container do projeto rode como root.
- **O proxy usa `resolver 127.0.0.11` + variável** para `api:3000`. Assim o nginx sobe mesmo sem a API e acompanha o IP novo do container depois de cada deploy, sem reload.
- **IP real e rate limit:** a API já tinha `trustProxy: true` (lê o primeiro IP do `X-Forwarded-For`), e não foi alterada. Para o aluno não conseguir forjar esse IP, os dois nginx **sobrescrevem** o `X-Forwarded-For` com o IP da conexão em vez de acrescentar. O do host manda o `$remote_addr` do aluno; o do container só confia no `X-Real-IP` vindo de redes privadas e de loopback (`set_real_ip_from`). Os cookies `Secure` vêm de `COOKIE_SECURE=1`, independentes do protocolo visto pela API.
- **Imagens por digest no GHCR** (`ghcr.io/fernandinhomartins40/fuseaprova-{api,web,worker}`, tags `sha-<commit>` e `main`, `provenance: false` para o digest ser o do manifesto da imagem). O compose exige `FUSEAPROVA_*_IMAGE` (`${VAR:?}`), e o `deploy.sh` grava as imagens em uso no `.env` da VPS, de modo que `docker compose ps/logs/exec` funcionam depois.
- **O coletor entra na imagem da api** (`turbo prune @fuse/api @fuse/crawler`), já que ele não é dependência da api nem do worker. Ele roda com `docker compose run --rm coletor <comando>`, que já traz o `pdftotext` da imagem. O `poppler-utils` também é instalado no host, como pedido.
- **`migrate` e `coletor` ficam no perfil `ferramentas`.** A api e o worker não dependem mais do `migrate`. Quem faz backup → migração → troca é o `deploy.sh`, e assim o rollback consegue pular a migração (`SKIP_MIGRATIONS=1`). O `restore.sh` agora roda `docker compose run --rm migrate` antes do `up -d`.
- **SSH por chave** (decisão do dono, no mesmo modelo da fusai). A secret única é `FUSEAPROVA_DEPLOY_SSH_KEY`. O runner a grava em `~/.ssh/fuseaprova_deploy` e usa `IdentitiesOnly yes`, `PasswordAuthentication no`, `BatchMode yes` e `StrictHostKeyChecking yes`. A chave de host ed25519 fica versionada em `.github/vps_known_hosts`. O workflow confere a impressão dela contra `VPS_HOST_FINGERPRINT` (`SHA256:6ZU1oyYc…`) e aborta se não bater. Gerar a chave de deploy, pôr a pública no `authorized_keys` do root e cadastrar a secret ficam com o dono e o coordenador. Nenhum script mexe no sshd: o `PasswordAuthentication` do servidor continua como está, porque outros projetos da VPS dependem dele.
- **O deploy acontece só pelo GitHub Actions**, num **workflow único** (`.github/workflows/deploy.yml`, "Fuse Aprova"; pedido do dono em 24/10/2026). Migrações, testes e E2E rodam em paralelo; as 3 imagens (api, worker, web) são construídas no GitHub em 3 jobs simultâneos (matrix) e publicadas no GHCR; o job do nginx do host e HTTPS (setup-host.sh, idempotente) roda em todo deploy, em paralelo com os builds; o rollback é o mesmo workflow com `acao=rollback`. A VPS nunca compila: só faz pull por digest. O `deploy.sh` não é rodado à mão na VPS.
- **Login no GHCR na VPS:** o `GITHUB_TOKEN` da execução vai pela entrada padrão do ssh. O login é feito num `DOCKER_CONFIG` temporário, com logout no `trap`, para não tocar no `~/.docker/config.json` do root, que o fusai pode usar.
- **Nomes e recursos:** a VPS (2 vCPU, 7,8 GB, cerca de 4 GB livres) já roda fusai, palmital e outros projetos. Os containers fixos são `fuseaprova-postgres`, `fuseaprova-api`, `fuseaprova-worker` e `fuseaprova-nginx`; a rede é `fuseaprova-interna` e o volume `fuseaprova-pgdata`. Todos têm `mem_limit`: postgres 512m (shared_buffers 128MB, max_connections 40), api 512m, worker 384m, nginx 64m, migrate e coletor 512m sob demanda. O Node usa `--max-old-space-size` abaixo do limite. A porta 3600 estava livre na consulta do coordenador (as ocupadas eram 22, 80, 443, 3010, 3096, 3180, 3190, 3230, 3300, 3400, 3500, 7000, 8088 e 8109).
- **Caminhos na VPS:** `/root/fuseaprova/{deploy,backups,arquivos,estado}`. Dentro dos containers os caminhos continuam `/srv/fuse/arquivos` e `/srv/fuse/backups`, porque o usuário `node` não atravessa `/root` dentro do container. Os scripts de backup escolhem sozinhos o padrão de host (`/root/fuseaprova/backups`) ou de container.
- **O `.env` de produção** nasce de `deploy/env.modelo`, com os segredos gerados na própria VPS (openssl e o `web-push` da imagem da api; o VAPID tem fallback em openssl). Valores existentes nunca são sobrescritos. O deploy aborta se o volume do banco existir sem `.env` ou sem senha. Valores com `$` (a chave do Asaas) vão entre aspas simples, porque o Compose interpola `$` no `.env`.
- **Migrações imutáveis no CI:** em `packages/db/drizzle/` só entram arquivos novos, e o `meta/_journal.json` só pode crescer no fim. A válvula é `[migracao-revertida]` na mensagem do commit. Como o rollback não desfaz o banco, as migrações precisam ser compatíveis com o código anterior.
- **CI em Node 22** (pedido do dono); as imagens seguem em `node:24-bookworm-slim`. O `engines` aceita `>=22`.
- **E2E:** o workflow usa `pnpm --filter @fuse/e2e exec playwright install --with-deps chromium`, porque o `playwright` não é dependência da raiz e o `pnpm exec` na raiz não acharia o binário. Em seguida roda `pnpm e2e`.
- **`CLAUDE.md`** ainda lista `infra/Caddyfile` e `infra/docker-compose.yml` na estrutura esperada. Não foi editado (é instrução do projeto); a estrutura real de deploy é a descrita aqui e em `docs/DEPLOY.md`.

## D13. Painel superadmin (/super) com 2FA obrigatório (24/10/2026)
O PRD só prevê o papel `admin` (conteúdo e operação). O dono do produto precisa de uma área para dinheiro, conta Asaas, usuários e equipe, sem dar isso a quem só edita questões. A decisão foi criar um terceiro papel, `superadmin`, com uma área própria em `/super`.
- **Papel e guardas:** `PAPEIS = aluno | admin | superadmin` (migração `0003_superadmin.sql`). O superadmin tem tudo o que o admin tem (`ehAdmin`) — **revisto na D24**: o superadmin não entra no app de estudo, e o admin perdeu o negócio. As rotas `/api/super/*` usam a guarda `superadmin` (403 para aluno e admin). O papel só vale com a **verificação em duas etapas (TOTP, 6 dígitos)** ativa e confirmada **nesta sessão**; enquanto isso, `/super/*` e `/admin/*` respondem 403 `dois_fatores_necessario`, e só as rotas `superadmin_2fa` (status, iniciar, ativar, verificar) ficam abertas. O login de um superadmin devolve `proximo: 'dois_fatores'`, e a PWA vai para `/super/2fa`.
- **TOTP sem serviço externo:** RFC 6238 (SHA-1, 30 s, janela de ±1 passo), implementado em `servicos/totp.ts`. O segredo fica cifrado no banco com uma chave derivada do `SESSION_SECRET`, o QR é um SVG gerado na própria API (pacote `qrcode`) e o mesmo passo não vale duas vezes (`totp_ultimo_passo`). São 10 códigos de recuperação de uso único, guardados só como hash e mostrados uma vez. A sessão do superadmin dura no máximo 12 h e cai depois de 2 h sem uso. Perdeu o celular e os códigos? `cli superadmin:resetar-2fa --email …` apaga o 2FA e encerra as sessões.
- **Reconfirmação e motivo:** as ações sensíveis (reembolso, aprovação manual e desfazer, papel, exclusão LGPD, convite, configurações, webhook do Asaas, reprocessar em lote e novos códigos) pedem de novo a senha **ou** um código do app (`Reconfirmacao`) e um motivo de pelo menos 5 caracteres. Tudo vai para `auditoria`, com quem fez, antes, depois, IP e motivo. As rotas `/super` têm rate limit por usuário (120/min; 20 a cada 15 min nas sensíveis).
- **Aprovação manual de pagamento não é acesso gratuito:** serve para um pagamento recebido por fora (transferência, dinheiro, Pix direto na conta). O pedido é registrado com `metodo = 'manual'`, sempre com o valor `PRICE_CENTS`, a forma, a data do recebimento, a observação, uma referência e o comprovante opcional (imagem ou PDF de até 5 MB, conferido pela assinatura do arquivo, guardado em `ARQUIVOS_DIR/comprovantes` e servido só ao superadmin). Se o aluno tinha um Pix pendente no Asaas, o superadmin escolhe: marcar como recebida em dinheiro, cancelar a cobrança ou não mexer. A operação é idempotente: se o aluno já tem um pagamento aprovado, nada é duplicado. "Desfazer" marca o pedido como estornado e revoga o acesso. O financeiro separa Asaas e manual.
- **Financeiro:** receita bruta, taxas do Asaas (valor − valor líquido), reembolsos e receita líquida, por dia, semana ou mês em São Paulo, Pix gerados × pagos × expirados, conversão cadastro → pago e DAU/WAU/MAU, com exportação CSV (`;`, UTF-8 com BOM, fórmulas neutralizadas).
- **Conta Asaas:** status da integração (a chave nunca aparece; trocar é só pelo `.env` da VPS), teste de conexão, saldo (da conta inteira, com aviso, D14), extrato e estatísticas **só das cobranças do Fuse Aprova**, conciliação de um pedido ou em lote (até 200, só relatório ou com correção) e cadastro, ou reativação, do webhook do app.
- **Usuários e LGPD:** busca e filtros, ficha completa, edição de nome, e-mail e celular, link para trocar a senha, bloqueio, papel, liberar ou revogar acesso (as rotas do admin, com motivo de 10 caracteres), encerrar sessões, exportar os dados (JSON) e excluir. Excluir = **anonimizar**: os dados pessoais somem, e os pedidos ficam para a contabilidade. Para confirmar, é preciso digitar o e-mail do usuário.
- **Equipe e comunicação:** convite de admin ou superadmin com link para definir a senha (72 h). E-mail ou push em massa para um segmento (todos, pagos, inativos há N dias, sem pagamento), só para quem deu opt-in, com prévia, fila no worker (`enviar-comunicacoes`, 30 e-mails ou 120 pushes por minuto, no máximo 5 comunicações por dia e uma por aluno a cada 24 h) e cancelamento. A tela de comunicação também reenvia o e-mail de confirmação de um pagamento e reprocessa os webhooks com erro (idempotente).
- **Sistema:** versão e uptime da API, banco, jobs do worker (última execução, último sucesso, falhas em 24 h), último backup, SMTP, push e Asaas. Configurações do produto em `configuracoes` (suporte, modo manutenção, aviso no app e aviso do edital), lidas pela PWA em `GET /api/config/publica`. O preço continua fixo no `.env`.
- **Criar o primeiro superadmin:** `pnpm --filter @fuse/api cli superadmin:criar --email … [--nome …] [--senha …]`. Se a conta já existe, a CLI **só promove o papel**: a senha não muda nem é pedida, e as sessões abertas caem. Se a conta não existe, a CLI cria com `--nome` e, sem `--senha` (e sem `ADMIN_SENHA`), gera uma senha forte de 20 caracteres (CSPRNG), mostrada uma única vez. O 2FA é configurado no primeiro login.
- **Web:** módulo `apps/web/src/super` carregado sob demanda em `/super/*` (guarda `super` na PWA, espelho da API), com cache próprio do TanStack Query, como o `/admin`. A interface usa a paleta D1 e os componentes do admin. No **desktop (≥ 1024 px)**, há uma sidebar fixa de 248 px, recolhível para 72 px só com ícones (a preferência fica no `localStorage`), com a marca e o selo "Superadmin", os itens, o link para o `/admin` e, no rodapé, o usuário, o status do 2FA e Sair; o conteúdo traz título, breadcrumb e ações. No **tablet (768–1023 px)**, a sidebar mostra só os ícones, com dica. No **celular (< 768 px)**, há uma barra superior fixa e um menu inferior fixo (Visão geral, Pagamentos, Usuários, Asaas e "Mais", que abre uma folha com Equipe, Comunicação, Webhooks, Sistema, Auditoria, /admin e Sair). As tabelas viram cartões, o detalhe abre como tela empilhada com voltar, e as ações sensíveis e os filtros abrem em bottom sheet. Os alvos têm 44 px e as safe areas são respeitadas. A largura vem de `matchMedia`, e os testes simulam as três faixas.

## D14. Asaas em produção: conta compartilhada e filtro do webhook (24/10/2026)
- **A conta Asaas é compartilhada** (FUSE AGENCIA LTDA) com o MercadoFlow e o fusai. O Asaas manda a cada webhook os eventos de todas as cobranças da conta. O PRD 8.3 manda gravar todo evento antes de tratá-lo, mas isso guardaria em `webhook_eventos` os dados pessoais de clientes de outras aplicações (LGPD). Por isso, depois de conferir o token, o `webhookAsaas` só grava o evento que é nosso: o `payment.id` está em `pedidos.asaas_payment_id` **ou** o `payment.externalReference` começa com `fuseaprova:`. O evento de outra aplicação (ou sem `payment`) responde 200 `{ ok: true }` sem gravar nada, só com um log em nível debug (id e tipo do evento). O evento nosso segue o PRD: idempotente pelo id, apaga a marca em erro para o Asaas reenviar e grava `processado_em`/`erro`.
- **Referência própria:** `externalReference` do cliente e da cobrança passa de `usuario:<uuid>` (PRD 8.3) para `fuseaprova:usuario:<uuid>` (`referenciaExterna`). `usuarioDaReferencia` lê os dois formatos. Os pedidos antigos, com a referência sem prefixo, continuam reconhecidos pelo `payment.id`. Os clientes já criados no Asaas mantêm a referência antiga, e isso não importa, porque o filtro olha a cobrança.
- **Descrição da cobrança:** "Fuse Aprova: acesso ao preparatório do concurso da Prefeitura de Palmital-PR (FAU)" no lugar de "Fuse Aprova – acesso completo" (PRD 8.3), para identificar o produto no painel da conta compartilhada e para o pagador. O concurso é o da **Prefeitura** de Palmital-PR (PRD 1), não o da Câmara.
- **Eventos conferidos em docs.asaas.com (24/10/2026):** pago = `PAYMENT_CONFIRMED` (pago, saldo ainda não disponível) e `PAYMENT_RECEIVED` (saldo disponível); estorno = `PAYMENT_REFUNDED` e `PAYMENT_CHARGEBACK_REQUESTED`; vencido = `PAYMENT_OVERDUE` e, além do PRD, **`PAYMENT_DELETED`** (cobrança removida, que também encerra o Pix pendente; só muda pedido `pendente`). Ficam de fora, de propósito: `PAYMENT_PARTIALLY_REFUNDED` (estorno parcial não revoga o acesso), `PAYMENT_REFUND_IN_PROGRESS` (o estorno ainda não terminou; o `PAYMENT_REFUNDED` chega depois), `PAYMENT_CHARGEBACK_DISPUTE` e `PAYMENT_AWAITING_CHARGEBACK_REVERSAL` (o acesso já caiu no `PAYMENT_CHARGEBACK_REQUESTED`) e `PAYMENT_RESTORED` (o aluno gera um Pix novo). A lista do webhook é `EVENTOS_ASAAS_WEBHOOK` em `packages/shared`, e um teste da API confere que `deploy/asaas-webhook.sh` cadastra exatamente esses eventos.
- **Webhook cadastrado por script** (`deploy/asaas-webhook.sh`, rodado à mão na VPS): `GET /v3/webhooks` → `POST` se não houver um com a nossa URL, senão `PUT /v3/webhooks/{id}`. Só toca no webhook de `${APP_URL}/api/webhooks/asaas`. Fila `SEQUENTIALLY`. O `PUT` não aceita `email` nem `apiVersion` (só o `POST`); se o e-mail divergir, o script avisa. A chave vai para o `curl` por arquivo temporário (fora do `ps`) e a saída não mostra a chave nem o token (a resposta do `POST` traz o `authToken`, que não é impresso).
- **Sem mudança no cliente HTTP:** `access_token` + `User-Agent` (obrigatório nas contas raiz criadas desde 13/06/2024), `POST /customers` (só `name` e `cpfCnpj` obrigatórios), `POST /payments` (`billingType` PIX, `dueDate` AAAA-MM-DD, `description` até 500 caracteres), `GET /payments/{id}/pixQrCode` (`encodedImage`, `payload`, `expirationDate` como "AAAA-MM-DD HH:MM:SS"), `GET /payments/{id}` e `POST /payments/{id}/refund` (sem `value` = estorno total) conferem com a documentação atual.

## D15. Conteúdo oficial: pacote de questões da FAU com material escrito e revisado pelo Claude (24/10/2026, decisão do dono)
- **Fonte:** os cadernos de prova vêm do PCI Concursos, baixados à mão pelo dono no navegador (a página de download tem Cloudflare Turnstile, e o coletor não contorna captcha: CLAUDE.md). O gabarito usado é sempre o **definitivo** da página do certame na FAU, baixado pelo `crawler fau:docs`. A lista do que baixar fica fora do repositório (`C:/FuseDev/provas/PROVAS-PARA-BAIXAR.md`: 608 provas FAU do Paraná desde 2022).
- **Revisão (PRD 7.4):** o dono delegou ao Claude a revisão humana e a escrita de dica, explicação e dica de bolso. Para cada questão, o revisor **resolve sozinho antes de ver o gabarito**; só é `publicada` a questão em que a resolução bate com o gabarito definitivo, com material completo, sem depender de imagem e sem lei desatualizada. As demais entram como `revisao` (aparecem no painel e não vão para o aluno). Enunciado, alternativas e gabarito nunca são alterados.
- **Destaque do caderno:** o termo sublinhado ("termo em destaque") some no `pdftotext`. Ele é recuperado pela posição do traço desenhado no PDF e gravado como `**termo**`; a lição e o simulado renderizam o enunciado em Markdown (PRD 5.17).
- **Pacote:** `pnpm --filter @fuse/db conteudo:aplicar <pacote.json> [--simular]` (formato `fuse-aprova/conteudo@1`, `packages/db/src/conteudo/pacote.ts`). O pacote traz o texto completo, então a produção não precisa dos PDFs. Ids determinísticos (prova PCI + número da questão), idempotente, mantém a `retirada` feita pelo admin e sobe `versao_conteudo`. O arquivo do pacote também fica fora do repositório público.
- **Trilha montada pelo conteúdo:** uma unidade comum por disciplina (Português, Matemática, Gerais) e uma de Específicos por área; uma seção por assunto com **pelo menos 5 questões publicadas** (`MIN_QUESTOES_SECAO`), 3 lições normais + baú por seção e o desafio de 10 questões no fim da unidade. Seções novas entram no fim, e o desafio passa para a última seção. Em produção o seed não cria as unidades de exemplo (`semExemplos`, padrão com `NODE_ENV=production`).
- **Importador, lições dos cadernos reais:** o cargo da capa ("CARGO: ADVOGADO SUAS I") escolhe o bloco do gabarito, e um gabarito de bloco único com outro cargo é recusado (Toledo 2024); um texto de apoio sem "questões X a Y" vale para as questões seguintes que citam "o texto" (Matelândia 2025); um fim de parágrafo como "portuguesa.”" não vira título de seção (Ariranha do Ivaí 2026).

## D16. Vidas não travam o treino; folha de feedback recolhível (26/10/2026, decisão do dono)
- **Vidas:** o produto é pago e nunca terá plano gratuito, então o aluno não pode esperar recarga (4 h) para continuar. As vidas viraram só um indicador: errar em lição de trilha ainda desconta 1 (mínimo 0, com recarga de 4 h e reset à meia-noite), mas **nada é bloqueado com 0 vidas**. Saíram o erro `sem_vidas`, o campo `semVidas` da resposta de `responder`, `podeJogarLicao`, `textoSemVidas` e a tela `SemVidas`. O PRD 5.8, 5.13, 6.2, 11 e 12 foram atualizados. Se o dono quiser, o contador pode sair da interface de vez.
- **Folha de feedback:** a explicação, a dica de bolso e a linha de revisão ficam num detalhe recolhível (padrão: recolhido), com o botão ENTENDI/CONTINUAR sempre à vista. Motivo: a folha ocupa até 78% da altura e cobria as alternativas, então o aluno não via qual era a correta nem qual ele marcou. A escolha de abrir ou recolher fica no `localStorage` (`fa:folha-detalhe-aberto`), por aparelho.

## D17. Contador de vidas removido da interface; chip da banca suavizado (26/10/2026, decisão do dono)
- **Vidas:** o coração com o número saiu do cabeçalho da Trilha e da Lição (e o coração partido, com seu CSS). A Lição mantém um espaçador na 3ª coluna do cabeçalho para a barra de progresso não se deslocar. O servidor e a API seguem com vidas (desconto de 1 por erro em lição de trilha, recarga e reset diário): é só um dado interno, e `/api/me.vidas` continua descontando. O texto da Revisão deixou de citar vidas.
- **Chip da banca:** a tela de boas-vindas mostra "Provas da FAU" no lugar de "Banca FAU-Unicentro", porque o contrato com a banca do concurso ainda não está confirmado. Não afirmamos a banca na interface.
- **Visual:** a comparação com `design/png` tem tolerância; os PNGs de referência não foram alterados (a tela 01 e a Trilha mudam só no chip e no contador). Os snapshots de captura do e2e foram regenerados.


## D18. Importador de cadernos: estilo do texto, alternativa E que continua e itens soltos (26/10/2026)
- **Estilo (sublinhado, negrito, itálico):** o `pdftotext` só devolve texto, então "a palavra sublinhada" e "o termo em destaque" ficavam ambíguos. O helper **opcional** `packages/crawler/python/estilos_pdf.py` (Python + PyMuPDF, `pip install pymupdf`; sem rede, o coletor não depende dele) lê as fontes e os traços finos desenhados sob o texto e devolve os trechos estilizados por linha. `estilos.ts` encaixa esses trechos no texto do `pdftotext` (casando por contexto de até 24 caracteres vizinhos) e `importar.ts` aplica antes do parser. Sem Python/PyMuPDF o import funciona igual e o caderno ganha o aviso "Negrito, sublinhado e itálico não foram recuperados". `extrairCaderno(f, pdf, { estilos: false })` desliga.
- **Marcação, igual à de D15:** o Markdown do enunciado (`apps/web/src/ui/Markdown.tsx`) só tem `**negrito**` e `*itálico*`, sem sublinhado. Por isso **sublinhado vira `**termo**`**, negrito também (só na questão que fala em destaque, abaixo) e itálico vira `*termo*`. Marcação nova com `__x__` não renderizaria. As alternativas eram texto puro; `Alternativa` agora usa `MarkdownEmLinha`, e o rótulo de acessibilidade sai sem asteriscos.
- **Filtro de ruído:** em quase todo caderno o comando ("assinale a alternativa correta:") e títulos saem em negrito. Regras: linha inteira estilizada com 5 palavras ou mais, só maiúsculas ou título (Texto/Leia/QUESTÃO) é ignorada; limites de palavras (sublinhado até 12, negrito até 6, itálico até 5); link e pedaço de URL nunca são destaque; negrito terminado em `:` ou `?` é comando; traço que passa mais de 6 pt do texto coberto é borda de tabela. **O negrito só é promovido a `**` quando a questão fala em destaque/negrito/sublinhado/grifo/itálico**; nas outras ele é removido. O sublinhado é sempre mantido. Marcas provisórias do negrito usam caracteres privados (`marcas.ts`) até essa decisão, por questão.
- **Estrutura ignora as marcas:** número da questão, alternativa, título de seção, "Leia o texto" e as demais regras olham a linha sem marcas; a marca que atravessa a quebra de linha fecha e reabre e depois é fundida (`**a** **b**` vira `**a b**`); o hífen de fim de linha continua juntando a palavra.
- **Alternativa E na página seguinte:** o `linhasLimpasPaginadas` passou a dizer onde cada página termina. A E continua na página seguinte quando não fechou a frase e a linha seguinte começa em minúscula ou `(` (como antes) ou, **na quebra real de página**, quando a E acaba em conectivo ou vírgula ("…exclusivos da" + "União, na prestação…"), mesmo com maiúscula. E curta e completa ("Honda") seguida de texto de apoio sem "Leia" continua separada.
- **Itens soltos (afirmações I, II, III ou `( )`):** em alguns PDFs a ordem do conteúdo põe os itens de uma questão depois das alternativas da seguinte (Quarto Centenário 2025, questão 30). Quando, depois da E, aparecem linhas `( ) …` ou a lista romana recomeçando em `I – …`, a questão anterior pede para julgar itens (afirmações, sentenças, V/F…) e não tem os itens, eles voltam para o enunciado dela, em parágrafo próprio, com aviso na importação. A E que é ela mesma uma lista romana não é mexida. O título "CONHECIMENTOS DE INFORMÁTICA" passou a ser seção (Conhecimentos Gerais) e não gruda mais na E da questão anterior. Itens `( )` agora começam em linha própria no enunciado.
- **Reextração:** cadernos já importados e conteúdos já enriquecidos não mudam sozinhos. A lista de questões cuja extração mudou fica para o dono decidir o reenriquecimento (nada em produção foi tocado).


## D19. Figuras das questões recortadas do caderno (26/10/2026)
- **Problema:** 172 questões oficiais dependem de figura que o `pdftotext` não captura. O comando `crawler figuras` (helper `python/figuras_pdf.py`, PyMuPDF opcional) recorta a figura de cada questão em PNG e gera manifesto e página de conferência; ver o README do pacote.
- **Formato:** linha `![texto alternativo](/api/arquivos/uploads/<id-da-questao>.png)` no início do enunciado (ou do `textoApoio`). Escolhemos o caminho do upload do painel porque a API já serve só `uuid.png` a quem tem acesso (`402`/`403` sem pagamento), então o PNG leva o id da questão como nome. Nada é publicado nem enviado à VPS pelo comando.
- **Texto alternativo:** descrição curta gerada do enunciado ("Figura da questão 29: ..."); não descreve o desenho, por isso a revisão humana pode melhorá-la.
- **Quando não isola:** questões com sublinhado/destaque e questões só de texto saem como recorte da questão inteira (confiança média ou baixa) para conferência.


## D20. App nativo do aluno (Android e iOS) com Capacitor (27/10/2026)
- **Pedido do dono:** app nativo do painel do aluno, primeiro na Play Store e depois na App Store.
- **Tecnologia:** Capacitor 8 (`apps/mobile`) sobre o mesmo React do site, num build próprio (`vite build --mode app` → `apps/web/dist-app`). Reaproveita 100% das telas do aluno, do motor offline (IndexedDB) e dos testes; um app React Native seria uma segunda base de código. A constante `__APP_NATIVO__` (define do Vite) separa os alvos: o site não leva nada do Capacitor (um stub substitui `src/nativo/nativo.ts`) e o app não leva cadastro, pagamento, `/admin` nem `/super`.
- **Sem venda no app:** as lojas exigem a cobrança delas (Google Play Billing / compra no app da Apple) para conteúdo digital vendido no app, e o CLAUDE.md fixa R$ 397 só no Pix via Asaas. Então o app **só entra com conta existente**: sem cadastro, sem tela de pagamento, sem preço e sem link de compra (regra antidirecionamento). Conta sem acesso vê `/acesso` ("Seu acesso ainda não está ativo", conferir de novo, suporte, sair). A venda continua no site.
- **API e sessão:** os arquivos ficam no aparelho; a API é `https://www.fuseaprova.com.br` (VITE_API_URL). O `fetch` vai pelo HTTP nativo (CapacitorHttp + CapacitorCookies): sem CORS e com o cookie httpOnly guardado no sistema. Nenhuma mudança na API. As imagens dos enunciados (`/api/arquivos`, que exigem sessão) são baixadas pelo HTTP nativo e exibidas como data URL.
- **Lembrete sem Firebase:** o push remoto do Android exige FCM (Firebase), proibido pelo CLAUDE.md. O lembrete diário vira **notificação local** agendada no aparelho para os próximos 7 dias, no `lembrete_hora` de São Paulo, pulando hoje se a meta já foi cumprida e reagendada a cada abertura do app. Consequência: as comunicações push do superadmin não chegam ao app (o e-mail chega). Se um dia o dono liberar FCM/APNs, entra `@capacitor/push-notifications` e um envio nativo no worker.
- **Outros:** retrato; iOS só iPhone (sem capturas de iPad na loja); Android sem backup automático (cookie e fila offline não vão para a nuvem); exportação LGPD pelo compartilhamento do sistema; exclusão de conta continua em Configurações (exigência das duas lojas).


## D21. Vários concursos por aluno, com compra por concurso (27/10/2026, decisão do dono)
- **Pedido do dono:** a FAU tem vários concursos abertos e um concurseiro pode fazer mais de um. O acesso passa a ser **por concurso**: R$ 397,00 no primeiro e **R$ 197,00 em cada concurso adicional** (desconto de quem já é aluno). Cada concurso exige o seu próprio pagamento.
- **Modelo (B):** `usuarios_concursos` (aluno × concurso) guarda o cargo, a área e `acesso` de cada concurso; `pedidos.concurso_id` diz o que cada compra libera. `usuarios.concurso_id`, `cargo_id` e `area` continuam sendo o concurso **ativo** (a trilha, o simulado e a liga leem deles, então nada disso mudou) e `usuarios.acesso` = "tem algum concurso liberado" (a guarda 402 continua lendo dele). Progresso, XP, ofensiva, gemas e a fila de revisão são do aluno: valem em todos os concursos.
- **Quem mexe no acesso:** só `servicos/concursos.ts` (`liberarConcurso`, `revogarConcurso`, `revogarTudo`, `sincronizarAcesso`). Elas mantêm as invariantes: se há concurso liberado, o ativo é um liberado e `cargo_id`/`area` espelham a linha dele. Webhook do Asaas, estorno, aprovação manual, liberação e revogação do admin e exclusão da conta passam por elas.
- **Preço:** `precoDoConcurso`. O desconto vale para quem já tem **pedido pago e não estornado** de outro concurso; acesso liberado à mão pelo admin, sem pedido, não dá desconto. O Pix pendente é refeito se o preço mudou (o aluno ganhou o desconto depois de gerá-lo). `PRICE_CENTS` (39700) e `PRICE_ADICIONAL_CENTS` (19700) ficam no `.env`; o padrão está no código, então o deploy não quebra sem a variável nova.
- **Asaas:** só mudam o `value` e a `description` da cobrança (agora com o nome do concurso, `descricaoCobranca`). Nada a alterar no painel, no webhook nem nos eventos: o webhook acha o pedido pelo `payment.id` e o valor pago é conferido contra o valor do próprio pedido (`valor_divergente`). Campos conferidos na documentação do Asaas em 27/10/2026 (`description` até 500 caracteres, `value` numérico).
- **Estorno:** revoga só o concurso do pedido. O aluno perde o acesso geral (e as sessões) apenas se não restar nenhum concurso liberado; se o ativo era o estornado, a trilha volta para outro liberado.
- **Escolha antes de pagar:** com mais de um concurso aberto, quem ainda não pagou escolhe o concurso na tela de pagamento (`POST /me/concursos` com guarda `login`); o Pix e o preço cheio saem desse concurso. Com um concurso só, nada muda para o aluno.
- **Concurso novo:** `adminConcursoClonar` copia a trilha e os cargos genéricos de um concurso modelo (unidades, seções e lições apontam para os mesmos assuntos, então as questões já valem). Entra **inativo** e `aguardando_edital`; o admin cadastra o edital e ativa quando quiser vender.
- **Troca de concurso no aparelho:** o app manda a fila offline antes de trocar (as respostas valem para o concurso de agora) e descarta o pacote offline e os caches. Com respostas ainda pendentes, a troca é recusada.
- **App nativo:** não vende, nem cita preço ou onde comprar (D20). Mostra só os concursos já liberados; concurso sem acesso aparece como "ainda não está ativo".
- **Liga:** a entrada na semana vale para o concurso ativo na hora do 1º XP; trocar de concurso no meio da semana mantém o grupo daquela semana (a unicidade é por aluno e semana).
- **Termos de uso:** passam a falar em acesso por concurso, com os dois preços (no site), e a validade vira "até a homologação do concurso contratado ou 24 meses". `VERSAO_TERMOS_ATUAL` → 2026-10-27. **O texto precisa de revisão jurídica do dono**; quem já pagou Palmital não perde direito nenhum.

## D22. Landing page de venda na raiz do domínio (28/10/2026, pedido do dono)
- **O quê:** `https://www.fuseaprova.com.br/` passa a ser a página de venda (`apps/web/public/lp/`). O app segue nas demais rotas (`/cadastro`, `/entrar`, `/aprender`...), e a tela de Boas-vindas continua existindo dentro do SPA.
- **Como:** o nginx interno responde `location = /` com `/lp/index.html` e serve `/lp/*` com cache de 1 h. O Vite copia `public/lp` para o `dist`, então a imagem web não mudou.
- **Service worker:** `lp/**` fica fora do precache, e `/` está no `navigateFallbackDenylist` com `directoryIndex: null`. Sem isso, quem já tinha o PWA instalado receberia o `index.html` do app em `/` e nunca veria a landing. A PWA abre em `/aprender` (`start_url`), então nada muda para o aluno.
- **CSP:** a página não tem CSS, JS nem `style=""` inline (a CSP é `script-src 'self'; style-src 'self'`). Estilos ficam em `landing.css` e o comportamento em `landing.js`. Conferido com a mesma CSP de produção, sem nenhuma violação, em 1920, 1536, 1366, 1280, 768 e 414 px.
- **Preço exibido:** lançamento R$ 197 (de R$ 397). Precisa bater com `PRICE_CENTS` do `.env` da VPS: em 28/10/2026, com aprovação do dono, passou para `19700` (backup `.env.bak-preco-*` na VPS). Como `PRICE_ADICIONAL_CENTS` também é 19700, todo concurso sai por R$ 197 enquanto durar o lançamento. Para voltar a R$ 397, basta `PRICE_CENTS=39700` e `docker compose up -d --no-deps api worker`.

## D23. Preços pelo painel e cupons de desconto (28/10/2026, pedido do dono)
- **Pedido do dono:** mudar os preços pelo superadmin, por formulário, quando quiser, dar descontos e o Asaas acompanhar sozinho.
- **Asaas:** não tem cadastro de preço. Cada Pix é criado pela API com o `value` calculado no servidor, então mudar o preço no painel já muda o próximo Pix. O que precisa de cuidado são os **Pix pendentes com o valor antigo**: ao salvar um preço ou alterar um cupom, `sincronizarPixPendentes` cancela no Asaas (`DELETE /payments/{id}`) cada Pix pendente cujo valor deixou de ser o certo e o marca `vencido` com `cancelado_em`. O aluno gera outro, já com o valor novo, ao abrir o pagamento. Se o Asaas recusar o cancelamento, o pedido continua pendente (o Pix antigo ainda pode ser pago e precisa ser reconhecido pelo webhook). Não usamos `PUT /payments/{id}` para trocar o valor porque a documentação não garante que o QR Code acompanha (conferido em 28/10/2026).
- **Preços:** `configuracoes` chave `precos` (`precoCentavos`, `precoAdicionalCentavos`, `precoDeCentavos` = preço riscado). Sem nada salvo, valem `PRICE_CENTS`/`PRICE_ADICIONAL_CENTS` do `.env` e não há preço riscado. Salvar exige motivo e reconfirmação (senha ou código do 2FA) e fica na auditoria (`precos.salvar`). Limites: de R$ 5,00 a R$ 5.000,00; o preço "de" precisa ser maior que o do 1º concurso.
- **Cupons:** tabela `cupons` (código único em maiúsculas, `percentual` de 1 a 90% ou `fixo` em centavos, validade opcional até 23:59 de Brasília, limite de usos opcional, concurso opcional, ativo). O desconto vale sobre o preço do concurso (cheio ou adicional). **O Pix nunca fica abaixo de R$ 5,00 nem de graça** (`aplicarCupom`), porque acesso gratuito não existe. ~~Uso = pagamento confirmado com o cupom; Pix pendente não conta para o limite.~~ **Mudou em 28/10/2026 (auditoria do painel, C8/S-12):** o limite de usos conta como **reserva** os pagamentos confirmados **e os Pix pendentes que ainda não expiraram**. Motivo: com "só o pago conta", um cupom de limite 1 terminou com 2 e 3 pagamentos (R1-10, R3-07), e para quem configura "limite de usos" significa um teto rígido. Quando a reserva chega ao limite, `POST /pagamento/pix` e `POST /pagamento/cupom` recusam com "Este cupom já atingiu o limite de usos…" (400, `campos.cupom`); o mesmo aluno pode refazer o próprio Pix sem gastar outro uso; numa corrida, o Pix gerado por último é cancelado no Asaas e recusado. O pagamento já feito é sempre honrado (o webhook não olha o cupom). Criar e editar cupom passou a pedir reconfirmação (senha ou código do 2FA), como o preço. `pedidos.cupom_id` e `valor_original_centavos` guardam o cupom e o preço antes dele.
- **Aluno:** "Tem um cupom de desconto?" no pagamento. O app confere em `POST /pagamento/cupom` antes de trocar o Pix (cupom inválido não derruba o Pix que está na tela) e depois gera o Pix com `cupom`. Tirar o cupom gera de novo o Pix sem desconto; o Pix substituído sai do Asaas.
- **Onde o preço aparece:** a config pública (`/api/config/publica`) traz os três valores. A landing atualiza o preço e o preço riscado por ela (o HTML guarda o valor de lançamento, caso a API não responda), o pagamento mostra o preço riscado e os termos de uso mostram os preços vigentes. **O texto dos termos mudou ("hoje custa…", "vale o valor da tela de pagamento, com o cupom") e precisa da revisão jurídica do dono.**
- **Aprovação manual:** registra o preço vigente do 1º concurso (antes, `PRICE_CENTS`).

## D24. Papéis por capacidade, três logins e o painel único (28/10/2026, pedido do dono; auditoria `docs/pie/super`)
- **Pedido do dono (RQ1 a RQ4):** o superadmin é o dono e administra tudo, mas **não entra no app de estudo**; a gestão de conteúdo deixa de ser um painel à parte e vira uma seção do `/super`; o papel `admin` continua, restrito ao conteúdo; cada papel tem a sua página de login; o pagamento tem "Estornar" e "Liberar acesso" manual. Substitui as partes da D13 que diziam "o superadmin tem tudo o que o admin tem (`ehAdmin`)", "liberar ou revogar acesso pelas rotas do admin" e o link para o `/admin`.
- **Capacidades (`@fuse/shared`, no lugar do `ehAdmin`):** `podeEstudar` = só `aluno`; `podeGerirConteudo` = `admin` e `superadmin`; `podeGerirNegocio` = só `superadmin`.
- **Guardas da API:** `acesso` (só aluno, com pagamento; a equipe recebe 403, nunca 402 nem 200), `aluno` (nova: pagamento, cupom, `/me/concursos`, exportar e excluir a conta), `login`, `conteudo` (a antiga `admin`: admin, ou superadmin com 2FA nesta sessão) e `superadmin`. A manutenção e os arquivos deixam de liberar pela equipe. Contas da equipe com `acesso=true` antigo ficam inertes (sem migração de dados, C7); a CLI não liga mais `acesso`; trocar o papel recalcula o acesso pelos pedidos pagos (rebaixado a aluno sem pedido fica sem acesso).
- **Negócio fora do `/admin`:** saíram do `/admin` o painel de receita, pedidos, reembolso, usuários, liberar e revogar, sessões e auditoria. O `PainelResposta` do admin só tem conteúdo. Liberar e revogar ficam no `/super`, **por concurso** (`POST /super/usuarios/:id/concursos/:concursoId/liberar|revogar`).
- **Três logins:** `POST /auth/login` (`/entrar`, aluno, com "Criar conta"), `POST /auth/login/conteudo` (`/admin/entrar`, admin) e `POST /auth/login/super` (`/super/entrar`, superadmin, segue para o 2FA). Conta de outro papel recebe a mesma resposta de credenciais inválidas e não abre sessão. Os três dividem um limite de tentativas por IP e por e-mail (persistente, D25). A recuperação é única e devolve a `area` da conta, e a tela leva ao login certo; o convite tem página própria (`/convite/:token`). Sair volta ao login do papel; 401 leva ao login do papel e o 2FA vencido a `/super/2fa`, sempre com `voltar`. O app nativo (Capacitor) só tem o login de aluno.
- **Painel único:** a gestão de conteúdo roda em `/super/conteudo/*`, no layout do `/super`. A sidebar é filtrada pelo papel: o superadmin vê tudo, com o grupo "Conteúdo"; o admin vê só o Conteúdo. `/admin/*` redireciona para `/super/conteudo/*`. Saiu "Ver o app como aluno". Os chunks do painel saíram do precache da PWA do aluno.
- **RQ4, por pedido (`/super/pagamentos/:id`):**
  - **Liberar acesso**, para o pedido pago sem o concurso dele liberado (webhook perdido ou falha na liberação): libera o concurso **do pedido**, idempotente.
  - **Aprovar pagamento manual**, para o pedido pendente ou vencido: consulta o Asaas primeiro (se já foi pago lá, só reconhece); senão marca **este** pedido como pago (manual), com o valor e o concurso dele, e recebe em dinheiro ou cancela a cobrança no Asaas. A opção "não mexer" saiu; nenhum pedido novo é criado.
  - **Estornar**, um botão só, para o pedido pago: no Asaas, pede o reembolso uma única vez (trava antes da chamada; o 2º clique responde 409) e o concurso cai quando o webhook confirmar; no manual, desfaz a aprovação e revoga já o concurso do pedido. Depois de 7 dias, só com "fora do prazo".
  - As três valem só para conta de aluno e nunca para a própria conta, pedem motivo e reconfirmação e vão para a auditoria. A conciliação passa a conferir também se o concurso do pedido pago está liberado.
- **Proteções:** o último superadmin não se exclui (`DELETE /me` é só do aluno) nem é rebaixado ou bloqueado, sob trava transacional.
- **Pendente do dono:** 2FA também para o admin (P-09).

## D25. Operação do painel: sistema honesto, alertas e limites persistentes (28/10/2026, Lote 2 da auditoria `docs/pie/super`)
- **Migração `0007_operacao_alertas_indices` (só aditiva):** `erros_api` (5xx sem dados pessoais, 30 dias), `estado_sistema` (sinal de vida do worker e alertas já enviados), `limites_contagem` (rate limit persistente), `comunicacoes.status = 'pausada'` com motivo e chave de idempotência, tentativas nos envios, índices do painel e a extensão `pg_trgm` (contrib, confiável no Postgres 16; o PGlite carrega a mesma extensão).
- **/super/sistema:** cada job tem nome em português e fica "atrasado" quando a última execução passou do intervalo da agenda mais uma folga (o próprio intervalo, entre 4 min e 2 h: backup diário = 26 h); o worker grava um sinal de vida por minuto e "parado" = sem sinal há 5 min; o backup lê a idade do `ULTIMO_BACKUP` (vermelho acima de 26 h) e a marca `arquivos=ok|falhou`; SMTP (`verify`, sem enviar) e Asaas (saldo) são testados de verdade, com cache de 5 min; push fica "configurado (não testado)"; mostra o disco livre de `ARQUIVOS_DIR` e os 5xx de 24 h; banco fora = 503 `banco_indisponivel`.
- **Alertas:** job `alertas` (a cada 15 min) manda um e-mail aos superadmins ativos com os problemas novos (job falho ou atrasado, backup velho ou sem arquivos, 10+ 5xx em 15 min, disco abaixo de 10%). O mesmo alerta não se repete antes de 6 h. O worker parado não alerta sobre si mesmo: isso aparece no painel.
- **Backup:** falha no `tar` dos arquivos = código 3 e job vermelho; o `deploy.sh` passa `BACKUP_ARQUIVOS_FALHA=aviso` e continua só avisando.
- **Segundo plano (S-15):** requisições automáticas da web (polling, atualização sem ação do dono) mandam `x-fuse-segundo-plano: 1` (`HEADER_SEGUNDO_PLANO` em `@fuse/shared/api`). A API atende, mas não renova a sessão: a ociosidade de 2 h do superadmin continua correndo.
- **Limites persistentes (S-16):** `servicos/limitador.ts` (`consumirLimite`, janela fixa no banco, reutilizável). As rotas `/super` com limite "por usuário" contam também por usuário somando as rotas: 120/min no geral e 20 a cada 15 min nas sensíveis. Códigos do 2FA e senhas/códigos de reconfirmação errados contam juntos: 10 em 15 min bloqueiam a conta até o fim da janela (429 `dois_fatores_bloqueado`), cada erro vira `2fa.falha` na auditoria e o bloqueio, `2fa.bloqueio` com e-mail ao dono da conta.
- **Reconfirmação nova:** cupom (criar e editar), comunicação em massa (e motivo obrigatório), exportação LGPD de terceiros (agora `POST`, com motivo), trocar o e-mail ou forçar a senha de conta da equipe e bloquear superadmin. Trocar o e-mail de qualquer conta avisa o endereço antigo; na equipe, também derruba as sessões e os links de senha.
- **Comunicação:** chave de idempotência por envio da tela; idêntica nos últimos 10 min = 409; limite diário sob trava transacional; falha temporária do SMTP volta para a fila com espera de 1, 2, 4 min (3 tentativas); 3 falhas seguidas pausam a comunicação (`POST /super/comunicacoes/:id/retomar` para voltar); o job fica `ok=false`.
- **CSV:** até 100 mil linhas; acima disso, o aviso explícito vai na última linha e no campo `aviso`. Números negativos continuam números; fórmulas depois de espaço e com sinais de largura total são neutralizadas.
- **LGPD:** a anonimização tira nome, e-mail, celular, CPF e destinatário da auditoria da conta e dos pedidos dela e apaga o Pix (copia-e-cola e QR) dos pedidos; a busca por CPF só aceita os 11 dígitos.


## D26. Parte legal: identificação da empresa, LGPD e Marco Civil (28/10/2026, pedido do dono)
- **Pedido:** completar a parte legal para começar a vender, com os dados da empresa enviados pelo dono (contrato social e cartão CNPJ).
- **Empresa:** os dados públicos ficam em `EMPRESA`, no `@fuse/shared`: FUSE AGENCIA LTDA, CNPJ 42.761.086/0001-15, sede em Guarapuava/PR, encarregado Luiz Fernando Martins Oliveira. Eles aparecem:
  - nos termos e na política;
  - no rodapé da landing;
  - no rodapé dos e-mails (Decreto 7.962/2013, art. 2º; LGPD, arts. 9º e 41).
- **Documentos pessoais:** CPF, RG e os PDFs **não** entram no repositório nem no site.
- **Termos e política reescritos (versão `2026-10-28`):**
  - **Termos:** CDC, Decreto 7.962/2013 e Lei 9.610/1998. Cobrem capacidade (18 anos, ou de 16 a 18 com o responsável), licença, condutas proibidas, cupons, arrependimento de 7 dias, mudanças com aviso de 15 dias e foro do consumidor.
  - **Política:** controlador, encarregado, dados por categoria, base legal de cada finalidade, operadores, transferência internacional, prazos, segurança, direitos do art. 18 com prazo de 15 dias, cookies, adolescentes e incidentes.
- **E-mail de privacidade:** `VITE_PRIVACIDADE_EMAIL`. Sem ela, vale o e-mail do suporte.
- **Registro de acesso (Marco Civil, art. 15):**
  - tabela nova `registros_acesso` (migração `0008`), gravada em todo login, cadastro e redefinição de senha, com data, IP, **porta de origem** (cabeçalho `X-Real-Port`, que os dois nginx repassam) e navegador;
  - guardada por 6 meses, mesmo depois da exclusão da conta (obrigação legal);
  - entra na exportação LGPD do titular.
  
  Antes, o IP só existia na sessão, que é apagada ao expirar.
- **Prazos de guarda (P-10, decidido aqui):** o worker apaga no job das 03:00 (`limpezaLegal`):
  - registros de acesso com mais de 6 meses;
  - auditoria e eventos do webhook com mais de 5 anos.
  
  Os pedidos não são apagados (registro fiscal, sem dados pessoais depois da exclusão).
- **Documentos internos:** `docs/lgpd/REGISTRO_DAS_OPERACOES.md` (art. 37) e `docs/lgpd/PLANO_RESPOSTA_INCIDENTES.md` (art. 48; Resolução CD/ANPD nº 15/2024).

## D27. Sem nome de banca nem de prefeitura nas telas, no site e nas lojas (29/10/2026, pedido do dono)
- **Motivo:** em 29/10/2026 a Play Store recusou o app pela política de declarações enganosas. A descrição citava a banca e as prefeituras, o que conta como "informação governamental", e não trazia link para as fontes oficiais.
- **Regra:** nenhum texto fixo do app, da landing, dos termos, da política, do manifesto da PWA ou das imagens das lojas cita a FAU-Unicentro, outra banca ou uma prefeitura pelo nome. O posicionamento passa a ser "app de estudos para concursos, com questões de provas anteriores".
- **Aviso padrão (`RODAPE_LEGAL`):** "Fuse Aprova é um produto privado e independente. Não representa nenhuma entidade governamental, órgão público ou banca organizadora." Aparece nos termos (seção 11), em Sobre o concurso, na landing (rodapé e dúvidas) e na ficha das lojas.
- **Chip de origem:** "Prova anterior · {ano}" para questão real e "Questão Fuse Aprova" para autoral, sem a banca e sem o órgão. A prova de origem completa continua no banco e no painel.
- **Sigla do concurso:** "{3 letras do município} · {UF}" (antes, "PAL · FAU"). A tela Sobre o concurso não mostra mais a banca.
- **O que continua com nome:** os dados do concurso que o aluno escolheu e pagou (nome, órgão, links oficiais e disciplinas como Lei Orgânica do município) vêm do banco. Eles ficam acompanhados dos links oficiais e do aviso, como pede a política do Google. O painel interno e o coletor também continuam citando a FAU.
- **Termos:** a redação mudou só para tirar os nomes, sem alterar direitos nem preço. Por isso a versão continua `2026-10-28`, sem novo aceite.
- **Dados de demonstração (`dev:mock`):** usam nomes fictícios ("Cidade Exemplo", "Vila Modelo"). As capturas das lojas e da landing foram geradas de novo a partir deles.

## D28. Ensino antes de responder, correção revisável, anotações e correção instantânea (31/10/2026, pedido do dono)
- **Motivo:** nos testes do app, quem não lembra do assunto só via o enunciado e as alternativas. A folha passava para a próxima questão sem dar tempo de rever a explicação, o "Verificar" demorava no celular e o REVISAR ERROS não abria.
- **"Entenda o tema" (grátis):** cada questão tem uma mini-aula (`questoes.aula`, JSON com título, texto, 2 a 4 exemplos fora da questão, macete e pegadinha) que ensina o assunto **sem entregar a resposta**. Ela aparece antes de responder (botão logo abaixo do enunciado) e depois, na aba "Entenda o tema" da folha. Sem aula própria, a API monta uma com a dica do assunto (`aulaDaQuestao`). Por não conter a resposta, a aula vai junto com a questão; a regra de ouro continua valendo para gabarito, explicação e pista.
- **Pista paga retirada da tela:** o botão "Ver dica · 5 gemas" saiu, porque a pista curta às vezes quase entregava a resposta e o ensino agora é grátis. A rota `POST /sessoes/:id/dica` continua funcionando para as versões antigas do app. As gemas seguem servindo para o protetor de ofensiva.
- **Folha de feedback:** abre com a explicação à vista (a escolha de recolher fica lembrada), tem botão de tela cheia e abas Resposta, Entenda o tema e Anotar. O botão de continuar só avança quando o aluno toca. Nos primeiros 700 ms ele ignora o toque (`TRAVA_CONTINUAR_MS`, com `aria-disabled`), porque o VERIFICAR fica no mesmo lugar e um toque duplo pulava a correção. Isso substitui o "recolhida por padrão" da D16.
- **Anotações (`anotacoes`):** uma por aluno, concurso ativo e questão (chave primária nos três), até 2000 caracteres e no máximo 5000 por aluno e concurso. Só dá para anotar questão que o aluno já respondeu (existe tentativa), por isso o detalhe pode mostrar o gabarito e a explicação. Toda consulta filtra pelo `usuario_id` da sessão e pelo `concurso_id` ativo: outro aluno nunca vê nem apaga a anotação de ninguém, e trocar de concurso mostra as anotações do outro concurso. Ficam na tela "Minhas anotações" (`/anotacoes`, pelo Perfil e pelo Revisar), organizadas por disciplina e assunto, com busca. Entram na exportação da LGPD e são apagadas na exclusão da conta. Offline, a aba avisa que precisa de conexão.
- **Correção instantânea:** ao iniciar a sessão, a API manda o gabarito de cada questão cifrado com uma chave da sessão (`correcaoLocal`, o mesmo esquema do pacote offline, D7). O app corrige na hora e envia a resposta à API em seguida, com até 3 novas tentativas se a rede falhar (mesmo `id_cliente`, idempotente). A conclusão só acontece depois de todas as respostas chegarem. A API continua sendo a fonte da verdade de XP, vidas e revisão: se ela discordar da correção local, a tela troca pelo resultado dela. A demora vinha da rede do celular até a VPS; a API responde em 30 a 120 ms. Como no pacote offline, a cifra não impede um aluno determinado de ler o gabarito antes de responder; o efeito fica só no XP dele.
- **Revisar:** sem nada vencido, a tela mostra quando os erros voltam ("3 questões voltam amanhã") e oferece PRATICAR AGORA (`antecipar: true`), com os próximos a vencer. Acertar antes do prazo não avança a etapa (`revisaoAposAcerto`), então o espaçamento não se perde. O REVISAR ERROS do fim da lição não abria porque as rotas `/licao/:id` e `/revisar/praticar` têm a mesma árvore e o React reaproveitava a tela parada no fim; agora ela remonta pela URL.
- **App nativo (Capacitor):** as telas estão embutidas no AAB. O que muda na API vale na hora, mas a folha nova, o "Entenda o tema" e as anotações só chegam ao celular com uma nova versão na Play Store.

## D29. Central de desempenho e treino inteligente (01/11/2026, pedido do dono)
- **Motivo:** o aluno precisa ver no que está bem e no que precisa melhorar, e ter sempre um próximo passo. Quem termina a trilha e a revisão não pode ficar sem o que estudar até a prova.
- **Temas e classes (`desempenho.ts`):** cada assunto da trilha do concurso ativo é um tema. O domínio vem das últimas 30 tentativas (PRD 6.6). Classes: **forte** (≥ 80%), **regular** (60 a 79%), **fraco** (< 60%), **pouco praticado** (menos de 5 tentativas) e **não visto**.
- **Página "Meu desempenho" (`/desempenho`):** resumo, domínio por disciplina e os temas separados em "Para aprimorar", "Mais ou menos", "Você está bem" e "Pouco praticados". Cada tema tem REFORÇAR, que abre 10 questões do assunto com a dica do tema antes; a mini-aula de cada questão (D28) segue disponível. Acesso pela trilha (Início), pelo Perfil e pelo Revisar.
- **Treino inteligente (`POST /reforco/iniciar` sem assunto):** 10 questões que nunca acabam: até 3 erros vencidos da revisão, os 2 temas mais fracos (2 questões cada), 2 temas pouco praticados ou não vistos, e a manutenção dos 2 temas fortes ou regulares vistos há mais tempo (7 dias ou mais), para não esquecer o que já sabe. A sobra vai de novo para fracos e regulares; com tudo forte, mantém primeiro os vistos há mais tempo. Dentro de cada tema, a questão nunca respondida vem antes, depois a vista há mais tempo.
- **Próximo passo:** revisão vencida primeiro; senão a trilha, enquanto houver lição; com tudo em dia, o treino inteligente.
- **Sessão `reforco`:** novo valor do enum `tipo_sessao_estudo` (migração 0010). Vale XP só pelos acertos, como a revisão: sem bônus de lição, sem gemas e sem mexer no progresso da trilha nem nas vidas. Os erros entram na fila de revisão e as questões contam para a ofensiva como as da revisão. Precisa de conexão (não entra no pacote offline).
- **App nativo:** as telas são as mesmas da web e chegam ao celular no próximo build da loja.

## D30. Lembretes personalizados com tela certa, notificações locais no app e agenda (01/11/2026, pedido do dono)
- **Decisão do dono:** nada de Firebase/FCM nem push remoto no app nativo. No Android e no iOS, só **notificações locais** agendadas no aparelho (`@capacitor/local-notifications`). No site (PWA), continua o Web Push com VAPID.
- **Plano no servidor (fonte da verdade):** `GET /me/lembretes` (guarda `acesso`) devolve `{ ativo, itens: [{ tipo, quando, titulo, corpo, rota }], geradoEm }` para os próximos 7 dias (hoje incluído). Entradas: `lembrete_hora` e `notificacoes` (opt-in), meta diária, ofensiva, revisões vencidas e as que vencem em cada dia (`revisoes`), temas fracos (`montarDesempenho`, D29) e a data da prova do concurso ativo. A regra pura fica em `packages/shared/src/lembretes.ts` (`planejarLembretes`, `escolherLembrete`), com 100% de cobertura.
- **Prioridade do texto de cada dia:** prova em até 3 dias (treino inteligente) → erros vencidos hoje ("3 erros esperando revisão") ou revisões que voltam naquele dia → prova em até 30 dias (simulado no sábado; treino dia sim, dia não) → tema fraco em rodízio ("Reforce Crase: seu ponto mais fraco") → domingo: resumo da semana (/desempenho) → trilha ou, com a trilha concluída, treino inteligente.
- **Limites:** no máximo 1 lembrete por dia, no horário do aluno (São Paulo); hoje fica de fora com a meta cumprida; mais 1 aviso de "ofensiva em risco" às 21:00, só hoje, só com ofensiva ≥ 2, só se ele ainda não estudou e se o aviso ficar pelo menos 1 h depois do lembrete (máximo 2 por dia). No dia da prova, nenhum lembrete.
- **Toda notificação abre uma tela:** a rota é obrigatória e só pode ser uma da lista fechada `ROTAS_NOTIFICACAO` (`/aprender`, `/revisar`, `/revisar/praticar`, `/reforco/praticar`, `/reforco/praticar?assunto=<uuid>`, `/desempenho`, `/anotacoes`, `/simulado`). O Zod da resposta recusa outra rota; o app e o worker passam a rota por `normalizarRotaNotificacao` (inválida vira `/aprender`). `ROTA_DO_TIPO` mapeia cada tipo para a sua tela e um teste percorre todos os tipos.
- **App nativo:** ao abrir, ao voltar ao app (`resume`), quando o `/me` muda (horário, opt-in, meta, ofensiva, revisões; concluir uma sessão atualiza o `/me`) e quando a permissão é concedida, o app busca o plano, cancela os lembretes pendentes e agenda os novos com `extra.rota`. Sem conexão, mantém os já agendados; com 401/402/403 ou opt-out, cancela. O toque (`localNotificationActionPerformed`, registrado na montagem; o plugin guarda o toque que abriu o app fechado) navega para `extra.rota` e reaplica a rota depois do login/redirecionamento inicial.
- **Por que o agendamento não funcionava no app:** (1) o canal Android `lembrete-diario` só era criado ao ligar o lembrete em Configurações naquele aparelho; como `notificacoes` nasce `true` e o horário costuma vir do onboarding na web, o app agendava num canal inexistente e o Android descartava a notificação sem aviso; (2) o plugin 8.3 agenda com alarme exato por padrão e, sem a permissão (removida do manifesto por causa da Play Store), abria a tela do sistema "Alarmes e lembretes" a cada abertura; agora todo item vai com `isExactNotification: false` e `allowWhileIdle`; (3) `schedule()` sem permissão fazia o Android 13+ pedir a permissão sozinho, sem explicação; agora o app só agenda com a permissão concedida, e o pedido sai de um toque do aluno (onboarding ou Configurações, com o texto antes; em Configurações aparece "Permitir" quando a conta tem lembrete ligado mas o aparelho ainda não deu a permissão); (4) só reagendava quando o perfil mudava, não ao voltar ao app; (5) o listener do toque era registrado de novo a cada troca de tela.
- **Web Push:** o worker usa o mesmo `escolherLembrete` (erros vencidos, tema mais fraco calculado das últimas 30 tentativas, prova, ofensiva) e todo push leva `url` com uma rota da lista; o service worker (`public/sw-push.js`) já abre essa URL. Continua 1 push por dia.
- **Agenda:** não existia integração. Agora Configurações tem "Adicionar à minha agenda" (arquivo `.ics` com o estudo diário no horário do lembrete, até a véspera da prova, e o dia da prova com alarme na véspera; `packages/shared/src/agenda.ts`) e "Google Agenda" (link de modelo do Google). No site, o `.ics` é baixado; no app, gravado no cache e aberto pelo compartilhamento do sistema (`@capacitor/filesystem` + `@capacitor/share`). Sem permissão de calendário e sem plugin novo. Limitação: no iPhone, a folha de compartilhamento nem sempre mostra o Calendário; o aluno usa "Salvar em Arquivos" e toca no arquivo, ou o botão do Google Agenda. Abrir o `.ics` direto no Calendário exigiria um plugin de abrir arquivos (ex.: `@capacitor-community/file-opener`), que não foi adicionado por não ser indispensável.
- **Lojas:** permissões mínimas (sem alarme exato, sem calendário, sem Firebase, sem identificador de publicidade); pedido de permissão no momento certo com explicação; desligar em Configurações cancela na hora; política de privacidade explica as notificações locais. iOS: `PrivacyInfo.xcprivacy` no alvo App (sem rastreamento; Required Reason APIs de data de arquivo e UserDefaults). Lista de verificação das duas lojas em `docs/APP-MOBILE.md`.
- **Versões antigas do app:** continuam com o lembrete antigo até atualizar pela loja; o toque nos lembretes antigos (`extra.url`) também é aceito pela nova versão.

## D31. Link do app no Google Play na landing (02/11/2026, pedido do dono)
- **Onde:** selo oficial do Google Play ao lado do botão principal do hero (dentro da primeira tela em 1366, 1920, 768 e 390 px), seção própria `#app`, "Baixar o app" no menu (só no computador), chamada final e dúvida "Tem aplicativo?". "Testar uma questão" no hero virou link de texto.
- **Por que a landing explica os 3 passos:** o app não tem cadastro nem pagamento (D20), só entra com conta que já existe. Sem esse aviso, quem baixa primeiro cai em "Seu acesso ainda não está ativo". A ordem mostrada é: criar a conta no site, pagar o Pix, baixar e entrar.
- **Selo:** arquivo oficial do Google em `public/lp/assets/img/google-play.png`, servido pelo próprio site (sem CDN), sem recolorir nem distorcer.
- **iPhone:** o app ainda não está na App Store; a página orienta a estudar pelo navegador. Quando sair, somar o selo da App Store nos mesmos pontos e tirar essa nota.

## D32. Teste grátis de 3 dias e Pix só no toque (02/11/2026, pedido do dono; teste retirado em D35)
- **Motivo:** alunos faziam o cadastro e não pagavam o Pix, por não conhecer o app. Substitui a regra "sem acesso gratuito" do CLAUDE.md e do PRD; o teste é a única exceção.
- **Regra:** toda conta nova tem 72 horas de teste a partir do cadastro, com todo o conteúdo do concurso ativo. O CPF é único, então é um teste por pessoa. Ao vencer, a API responde 402 sem nenhum job: o prazo é conferido a cada requisição.
- **`usuarios.acesso` continua sendo "pagou ou foi liberado à mão".** O teste fica em `usuarios.teste_ate` e a guarda usa `temAcessoAoEstudo` (`@fuse/shared`). Se o teste ligasse `acesso`, o Pix seria recusado com "já está liberado", os relatórios contariam quem não pagou e `guardarCargoNoConcurso` gravaria um acesso pago permanente em `usuarios_concursos`.
- **Sem novo AAB:** o `/me` e a sessão devolvem o `acesso` calculado, que é o campo que o app publicado já lê. `acessoPago` e `testeAte` são campos novos, que o app antigo ignora. O app não distingue teste de pagamento: funciona no teste e cai na tela neutra `/acesso` depois.
- **Google Play:** o app não pode levar a um pagamento fora da loja, então nada nele cita o Pix ou o site. A mensagem do 402 ficou neutra, porque o app também a recebe. `AvisosConta` carrega por `lazy` só fora do build `app`. A cobrança chega pelo site e pelo e-mail.
- **Pix só no toque:** abrir `/pagamento` não cria cobrança no Asaas, em nenhum caso (teste, teste vencido ou concurso adicional). O botão "GERAR PIX" reaproveita o Pix pendente, como antes.
- **Convite do app:** o banner do Google Play aparece só no site, no Android, para quem pagou, até ser fechado. Durante o teste, o site não oferece o app. A landing continua com o selo (D31), porque é uma página pública, anterior ao cadastro.
- **E-mails:** job `avisar-teste`, das 8h às 21h de São Paulo: um aviso nas últimas 24 horas e outro depois do fim, com o link de `/pagamento`. Cada um sai uma vez; falha de envio fica para a rodada seguinte. Sem aviso depois de 7 dias do fim.
- **Cadastros antigos sem pagamento:** decisão do agente, seguindo a recomendação aceita pelo dono ao pedir a implementação. A migração `0011_teste_gratis` marca `teste_pendente`, e os 3 dias contam da próxima visita (login ou sessão aberta; requisição automática não conta). Fica de fora quem tem pedido pago ou estornado, para o teste não reabrir um acesso devolvido. Nenhum e-mail em massa sai sozinho: o aviso a esse grupo fica para o dono, pelo segmento "sem pagamento" da comunicação do `/super`.
- **Depois de pagar no teste:** a tela volta para a trilha, sem repetir o onboarding. Quem já estudou no teste paga o concurso ativo, sem a escolha de concurso da primeira compra; os outros ficam em Meus concursos.
- **Termos de uso:** a seção 5 mudou (versão `2026-11-02`) e **precisa da revisão jurídica do dono**.
- **Limites conhecidos:** o app publicado não mostra a contagem do teste nem explica o fim do teste, e o texto de `/acesso` só muda com novo AAB. O `/super` mostra quem está em teste como "Sem acesso", porque lê o pagamento. O reaproveitamento do CPF ao excluir a conta foi fechado na D33.

## D33. Validade do acesso pago e travas do teste grátis (02/11/2026, pedido do dono; travas retiradas em D35)
- **Motivo:** a revisão de segurança pedida pelo dono achou que o acesso pago nunca terminava: os termos prometem "até a homologação ou 24 meses", mas nenhum campo ou rotina aplicava isso. O teste grátis também podia ser repetido.
- **Validade do acesso:** vale a regra dos termos (seção 6), que já foi aceita pelos alunos: até o fim do dia da homologação (São Paulo) ou 24 meses desde a liberação, o que vier primeiro. A regra pura é `fimDoAcesso` (`@fuse/shared`).
- **Como é aplicada:** `encerrarAcessosVencidos` confere os concursos liberados no carregamento da sessão e no login, sem job, como o prazo do teste. O vencido passa por `revogarConcurso`, a mesma função do estorno, e a conta e o progresso continuam guardados.
- **Homologação:** `concursos.homologado_em`, preenchida na edição do concurso. **Só o superadmin** altera, porque encerra o acesso de todos os alunos. A data também muda o status para `homologado` e tira o concurso de venda; concurso inativo não gera Pix. Marcar `homologado` sem data é recusado. Revogações já feitas não voltam sozinhas se a data for apagada: use a liberação manual em `/super`.
- **Renovação:** quem compra de novo depois de uma revogação conta os 24 meses do zero. O desconto continua sendo o da D21.
- **Concurso de entrada:** o cadastro prende a conta ao concurso ativo mais antigo; cada pedido libera só `pedidos.concurso_id`; trocar para outro concurso exige linha liberada. A lição é aberta pela trilha do concurso ativo, então um ID de outro concurso é recusado. O acervo de questões da FAU é um só (PRD 2.5), então a mesma questão pode servir a quem estuda para outra prefeitura; o que muda por concurso é a trilha, o simulado e a legislação local.
- **Teste uma vez por pessoa:** `testes_usados` guarda o HMAC do CPF e do e-mail canônico (`emailCanonico`: sem "+etiqueta" e sem os pontos do Gmail). A linha nasce no cadastro e na exclusão da conta, e sobrevive à exclusão por 24 meses (limpeza em `limpezaLegal`). Só o HMAC com `SESSION_SECRET` é guardado, porque o CPF tem poucas combinações e um hash simples seria reversível.
- **Outras travas:** cookie `fuse_teste_usado` (400 dias) e no máximo 5 testes por IP em 24 horas. Quem cai numa trava cria a conta normalmente, sem teste, e vê um aviso no cadastro: o limite por IP é generoso porque várias pessoas de uma cidade pequena saem pelo mesmo IP da operadora.
- **Compra gasta o teste:** `liberarConcurso` zera `teste_ate` e `teste_pendente`. Antes, quem pagava e estornava recuperava o restante do teste, e o cadastro antigo ganhava 3 dias novos.
- **Pacote offline:** no teste, expira junto com o teste. Depois de vencido, o conteúdo do pacote já baixado no aparelho não é apagado à força, mas nada mais sincroniza.
- **Limite conhecido:** sem provedor de verificação de identidade, CPF válido inventado com e-mail novo, em navegador limpo e IP diferente, ainda consegue um teste. Custa recomeçar a trilha do zero a cada vez. A trava mais forte seria confirmar o e-mail antes do teste, que acrescenta atrito ao cadastro; fica como decisão do dono.
- **Termos e privacidade:** seção 5 dos termos, prazos de guarda e cookies mudaram no mesmo dia da versão `2026-11-02`, então a versão não mudou. **Precisam da revisão jurídica do dono**. A tela de pagamento ainda diz "Até o dia da prova", menos do que os termos garantem: vale o prazo maior.

## D34. Apostilas em PDF por R$ 47 (03/11/2026, pedido do dono)
- **Motivo:** campanha do dono. Muita gente não assina o app logo de cara, mesmo com os 3 dias grátis, e as 4 apostilas (10.587 questões publicadas, com mini-aula e resposta comentada) aproximam a pessoa do conteúdo por um preço baixo.
- **Produto:** `pedidos.produto` (`concurso` ou `apostilas`). O pedido das apostilas não tem concurso, custa `PRECO_APOSTILAS_CENTAVOS` (R$ 47), é Pix via Asaas, pagamento único, sem cupom nem desconto. O webhook, a conciliação, a aprovação manual e o estorno são os mesmos do preparatório: a cobrança usa o mesmo `externalReference` (`fuseaprova:usuario:<id>`), então não há nada a configurar no painel do Asaas.
- **O que a compra libera:** só o download (`comprado` = pedido de apostilas pago). Não libera o app, não gasta nem zera o teste grátis, não conta como concurso pago para o preço de adicional (D21) e não entra no status do pagamento do concurso. O estorno fecha o download e não mexe em concurso nem derruba sessões. As métricas do preparatório (conversão, retenção, reembolso) contam só pedidos de concurso; a receita do financeiro soma os dois.
- **Cadastro:** a página `/apostilas` usa a mesma conta do app (cadastro e login de sempre). Quem se cadastra por ela ganha o teste de 3 dias normalmente (D32/D33), o que leva a pessoa para dentro do app.
- **Arquivos:** os PDFs ficam em `ARQUIVOS_DIR/apostilas/volume-N.pdf` (na VPS, `/root/fuseaprova/arquivos/apostilas`), fora do repositório, e saem por `GET /api/apostilas/:volume/pdf`: sessão de aluno com a compra paga (401 sem sessão, 403 sem compra), em stream, com `Cache-Control: private, no-store`.
- **Controle de compartilhamento:** cada download fica em `apostilas_downloads` (aluno, volume, IP, data), entra na exportação LGPD e sai na exclusão da conta. Limite de 30 downloads por aluno em 24 horas. O e-mail de confirmação avisa que o uso é pessoal e que os downloads ficam registrados.
- **Superadmin:** a lista, o detalhe, a ficha e o CSV dos pagamentos mostram "Apostilas (PDF)" no lugar do concurso; o filtro `produto` separa os pedidos. Aprovar manualmente um pedido de apostilas só o marca como pago; "Liberar acesso" é recusado, porque não há concurso.

## D35. Fim do teste grátis (05/11/2026, pedido do dono)
O dono retirou o teste de 3 dias, porque as pessoas estavam confundindo. O fluxo agora é direto: cadastrou, gera o Pix, paga e tem acesso.

- **Guarda:** `temAcessoAoEstudo` devolve só `usuarios.acesso`. Quem estava no meio do teste perde o acesso na hora, até pagar. O progresso fica guardado.
- **Cadastro:** a conta nasce sem `teste_ate` e vai para `/pagamento`. O Pix continua sendo gerado no toque em "GERAR PIX" (D32), para não criar cobrança no Asaas para quem só abriu a tela.
- **Retirados:** o início do teste na próxima visita (`teste_pendente`), as travas de CPF, e-mail, navegador e IP (`testeGratis.ts`), o job `avisar-teste` com os e-mails, a faixa "Teste grátis: faltam N dias" e os textos da landing, do cadastro e dos termos.
- **Mantidos no banco, sem efeito:** as colunas `teste_ate` e `teste_pendente` e a tabela `testes_usados`, que a limpeza legal apaga no prazo de 24 meses. O `/me` continua devolvendo `acessoPago` e `testeAte` (sempre null) para o app publicado.
- **Pacote offline:** volta a valer o prazo normal, porque só quem pagou o gera.

## D36. Estudar para mais de um cargo até o edital (05/11/2026, pedido do dono)
Quem ainda está em dúvida sobre o cargo pode estudar as matérias de outras áreas junto com as do seu cargo, até o edital sair. Tudo fica no servidor e no site, sem atualizar o app nativo: o app publicado só desenha a trilha que a API manda.

- **Banco:** `usuarios.areas_extras` (lista de `area_cargo`, vazia por padrão). O cargo principal continua sendo `cargo_id`/`area`.
- **Trilha:** `areasDaTrilha` (`@fuse/shared`) junta a área do cargo e as extras. As unidades específicas de cada área alternam uma seção de cada, e o conjunto segue intercalado com as comuns (3 : 5). As lições, o pacote offline e o desempenho já usavam a área de cada unidade, então funcionam sem mudança.
- **Escolha:** em Configurações, "Estudar também para", com as áreas que têm cargo no concurso. `PATCH /me` com `areasExtras` troca a lista inteira. A área do próprio cargo é ignorada.
- **Edital:** ~~com o edital publicado, as extras deixam de valer~~ **revisado pela D45:** as extras continuam valendo depois do edital, para o aluno não perder o acesso às 10 mil questões. O simulado segue o cargo do edital.
- **Trocar de concurso** limpa as extras, porque eram do concurso anterior.
- **Simulado:** continua por cargo, escolhido na tela do simulado.
- **App nativo:** o app publicado não mostra a escolha, mas mostra a trilha com as áreas escolhidas no site. Um próximo AAB já leva a escolha junto.

## D37. E-mail pelo Velomail (05/11/2026, pedido do dono)
Antes disto, o `.env` de produção não tinha SMTP. A API usava o transporte em memória, e nenhum e-mail saía: nem a recuperação de senha, nem a confirmação de pagamento, nem as apostilas liberadas.

- **Envio:** API HTTP do Velomail (`POST /api/emails/send`, header `x-api-key` com a chave `re_...` em `VELOMAIL_API_KEY`). Com a chave, a API e o worker usam o Velomail. Sem ela, usam o SMTP. Sem nenhum dos dois, usam a memória.
- **Remetente:** continua sendo o `SMTP_FROM`. O Velomail recusa `Nome <email>` em `from`, então o código manda o e-mail puro em `from` e o nome em `from_name`.
- **Templates:** os e-mails seguem montados no código (`layoutEmail`, `CORES_EMAIL`), com a identidade do Fuse Aprova, e o HTML vai pronto para o Velomail. Os templates da conta do Velomail não são usados, porque a conta é compartilhada com outros produtos do dono.
- **Rastreio:** `tracking_enabled: false`. Sem pixel e sem troca de links, o link de redefinir senha chega intacto.
- **Domínio:** fuseaprova.com.br verificado no Velomail, com MX e SPF em `uz-mail`, DKIM em `default._domainkey` e DMARC `p=none`. O site e o MX principal não mudaram.
- **Falhas no worker:** 400 é recusa daquela mensagem. Rede, 401/403, 429 e 5xx são temporárias e voltam para a fila, como o 4xx do SMTP.
- **Painel do sistema:** confere a chave com um POST vazio, que passa pela autenticação e para na validação. Assim o teste não envia e-mail.

## D38. Pix gerado sozinho ao abrir a tela (05/11/2026, pedido do dono)
Uma aluna se cadastrou, ficou 17 minutos na tela de pagamento e não tocou em "GERAR PIX", então nenhuma cobrança nasceu no Asaas. O dono tinha pedido "cadastrou, gera o QR Code".

- `/pagamento` e `/apostilas` criam o Pix sozinhos, uma vez por visita, assim que a tela sabe qual produto cobrar. Em `/pagamento`, isso acontece depois da escolha do concurso, quando há mais de um aberto. O botão continua para tentar de novo e para gerar um Pix novo depois que o anterior vence.
- Isso substitui o "Pix só no toque" da D32. Uma cobrança que ninguém paga vence sozinha (job `expirar-pix`), e a fila `umPorAluno` não deixa duplicar.

## D39. Teste de 24 h liberado pelo superadmin (05/11/2026, pedido do dono)
O cadastro continua sem teste (D35). O dono libera, aluno por aluno, um teste de 24 horas pelo botão na lista de usuários do superadmin.

- `POST /super/usuarios/:id/teste-24h` grava `usuarios.teste_ate` = agora + 24 h. Renovar conta do zero. A ação é auditada (`usuario.teste_liberar`).
- Não recebem o teste: quem já pagou, contas da equipe, contas bloqueadas e contas excluídas.
- `temAcessoAoEstudo` volta a aceitar `teste_ate` no futuro. O prazo é conferido a cada requisição, então o bloqueio volta sozinho. O pacote offline não dura mais do que o teste. Pagar zera o teste.
- A migração 0015 zera os prazos do teste de 3 dias antigo (D32) de quem não pagou. Sem ela, quem ganhou os 3 dias antes da D35 voltaria a estudar sem pagar.
- **Revogar:** `DELETE /super/usuarios/:id/teste-24h` encerra o teste na hora (auditado, `usuario.teste_revogar`). O botão fica verde ("Liberar teste 24 h") sem teste e vermelho ("Revogar teste") com o teste ativo, ao lado do selo "Teste ativo até ...".
- **Onde fica o botão:** na lista e na ficha do usuário, como "Liberar teste 24 h". Na ficha, o "Liberar" do concurso virou "Liberar sem pagamento (definitivo)", para o dono não confundir com o teste.
- No site, quem está no teste vê a faixa "Teste liberado até dd/mm às hh:mm" com "Garantir acesso", e a tela do Pix tem seta para voltar à trilha. O app nativo só lê `acesso` e funciona igual.

## D40. E-mails na identidade do app (05/11/2026, pedido do dono)
- **Layout único** (`packages/shared/src/email.ts`, `layoutEmail`): logo completa no topo, cartão branco sobre marfim com a borda 3D, faixa laranja, a Capi numa pose por assunto sobre turquesa suave, título em Baloo 2 petróleo, botão turquesa 3D (`#007C83` com base petróleo), recibo em cartão marfim, avisos em laranja suave, assinatura "Equipe Fuse Aprova" e o rodapé legal.
- **Imagens:** PNG (nem todo leitor de e-mail abre WebP) gerados das matrizes 4K por `apps/web/scripts/gerar-assets.mjs` em `apps/web/public/email/`, com nome fixo, porque e-mails já enviados continuam apontando para eles. As fontes vão junto (`/email/fontes`): Apple Mail e iOS usam; Gmail e Outlook caem em Nunito/Arial.
- **Servidas pelo próprio domínio** (`<APP_URL>/email/`, sem CDN). O nginx serve `/email/` sem o `Cross-Origin-Resource-Policy: same-origin` do resto do site, que bloquearia a imagem no webmail, e com cache de 1 semana. A PWA não as põe no cache offline.
- Todos os modelos recebem `appUrl`. Prévia local: `pnpm --filter @fuse/api exec tsx --conditions=@fuse/source scripts/previa-emails.ts <pasta>`.

## D41. Videoaulas dos temas dentro da questão (05/11/2026, pedido do dono)
- **O que é:** vídeo curto (menos de 1 minuto) que explica o tema da questão para quem já pagou. Não vende: sem gancho de venda, sem chamada, sem a Capi e só a logo pequena no canto. Os temas vêm do levantamento `docs/conteudo/videos-temas.md`, e os vídeos são feitos no projeto Remotion `marketing/stories-palmital` (composições `videoaulaN`; `scripts/render.py` gera o `-app.mp4` em 720×1280, CRF 26, ~4 MB).
- **Banco:** `questoes.videoaula` (texto, slug do arquivo). A migração 0016 cria a coluna e já liga as duas primeiras: `proparoxitonas` (39 questões do tema) e `aumento-e-desconto` (45: aumento e desconto percentual, mais aumentos e reduções sucessivos). Os IDs saem de `docs/conteudo/videos-temas.csv`.
- **Arquivos:** `ARQUIVOS_DIR/videoaulas/<slug>.mp4`, fora do repositório (na VPS, `/root/fuseaprova/arquivos/videoaulas`). Vídeo novo = subir o MP4 lá e preencher a coluna das questões do tema.
- **Rota:** `GET /api/videoaulas/:slug`, com a guarda das imagens dos enunciados (aluno com acesso ou equipe de conteúdo; 402 sem pagamento). Aceita `Range` (206 e 416), que o `<video>` usa para começar logo e para avançar ou voltar. Fica fora do cache do service worker, como todo `/api`.
- **Tela:** botão roxo "Assista à videoaula do tema", acima do "Entenda o tema", e o vídeo abre em tela inteira, com ✕ para voltar à questão. Some no modo offline. A questão leva `videoaula` no contrato (`QuestaoParaAluno`); o app publicado ignora o campo novo.
- **App nativo:** o cookie de sessão não vai num `<video>` de outra origem, então o app baixa o MP4 pelo HTTP nativo uma vez, guarda no cache do aparelho e toca de lá (`carregarVideo`). O player ocupa a tela inteira no app e no site: play, pause e linha do tempo são os controles do `<video>`; o ✕ e o voltar do Android retornam à questão. Só aparece a partir do AAB 1.2.2.
- **Fora por ora:** escolher a videoaula no editor de questões do painel.
- **Padrão leve (migração 0017):** 720×1280, 24 fps, CRF 30, `-tune animation` e AAC mono 64 kbps: cerca de 1,5 MB por vídeo. Vídeo refeito ganha slug novo (`-v2`), para nenhum cache ficar com o arquivo antigo. Plano e roteiros em `docs/videoaulas/`.

## D42. Aviso de versão nova no app (06/11/2026, pedido do dono)

- **Como funciona:** ao abrir e ao voltar ao app, ele pergunta ao Google Play se há versão nova (`@capawesome/capacitor-app-update`, `temAtualizacao`). Se houver, abre um aviso com ATUALIZAR, que leva à página do app na loja, e AGORA NÃO, que vale até o app ser fechado. Não bloqueia o uso.
- **Por que a loja responde, e não a nossa API:** o aviso só aparece quando a versão já está liberada para aquele aparelho, sem passo manual a cada lançamento e sem mandar para a loja quem ainda não tem o que baixar.
- **Limites:** só existe a partir do AAB 1.2.2; quem está em versão anterior depende da atualização automática da Play Store. No iOS ainda não avisa, porque precisa do ID da App Store. No APK de teste não aparece, porque o app não veio da loja.


## D43. Cartão em até 6x sem juros por 2 semanas, com 7 dias de garantia (11/11/2026, pedido do dono)

- **O quê:** de 11/11 a 25/11/2026, o site aceita cartão de crédito em 1 a 6 parcelas, além do Pix. É "sem juros" para o aluno: a taxa do Asaas para parcelado sai do valor líquido do dono. Exceção, por tempo limitado, à regra "R$ 397 só no Pix" do CLAUDE.md.
- **Como:** `POST /pagamento/cartao {parcelas, concursoId?, cupom?}` cria no Asaas uma cobrança `CREDIT_CARD` (à vista com `value`; parcelada com `installmentCount` + `totalValue`) **sem dados do cartão**. O aluno abre o `invoiceUrl` numa aba e digita o cartão na página do Asaas, então o servidor nunca vê o número do cartão. O acesso é liberado pelo mesmo webhook do Pix (`PAYMENT_CONFIRMED` da 1ª parcela), e a tela de pagamento consulta o status até liberar.
- **Banco (migração 0019):** `pedidos.parcelas` (null = Pix) e `pedidos.cartao_url`. O cartão pendente usa `pix_expira_em` = fim do vencimento (amanhã), e o job de 10 min o encerra como faz com o Pix.
- **Regras:**
  - O Pix e o cartão pendentes convivem, porque o aluno pode estar digitando o cartão no Asaas enquanto a tela gera o Pix sozinha (D38).
  - Quando um deles é pago, o outro sai do Asaas (`cancelarOutrasCobrancas`).
  - No parcelado, o webhook informa o valor de **uma** parcela: a trava de valor menor (`valorMenorQueOPedido`) compara parcela × N, com 1 centavo de folga por parcela. O líquido gravado é aproximado (líquido da parcela × N).
  - Remover e reembolsar um parcelado age no **parcelamento inteiro**: `DELETE /installments/{id}` e `POST /installments/{id}/refund`. O id do parcelamento vem de `GET /payments/{id}`.
  - Os eventos das parcelas 2 a 6 caem como `sem_pedido`.
- **Prazo:** `CARTAO_ATE` (AAAA-MM-DD, São Paulo; padrão 2026-11-25; vazio = só Pix). Depois desse dia, `/config/publica` devolve `cartaoAte: null`, a tela some e a rota responde 409. Não precisa de deploy.
- **Garantia de 7 dias:** a tela mostra "7 dias de garantia: se não gostar, devolvemos 100% do valor". É o direito de arrependimento (CDC, art. 49) que já existia, e o reembolso continua sendo feito pelo superadmin. **Não chamamos de "grátis":** a pessoa paga antes, e "grátis" seria publicidade enganosa (CDC, art. 37), além de repetir a confusão que levou ao D35.
- **App das lojas:** não muda. Continua sem preço, pagamento ou link para o site (D20). A novidade chega por e-mail (/super/comunicacao, segmento "Cadastrados sem pagamento"), o que as duas lojas permitem por ser comunicação fora do app. Link de compra dentro do app do iOS no Brasil (acordo da Apple com o CADE, jun/2026) exige versão nova, autorização da Apple e comissão. Não compensa por 2 semanas.
- **Fora:** as apostilas (D34) continuam só no Pix.


## D44. Ferramenta pública "Descubra seu cargo" para o edital de Palmital (18/11/2026, pedido do dono)

- **O quê:** página aberta, sem login, em `/descubra-seu-cargo` (só no site; no app nativo a rota volta para o início, D20). É um wizard: a pessoa escolhe o cargo ("Já sei o cargo") ou informa escolaridade, graduação e CNH ("Me ajude a descobrir"), responde os requisitos do cargo e vê se atende, quanto paga, como é a prova, o que cai e as datas. No fim, um convite para estudar no Fuse Aprova e um botão de compartilhar no WhatsApp. Link na LP (menu e frase do topo).
- **Fonte da verdade:** o Edital de Abertura nº 01/2026 (publicado em 18/11/2026), a retificação do mesmo dia (datas do formulário de títulos) e os Anexos I, II e III, guardados em `dados/editais/palmital-2026/`. O `gerar.py` extrai dos PDFs os quadros 3.1 a 3.4 (49 cargos), os bairros do ACS, os requisitos, as tarefas e o conteúdo programático. Nada é digitado à mão: o resultado fica em `textos.gerado.ts` (shared) e `corpus.gerado.ts` (API).
- **Quem decide é a regra, não a IA:** `@fuse/shared/palmital2026` tem as perguntas de cada cargo, com o trecho literal e o item do edital. `avaliarCargo` dá um de quatro resultados: atende, pendente (falta algo que pode ser cumprido até a posse ou, no caso da CNH de Motorista e Operador, até a prova prática, itens 13.7.1 e 13.9), confirmar com a FAU ou não atende. Pergunta sem resposta nunca vira "atende". O teste confere cada citação do Anexo I contra o texto do PDF.
- **IA (DeepSeek pelo Fusai):** só em duas rotas públicas, `POST /publico/edital/curso` (compara um curso digitado com o requisito literal e devolve consta, não consta ou confirmar; a pessoa confirma antes de usar) e `POST /publico/edital/pergunta` (responde só com o texto do edital, citando o item). Exceção à regra "Asaas é o único serviço externo" do CLAUDE.md, pedida pelo dono. Proteções:
  - chave só no servidor (`FUSAI_API_KEY`);
  - 20 chamadas por hora por IP, no balde persistente `edital-ia`, e teto global de 300 por dia;
  - cache em memória das respostas iguais;
  - nada pessoal é enviado ou guardado.
  - Sem a chave ou com o Fusai fora do ar, a rota responde 503 `ia_indisponivel` e o wizard segue funcionando.
- **Erros e lacunas do edital mostrados como alerta, sem inventar:**
  - O Pedreiro (408) não tem requisitos nem conteúdo nos anexos e nunca sai como "atende".
  - O conteúdo específico do ACS é o do Atendente de Farmácia.
  - O Anexo II troca o nível de Agente de Endemias, Eletricista e Mecânico.
  - Na Tabela 9.3, Português do médio aparece como "3,00 × 5 = 17,50".
  - O requisito para a docência do Professor não está claro.
  - Não há ESF II nem vagas por área do ACS.
  - O Educador Social é só para mulheres.
  - Bacharel em TI aparece com nome literal.
  - O Anexo I não cita o conselho de Arquiteto, Farmacêutico e Neuropediatra.
- **Fora:** levar o cargo escolhido para o cadastro e guardar métricas de uso.
- **No app (28/11/2026, pedido do dono):** a ferramenta passa a abrir também no app nativo e para o aluno logado ("Encontre o seu cargo", atalhos em Aprender e Perfil quando o concurso é o de Palmital). Perfil e requisitos viram perguntas uma a uma no formato da lição (topo com progresso, a Capi pergunta, respostas em cartões). Para o aluno com acesso, o resultado traz "ESTUDAR PARA ESTE CARGO", que troca o cargo de estudo (o mesmo `PATCH /me` das Configurações) e abre a trilha. No app nativo, sem login, não há compra nem cadastro (D20): só o link para entrar.

## D45. Cargos do edital de Palmital no app, sem perder questões (18/11/2026, pedido do dono)

- **O quê:** os 49 cargos do Edital nº 01/2026 viram os cargos do concurso de Palmital no app, como prometido ("quando o edital sair, o app se ajusta ao seu cargo"). Os 29 cargos genéricos nunca são apagados.
- **As questões não mudam:** elas são ligadas a assuntos e áreas, não a cargos. Cada cargo do edital aponta para uma das 7 áreas que já existem (`AREA_DO_CARGO_PALMITAL`, em `@fuse/shared/palmital2026`), escolhida pelo conteúdo de cada área. Nenhuma questão, assunto, unidade, seção, lição, progresso, XP, revisão, simulado ou pedido é alterado.
- **Revisão da D36:** "Estudar também para" (áreas extras) **continua valendo depois do edital**. Antes, publicar o edital desligava as extras, e cada aluno ficaria só com a própria área (de 2,3 mil a 4,9 mil questões), o que quebraria a promessa das 10 mil questões. O simulado continua seguindo a prova do cargo.
- **Simulado no formato do edital:** superior com 40 questões (7, 7, 6 e 20; pesos 2, 2, 2 e 3), médio com 35 (5, 5, 5 e 20; pesos 3,5, 2,5, 2 e 3) e fundamental com 25 (5, 5, 5 e 10; pesos 4, 2, 2 e 6). No médio, o peso de Português é 3,50 porque o 3,00 impresso na Tabela 9.3 não fecha o total de 17,50 (D44). O nível segue os quadros 3.1 a 3.4, não o bloco do Anexo II.
- **Nomes iguais:** 12 cargos genéricos têm o nome de um cargo do edital (Enfermeiro, Psicólogo, Motorista, Técnico de Enfermagem…). Como o banco não aceita dois cargos com o mesmo nome no concurso, eles viram o cargo do edital, na mesma área. Quem está neles não precisa confirmar nada.
- **Só os cargos do edital depois de publicar:** o aluno vê e escolhe apenas os 49 cargos do edital (onboarding, "Confirme seu cargo", Configurações e simulado). Nenhuma rota aceita cargo genérico com o edital publicado: `/me`, escolha do concurso e criação de simulado respondem 400. Os genéricos ficam no banco só como histórico, porque 15 simulados e os alunos que ainda não confirmaram apontam para eles; apagá-los destruiria esse histórico.
- **Vagas na tela:** cada cargo do edital mostra "1 vaga", "25 vagas" ou "Cadastro reserva" (os 8 Técnicos de Controle, que só têm cadastro reserva, continuam escolhíveis para estudar). Num cargo do edital, vagas vazias querem dizer só cadastro reserva; o painel do edital avisa isso no campo.
- **"Fora do edital" fica intacto:** a marcação `secoes.no_edital` vale para a área inteira, e uma área serve vários cargos. Marcar um assunto para um cargo o tiraria dos outros, por isso a importação não mexe nela.
- **Como aplicar:** `pnpm --filter @fuse/api cli edital:palmital` (simula, não grava), `--aplicar --confirmar` (grava numa transação; os cargos ficam invisíveis até publicar), `--publicar --confirmar` (o mesmo botão "Publicar edital" do painel) e `--desfazer --confirmar`. A lógica de salvar e publicar foi movida para `servicos/edital.ts` e é a mesma do painel.
- **Desfazer:** a foto do concurso e dos cargos fica na auditoria (`edital.salvar`, campo `antes`). O desfazer volta à foto da primeira importação depois do último desfazer. Cargos criados pela importação continuam no banco, mas somem das listas porque o concurso volta a "aguardando edital".
- **Ensaio na cópia da produção (18/11/2026, dump das 23h24):** aplicar e publicar deixaram idênticas as contagens de questões (10.587 publicadas), assuntos, unidades, seções, lições, progresso, tentativas, revisões, pedidos, alunos e XP. Os 29 alunos ficaram com a mesma trilha, o mesmo progresso, a mesma lição atual e as mesmas áreas extras. 8 alunos em genéricos sem equivalente (Médico, Professor, Fiscal, Agente de Endemias) veem "Confirme seu cargo". Os simulados saíram com 40, 35 e 25 questões. O desfazer devolveu tudo ao estado original.
- **Telas:** a janela "Confirme seu cargo" agrupa os cargos por nível, e o aviso do edital muda quando ele sai (`avisoEditalDoStatus`).
- **Fora:** trilha focada em cada cargo (o conteúdo do edital do cargo primeiro, sem esconder o resto da área) e simulado com os específicos do cargo. Ficam para uma próxima etapa, com coluna nova no banco. **Feito na D46**, sem coluna nova.

## D46. Trilha e simulado focados no cargo (22/11/2026, pedido do dono)

- **Problema:** alunos viam questões de outras profissões da mesma área (a médica via veterinária, psicologia, enfermagem). As questões são ligadas a 7 áreas amplas: a Saúde superior junta 13 cargos numa unidade de 64 temas, e o simulado sorteava as específicas da área inteira.
- **Profissão da prova:** cada questão da FAU guarda o cargo da prova de origem (100% das publicadas). `profissaoDoNomeDeCargo` (`@fuse/shared`) dá a profissão pelo nome, com as exceções primeiro: Médico Veterinário não é medicina, Psicopedagogo não é psicologia, e professor de educação física, arte ou Libras não é o professor do edital. Nome sem regra fica sem profissão.
- **Profissões do cargo:** `PROFISSOES_DO_CARGO_PALMITAL` liga os 49 cargos às profissões pelo conteúdo do Anexo II, com profissões próximas para quem tem poucas questões (Agente Sanitário, Coletor, Lavador, Vigia). O ACS leva também a do Atendente de Farmácia, porque o Anexo II trouxe esse conteúdo para ele (D44). Cargo genérico usa a profissão do próprio nome ("Médico", "Professor").
- **Trilha:** na unidade específica da área do cargo ficam só os temas com pelo menos 5 questões das provas da profissão. O desafio da unidade passa para a última seção que ficou. Lição, desafio, treino e pacote offline sorteiam só essas questões; se um tema não tiver nenhuma, vale o tema inteiro.
- **Simulado:** as específicas saem das provas da profissão quando há o bastante; senão, da área inteira. Não depende do foco da trilha (o Fonoaudiólogo, com tudo num tema só, também usa).
- **Nunca piora:** sem profissão, ou com menos de 3 temas ou 20 questões no foco, a trilha fica com a área inteira, como antes. No ensaio ficaram assim Engenheiro Agrônomo, Jornalista, Profissional em TI e Fonoaudiólogo (as questões de cada um estão num ou dois temas), Fiscal de Obras, Pedreiro, Agente Sanitário (as questões das profissões próximas são da área de nível médio) e o Fiscal genérico. As áreas extras (D36) e as unidades comuns não mudam. Se o cálculo do foco falhar, a trilha sai sem foco.
- **Nada muda no banco:** sem migração. Questões, progresso, XP e compras ficam como estão, e o progresso dos temas que saíram continua guardado.
- **Offline:** o sync aceita a lição de um pacote baixado antes do foco (pela trilha da área inteira), e as respostas exigidas seguem o mesmo filtro do sorteio.
- **Revisões:** `pnpm --filter @fuse/api cli foco:cargo --revisoes --confirmar` tira da fila as revisões ativas de questões de outras profissões da área do cargo (status `dominada`, nada apagado; as das áreas extras ficam), com a lista na auditoria (`foco.revisoes`). `--desfazer --confirmar` devolve. Sem opção, o comando só mostra o relatório por aluno, sem nome nem e-mail.
- **Ensaio na cópia da produção (22/11/2026, 15h28):** 15 dos 16 alunos com acesso ganharam foco (médico: 64 → 19 temas, 560 questões de provas de médico). Nenhuma lição atual mudou. Lições, pacotes offline e simulados novos saíram sem nenhuma questão específica de outra profissão. As 37 revisões fora do foco (5 alunos) saíram da fila e voltaram no desfazer, com a tabela idêntica.
- **Fora:** ordem dos temas por especialidade (o Pediatra vê os mesmos temas do Clínico Geral) e dividir em subtemas os temas grandes de uma profissão só (Fonoaudiologia, Agronomia, Tecnologia da informação, Jornalismo), para esses cargos também ganharem a trilha focada.

## D47. Mini-aula própria em todas as questões publicadas e auditoria das videoaulas (23/11/2026, pedido do dono)

- **Problema:** uma aluna relatou que o "Entenda o tema" e o vídeo de algumas questões não correspondiam a elas.
- **Causa do texto:** 3.476 questões publicadas não tinham `questoes.aula`. A API (`aulaDaQuestao`) mostrava a dica genérica do assunto, que muitas vezes tratava de outro tema.
- **Correção do texto:** foi escrita uma mini-aula própria para cada uma dessas 3.476 questões, no formato `{titulo, texto, exemplos, macete, atencao}`.
  - Cada aula foi validada para não conter o texto da alternativa correta.
  - Foram aplicadas apenas onde a aula estava vazia.
  - O backup foi feito antes (`Backups/fuseaprova/2026-11-23/antes_aulas_novas_211846.dump`).
  - Resultado: 0 das 14.049 publicadas sem aula.
- **Videoaulas:** a auditoria achou 29 ligações questão → vídeo erradas, vindas do cruzamento de `videos-temas.csv` (migração 0018). A lista e o pedido de correção estão em `docs/conteudo/videoaulas-correcoes.md`.

**Revisão das mini-aulas de D47 (23/11/2026).** Uma segunda leitura, com checagem dos fatos na internet, corrigiu 23 aulas em produção:
- **ISS de planos de saúde:** a aula passou a citar a decisão do STF de 2023 (ADI 5835/5862).
- **Licença-paternidade:** a aula agora cita a Lei 15.371/2026, que amplia a licença até 20 dias em 2029.
- **Violência vicária:** passou a constar a Lei 15.384/2026 no lugar de "desde 2025".
- **Vocativo no Manual da Presidência:** "Excelentíssimo Senhor" continua valendo para os chefes de Poder.
- **Merz:** saiu a menção a um pedido de desculpas, que não houve.
- **Carne bovina:** a aula agora diz que o Brasil é o 1º exportador mundial.

Em 75 questões do tipo EXCETO ou INCORRETA, o campo "Atenção" negava diretamente a alternativa que era o gabarito. Nessas questões ele passou a trazer uma orientação neutra. O backup das aulas anteriores está em `Backups/fuseaprova/2026-11-23/aulas_antes_correcoes*_revisao.json`.

## D48. Simulado com modo treino, "não concluído" e descarte (24/11/2026, pedido do dono)

Uma aluna relatou que, quando não termina o simulado, ele "preenche as outras". Na verdade, a prova era entregue sozinha ao fim das 4 h corridas, mesmo com o app fechado. A correção mostrava então o gabarito das 40 questões e dava XP e ofensiva, mesmo com 0 respondidas. Em produção, 11 de 26 simulados tinham terminado assim, todos com menos da metade respondida.

Regras escolhidas pelo dono:

- **Dois modos.** **Treino** é o padrão: o tempo só conta com a prova na tela. O app manda um sinal a cada 30 s, e um intervalo maior que 90 s não é descontado. O prazo é de 7 dias. **Prova real** tem as 4 h corridas, como antes. Apps antigos, que não mandam o modo, abrem em Prova real.
- **Fim do tempo.** Com menos da metade respondida (menos de 20 de 40), o simulado fica **não concluído**: sem nota, sem XP e sem mostrar o gabarito. As respostas não viram tentativas e as questões podem voltar num próximo sorteio. Com metade ou mais respondida, ele é corrigido como antes.
- **Descartar.** O botão "Descartar simulado", com confirmação, fecha sem nota, sem XP e sem gabarito.
- **Recompensa.** Entregar com menos da metade respondida corrige e mostra o gabarito, mas não dá XP, ofensiva nem conquista. Só os simulados com recompensa contam para a ofensiva e para as conquistas.
- **Simulados antigos.** Os já fechados ficaram como estavam: corrigidos e com a recompensa que já tinham recebido (migração 0020).

Colunas novas em `simulados`: `modo`, `situacao` (corrigido, nao_concluido ou descartado), `recompensa`, `ms_usados` e `ultimo_sinal_em`. Rotas novas: `POST /simulados/:id/sinal` e `POST /simulados/:id/descartar`. O resultado "não concluído" ou "descartado" vem sem as questões, e os apps antigos mostram uma tela de 0 ponto com o selo, sem quebrar.


## D49. Preparatório de redação com correção por IA (27/11/2026, pedido do dono)

- **Por quê.** No edital de Palmital, só o Professor Licenciatura Plena faz redação (itens 10.28 a 10.41). A nota final dele é (objetiva + redação) ÷ 2 + títulos (item 14.3), então a redação pesa o mesmo que a objetiva inteira.
- **Quem vê.** Todos os alunos com acesso (decisão do dono). Para o Professor, a tela destaca que a redação vale metade da nota. Entradas: atalho na aba Simulados e no Perfil.
- **Mini-curso.** São 10 aulas com fontes citadas: o edital, os cadernos de professor da FAU de 2023 a 2026, as leis no Planalto, o MEC, Nova Escola, UNESP e UFMG. O conteúdo fica só na API (`servicos/redacao/curso.ts`), atrás da guarda de acesso.
- **Temas.** São 8 temas reais de provas de professor da FAU, com o texto do caderno e a prova de origem: Rio Azul e Borrazópolis 2026, Toledo 2025, Imbituva e Cruzeiro do Iguaçu 2023. A eles se somam 18 temas nossos, no formato FAU 2026 (enunciado + "abordando A, B e C", às vezes com proposta de intervenção) e com o conteúdo do Anexo II. Tema nosso nunca aparece como da FAU. No caderno de Imbituva 2023, o comando pedia "texto narrativo", mas os critérios pediam dissertativo; o app avisa isso e treina no formato dissertativo.
- **Folha.** O aluno digita a redação (decisão do dono: não há foto). O contador de linhas é uma estimativa de 68 caracteres por linha, com recuo de parágrafo e alerta fora de 20 a 30 linhas. Há também um cronômetro opcional de 1h10 e o rascunho salva sozinho.
- **Correção.** É feita por IA, com a mesma chave Fusai da D44 (DeepSeek). O prompt traz a Tabela 10.1 literal e os casos de nota zero do item 10.39. O servidor faz três ajustes na resposta:
  - limita cada aspecto ao máximo (50/40/10);
  - só aceita a nota zero quando há motivo;
  - descarta trechos que não estão no texto do aluno.
  A tela avisa que é uma estimativa para treino, não a nota da banca.
- **Cota.** São 3 correções por aluno por semana, de segunda a domingo no horário de São Paulo (decisão do dono). A cota é conferida e reservada numa transação com `pg_advisory_xact_lock` por aluno. Se a IA falhar, a redação volta a rascunho e a cota não é gasta. Uma correção travada há mais de 3 minutos pode ser refeita. Redações corrigidas não podem ser apagadas, para que apagar não devolva cota. O servidor tem ainda um teto global de 500 correções por dia.
- **Dados.** Tabela nova `redacoes` (migração 0021), que entra na exportação LGPD e é apagada na exclusão da conta. Rotas novas: `GET/POST /redacao`, `GET/PUT/DELETE /redacao/:id` e `POST /redacao/:id/corrigir`.
- **Aulas de técnica com escrita (27/11, pedido do dono).** A primeira versão das aulas eram páginas de leitura. A segunda virou um questionário sobre conteúdo. O dono pediu que cada aula ensine uma técnica de escrita e que o aluno escreva aquela parte da redação.
  - **Estrutura:**
    - a aula 1 é informativa (como a banca dá a nota);
    - as aulas 2 a 10 são técnicas: ler o comando, tese, introdução, parágrafo argumentativo, repertório, conclusão com proposta, conectivos e retomadas, erros de expressão e planejamento e revisão.
  - **Formato de cada aula:** a Capi explica a técnica com exemplo bom × ruim, faz uma checagem rápida (alternativa, lacuna ou ordenar) e pede que o aluno **escreva** a parte.
  - **Tema de treino:** o aluno vai montando uma redação inteira sobre um mesmo tema de educação, a participação da família na vida escolar (autoral, no formato FAU 2026).
  - **Avaliação da escrita:** a IA (Fusai, a mesma da correção) avalia o trecho pelos critérios da técnica. O aluno recebe nível, comentário, checklist ✓/✗, a resposta dele reescrita e sempre um exemplo de resposta (autoral). Se a IA falhar, a aula segue e mostra o exemplo para comparar.
  - **Rota e limites:** `POST /redacao/aulas/:id/passos/:passo/avaliar`, com teto de 40 por hora e 120 por dia por aluno, e 5.000 por dia no geral. A avaliação não gasta a cota das 3 correções.
  - **Progresso e XP:** a trilha fica na aba Aprender, com a próxima aula liberada ao concluir. O servidor guarda só a conclusão (tabela `redacao_aulas`, migração 0022) e dá XP só na primeira vez: 5 pela conclusão e mais 10 sem erro nas checagens.
  - **Conteúdo:** fica em `servicos/redacao/curso.ts`. O resumo de cada aula sai das explicações e dos exemplos.

## D50. "Sentimos sua falta": lembretes para quem parou de estudar (28/11/2026, pedido do dono)

- **Problema:** em 28/11, 14 dos 23 alunos com acesso estavam há 3 dias ou mais sem estudar, e 10 há 7 dias ou mais. Os lembretes da D30 não falavam da ausência. No app, o plano de 7 dias só era refeito quando o aluno abria o app, então quem sumia parava de receber depois de uma semana.
- **Regra (`lembreteDoDia`, @fuse/shared):** com 2 dias ou mais sem estudar, o lembrete do dia só sai nos dias 2, 3, 5, 7, 14 e 30 da ausência, com texto de volta ("A Capi sentiu sua falta", "Faz 3 dias que você não estuda" e as revisões que esperam, "Faz uma semana…", "Ainda dá tempo de voltar"). Nos outros dias da ausência não sai nada, e depois de 30 dias nada até ele voltar. Na reta final (até 3 dias da prova), vale sempre o treino da rotina. Continua no máximo 1 lembrete por dia, mais o aviso da ofensiva.
- **App nativo, sem versão nova:** o plano de `GET /me/lembretes` passou a ir até 30 dias depois do último estudo: rotina hoje e amanhã, depois a sequência de volta. O app já agenda o que recebe e refaz o plano ao abrir e ao voltar para o app. Os textos de volta usam tipos que o app instalado conhece (`trilha` e `revisao_vencida`).
- **Site (Web Push):** o worker usa a mesma regra com o `ultimo_dia_estudo` real.
- **E-mail (job `email-volta`, 10:00):** quem tem acesso e os lembretes ligados (notificações e horário) e está há exatamente 3, 7 ou 14 dias sem estudar recebe "Faz X dias que você não estuda". O rodapé ensina a desligar em Configurações. Não precisa de coluna nova, porque o job roda uma vez por dia.
- **Opt-out respeitado:** quem desligou as notificações ou não escolheu horário não recebe nenhum desses avisos (decisão recomendada ao dono, 28/11).
- **Limite conhecido:** no app, a conta da ausência vale desde a última vez que ele foi aberto. Quem estuda só pelo site e tem o app instalado pode receber um "faz X dias" indevido até abrir o app.

## D51. Amostra grátis, Pix só no botão, grupo de estudos e sorteio (01/12/2026, pedido do dono)

- **Problema:** desde 27/11 nenhum cadastro novo. Das 51 contas de aluno, 28 geraram Pix e não pagaram: o cadastro levava direto a um Pix de R$ 197, sem a pessoa conhecer o app. O dono pediu uma versão limitada para a pessoa "se apaixonar pela forma de estudar" antes de pagar, sem dias grátis.
- **Amostra (substitui a D35 e a D38 na web):** o aluno sem acesso estuda a trilha do cargo até responder `QUESTOES_AMOSTRA` = 20 questões (contadas em `tentativas`). A guarda nova `amostra` abre concurso, trilha, guia, iniciar lição, baú, responder, dica e concluir. O limite é do servidor: `iniciarLicao` responde 402 `amostra_esgotada` com 20 ou mais, e `responder` trava depois da folga de 10 (a lição começada termina). Revisão, simulados, liga, perfil, desempenho, redação, offline, push e videoaulas seguem pagos (402). As imagens dos enunciados abrem para qualquer aluno logado, porque a amostra usa as mesmas questões. O modo manutenção também vale para a guarda nova.
- **`/me.amostra`:** `{ usadas, limite }` para quem não tem acesso; `null` para quem tem.
- **Correção de 02/12 (auditoria):** a amostra passou a contar as questões **entregues** (soma de `cardinality(questoes)` das sessões do aluno), não as respondidas. A lição chega inteira ao aparelho, com a correção cifrada e a chave, e abandonar e abrir de novo sorteava outras: contando só as respondidas, dava para ver o banco todo sem passar de 20. A checagem de `iniciarLicao` foi para dentro da trava do usuário (pedidos em paralelo abrem no máximo uma lição), e o guia de teoria (`/guia/:unidadeId`) só abre, na amostra, a unidade que o aluno já alcança. O máximo entregue é 20 + 9 (lição de 10), dentro da folga.
- **PWA:** cadastro → onboarding → trilha, com a faixa "Amostra grátis: X de 20". As abas pagas mostram um convite com o que vem no completo. No fim da amostra, a lição leva a `/pagamento?amostra=1`. O app nativo não muda: sem acesso continua na tela neutra (D20).
- **Pagamento:** o Pix só nasce no botão "PAGAR COM PIX" (antes, D38, nascia ao abrir a tela). O cartão fica logo abaixo, no mesmo nível.
- **Grupo de estudos:** campo novo `grupoEstudos` nas configurações do produto (Sistema), com o link de convite do WhatsApp da vez. `/grupo` leva até ele; quando o grupo enche, o dono cola o próximo link e o endereço não muda.
- **Sorteio (02/12, decisão do dono):** começou como concurso cultural (vencer pela resposta mais criativa), porque sorteio de prêmio para divulgar produto exige autorização prévia (Lei 5.768/71). O dono preferiu sorteio, já ciente do risco, porque ninguém quer escrever um texto para participar. Regras em `/sorteio` (o endereço `/concurso-cultural` redireciona): siga o perfil, marque 3 amigos num comentário e reposte nos Stories. Cada comentário com 3 perfis novos vale 1 chance, e não vale repetir perfil já marcado. Em `/super/sorteio`, a apuração lê os comentários colados e conta as chances. A equipe marca quem repostou, conferindo nas menções, e o sorteio usa `crypto.getRandomValues`, com peso pelas chances, sem repetir ganhador. Tudo fica só no navegador, numa roleta em tela cheia.
- **Favorito "Copiar comentários" (06/12, pedido do dono):** sem chave e sem servidor. Em `/super/sorteio` há um botão para arrastar aos favoritos; aberto no post do sorteio no instagram.com, no navegador já logado, ele lê os comentários pela mesma API que o site do Instagram usa (`/api/v1/media/{id}/comments/`, paginada por `min_id`, 0,8 s entre páginas) e mostra tudo no formato `usuario: texto` para colar. As respostas aos comentários ficam de fora. A leitura pelo servidor sem login é bloqueada pelo Instagram.

## D52. Questões autorais de Palmital no foco do cargo e lei de outra cidade fora da trilha (08/12/2026, decisões do dono)

- **Problema:** o foco do cargo (D46) vem da profissão da prova de origem, e a questão autoral não tem prova. Além disso, os assuntos "Realidade municipal", "Lei Orgânica Municipal" e "Código de obras e posturas" só tinham leis de outras cidades (Paula Freitas, Tijucas do Sul...), estudadas como se fossem de Palmital.
- **Regra (`ASSUNTOS_AUTORAIS_PALMITAL`, `@fuse/shared/palmital2026`):** cada assunto autoral (chave = `assunto` do JSON em `dados/autorais/`) diz os cargos do edital que o estudam, ou `todos`. Os assuntos novos (`palmital-*`, `edu-referencial-pr`, `edu-eca-digital`, `edu-dcn-2013`, `comum-conjuntos`) somem da trilha e do simulado dos outros cargos. Quatro reaproveitam assuntos que já existiam: `edu-novo-pne` → PNE, `comum-logica-proposicional` → Raciocínio lógico, `comum-regencia` → Regência, `comum-concordancia` → Concordância verbal. Todo assunto da regra só aparece na trilha com 5 questões publicadas ou mais (uma lição).
- **Foco:** a questão sem prova de origem passa no filtro das provas do foco (`questaoDasProvas`); a de outro cargo já saiu com a seção. No simulado, a autoral conta como específica do cargo.
- **Matéria "Leis de Palmital":** unidade nova da área administrativa (ordem 19, antes de "Específicos: Administrativo"), com Código de Obras (103, 305), Posturas (108, 305), Zoneamento e parcelamento e Plano Diretor (103, 305, 307) e Lei Orgânica (305). "Palmital: história, geografia e turismo" fica em Conhecimentos Gerais, para todos. Os de Professor ficam em "Específicos: Educação"; Conjuntos e Regência, em Matemática e Português.
- **Migração 0023 (só dados):** cria os assuntos, a unidade, as seções (3 lições e baú) e move o desafio para o fim. Os ids são os de `garantirEstruturaAutoral` (`packages/db/src/conteudo/autorais.ts`), e um teste confere. Num banco vazio não cria nada.
- **Importador:** `pnpm --filter @fuse/api cli autorais:importar <pasta> [--confirmar]`. Valida com Zod (`ArquivoAutoral`), entra como `rascunho` e o id vem do assunto mais o enunciado, então rodar de novo não duplica e não mexe em questão já existente. A `fonte` (lei e artigo) vai para o fim da explicação. A dica e a dica de bolso vêm da mini-aula (macete e atenção) quando o JSON não as traz. Se os cargos do arquivo diferirem da regra, vale a regra e o relatório avisa. Os arquivos repetem a sequência de gabaritos (E, C, A, D, B...), então o importador reordena as alternativas (`ordenarAlternativas`): embaralha com semente no id da questão (idempotente), põe em ordem crescente quando todas são números e mantém a ordem quando alguma cita outra ("todas as anteriores", "A e B"); o gabarito acompanha. Depois do Zod, cada arquivo passa também pelo validador do `conteudo:aplicar` (`validarPacote`).
- **Rótulo:** o chip da questão autoral passou de "Questão Fuse Aprova" para "Questão autoral Fuse" (`textoChipOrigem`). Ele nunca cita prova real.
- **Lei de outra cidade (`ASSUNTOS_LEI_DE_OUTRO_MUNICIPIO`):** as seções saem da trilha e do simulado de Palmital, e as questões continuam no banco. O relatório `foco:cargo` mostra quantas saem por cargo. As revisões já agendadas dessas questões não mudam. Limite conhecido: vale o assunto inteiro; se um dia entrar uma prova de Palmital nesses assuntos, será preciso filtrar pelo município da prova.

## D53. Concurso novo = um pacote de dados (08/12/2026, pedido do dono)

- **Problema:** o app vai abrir para outros concursos, e as regras de cargo, foco (D46), assuntos autorais e lei municipal de outra cidade (D52) liam constantes de Palmital direto. Num concurso clonado no painel, a trilha mostraria as "Leis de Palmital", e o foco usaria as profissões dos cargos de Palmital.
- **Pacote do edital (`PacoteEdital`, `packages/shared/src/editais/pacote.ts`):** slug do concurso (`concursos.slug`), cargos (código e nome), área e profissões de cada cargo, assuntos autorais por cargo e a unidade das leis locais. O de Palmital é `PACOTE_PALMITAL_2026` (`editais/palmital2026/pacote.ts`), montado com as mesmas constantes de antes (`CARGOS_PALMITAL`, `AREA_DO_CARGO_PALMITAL`, `PROFISSOES_DO_CARGO_PALMITAL`, `ASSUNTOS_AUTORAIS_PALMITAL`). O registro é `EDITAIS` em `@fuse/shared/editais`, e `pacoteDoConcurso(slug)` acha o pacote.
- **Regras genéricas:** `profissoesDoCargoNo`, `codigoDoCargo`, `assuntoForaDoCargo`, `areasDoAssuntoAutoralNo`, `arquivoAutoralDo` e `cargosDivergentesNo` recebem o pacote. Na API, o foco, a trilha, o simulado e o relatório `foco:cargo` pegam o pacote pelo concurso do cargo ou da trilha. Concurso sem pacote fica como um cargo genérico: profissão pelo nome e nenhum assunto autoral próprio.
- **Assunto autoral de outro concurso:** o assunto novo de um pacote (chave igual ao slug, como `palmital-posturas`) sai da trilha e do simulado de qualquer outro concurso. Os que reaproveitam assuntos que já existiam (Regência, PNE...) continuam para todos.
- **Lei municipal pelo município do concurso:** os assuntos de `ASSUNTOS_LEI_DE_OUTRO_MUNICIPIO` saem quando não têm questão visível de prova do município e da UF do concurso (`provas_origem.municipio` e `uf` contra `concursos.municipio` e `uf`). Em Palmital nada muda, porque a FAU não tem prova de Palmital no banco. Limite (`shortcut` no código): vale o assunto inteiro. Se o município do concurso tiver questões nesses assuntos, as de outras cidades vêm junto, e aí será preciso filtrar por questão.
- **Importadores:** `autorais:importar` e `conteudo:aplicar` ganharam `--concurso <slug>`, com Palmital como padrão, e acham o concurso pelo slug. O clonado no painel não tem o id fixo do seed.
- **Palmital igual:** o `pacote.test.ts` do shared compara as regras novas com cópias das de antes (D52) em todos os cargos do edital, nos genéricos, em todos os assuntos com regra e em várias contagens. São mais de 5.000 casos. Os testes de antes do shared e da API passam sem mudar as asserções.
- **Fica por concurso, sem generalizar agora:** `edital:palmital` (`apps/api/src/servicos/editalPalmital.ts`), o "Descubra seu cargo" e o "Como se inscrever" (web, `CARGOS_PALMITAL`, `EDITAL_PALMITAL`), a IA do edital (`corpus.gerado.ts`), o gerador `dados/editais/palmital-2026/gerar.py`, a redação (Tabela 10.1 de Palmital), o seed (`CONCURSO_PALMITAL`), a migração 0023 e `provas_origem.relevancia_palmital` (crawler). O passo a passo para o segundo concurso está em `docs/NOVO-CONCURSO.md`.

## D54. Trilha e simulado alinhados ao edital de cada cargo (08/12/2026, pedido do dono)

- **Problema:** a trilha seguia a área do cargo e o foco D46 (temas cobrados em provas da profissão), não o conteúdo programático do edital. Em 38 dos 49 cargos havia temas que o edital não pede no meio dos que pede, 91 temas do edital estavam fora da trilha por causa do foco e os comuns eram iguais nos três níveis. O dono pediu: "mantendo sempre tudo, mas alinhando". Relatório: `docs/plano-conteudo/05-trilhas-x-edital.md`.
- **Dado do pacote (D53):** `PacoteEdital.temasDoEdital` tem, por código do cargo, os slugs de assunto que o edital pede em cada disciplina. Em Palmital, vem de `palmital2026/trilhas.ts`, lido do Anexo II: os comuns do nível e os específicos do cargo. O edital não tem bibliografia, só o conteúdo programático. Slug inexistente é ignorado; por isso as autorais entram sozinhas quando forem publicadas.
- **Trilha:** nas unidades comuns e na unidade da área do cargo, os temas do edital vêm primeiro e o resto depois, cada grupo na ordem das seções (`primeiroOsDoEdital`). Nada sai da trilha por esta regra. Um tema do edital que o foco D46 tirava volta, e a lição usa o tema inteiro quando a profissão tem menos de 5 questões nele. O desafio fica sempre no fim da unidade. As áreas extras e os cargos genéricos não mudam. A ordem das unidades também não mudou: Português, Específicos, Matemática, Gerais.
- **Simulado:** a mesma distribuição do nível (D45). Cada disciplina sorteia dos temas do edital do cargo quando bastam (`primeiraQueBasta`). Nas específicas, a ordem é edital e profissão, depois edital, depois profissão e por fim a área.
- **Efeito:** na simulação com os dados de 08/12/2026, nenhum dos 26 alunos com acesso teve a lição atual alterada. Sem migração e sem mudança de tela.
- **Limites:**
  - A tela numera as seções pelo número original, então a sequência pode pular.
  - Os temas extras continuam antes de Matemática e Gerais, porque a trilha anda unidade por unidade. Para mandá-los ao fim da trilha, é preciso uma unidade "Extras" no app.
  - Um tema do edital que só existe em outra área não entra na trilha. Exemplo: Saneamento, do Agente Sanitário.

## D55. Trilha liberada para quem pagou (09/12/2026, decisão do dono)

- **Regra:** o aluno com acesso pode abrir qualquer lição ou desafio à frente na trilha, para treinar fora da ordem. A ordem continua igual, e a lição "atual" segue sendo a primeira não concluída. O baú só abre na vez dele.
- **Amostra grátis (D51):** continua na ordem, com cadeado.
- **Tela:** o nó à frente fica com a cor lavada, mas troca o cadeado pelo play ("Lição, liberada").
- **Por quê:** o dono acha que a trilha bloqueada desestimula. A ordem das unidades não mudou: Específicos (60% da prova) continuam depois de Português.
- **Código:** `estadoDaTrilha(..., livre)` em `packages/shared/src/licao.ts`; `calcularTrilha` passa `u.acesso`.

## D56. Cupons com regras e MCP para a IA gerenciar o app (09/12/2026, pedido do dono)
- **Cupom:** geral ou só para os e-mails listados; uso único por aluno ou reutilizável; período de/até; vale no Pix, no cartão ou nos dois, com desconto próprio no cartão. O cupom que vale no cartão libera o cartão mesmo depois de 21/12. Apostilas não aceitam cupom.
- **Link:** `/pagamento?cupom=CODIGO` aplica sozinho; o aluno de um cupom nominal recebe o cupom aplicado ao abrir o pagamento.
- **MCP:** `POST /api/mcp` (HTTP, JSON-RPC sem estado). Cada ferramenta é uma rota do painel, chamada por dentro com as mesmas validações e guardas. Chave `fap_ia_…` criada em /super/ia (guardamos só o hash), com atalhos para VS Code, Cursor e Claude Code.
- **Permissões:** leitura sempre; grupos cupons, alunos, comunicação, preços, conteúdo e configurações. Nunca pela IA: estorno, exportar/anonimizar aluno, papéis, equipe, 2FA, uploads e as próprias chaves. Rota nova que muda algo fica bloqueada até entrar num grupo.
- **Segurança:** a chave age como o superadmin que a criou, que precisa continuar superadmin e com 2FA. Toda escrita fica na Auditoria com o nome da chave. Revogar corta na hora.
- **Código:** `packages/shared/src/api/ia.ts`, `apps/api/src/http/mcp.ts`, `apps/api/src/servicos/chavesIa.ts`, `apps/web/src/super/telas/Ia.tsx`.

## D57. Quarentena das provas de outras bancas (13/12/2026, etapa 1 do `docs/PROMPT-DUET-PUBLICACAO.md`)

- **Status novo:** `STATUS_PROVA_ORIGEM` ganhou `quarentena` (migração `0026_prova_quarentena`, que só acrescenta o valor ao enum). Como `questaoVisivel()` só mostra questão de prova `ativa`, nada de uma prova em quarentena aparece para o aluno: trilha, treino, revisão, simulado, foco do cargo, pacote offline e lembretes passam todos por ela.
- **`conteudo:aplicar`:** a prova do pacote pode dizer a banca (`provas[].banca`). Sem banca, é da FAU, como nos pacotes de antes. A prova nova entra `ativa` quando é da FAU e `quarentena` quando é de outra banca. `--status-prova ativa|quarentena|retirada` troca esse padrão. Aplicar de novo **não** muda o status de uma prova que já existe: sair da quarentena é decisão do dono, no painel (Concursos > Provas > Editar > Status).
- **Trilha:** a montagem da trilha no `conteudo:aplicar` não conta questão de prova em quarentena. Sem isso, um pacote de outra banca criaria seções novas em Palmital, mesmo com as questões escondidas. A prova retirada continua contando como antes, para a trilha que já existe não mudar.
- **`origem = 'fau_real'` não muda de nome:** o valor passa a significar "questão de prova real de qualquer banca". A banca de cada questão está em `provas_origem.banca`. Assim não é preciso migrar as questões que já existem. O rótulo "FAU real" do painel continua, por enquanto.
- **Teste de não regressão de Palmital:** `apps/api/test/nao-regressao-palmital.test.ts`. Dois bancos iguais com o seed e questões da FAU; no segundo entra também uma prova de outra banca em quarentena, com questões publicadas nos mesmos assuntos da trilha e um assunto novo. O mesmo aluno de Palmital faz o mesmo caminho nos dois, e a trilha, as lições, o treino inteligente, a revisão e o simulado têm de devolver exatamente as mesmas questões. **Esse teste nunca pode ser apagado nem pulado.** Conferido que ele falha quando a outra banca entra `ativa` e quando a montagem da trilha conta a quarentena.

## D58. Escopo por concurso: cada concurso vê só as questões das suas bancas (13/12/2026, etapa 2 do `docs/PROMPT-DUET-PUBLICACAO.md`)

- **Bancas do concurso:** o pacote do edital (D53) ganhou `bancasDoConcurso`, a lista das bancas cujas provas alimentam o concurso. Palmital tem só `['FAU-Unicentro']`. A banca do próprio concurso (`concursos.banca`) entra sempre, com ou sem pacote, para que nada que o concurso já via suma. Concurso clonado no painel, sem pacote, vê só a banca dele.
- **Comparação pela chave da banca:** `chaveBanca()` (shared) e `chaveBancaSql()` (API) fazem a mesma conta: tudo que começa com a palavra "FAU" ("FAU", "FAU-Unicentro", "fau/unicentro") vira `fau`; as outras ficam sem acento, em minúsculas e só com letras e números. Assim uma grafia diferente da FAU no acervo não esconde questão de Palmital. Um teste confere que as duas contas dão o mesmo resultado.
- **Onde vale:** `questaoVisivel(escopo)` recebe o escopo (`{ usuarioId }`, que usa o concurso do aluno como `concursoDoUsuario`, ou `{ concursoId }`). Passam o escopo: lições e seções da trilha, treino inteligente, revisão (contagem e sessão), simulado, foco do cargo, pacote offline, lembretes e o contador de revisões do perfil. Sem escopo (`null`), vale tudo: painel, estatísticas do admin, CLI de foco e a correção de uma resposta já dada (`carregarQuestoes` sem escopo), para não quebrar uma sessão aberta.
- **Montagem da trilha (`conteudo:aplicar`):** só contam as questões das bancas do concurso da trilha. Uma prova de outra banca, mesmo `ativa`, não cria seção em Palmital. Questão autoral conta sempre.
- **Apostilas, IA do edital e versão do conteúdo:** apostilas e IA do edital não sorteiam questões, então não mudam. A `versaoConteudo` já era por concurso (`concursos.versao_conteudo`); os pontos do painel que sobem a versão de todos continuam assim, porque subir a versão a mais só faz o aparelho baixar o pacote de novo.
- **Testes:** `apps/api/test/escopo-concurso.test.ts` (aluno de Palmital nunca recebe questão da outra banca e o aluno do outro concurso nunca recebe questão da FAU, em lições, treino, simulado e pacote offline; conferido que falha sem o filtro) e o teste de não regressão de Palmital (D57) continua passando sem mudança.
- **Antes do merge (produção):** conferir os nomes de banca gravados, com `select banca, status, count(*) from provas_origem group by 1, 2;`. Toda prova de Palmital tem de ter banca que comece com "FAU"; se aparecer outra grafia, ela some para o aluno de Palmital e precisa entrar em `bancasDoConcurso`.

## D59. Acesso pago conferido no concurso ativo (13/12/2026, etapa 3 do `docs/PROMPT-DUET-PUBLICACAO.md`)

- **Como já era (D21):** cada concurso é uma compra (`usuarios_concursos.acesso`), e as rotas de conteúdo servem o concurso ativo do aluno (`usuarios.concurso_id`). Trocar para um concurso não pago responde 402 (`meuConcursoAtivar`), e o cargo só pode ser do concurso ativo. A guarda `exigirAcesso` lia só `usuarios.acesso`, que diz se o aluno tem algum concurso liberado.
- **O que mudou:** a sessão confere também o concurso ativo. Se o aluno tem algum concurso liberado e o ativo não é um deles, a conta vem com `acesso: false` só naquela requisição, e o conteúdo responde 402. O banco não muda. Sem nenhuma linha liberada (dado antigo) ou sem concurso ativo gravado, fica como antes, para não tirar o acesso de quem pagou Palmital. A conferência usa a mesma consulta da validade do acesso (D33), sem consulta nova por requisição.
- **Progresso:** XP, vidas, gemas, ofensiva e revisão são do aluno, não do concurso. Quem está só em Palmital não é afetado por quem estuda outro concurso, e a liga já é separada por concurso (`ligas_grupos.concurso_id`).
- **Testes:** `apps/api/test/acesso-por-concurso.test.ts` (402 ao ativar o concurso não pago nos dois sentidos, 402 no conteúdo com o concurso ativo não pago e conferido que falha sem a mudança, e liga e XP separados).

## D60. Radar de concursos: tabelas (13/12/2026, plano de expansão, frente 3)

- **`radar_fontes`:** uma linha por fonte do `fontes.json` do acervo (`slug` = `id` da fonte), com o resultado da última coleta (`ok`, `erro` ou `bloqueada`), o erro e quantos itens trouxe. É o que a aba "Fontes" do super admin mostra.
- **`radar_concursos`:** uma linha por página de concurso achada (`chave` = hash da URL normalizada, para não repetir). Guarda o que a IA leu do edital (banca, cargos com vagas e salário, inscrições, data da prova, disciplinas), a cobertura das disciplinas pelo banco e a nota de oportunidade (0 a 100) com as partes (vagas, prazo, acervo da banca, cobertura). `status`: `novo`, `na_fila` (mandado para a fila de coleta), `aberto_no_app` (com o `concurso_id` criado) ou `descartado`.
- **Texto com `check` no lugar de enum:** os status e tipos são `text` com `check`, como em `redacoes.status`. Acrescentar um valor depois é trocar o `check`, sem `ALTER TYPE`.
- **Nada do radar aparece para o aluno.** A migração só cria tabelas novas; não mexe em nenhuma tabela que já existe.

## D61. Radar de concursos: job semanal (13/12/2026, plano de expansão, frente 3)

- **Quando:** job `radar` do worker, toda segunda às 04:00 (São Paulo). Aparece no /super/sistema como os outros. Para o alerta de "job atrasado", um cron com dia da semana fixo conta como semanal (`intervaloDoCron`).
- **Coleta sem IA:** cada fonte ativa de `radar_fontes` (só `agregador` e `banca` com formato `html`; PNCP e Diário Oficial entram desligadas até terem leitor) é lida com o `ClienteHttp` do coletor: User-Agent identificado, robots.txt e 1 requisição a cada 2 s por host, sem contornar captcha nem login. O PCI tem leitura própria (`.ca`/`.cc`/`.cd`/`.ce`); as bancas, a leitura genérica de links que falam de concurso (`packages/crawler/src/radar/parser.ts`).
- **Resultado da fonte:** `bloqueada` só com captcha, login, desafio anti-robô ou Disallow do robots.txt. Erro de rede, HTTP (inclusive um 403 sem desafio, como o de um proxy) ou qualquer outro é `erro`, e a fonte é tentada de novo na semana seguinte.
- **Sem repetição:** a chave de `radar_concursos` é o SHA-256 da URL normalizada (`chaveRadar`: https, sem `www.`, sem fragmento, sem parâmetros de rastreio, sem barra no fim). Concurso já visto não é inserido de novo, e o que o super admin já decidiu (`na_fila`, `aberto_no_app`, `descartado`) não é mexido.
- **IA:** a Fusai (as mesmas `FUSAI_*` da API, D44) lê a página dos concursos ainda não lidos, no máximo `RADAR_MAX_EXTRACOES` por rodada (padrão 15), e devolve um JSON validado por `EditalRadarIa` (banca, órgão, município, UF, cargos com vagas e salário, inscrições, data da prova, disciplinas, link do edital). O link do edital só vale se estiver na página; nenhum PDF é baixado. Sem chave, a rodada só coleta e calcula a nota; a leitura fica para a próxima.
- **Nota de oportunidade (0 a 100):** vagas 30, prazo até a prova 25, acervo da banca 25 (questões publicadas da banca, pela chave de D58, cheio a partir de 2.000) e cobertura das disciplinas 20 (disciplina do edital que divide uma palavra de 5 letras ou mais com um assunto que tem questão publicada ou com o vocabulário base). As partes ficam em `nota_partes`, para a tela explicar a nota. Recalculada a cada rodada para os concursos `novo` e `na_fila`.
- **Fontes:** `sincronizarFontesRadar` carrega o `fontes.json` do acervo em `radar_fontes` (pelo `id`); a fonte que sai do arquivo é desligada. No worker, `RADAR_FONTES_ARQUIVO` aponta para o arquivo e ele é carregado a cada rodada; sem a variável, valem as fontes já gravadas (a aba "Fontes" do super admin também vai carregar o arquivo).
- **Nada do radar aparece para o aluno.**

## D62. Radar de concursos: rotas do super admin e a chave da IA (13/12/2026, plano de expansão, frente 3)

- **Lista:** `GET /super/radar?semana=&status=` mostra os concursos de uma semana (padrão: a mais recente com concurso) em ordem de nota, sem nota por último, com a fonte e as semanas anteriores (até 12).
- **Decisão sobre um concurso:** `POST /super/radar/:id/status` com `na_fila`, `descartado`, `novo` ou `aberto_no_app` (este último pede o `concursoId` do concurso criado pelo `docs/NOVO-CONCURSO.md`). Cada mudança vai para a auditoria (`radar.status`).
- **Fila de coleta:** a fila de verdade é a do acervo (`bancas.json` e `FILA.json`, no GitHub), que a API não grava. `GET /super/radar/fila` devolve o pedido de coleta: as bancas (pela chave de D58) dos concursos `na_fila`, com os links, para o dono ou o Programador priorizarem no `bancas.json`.
- **Fontes:** `GET /super/radar/fontes`, `POST /super/radar/fontes/importar` (o conteúdo do `fontes.json`, mesma regra do worker: fonte que sai do arquivo é desligada) e `POST /super/radar/fontes/:id/ativa`. Uma fonte desligada no painel continua desligada quando o arquivo é carregado de novo.
- **Chave da IA:** `GET/PUT /super/ia/radar`. A chave fica em `configuracoes` (`radar_ia`) cifrada com AES-256-GCM, com chave derivada do `SESSION_SECRET` (HKDF, rótulo próprio `radar-ia-chave-v1`); a resposta e a auditoria nunca trazem a chave, só os 4 últimos caracteres. Salvar pede reconfirmação (senha ou código do app). Sem chave no painel, o radar usa a `FUSAI_API_KEY` do `.env`. O worker decifra com o mesmo `SESSION_SECRET` (os dois leem o mesmo `.env`).
- **Teto de gasto:** cada chamada soma os tokens que a IA informou em `estado_sistema` (`radar_ia_uso:AAAA-MM`). O gasto do mês é estimado pelo preço por milhão de tokens salvo no painel (padrão conservador: R$ 2,00 de entrada e R$ 8,00 de saída); com o gasto no teto (padrão R$ 30,00 por mês), o job para de ler concursos até o mês seguinte e registra `teto do mês atingido`.
- **MCP:** a IA do painel (D-MCP) lê a lista do radar, mas não muda status, não carrega fontes e não vê nem salva a chave (`/super/ia/` fica fora do MCP; as escritas não estão no mapa).

## D63. Questões de 2 a 5 alternativas, incluindo certo/errado (13/12/2026, plano de expansão)
Cada banca cobra de um jeito: FAU e FGV usam 5 alternativas, várias bancas municipais usam 4, e o Cebraspe (INSS, PF, PRF, TCU) usa certo/errado. A questão passa a ter de 2 a 5 alternativas, sempre de A em diante e em ordem (`letrasEmOrdem` em `packages/shared/src/dominio.ts`). Certo/errado vira **A) Certo** e **B) Errado**, então o enum `letra` do banco não muda e não há migração. O gabarito precisa ser uma das letras da própria questão. A regra vale no contrato da API (`Alternativas`), em `pendenciasParaPublicar`, no `validarPacote` e no teclado de `GrupoAlternativas`, onde as setas giram só pelas letras existentes e a tecla de uma letra ausente é ignorada. O app das lojas que ainda não foi atualizado continua funcionando, porque não valida as respostas da API e só desenha as alternativas que recebe. O editor do admin continua abrindo com 5 campos.

## D64. Isolamento das questões por cargo: revisão, especialistas e cargos sem foco (13/12/2026, pedido do dono)

- **Problema:** uma aluna do cargo Médico Clínico Geral recebia questões de especialistas (ginecologista, pediatra) e de outras profissões (dentista, enfermeiro). Três causas, vistas na produção:
  1. A fila de revisão não passava pelo foco (D46). As questões de outras profissões erradas em simulados de antes de 22/11/2026 voltavam sempre.
  2. O foco tratava todo médico como uma profissão só.
  3. O tema do edital com menos de 5 questões do cargo usava o tema inteiro, de qualquer profissão (D54). E sete cargos com as questões em um ou dois temas (Fonoaudiólogo, Engenheiro Agrônomo, Agente Sanitário e outros) ficavam com a área inteira.
- **Revisão:** `revisaoNoFoco` filtra na leitura a sessão de revisão, o PRATICAR AGORA, a questão de revisão dentro da lição, o treino, o pacote offline e o contador. Nada é apagado: se o aluno trocar de cargo, as dele voltam. As questões das áreas extras (D36) continuam.
- **Médicos:** a profissão `medicina` passa a ser só a do generalista (Clínico Geral, PSF, ESF, Família, "Médico 40 horas"). `ginecologia` e `pediatria` são profissões próprias, e toda outra especialidade cai em `medicina_especialidade`, mesmo a que ninguém listou. O Ginecologista usa ginecologia e generalista; o Pediatra e o Neuropediatra, pediatria e generalista.
- **Tema do edital com menos de 5 questões do cargo:**
  - cargo de médico: completa com as dos médicos de outras especialidades, sem ginecologia e pediatria. É o caso de Dermatologia, Cirurgia e Endocrinologia, que o edital pede do Clínico Geral;
  - tema igual para toda a saúde (`TEMAS_COMUNS_DA_SAUDE`: SUS, Atenção Básica, vigilância, biossegurança): completa com as de todas as provas;
  - fora da saúde, o tema é legislação ou técnica: completa com as de todas as provas, como antes;
  - tema clínico ou de ética da saúde: só as do cargo. Com 3 ou 4 questões, a lição fica menor; com menos de 3, o tema sai da trilha.
- **Cargo do edital com poucos temas:** o foco vale com 20 questões, mesmo num tema só. Cargo sem edital continua exigindo 3 temas.
- **Simulado:** edital e profissão, depois edital e foco, depois o foco. A área inteira só entra se nada disso bastar, o que não acontece em nenhum dos 49 cargos.
- **Limites:** o worker de lembretes conta as revisões sem o foco, então o número do aviso pode ficar maior que o da tela enquanto houver revisão antiga na fila. `foco:cargo --revisoes --confirmar` limpa.
- **Outra banca:** em 13/12/2026 a produção só tem provas da FAU, e o filtro do concurso (D58) deixa Palmital só com ela.

## D65. Refazer simulado, trilha alternada e temas não estudados no Desempenho (13/12/2026, pedido do dono)
- **Pedido:** relato de aluna (Médico Clínico Geral): queria refazer simulados e não achava a história de Palmital, que o edital cobra.
- **Refazer simulado:** `POST /simulados/:id/refazer` (guarda `acesso`) cria outro simulado com as mesmas questões e o tempo zerado (`simulados.refaz_de`). Dá nota e manda os erros para a revisão, mas **não dá XP, gemas, ofensiva nem conquista** (decisão do dono: senão dava para refazer só para subir na liga). O botão fica no resultado de qualquer simulado entregue; a lista marca "refeito".
- **Trilha alternada:** as matérias comuns (Português, Matemática, Conhecimentos Gerais) alternam seção por seção, em vez de uma matéria inteira depois da outra (decisão do dono). Assim a história e as leis de Palmital (já publicadas) aparecem cedo. A mesma unidade pode voltar em vários trechos da trilha.
- **Desempenho:** os temas da trilha ainda não estudados aparecem em lista, cada um com TREINAR (treino por tema, só para quem pagou).
- **Conteúdo novo** (temas de cada profissão e matérias do edital): entra como rascunho e só é publicado depois de revisado.

## D66. Amostra grátis: exatamente 20 questões, e excluir a conta não renova (14/12/2026, pedido do dono)
- **Pedido:** quem não pagou faz 20 questões no total, só na trilha, sem brecha.
- **Já estava fechado:** simulado (inclusive refazer), revisão, treino, liga, redação, offline e videoaulas pedem pagamento (402). A conta é por aluno, soma todos os concursos e conta as questões entregues (abrir e abandonar lição não renova). Só a trilha, na ordem, abre na amostra.
- **Folga removida:** antes, com 19 usadas, uma lição de 10 ainda abria (até 29). Agora a última lição leva só o que falta das 20, e responder trava quem passou de 20.
- **Excluir a conta e voltar:** a exclusão (LGPD) apaga o CPF, então o mesmo CPF ganhava outras 20. Agora fica só o HMAC do CPF (com `SESSION_SECRET`, não dá para voltar ao número) e quantas questões já usou, em `amostras_cpf`; o cadastro com esse CPF começa com elas usadas (`usuarios.amostra_herdada`). Base legal: legítimo interesse (prevenção de fraude), sem dado pessoal legível.
- **Limite que fica:** o CPF só é validado pelos dígitos. Quem cadastrar com CPF inventado (válido no cálculo) ou de outra pessoa ganha outras 20. Fechar isso exigiria confirmar o CPF num serviço externo.

## D67. Intensivão: reta final de 30 dias, ligado pelo concurso (15/12/2026, docs/PLANO-INTENSIVAO.md)

- **Janela por concurso:** `concursos.intensivo_inicio` (padrão: `data_prova` − 30 dias) e `concursos.intensivo_ligado` (padrão verdadeiro; só o superadmin muda os dois). Fora da janela, com o interruptor desligado ou sem data da prova, `GET /concurso` traz `intensivo.ativo = false`, `GET /intensivo/hoje` e `POST /intensivo/iniciar` respondem 404 e nada aparece para o aluno. Os dias e as fases seguem o fuso de São Paulo: normal até 5 dias antes, leve de 4 a 2 dias antes, véspera (só o checklist) e o dia da prova (só a mensagem). Em Palmital (prova em 21/02/2027) liga sozinho em 22/01/2027. Vale para qualquer concurso com data de prova a menos de 30 dias, sem versão nova.
- **Quem vê:** as rotas do intensivão usam `exigirAcesso` (402 sem pagamento). A amostra só vê a tela desfocada com o convite para pagar. O web só chama `/intensivo/hoje` quando o concurso diz que a janela está aberta: quem já paga não percebe nada até lá.
- **Sessão `intensivo`:** segue as regras do reforço (D29). Dá XP só por acerto, sem bônus de lição. Não dá gemas, não tira nem devolve vidas e não mexe no progresso da trilha. Os erros vão para a revisão, e a sessão conta para a ofensiva. As questões seguem o concurso (D58) e o foco do cargo (D46, D64), inclusive nos erros e no relâmpago. A dica paga com gemas continua disponível, como no reforço.
- **Fechar o dia:** o bloco fica marcado quando a sessão dele é concluída. O dia fecha quando todos os blocos do plano estão feitos, e o simulado de domingo conta pelo simulado entregue no dia. A gravação é idempotente: chave (aluno, dia) e `fechado_em` gravado uma vez só. Não dá XP extra.
- **O que ficou fora do plano escrito:**
  - a revisão relâmpago é uma sessão de questões, uma por tema errado, priorizando as que têm `dica_bolso`. Não existe o cartão só de leitura, porque pediria um contrato novo;
  - o simulado de domingo é o simulado de sempre, na aba Simulados, sem o horário fixo das 9h. Também não há o "refazer só os erros" na segunda;
  - o intensivão é só online, sem o plano no pacote offline. Sem rede, o app avisa que o treino precisa de conexão;
  - o horário da prova não existe no concurso, então o dia da prova mostra só a mensagem de boa sorte.
- **Push das 7h e das 20h** (worker, `intensivo-manha` e `intensivo-noite`): sai só para quem tem acesso, é da marca `fuse` e tem notificações e lembrete ligados, conta ativa, inscrição de push e o concurso na janela. Não sai na véspera nem no dia da prova. O das 20h só vai para quem não fechou o dia. A meta do push das 7h é aproximada: conta as questões novas da trilha do concurso mais as revisões vencidas, sem o foco do cargo. Por isso o número pode diferir do da tela, mas fica sempre entre 30 e 80.
- **Versão mínima:** `GET /app/versao` (pública) devolve `{ minima, atual }`, editados no superadmin (padrão 0.0.0, que não obriga ninguém a atualizar). A tela "Atualize o app" só existe a partir da 1.5.0. A 1.4.0 instalada não conhece o intensivão nem a versão mínima e continua funcionando com a API nova, porque os campos novos são só acréscimos. A mínima só deve subir para 1.5.0 depois que as duas lojas aprovarem.

## D68. Segunda marca (apostila online): contas separadas no mesmo banco (15/12/2026, planos M1 e M2)

- **Marca no usuário:** `usuarios.marca` vale `fuse` (padrão; todas as contas de antes) ou `apostila`. E-mail e CPF passam a ser únicos por marca (`usuarios_marca_email_uq`, `usuarios_marca_cpf_uq`). Por isso a mesma pessoa pode ter uma conta em cada marca, com senhas diferentes. O cadastro, o login, a redefinição de senha, o super admin e os comandos da CLI procuram só na marca `fuse`.
- **Separação:** as rotas `/apostila/*` leem só o cookie `apostila_sessao`, e as demais só o do Fuse Aprova. As guardas do Fuse Aprova (`login`, `aluno`, `acesso`, `amostra`) recusam a conta da apostila com 403, e as da apostila (`apostila_login`, `apostila`) recusam a do Fuse Aprova. Pagar uma marca não abre a outra. A compra da apostila é o pedido `apostila_online`, conferido por `exigirApostila` (402 sem pagamento). Ela não libera concurso, não entra na conciliação e não muda `usuarios.acesso`.
- **Comunicações só da marca `fuse`:** os segmentos do super admin, o push de lembretes, o e-mail de volta e o push do intensivão filtram `marca = 'fuse'`. O pagamento e o reembolso da apostila online não mandam e-mail, até a marca nova ter nome e layout (M3).
- **LGPD:** a exclusão apaga também as respostas da apostila (`apostila_respostas`). A conta da apostila ainda não tem a tela de excluir nem a de exportar: até lá, o pedido do titular é atendido pelo super admin.
- **Sem domínio:** o site da apostila online (`apps/apostila`) não entra no deploy. Fica sem domínio e sem divulgação até o dono decidir o nome e o CNPJ da segunda marca. As rotas `/api/apostila/*` já respondem na API do Fuse Aprova, mas ninguém chega a elas sem o site.

## D69. Apostila Certa: sem amostra grátis, "ensina e pergunta" e a paleta oficial (15/12/2026, pedido do dono)
- **Sem amostra:** "pagou, usou". As rotas `/apostila/amostra` e `/apostila/amostra/responder` e a tela `/amostra` saíram. Sem pagamento, nada do conteúdo abre (402).
- **Ensina e pergunta:** a matéria abre com a dica do tema (`introducao`) e depois segue aula e questão, uma de cada vez. Cada questão traz a sua mini-aula (`aula`, sem repetir o mesmo texto). O resumo solto acabou. Ao voltar, a matéria continua da 1ª questão sem marcação.
- **Paleta oficial (faixa da logo):** marinho #10192D, laranja #FC7319, azul #0AB2D0 e amarelo #FBCC1A. Laranja, azul e amarelo são fundo com texto marinho (contraste AA). Para texto e link no branco fica o azul escurecido #07788C.

## D70. Painel da Apostila Certa: aplicação separada, conta e 2FA próprios (15/12/2026, pedido do dono)
- **São duas empresas:** o painel da Apostila Certa é outra aplicação (`apps/apostila-painel`, servida em `apostilacerta.com/painel/`). Ela não importa nada do `/super` do Fuse Aprova. O layout é uma cópia, com a marca e as cores da Apostila Certa. O banco e a API continuam os mesmos (D68). As rotas são próprias: `/api/apostila/painel/*`, no cookie da apostila.
- **Quem entra:** só a conta `superadmin` da marca `apostila` (guardas `apostila_super_2fa` e `apostila_super`), sempre com TOTP. No app autenticador aparece "Apostila Certa". A sessão segue as regras do D13 (12 h no máximo, 2 h sem uso). O superadmin do Fuse Aprova não entra no painel, e o da apostila não entra em nada do Fuse Aprova: as guardas `superadmin`, `superadmin_2fa` e `conteudo` passaram a exigir a marca `fuse`.
- **Convite:** `cli apostila:convite-painel` cria a conta pendente, com e-mail provisório `convite-…@apostilacerta.invalid`, e gera um link de uso único válido por 72 h (`/painel/convite/<token>`). Nele, o dono escolhe o nome, o e-mail e a senha. O 2FA perdido é resetado com `cli superadmin:resetar-2fa --email … --marca apostila`.
- **Conta de teste:** `cli apostila:aluno-teste --email …` cria o aluno já liberado, com um pedido `apostila_online` pago de valor 0 (método manual, forma "outro"). No painel ele aparece como "teste" e fica fora da receita.
- **Telas:** visão geral (alunos, pagos, receita, Pix pendentes, ativos em 7 dias, acertos e os últimos 14 dias), alunos (busca e situação), ficha (pedidos e desempenho por disciplina) e pagamentos.

## D71. Apostila Certa: login, senha, recuperação e e-mails da marca (15/12/2026, pedido do dono)
- **Como no Fuse Aprova:** cadastro com "mostrar senha", força da senha e "Confirmar senha" (as senhas coincidem ao vivo), máscara de CPF e celular e todos os erros de uma vez. O login tem "Esqueci minha senha". A tela "Minha conta" troca a senha (confere a atual e encerra as outras sessões), baixa os dados (LGPD) e exclui a conta (senha + EXCLUIR, anonimiza e guarda os pedidos).
- **Recuperação:** `POST /apostila/auth/recuperar` responde sempre igual, só manda link para aluno da marca `apostila` (no máximo 3 por e-mail por hora) e o link `apostilacerta.com/redefinir/<token>` vale 1 h. `POST /apostila/auth/redefinir` aceita só conta de aluno da apostila, marca todos os links como usados, encerra as sessões e entra. A redefinição do Fuse Aprova passou a exigir a marca `fuse`, então um token de uma marca não serve na outra.
- **E-mails:** layout próprio (`integracoes/emailApostila.ts`), na paleta da marca, com o logo e a raposa em `apostilacerta.com/email/`. Saem na boas-vindas do cadastro, na recuperação, no pagamento confirmado (com recibo) e no reembolso. O remetente é `APOSTILA_EMAIL_FROM` (padrão "Apostila Certa <nao-responda@apostilacerta.com>"): cada mensagem pode trocar o remetente do Velomail. Nenhum e-mail da apostila cita o Fuse Aprova (teste).
- **Contato (dono, 15/12):** os dados da Fuse Agência podem aparecer; o nome Fuse Aprova, não. O site (rodapé, termos e privacidade) e os e-mails mostram `contato@fuseagencia.com.br` e o WhatsApp (42) 99929-2274.
- **Domínio de envio (15/12):** `apostilacerta.com` cadastrado no Velomail pelo MCP (domínio 17, mesma conta do fuseaprova.com.br) e verificado. DNS na Hostinger: MX e SPF em `uz-mail`, DKIM em `default._domainkey` e DMARC `p=none` com relatório para o Velomail (antes era `p=reject` sem envio). O SPF e o MX nulo da raiz ficaram como estavam. Envio de teste aceito.
- **Painel (D70):** "mostrar senha" no login e no convite, e "Confirmar senha" no convite.

## D72. Apostila Certa enxuta e produtos dentro do app (15/12/2026, decisão do dono)
- **Base de R$ 97:** todos os assuntos do edital do cargo (a mesma trilha do Fuse Aprova), mas **até 8 questões por assunto**. A escolha é estável: primeiro as da FAU com fonte, depois as inéditas com mini-aula, com o id desempatando. Antes, a apostila mostrava quase o banco inteiro (2.763 questões para Auxiliar Administrativo). Uma questão fora das 8 não é corrigida (404).
- **Produtos à parte**, preços aprovados (sugestão aceita pelo dono):
  - simulados: 10 por R$ 29, 20 por R$ 49 e 30 por R$ 67;
  - Intensivão Palmital: R$ 67;
  - combo Intensivão + 20 simulados: R$ 97.
  Os simulados e o intensivão usam as questões que passam das 8. O plano está em `docs/PLANO-APOSTILA-PRODUTOS.md`.
- **Pacotes de simulados no ar (etapa 2):**
  - Loja em `/loja`, Pix por produto e simulados em `/simulados`, só para quem já pagou a apostila.
  - Pacote pode ser comprado de novo: os créditos somam. Cada simulado começado gasta 1 crédito, na mesma transação que trava o aluno (dois toques não gastam 2). O simulado aberto volta sem gastar.
  - O estorno tira os créditos do pacote.
  - O motor é o do app (prova de 4 h ou treino), mas sem XP, liga, ofensiva nem conquista para a marca apostila.
  - O sorteio prefere as questões que a apostila não mostra; cargo com poucas questões completa com elas.
  - Preço editável em `configuracoes` (`preco_apostila_simulados_10` etc.); sem a chave, vale o padrão.
  - O painel do dono mostra o produto em cada pagamento e as vendas de cada extra.
  - Erro novo `sem_creditos` (409): o 402 continua só para "apostila não paga".
  - Intensivão e combo ficam fora da vitrine até o intensivão da apostila estar pronto.
- **Revisão de segurança (16/12/2026):**
  - Achado: trocando de cargo, o aluno via as 8 questões de cada cargo. Com 4 cargos viu 655 questões em vez de 328.
  - Correção: a 1ª escolha de cargo é livre; depois, até 3 trocas a cada 30 dias, contadas no limitador persistente (`apostila-cargo:u:<id>`).
  - O que resistiu no site no ar:
    - rotas sem login (401) e rotas de teste (404);
    - Pix de produto fora da vitrine ou inventado;
    - resposta depois de entregar o simulado;
    - painel do dono com conta de aluno (403);
    - campos extras no PATCH (ignorados);
    - questão fora das 8 (404);
    - `text/plain` no lugar de JSON;
    - cabeçalhos HSTS, CSP, X-Frame-Options e `nosniff`;
    - nada de `.env`, `.git` ou source maps expostos.


## D73. Painel da Apostila Certa com as funções do /super (16/12/2026, decisão do dono)
O dono pediu o painel da apostila "idêntico à quantidade de funções" do superadmin do Fuse Aprova. Vai em duas ondas, sempre preso à marca apostila (aluno da marca, pedido de produto da apostila; o resto responde 404).
- **Onda 1 (no ar):**
  - pagamentos com filtro e busca, CSV, reembolso pelo Asaas (uma vez só, com reconfirmação), desfazer cortesia, conferir no Asaas, cancelar Pix e reenviar e-mail;
  - no aluno: cortesia (pedido pago de R$ 0, fora da receita; só do que está à venda), bloquear e desbloquear, link de senha nova (a página `/redefinir` da apostila), encerrar sessões, liberar troca de cargo, exportar e excluir (LGPD, com reconfirmação), CSV;
  - preços editáveis com reconfirmação (chaves `preco_apostila_online` e `preco_<extra>`);
  - histórico das ações das contas da marca apostila (a equipe do Fuse Aprova não aparece).
- **Onda 2:** equipe (convidar outro admin), comunicação por e-mail, webhooks, saldo e extrato do Asaas e financeiro.
- **Fica no Fuse Aprova:** radar de concursos, sorteio do Instagram, chaves da IA, concursos e edição do banco de questões. São do produto Fuse; o dono decide se quer alguma delas na apostila.

## D74. Abrir concurso por comando e uma banca por concurso (16/12/2026)
- **Uma banca por concurso (decisão do dono):** o aluno só vê questões de prova da banca contratada para o concurso dele (Itapema = só FURB). Faltou material, busca-se mais prova da mesma banca; nunca se completa com outra. As autorais (lei e história locais) continuam valendo.
- **`concurso:montar --concurso <slug> [--confirmar]`:** cria o concurso, grava os cargos do edital e liga o modo edital, tudo numa transação. A trilha nasce vazia e o `conteudo:aplicar --concurso <slug>` a monta só com as questões da banca (clonar a de Palmital deixaria unidades em dobro). O concurso nasce **inativo**; quem abre é o dono, no painel. Sem `--confirmar` só simula. Rodar de novo atualiza, e concurso ativo é recusado.
- **Dados:** `packages/shared/src/editais/<concurso>/montagem.ts`, registrados em `editais/montagens.ts`. O conteúdo programático sai do PDF pelo `gerar.py` do edital.
- **Itapema (primeiro uso):** Informática entra no bloco de Conhecimentos Gerais, porque o app tem 4 blocos. Os 5 postos do Agente Comunitário de Saúde são um cargo só (o código do edital é o mesmo).

## D75. Belmonte e Vargem, profissões novas e matéria fora da prova (16/12/2026)
- **Belmonte-SC (AMEOSC, prova 17/01/2027):** o Concurso 009/2026 e o Processo Seletivo 010/2026 são um concurso só no app (mesma banca, mesmo dia). Os cargos do seletivo têm "(Processo Seletivo)" no nome, porque a prova é outra (20 questões).
- **Vargem-SC (FEPESE, prova 31/01/2027):** 42 cargos, com as Retificações 01 e 02. Legislação Municipal entra no bloco de Conhecimentos Gerais; Higiene e Segurança no Trabalho entra no de Específicos, onde estão esses temas.
- **Matéria fora da prova:** se o cargo do edital tem 0 questão de Português, Matemática ou Gerais, a unidade dela não aparece na trilha. Palmital não muda (todo cargo tem as três).
- **Profissões novas (D46):** educação física, Libras, apoio escolar, gestão escolar, direito, engenharia civil, terapia ocupacional, merenda, encanador e almoxarife. Só pegam nomes de cargo que antes ficavam sem profissão, e nenhum cargo de Palmital usa essas profissões.
- **Seleção por concurso (acervo):** `ferramentas/selecionar.py` separa, dos lotes da banca, só as questões dos cargos do concurso, para resolver primeiro o que ele usa.

## D76. Provas antigas também, com as mais novas primeiro (16/12/2026, decisão do dono)
- **Regra:** o acervo passa a aceitar provas desde 2010 em todas as bancas (antes, de 2021 ou 2022 em diante). A banca cobra do mesmo jeito, e o concurso ganha muito mais questões.
- **Ordem no app:** entre as questões que o aluno ainda não respondeu, as da prova mais nova vêm primeiro; quando elas acabam, vêm as mais antigas. Dentro do mesmo ano o sorteio continua aleatório; a autoral vem depois das questões de prova real, que mostram o estilo da banca. Vale para todos os concursos, Palmital incluído, porque o ano já fica em `provas_origem.ano`.
- **Prova antiga:** a questão que depende de regra ortográfica anterior a 2016, de lei que mudou ou de "atualidade" da época vai para revisão (`des:true`), nunca para o aluno.

## D77. Vários concursos: venda por concurso, vitrine pública e auditoria antes de vender (17/12/2026, plano autorizado pelo dono)
- **Venda (`concursos.venda`):** `em_preparacao` (não vende), `vendendo` e `vendas_encerradas`. Só o superadmin muda. A venda vai até o fim do dia da prova (São Paulo): depois disso o concurso conta como encerrado, sem precisar mudar nada. Concurso novo nasce `em_preparacao`; a migração 0034 deixa Palmital `vendendo`.
- **Vitrine pública:** `GET /publico/concursos` e `/publico/concursos/:slug`, sem login, só de concurso `vendendo` ou `em_preparacao` que tenha o edital público (`concursos.edital` ou o `edital` do pacote). Landing com "Concursos abertos" logo depois do Hero; páginas `/concursos`, `/concursos/:slug` e `/concursos/:slug/descubra-seu-cargo`, só no site. O Descubra seu cargo de Palmital continua em `/descubra-seu-cargo`.
- **Brasão (decisão do dono):** só o do município, nunca a logo da gestão, e sempre com o aviso "Curso preparatório independente, sem vínculo com a prefeitura ou com a banca". Arquivo em `ARQUIVOS_DIR/brasoes/`, servido em `/api/publico/brasoes/:nome`.
- **Compra do concurso certo:** antes do Pix e do cartão, o aluno marca "Conferi" na caixa "Você está comprando" (brasão, concurso, cargo, banca e data da prova). Quem comprou o errado é transferido pelo superadmin em até 7 dias do pagamento (`POST /super/pagamentos/:id/transferir`), sem estorno e com auditoria (`pedido.transferir`).
- **Faixa do concurso:** a trilha e os simulados mostram o concurso ativo com o botão Trocar só para quem acompanha 2 ou mais concursos. Com um só não há o que confundir, e a tela de quem estuda só Palmital fica igual ao design. Trocar de concurso em Meus concursos pede confirmação.
- **Questões da Quest:** a prova tem `fonte = quest` e entra em quarentena (D57). A mesma questão em várias provas fica em `questoes_provas`; a repetida (mesma impressão digital `hash_texto` e mesma banca) não entra de novo, só ganha a prova nova. O foco do cargo (D46) considera todas as provas da questão. A questão publicada da Quest pode vir sem dica, explicação e dica de bolso; o aluno vê "Gabarito oficial: X." e a dica do assunto.
- **Auditoria antes de abrir a venda:** `concurso:auditar --concurso <slug>` confere, por cargo, 200+ questões da profissão no específico, zero de outra profissão (na trilha sem foco e no simulado), 70%+ dos temas do edital com 5+ questões, o simulado montando inteiro e 100% da banca do concurso. Sai com erro se um cargo falhar. Depois, 20 questões sorteadas por cargo são conferidas à mão, e o dono decide abrir a venda.
- **App nativo:** não tem vitrine, compra nem transferência; o `build:app` falha se o bundle levar esses textos (`scripts/conferir-app-nativo.mjs`).

## D78. Chance de cair de cada questão e de cada assunto (17/12/2026, pedido do dono)
- **Objetivo:** usar o histórico de repetição (a mesma questão em várias provas e os assuntos que mais caem) para reforçar o estudo. Depois que o aluno responde, a folha mostra "Chance de cair: Alta/Média/Baixa", a frase explicativa e a nota "Com base nas provas anteriores, não é garantia."
- **O que conta:** as provas da banca do concurso do aluno (D58, D74), a principal da questão e as de `questoes_provas`; questões com o mesmo `hash_texto` contam como uma só. Prova `retirada` não conta; `quarentena` conta (é histórico real), mas a questão continua aparecendo só se já aparecia. Questão `retirada` também não conta.
- **Limiares (regra pura `nivelChance` em `packages/shared/src/chanceDeCair.ts`):**
  - **Alta:** caiu em 3 ou mais provas da banca, ou em 2 ou mais da profissão do cargo do aluno (D46), ou o assunto está entre os 20% que mais caem na banca;
  - **Média:** caiu em 2 provas, ou o assunto está entre os 50% que mais caem;
  - **Baixa:** o resto.
  - O percentil do assunto é a fração dos assuntos da mesma disciplina (e, no específico, da mesma área do cargo) que caem tanto quanto ele ou mais (`cume_dist`). Sem acesso aos dados da produção, os limiares ficaram os propostos; depois do primeiro cálculo na produção, vale olhar a distribuição (se "Alta" passar de uns 40% das questões, subir o corte do assunto para 10%).
- **Sem histórico, sem selo:** questão autoral ou sem prova da banca vem com `chance: null`.
- **Sem o nome da banca (conflito com o pedido):** o exemplo do pedido era "Já caiu em 7 provas da FURB", mas a D27 proíbe nome de banca nas telas (política da Play Store). A frase fica "Já caiu em 7 provas da banca do seu concurso, 3 delas para o seu cargo; a última em 2025." e o destaque, "Assunto que mais cai na banca". Se o dono quiser o nome, é só trocar `fraseChance` e o texto do selo.
- **Tabelas materializadas (migração 0035):** `incidencia_questao` (questão × chave da banca: provas, provas por profissão em jsonb e último ano) e `incidencia_assunto` (banca × assunto × área: aparições, provas e percentil). `recalcularIncidencia` (`@fuse/db`) apaga e refaz as duas numa transação, em SQL; só as provas passam pela memória (profissão do cargo pela regra em JS e a chave da banca). Roda no job novo `incidencia` do worker (todo dia às 4h45, São Paulo) e no fim do `conteudo:aplicar`.
- **API:** `chance: { nivel, provas, provasDoCargo, ultimoAno, assuntoMaisCai }` (Zod `ChanceDeCair`, opcional em `CorrecaoQuestao`) vai só na resposta de `POST /sessoes/:id/responder` (lição, revisão, reforço e intensivo) e no resultado do simulado entregue. Nunca na questão antes da resposta, no simulado em andamento nem no pacote offline. Na correção instantânea (D28), o selo chega quando a API confirma.
- **Reforço:**
  - a revisão espaçada põe primeiro, entre as vencidas, as de chance alta (todas as da fila são erros do aluno); depois, as mais atrasadas, como antes. As regras de etapa, vidas e XP não mudam;
  - **"Mais cobradas"** (`POST /reforco/iniciar` com `maisCobradas: true`, botão MAIS COBRADAS em Meu desempenho, só quando há questões): até 10 questões de chance alta dos temas da trilha do aluno (com a área e o foco do cargo), que ele ainda não acertou. É uma sessão `reforco` (sem vidas, XP da revisão, erros vão para a revisão), para não criar regra nova;
  - em Meu desempenho, o tema entre os 20% que mais caem ganha o chip "Assunto que mais cai na banca".
- **Palmital:** muda só o selo e o reforço (ordem da revisão, botão e chip). O teste de não regressão passa sem mudança. O app nativo recebe o selo (não é venda).

## D79: liberar as questões da Quest por concurso (18/12/2026)

As provas da Quest entram em quarentena (D77). O dono decidiu liberá-las **por concurso**: o comando `concurso:liberar --concurso <slug> [--confirmar]` tira da quarentena só as provas `fonte = quest` das bancas do concurso (D58) e remonta a trilha **desse** concurso, que precisa estar inativo (remontar a trilha de um concurso aberto mexeria no progresso de quem já estuda). A banca da FAU nunca é liberada por esse comando, para Palmital continuar igual. Sem `--confirmar`, só simula. Depois: `concurso:auditar` e, se passar, abrir a venda (decisão do dono: abrir assim que passar).

## D80. Profissão Guarda Municipal (18/12/2026, decisão do dono)
- Profissão `guarda_municipal` em `packages/shared/src/profissoes.ts` (criada no edital de Sengés-PR, lote A), usada também nos concursos de Guarda Municipal do lote B: Balneário Camboriú-SC, Sapucaia do Sul-RS e a Guarda de Cláudio-MG.
- Detecção pelo nome do cargo da prova antiga: "guarda municipal", "guarda civil municipal", "guarda civil", "GCM" e "agente de segurança municipal". Não casa com vigia/vigilante, e vigia continua só `vigia` (teste em `profissoes.test.ts`).
- Motivo: a profissão escolhe as provas antigas da parte específica; usar `vigia` traria questões de vigilância patrimonial, que não são o conteúdo da guarda (Lei 13.022/2014, legislação de trânsito e direitos humanos).
## D81: auditoria sem a lista de temas do edital vira aviso (18/12/2026)

Os pacotes dos concursos novos ainda não trazem `temasDoEdital` por cargo. Sem essa lista não há o que medir, e a regra dos 70% de temas cobertos reprovaria todos os cargos. Enquanto a lista não existir, a falta dela é um **aviso** na saída do `concurso:auditar`, e não reprova o cargo. Continuam reprovando: menos de 200 questões da profissão, questão de outra profissão, questão de outra banca e simulado que não monta. Quando um pacote listar os temas, a regra dos 70% volta a valer para ele. Pendente: gerar `temasDoEdital` dos concursos novos a partir do conteúdo programático.

## D82: autorais no estilo da banca para cargo sem volume, em todo concurso (18/12/2026)

Regra do dono para todas as bancas: quando um cargo não alcança 200 questões da profissão só com provas da banca do concurso (D58), ele é completado com **questões autorais do Fuse Aprova**, escritas no estilo da banca e baseadas em fontes reais (legislação, conteúdo programático do edital, doutrina), como nas lacunas de Palmital. A autoral nunca é atribuída à banca nem a uma prova real; fica marcada como própria. Primeiro caso previsto: Cascavel-PR (FAFIPA), quando sair o edital.

## D84: vendas avisadas ao Meta pela central do painel (18/12/2026, decisão do dono)
- **Problema:** em 30 dias, R$ 570 em "turbinar post" com objetivo de cliques e nenhuma compra registrada no Meta. Sem saber quem compra, o Meta entrega para quem clica.
- **Como fica:** no cadastro e no pagamento confirmado (só a marca Fuse Aprova), a API avisa a central de vendas do painel de campanhas (`POST /campanhas/api/vendas/evento`) com a chave do MCP do painel (`CAMPANHAS_MCP_CHAVE`). É o painel que repassa ao Meta pela API de Conversões, com e-mail, celular e id criptografados (SHA-256). Nada roda no navegador do aluno: não há pixel no site.
- **Atribuição:** o site guarda o `fbclid` (formato fbc) e o `utm_campaign` do link do anúncio por 28 dias (`apps/web/src/app/origemAnuncio.ts`), e o cadastro leva os dois. A compra herda a campanha do cadastro do mesmo aluno, no painel.
- **Falhas:** o aviso sai sem esperar. Faz 3 tentativas e depois vai para o log; nunca atrasa nem derruba o cadastro ou o pagamento. O mesmo `event_id` (`cadastro-<usuário>`, `compra-<pedido>`) não conta duas vezes.
- **Campanhas:** são criadas pelo painel sempre pausadas, com teto de R$ 50/dia, e só são ativadas com o ok do dono. Otimizam para cadastro até haver 10 a 15 compras por semana; depois, para compra.

## D85: preço próprio por concurso, promoção com data e grupo de estudos (19/12/2026, decisão do dono)
- **Pedido do dono:** cada concurso com o seu preço e a sua promoção ao mesmo tempo (ex.: Palmital a R$ 197 e Itapema a R$ 297), escada 197 → 297 nos concursos novos e um grupo de estudos do WhatsApp por concurso.
- **Modelo (migração 0038):** `concursos.preco_centavos` (cheio), `preco_de_centavos` (riscado), `promo_centavos` e `promo_ate` (date), todas opcionais. **Tudo nulo = vale o preço global da D23** (`configuracoes.precos` ou o `.env`), então Palmital, sem nada gravado, continua exatamente como antes.
- **Regra pura** (`packages/shared/src/precos.ts`): `precoVigenteConcurso({ global, concurso, agora })` devolve `{ centavos, deCentavos, promoAte }`. A promoção vale até 23:59 de `promo_ate` em São Paulo e depois volta sozinha ao cheio (sem job). O riscado é o próprio do concurso; sem ele, na promoção, é o preço cheio; sem preço próprio, o riscado global; e só aparece se for maior que o preço. `precoParaAluno`: quem já pagou outro concurso paga o **menor** entre o adicional global e o vigente do concurso. O cupom vem por cima, com o mínimo de sempre. Pix e cartão (parcelas) usam o mesmo valor.
- **Pix pendentes:** salvar o preço de um concurso roda `sincronizarPixPendentes(deps, agora, { concursoId })`, que cancela no Asaas só os Pix daquele concurso cujo valor mudou. A mudança global continua refazendo todos.
- **Superadmin:** em Preços e cupons, o cartão "Preço de cada concurso" lista os concursos vendendo e em preparação (cheio, riscado, promoção, promoção até, o que vale agora e os Pix pendentes) e edita com motivo e reconfirmação. Auditoria `concurso.preco` (antes e depois). Promoção com o último dia já passado é recusada.
- **Rotas e MCP** (`/api/mcp`, as rotas viram ferramentas com o mesmo nome):
  - `superConcursosPrecos` (GET `/super/concursos-precos`) e `superConcursoPreco` (GET `/super/concursos-precos/:slug`): leitura, qualquer chave;
  - `superConcursoPrecoSalvar` (PUT `/super/concursos-precos/:slug`, grupo `precos`): `params.slug`, `corpo { precoCentavos, precoDeCentavos, promoCentavos, promoAte, motivo }`, centavos ou null, `promoAte` em AAAA-MM-DD;
  - `superConcursoGrupoSalvar` (PUT `/super/concursos-precos/:slug/grupo`, grupo `precos`): `corpo { url, motivo }`, só link `https://chat.whatsapp.com/...`; `url: null` tira. Auditoria `concurso.grupo`.
- **Grupo de estudos:** é o link de `concursos.links` que aponta para `chat.whatsapp.com` (título "Grupo de estudos (WhatsApp)"); gravar troca o anterior. A página pública `/concursos/:slug` mostra "Entrar no grupo de estudos do concurso (grátis)".
- **Vitrine e venda:** `GET /publico/concursos` e `/publico/concursos/:slug` trazem `precoCentavos`, `precoDeCentavos`, `promoAte` e `grupoUrl`. A página do concurso mostra o preço ("R$ 197 até 21/12", com o riscado). `GET /me/concursos` traz o riscado e a promoção de cada concurso, e a tela de pagamento e a caixa "Você está comprando" mostram o preço do concurso escolhido. O app nativo continua sem vitrine e sem preço.
- **Link dos anúncios:** `https://www.fuseaprova.com.br/cadastro?concurso=<slug>` (ex.: `?concurso=itapema-sc-2026`). A conta nasce naquele concurso (se estiver vendendo; senão, no padrão) e vai direto para o pagamento dele, sem a escolha de concurso. A resposta do cadastro diz se o concurso foi honrado (`concursoDoAnuncio`). Os parâmetros do Meta (`fbclid`, `utm_campaign`, D84) podem ir junto. O botão "Estudar para este concurso" da página pública usa o mesmo link para quem não tem conta.

## D83: cargo que só falha na cobertura de temas abre a venda (19/12/2026)

Decisão do dono: um cargo com 200 ou mais questões da profissão, nenhuma de outra profissão, só da banca do concurso e com o simulado montando **abre a venda** mesmo cobrindo menos de 70% dos temas do edital. Os temas que faltam são completados depois com autorais (D82). O `concurso:auditar` continua mostrando a cobertura; o script de abertura trata "só temas" como aprovado.

## D86: biblioteca de autorais por profissão e prova sem específicos (20/12/2026, pedido do dono: abrir os concursos em preparação)

- **Biblioteca:** a autoral vale para a profissão, não para o edital. `packages/shared/src/editais/biblioteca.ts` diz quais profissões estudam cada assunto, e `comBiblioteca` traduz para os cargos dos concursos de `CONCURSOS_COM_BIBLIOTECA`. Os arquivos novos ficam em `dados/autorais/biblioteca/` (regras no `LEIA-ME.md`, conferência com `conferir.py`). Palmital fica de fora e não muda.
- **Como ligar:** `autorais:biblioteca <pasta> [--concurso <slug,slug>] --confirmar` cria as seções e importa o que falta, sem duplicar.
- **Prova sem específicos:** 72 cargos (quase todos de ensino fundamental, com prova prática) não têm conhecimentos específicos na objetiva. A auditoria pedia 200 questões da profissão mesmo assim; agora pede 200 das matérias que a prova tem, e a trilha desses cargos não mostra a unidade da área.

## D87: "Encontre o seu cargo" para todos os editais (20/12/2026, pedido do dono)

- `/descubra-seu-cargo` escolhe o concurso (busca por cidade; `?meu=1` vai direto ao do aluno; `?cargo=` continua abrindo a conferência antiga de Palmital). `/concursos/<slug>/descubra-seu-cargo` faz as perguntas uma a uma, no site e no app.
- As perguntas dependem do edital (`packages/shared/src/editais/perfil.ts`): escolaridade, formação (só os cursos que o edital pede), conselho, pós, CNH, sexo, altura, idade, experiência e residência só quando mudam o resultado daquele edital; depois área de interesse e prioridade (salário, vagas ou horas).
- **Sexo** só é perguntado onde o edital separa vagas ou altura por sexo, com o motivo na tela e a opção "Prefiro não dizer". Nunca recomenda profissão por sexo. Nada do perfil é guardado.
- O resultado separa "Você atende", "Falta conferir" e "Não atende", sempre com o texto literal do edital. Só diz "não atende" quando o texto é claro. O botão leva à compra (site), troca o cargo (quem já estuda o concurso) ou avisa que o cargo abre em breve; o app não vende (D20).

## D88: Palmital fica em R$ 197 até a prova (20/12/2026, decisão do dono)

O dono decidiu manter Palmital em R$ 197 até a prova (21/02/2027), sem subir para R$ 297 e sem baixar. A divulgação não fala mais em "depois vai para R$ 297" no caso de Palmital. No sistema não muda nada: Palmital não tem preço próprio e segue o preço global (`PRICE_CENTS=19700`), sem promoção com data. Os outros concursos seguem a escada da D85 (R$ 197 até a data do calendário, depois R$ 297).

## D89: apostila online no cartão em até 3x sem juros (23/12/2026, decisão do dono)

A Apostila Certa (R$ 97) aceita, além do Pix, o cartão em 1 a 3 parcelas sem juros, como dizem os anúncios de Palmital. `POST /apostila/cartao` cria o parcelamento no Asaas e devolve a página dele, onde o aluno digita o cartão; o webhook libera como no Pix. O que for pago primeiro cancela a outra cobrança. A taxa do Asaas fica com o dono. Vale só para a apostila: os pacotes de simulados seguem no Pix.

## D90: Cascavel-PR aberto antes das inscrições (24/12/2026, pedido do dono)

- Concurso `cascavel-pr-2026` (Edital nº 440/2026, FAFIPA, 28 cargos, inscrições de 01 a 31/01/2027, prova em 28/02/2027) no ar com venda aberta. Preço pela D85, nível B: R$ 197 até 08/02/2027 e R$ 297 depois.
- **Autorais próprias (210):** Lei Orgânica, Estatuto (Lei 2.215/1991), Constituição, improbidade, leis federais e saúde pública, em `dados/autorais/cascavel-pr-2026/`. Entraram também as da biblioteca (D86).
- **Lei Municipal nº 3.800/2004 (Plano de Cargos):** cai na prova, mas só foi achada a versão original, de 2004. Não há questões dela até aparecer a versão consolidada: ensinar texto revogado é pior que faltar.
- **Regra de abertura:** a da D83 (200 ou mais questões da profissão, nenhuma de outra, só da banca, com o simulado montando). Cargo abaixo disso aparece como "em breve" e abre depois de receber autorais.
- **Biblioteca:** novos assuntos `bib-farmacia-tecnico`, `bib-pedreiro-medidas-concreto` `bib-pedreiro-alvenaria-acabamento` e `bib-engenharia-obras-projetos` (Engenheiro Civil e Arquiteto), que servem a qualquer concurso com essas profissões.
- **Outros concursos:** a biblioteca foi publicada em produção em todos os concursos que a usam, e 96 cargos passaram a vender em 15 concursos. Ficaram fechados, mesmo passando na conta, os cargos em que as questões não são da área (em Santa Teresa-ES: Bibliotecário, Biomédico, técnicos de segurança e de turismo, defesa civil, mobilidade e médicos especialistas; no CONISCA: Auxiliar de Serviços Diversos; em Birigui: Acupunturista, Museólogo, técnicos de edificações e de segurança; em Itu: Economista; em Penápolis: técnico de segurança).
- `concurso:auditar --todos` audita também os cargos fechados, para saber quais já podem abrir.

## D91: Apostila Certa com cadastro provisório (25/12/2026, pedido do dono)

- **Motivo:** os anúncios de 23 a 25/12 levaram 160 visitas ao site e nenhum cadastro. O formulário pedia seis campos, com CPF e senha repetida, antes de a pessoa ver o pagamento.
- **Cadastro:** só nome, e-mail, WhatsApp e senha (com o olho para conferir). O aceite dos termos é o botão de criar a conta, com o aviso logo acima. A tela diz o preço, que a conta é grátis e os 7 dias para desistir.
- **Na hora de pagar:** a conta provisória completa o nome e o CPF (`PUT /apostila/me/dados`), e em seguida saem o Pix e o cartão. O CPF entra uma vez só e continua único na marca; corrigir é com o atendimento.
- **Sem migração:** a coluna do CPF já aceitava vazio. Contas antigas seguem iguais. Vale só para a Apostila Certa: o cadastro do Fuse Aprova não mudou.

## D92: pixel próprio da Apostila Certa (25/12/2026, pedido do dono)

- **Como na D84:** o servidor avisa o painel de campanhas no cadastro e na compra, e o painel repassa à Meta pela API de Conversões. Nada da Meta roda no navegador (sem CDN e sem mudar a CSP).
- **Pixels separados:** cada aviso leva a origem (`fuseaprova` ou `apostilacerta`), e o painel guarda um pixel por origem (`configurar_vendas` com `origem`). Campanha nova usa o pixel do site do link.
- **Origem do anúncio:** a Apostila Certa guarda `fbclid` e `utm_campaign` por 28 dias em `apostila-origem`, e o cadastro leva os dois.
- **Política de privacidade:** a frase "não usamos anúncios de terceiros" saiu. O texto novo diz o que vai para a Meta (e-mail, celular e id em hash, IP, navegador, código do anúncio e valor) e o que não vai (nome, CPF, senha, cargo e respostas). Os termos da apostila ganharam versão própria (`VERSAO_TERMOS_APOSTILA`).
- **Oposição (LGPD):** quem pedir pelo contato deve ser atendido à mão; não há botão para isso.
- **Pixel pendente:** a Meta só cria um pixel por conta de anúncio pela API e negou o segundo (#10). Até ele ser criado à mão, `apostilacerta` está no painel com pixel "nenhum": os eventos ficam guardados na central, não vão à Meta e nunca usam o pixel do Fuse Aprova.
- **Pixel ligado (28/12/2026):** criado pelo dono, id 3758120261009599, ligado à origem `apostilacerta` no painel.

## D93: painéis da equipe no Fuse Control (25/12/2026, decisão do dono)
- `/api/fuse-admin/v1/internal/*` traz as mesmas rotas e handlers do `/super`, do `/admin` e do painel da Apostila Certa, atrás da assinatura HMAC do conector. Login e 2FA próprios do site ficam de fora.
- Quem age é o superadmin ativo mais antigo com 2FA, um por marca. O código das ações sensíveis é pedido pelo Fuse Control; a auditoria do `/super` sai com `via: fuse-control`.
- Arquivo (comprovante, imagem de questão) vem em JSON como data URL, porque a assinatura cobre o corpo em texto. Tipo e limite de tamanho são os mesmos do site.
- Os painéis do site continuam no ar.

## D94: link da inscrição oficial na página do concurso (26/12/2026, pedido do dono)

- `/concursos/<slug>` mostra, logo abaixo do título, o cartão "Inscrição oficial", com o prazo e o botão para a página do concurso na banca. Antes o link só aparecia no fim, em "Documentos oficiais".
- O link sai de `edital.links` (`linksDeInscricao`): fica a página da banca, sem PDF nem site da prefeitura. Concurso com dois editais mostra os dois.
- Inscrição ainda não aberta ou já encerrada: o botão vira "Página oficial do concurso", com a data.
- **Concurso novo:** o primeiro link do edital deve ser a página do concurso na banca, nunca a página inicial dela.

## D95: concurso com a prova suspensa (26/12/2026, decisão do dono)

- São Gonçalo-RJ: a Retificação nº 04 (18/12/2026) suspendeu a prova por decisão judicial. O concurso fica sem data da prova e **a venda continua aberta** (sem data, vale a situação `vendendo`).
- O edital público ganhou o campo opcional `aviso` (título e texto), mostrado no alto de `/concursos/<slug>`.
- Sem data não há contagem de dias nem Intensivão. Quando sair a nova data: preencher a data da prova e tirar o aviso.

## D96: convite pessoal com desconto (26/12/2026, pedido do dono)

- Campanha "presente de Natal": R$ 100 de desconto (R$ 197 por R$ 97), por 3 dias, no Pix ou em até 2x no cartão, só para quem está no grupo de Palmital ou se cadastrou e não pagou. Aluno pagante nunca recebe.
- O cupom ganhou `celular`, `cpf` e `parcelas_max`. Cada pessoa tem o seu código, com 1 uso. Quem já tem cadastro: vale só no CPF dele. Quem não tem: a conta precisa ter o WhatsApp convidado, e a primeira cobrança prende o convite ao CPF.
- O Pix gerado antes do fim do prazo segue pagável até vencer (24 h).
- Lembretes pelo painel de campanhas, que para de escrever a quem comprar (evento `compra`), pagar por fora (evento `parar`), responder ou pedir para sair.

## D97: Palmital a R$ 247 no Pix ou R$ 297 em até 10x (26/12/2026, decisão do dono)

- Substitui a D88 (Palmital em R$ 197 até a prova). Os R$ 197 valem até 03/01/2027; em 04/01 o preço vira sozinho.
- `concursos` ganhou `cartao_centavos` e `cartao_parcelas`: preço cheio próprio no cartão e máximo de parcelas (até 10). Vazios, o cartão custa o mesmo que o Pix, em até 6x. Durante a promoção, o cartão acompanha o Pix.
- Com preço maior no cartão, a tela não diz "sem juros".
- A página inicial mostra o preço de Palmital, e não mais o geral. Os termos deixaram de dizer que o pagamento é só por Pix.

## D98: Campina Grande-PB no ar, com revisão da profissão além da auditoria (27/12/2026, autorizado pelo dono)

- Concurso `campina-grande-pb-2026` (Idecan, 80 cargos, 1.005 vagas, inscrições até 20/01/2027, provas em 20 e 21/02; Guarda e Trânsito em 28/02) com venda aberta. Preço pela D85: R$ 197 até 31/01/2027 e R$ 297 depois.
- Entraram 6.629 questões da banca, 5.571 publicadas. A auditoria aprovou 56 cargos.
- Destes, 11 ficaram desligados na revisão: os 8 de Músico, Técnico em Turismo, Intérprete de Libras e Zootecnista. Passavam só com questões administrativas ou de área vizinha; a banca quase não tem questão da profissão. Ficam 45 cargos abertos.
- **Concurso novo:** depois da auditoria, conferir se a contagem "Profissão" é mesmo da profissão. Cargo ligado a `administrativo` ou a uma área vizinha por falta de opção passa sem merecer.
- Autorais no estilo da banca podem abrir os cargos desligados.

## D99: Gramado-RS no ar com 16 de 18 cargos (27/12/2026, autorizado pelo dono)

- Concurso `gramado-rs-2026` (Consulplan, 18 cargos, 190 vagas, inscrições de 28/12/2026 a 28/01/2027, prova em 07/03/2027) com venda aberta. Preço pela D85: R$ 197 até 15/02/2027 e R$ 297 depois.
- A auditoria aprovou os 18 cargos, mas "professor" junta todas as disciplinas. Na revisão da D98, Professor de Espanhol (14 questões da matéria) e Professor de Música (68) ficaram desligados.
- História (180), Inglês (179) e Geografia (167) abriram: somam as 2.125 questões pedagógicas da banca.
- A banca não tem questões das leis municipais de Gramado, que caem em Legislação. Falta escrever autorais.

## D100: autorais de Gramado e biblioteca nos concursos novos (27/12/2026, pedido do dono)

- 211 autorais no estilo Consulplan (`dados/autorais/gramado-rs-2026/`): leis de Gramado (89), Espanhol (60) e Música (62). Com elas, Professor de Espanhol e Professor de Música abriram: Gramado tem os 18 cargos no ar.
- O formato autoral aceita 4 ou 5 alternativas, conforme a banca. O arquivo inteiro usa o mesmo número.
- **Concurso novo precisa de `autorais:biblioteca`** (D86) depois de montar: estar em `CONCURSOS_COM_BIBLIOTECA` não basta. Faltava em Campina Grande e em Gramado. Na VPS: `/srv/quest-privado/ligar_bib.sh <slug>...`.
- Com a biblioteca, Campina Grande abriu mais 3 cargos (Administrador e Inspetor Sanitário nas habilitações Arquiteto e Engenharia de Produção): 48 de 80. Continuam desligados os da revisão da D98 e o Condutor de Veículo de Urgência II, porque o edital cobra clínica de emergência e o banco só tem trânsito e primeiros socorros.

## D101: Corumbaíba-GO e Campo Limpo de Goiás-GO no ar (27/12/2026, pedido do dono)

- Banca Itame, 4 alternativas. 10.697 questões gravadas, 8.501 publicadas. Palmital conferido igual antes e depois.
- `corumbaiba-go-2026`: 45 cargos, 209 vagas, venda em 30 cargos, inscrições de 04 a 26/01/2027, prova em 07/03/2027. R$ 197 até 15/02/2027 e R$ 297 depois.
- `campo-limpo-de-goias-go-2026`: 21 cargos, 105 vagas, inscrições até 21/01/2027, prova em 14/03/2027. Venda em 18 cargos. R$ 197 até 22/02/2027 e R$ 297 depois.
- Autorais de Corumbaíba: Eletricista (38), Encanador (36), Cuidador de Idosos (42) e um bloco de rotina e segurança (48) para os nove cargos da prova de alfabetizado, que têm o mesmo conteúdo no edital.
- Revisão da D98 em Corumbaíba: ficam desligados Biomédico (só questões de farmácia), Soldador (só de mecânico) e os professores de Ciências, História, Letras e Matemática (o edital cobra a matéria, e as questões são pedagógicas).
- Eletricista e Encanador continuam abaixo de 200 questões, mesmo com as autorais.
- **Leis municipais:** sem autorais. Os portais oficiais recusam leitura automática (403/406) e o único texto achado, a LC 006/2008 de Campo Limpo, não tem como ser confirmado como vigente.
- `tituloDoConcurso` agora diz "Prefeitura e Câmara" quando o edital é dos dois órgãos.

## D102: mais 14 concursos no ar (27/12/2026, pedido do dono)

R$ 197 até a data da tabela e R$ 297 depois (D85). Palmital conferido igual antes e depois.

| Concurso | Banca | Cargos abertos | Prova | R$ 197 até |
|---|---|---|---|---|
| `itaitinga-ce-2026` | IDIB | 19 de 52 | 21/03/2027 | 01/03/2027 |
| `solonopole-ce-2026` | IDIB | 21 de 43 | 04/04/2027 | 15/03/2027 |
| `silvania-go-2026` | Fundação Aroeira | 27 de 64 | 04/04/2027 | 15/03/2027 |
| `guaraciaba-sc-2026` | AMEOSC | 5 de 5 | 07/02/2027 | 18/01/2027 |
| `balneario-rincao-sc-2026` | Legalle | 11 de 15 | 13/02/2027 | 24/01/2027 |
| `capao-bonito-do-sul-rs-2026` | Legalle | 19 de 27 | 14/02/2027 | 25/01/2027 |
| `camara-cuiaba-mt-2026` | Selecon | 7 de 11 | 21/02/2027 | 01/02/2027 |
| `nova-mamore-ro-2026` | IBGP | 23 de 28 | 21/02/2027 | 01/02/2027 |
| `kalore-pr-2026` | Univida | 34 de 53 | 28/02/2027 | 08/02/2027 |
| `paraguacu-mg-2026` | IBDO | 5 de 23 | 28/02/2027 | 08/02/2027 |
| `gloria-do-goita-pe-2026` | Igeduc | 1 de 1 | 14/03/2027 | 22/02/2027 |
| `parnaiba-pi-2026` | Igeduc | 1 de 1 | 11/04/2027 | 22/03/2027 |
| `uniao-pi-2026` | Copese-UFPI | 13 de 30 | 25/04/2027 | 29/03/2027 |
| `periquito-mg-2026` | IBGP | 30 de 36 | 25/04/2027 | 05/04/2027 |

- Revisão da D98: professor de matéria específica só abre se a banca tiver a matéria (perto de 200 questões). Por isso Português e Matemática abriram em Itaitinga e Solonópole (IDIB: 1.376 e 339), e só Português em Silvânia (Aroeira: 581).
- Também ficam desligados Bioquímico e Biomédico (só farmácia), Soldador e Borracheiro (só mecânico), Agente de Trânsito e Defesa Civil (só administrativo) e Segurança do Trabalho ligada a Engenharia Civil.
- **Paraguaçu:** os cargos de nível fundamental só têm Português e Raciocínio Lógico, e a IBDO tem 129 questões das duas. Ficam desligados, mesmo aprovados pela auditoria.
- **Câmara de Cuiabá:** o edital dá 15 questões para várias disciplinas juntas. O campo `divisao` do `edital.json` guarda a divisão usada só no simulado do app (nossa, em partes quase iguais); a página mostra o que está no edital.
- **Nova Mamoré:** cargo com várias escolas virou um só, com as vagas somadas e os códigos nos requisitos.
- **Periquito:** as inscrições só abrem em 01/03/2027.
- **União** é uma das cerca de 30 cidades do SimPIAUÍ (COPESE/UFPI), que têm o mesmo regulamento e os mesmos cadernos de prova. O gerador de União serve de base para as outras.

## D103: senha do aluno definida pelo superadmin (28/12/2026, pedido do dono)

- Muitos alunos perderam o acesso ao próprio e-mail, e o link de senha não chega até eles. O superadmin troca o e-mail em "Editar dados" e agora também define a senha (`POST /super/usuarios/:id/senha`), no `/super` e no Fuse Control.
- Vale só para aluno. Conta da equipe continua pelo link de senha (S-11). Pede motivo e reconfirmação e fica na auditoria, sem a senha.
- Definir a senha encerra as sessões, invalida os links pendentes e zera o limite de tentativas de login daquele e-mail. Trocar o e-mail também invalida os links já enviados ao endereço antigo.
- Fica fora do conector de IA (MCP).

## D104: página do perfil Fuse Concursos (29/12/2026, pedido do dono)

- O Fuse Concursos é um perfil de notícias de concursos no Instagram e no Facebook. A página dele é `/fuseconcursos`, só no site, porque `/concursos` já é a vitrine do Fuse Aprova.
- Lista só os concursos com inscrição aberta hoje, pelo prazo que acaba antes, com filtro por estado. Usa os dados de `/publico/concursos`.
- O rodapé diz às claras que o perfil é da equipe do Fuse Aprova.

## D106: verificar no simulado e barrinha da chance de cair (30/12/2026, pedido do dono)

- **Verificar no simulado.** Cada questão tem VERIFICAR RESPOSTA, nos dois modos. A correção aparece na hora (verde e vermelho), sem a explicação, que fica para o resultado. Depois de verificar, a letra trava no servidor (409 em outra letra). Responder sem verificar continua valendo.
- O erro verificado entra na revisão na hora, mesmo que o simulado seja descartado; a entrega não conta de novo. A anotação passa a valer para questão verificada.
- **Barrinha.** Toda questão (trilha, revisão, reforço, intensivão, offline e simulado) mostra três barras: verde (pouco provável de cair), amarela (provável) e vermelha (muito provável), com um "i" que avisa que é probabilidade. Substitui a regra da D78 de só mostrar depois da resposta: a barra não dá pista do gabarito.
- **Corte novo.** Com o da D78, perto de 65% das questões davam "alta". Agora é alta com 3 provas da banca, 2 do cargo, 2 provas com assunto entre os 20% que mais caem, ou assunto entre os 5%. Média com 2 provas ou assunto entre os 20%. Vale também para "Mais cobradas" e para a ordem da revisão.
- Questão sem histórico (autoral) usa só o assunto, e o texto diz que ela ainda não apareceu nas provas.
- **Ajudas menores.** "Videoaula" e "Entenda o tema" viraram dois botões pequenos depois das alternativas, para não se misturar com o enunciado.

## D107: campanha de Palmital de janeiro e fevereiro (31/12/2026, pedido do dono)

- 17 vídeos novos no estilo "gigante" (`marketing/stories-palmital/src/fuse-janeiro`), de 02/01 a 14/02 (stories repetidos até 16/02; prova em 21/02/2027): Reels e Facebook às 12h, story às 18h, e oito mensagens no grupo de Palmital.
- **Preço nas peças:** R$ 247 no Pix ou R$ 297 em até 10x sem juros no cartão, a pedido do dono. O sistema não mudou: vira sozinho em 04/01, pela D97. O vídeo de 02/01 ainda anuncia R$ 197.
- Questões dos vídeos são reais da FAU, com o ano e o órgão na legenda. Nenhuma foi reescrita.
- Anúncios na Meta nascem pausados (R$ 10 por dia cada). Só ligam com o ok do dono.
- A agenda e a entrega saem de `scripts/janeiro_agenda.py`.
- **Cancelada no mesmo dia:** o dono reprovou a qualidade dos 17 vídeos. As 67 publicações foram canceladas antes de sair e os 3 anúncios seguem pausados. Os vídeos de Palmital são refeitos na linha dos v83 a v95 (`src/palmital-2027`), um piloto por vez; o molde dos concursos vale só para a expansão.
- **Aprovado em 01/01/2027:** o piloto "seis domingos" virou o padrão de Palmital. Vídeo diário de 02 a 15/01 (14 vídeos, mesma voz já gravada, peças 3D próprias em `public/img/palmital27`): Reels e Facebook às 12h, story às 18h e cinco mensagens no grupo. Textos em `roteiros/palmital-2027.json`; agenda em `scripts/palmital2027_agenda.py`. Os de 02 e 03/01 não citam o preço novo, porque o site vira em 04/01. Quatro campanhas na Meta (60 pontos, parcela, professor e agente de saúde), criadas pausadas, a R$ 10 por dia cada.
