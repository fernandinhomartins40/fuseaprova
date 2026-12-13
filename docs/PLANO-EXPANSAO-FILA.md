# Fila do Programador (plano de expansão)

Esta fila é do agente Programador. Em cada execução ele pega o primeiro item `[ ]`, faz o trabalho, testa, marca `[x]` com a data e o commit, e dá push.
Se um item for grande demais para uma execução, ele divide o item em subitens aqui mesmo e faz só o primeiro.
Os dados vão para o repositório `fuseaprova-acervo`, e o código para este.

## Frente 1: varredura

- [x] (2026-12-13) 29 bancas em `bancas.json`, de memória e com `verificado:false`: o sandbox não alcança os sites (ver PARA-O-DONO). Listar as bancas brasileiras (nacionais, regionais e municipais) em `fuseaprova-acervo/bancas.json`. Campos de cada uma:
  - `slug`, `nome`, `site` e `uf_atuacao`;
  - `url_encerrados`;
  - `publica_caderno` e `publica_gabarito_definitivo`;
  - `captcha_ou_login` e `robots_permite`;
  - `prioridade` (1 = começar), mais `observacoes`.
- [ ] BLOQUEADO (2026-12-13: proxy do sandbox dá 403 para pncp.gov.br; liberar o domínio ou rodar via Actions) Testar o PNCP: dá para achar contratos de prefeituras com bancas, para descobrir concurso antes do edital? Documentar o endpoint e um exemplo em `fontes.json`.
- [ ] BLOQUEADO (2026-12-13: 403 do proxy para queridodiario.ok.org.br) Testar o Querido Diário: dá para buscar "edital de concurso" nos diários municipais? Documentar o endpoint e um exemplo em `fontes.json`.
- [x] (2026-12-13, acervo 78390b4) Listar as páginas de "inscrições abertas" do PCI Concursos e de cada banca com prioridade 1 em `fontes.json`. 13 páginas, todas com `verificado: false`: vieram de busca na web, porque o proxy da sessão não abre os sites. Conferir no Actions (ver PARA-O-DONO).

## Coletor Python (fuseaprova-acervo/coletor)

Especificação: `fuseaprova-acervo/coletor/ESPECIFICACAO.md`. Ele substitui o `crawler extrair` e os coletores por banca em TypeScript. A coleta de verdade roda no GitHub Actions do acervo (`coleta.yml`); o sandbox do agente recebe 403 do proxy, então tudo é testado com fixtures em `coletor/testes/`.

- [x] Etapa 1 (13/12/2026, acervo 8d654e5; o catálogo real do PCI roda com `coletor.py pci --banca X` no Actions, porque o proxy desta sessão recusa o PCI): `rede.py` (robots.txt, 1 req/2 s por domínio, bloqueio, retry) e `pci.py` (catálogo do PCI, sem baixar PDF), com o comando que cataloga as bancas das ondas 1 e 2 do plano.
- [x] Etapa 2 (13/12/2026, acervo 1321138 e 4eefc11: adaptador genérico configurável em `bancas.json` e adaptador do Instituto Mais; o teste de cada site acontece na 1ª execução no Actions, que grava `verificado` ou `bloqueada` sozinha, ver PARA-O-DONO): testar o site de cada banca com `prioridade` 1 e fazer o adaptador; atualizar `bancas.json` (`verificado`, `url_encerrados`, `robots_permite`, `publica_gabarito_definitivo`) ou marcar `bloqueada`.
- [ ] BLOQUEADO Etapa 3 (código pronto e testado ponta a ponta com site falso, acervo 4eefc11; o Instituto Mais não publica cadernos e esta sessão não acessa o site, então a conferência de 3 questões depende do dono ou de uma fonte de cadernos, ver PARA-O-DONO): Instituto Mais de ponta a ponta até `extraido` (catalogar, baixar, gabarito, pareamento, extração, figuras, lotes em `trabalho/`), conferindo 3 questões à mão contra o PDF.
- [x] Etapa 4 (13/12/2026, acervo 4eefc11 e 8858595: CLI `tudo` e `coletor/LEIA-ME.md` com "Como rodar no Actions"; as execuções em lote são do workflow `coleta.yml`): rodar em lote `python coletor/coletor.py tudo --banca <slug>`, uma banca por vez, seguindo as ondas (no Actions), com `coletor/LEIA-ME.md` e a seção "Como rodar no Actions".
- [x] Etapa 5 (13/12/2026, acervo 3c937b1: `coleta.paginas_extras` em `bancas.json` lê a página do concurso no site do órgão ou no diário oficial): provas que a banca não publica mais: buscar no site da prefeitura ou câmara e no diário oficial do município.
- [x] Etapa 6 (13/12/2026, acervo 4eefc11: o `tudo` acrescenta a linha em `CUSTO.md`; o commit e o push são do workflow `coleta.yml`): ao fim de cada banca, commit `feat(coletor): banca X — N cadernos, M questões extraídas`, push e linha em `CUSTO.md`.

## Frente 2: coletores por banca

> **Regra do GitHub Actions (decisão do dono, 12/12):** o `fuseaprova-acervo` é PÚBLICO, e é nele que as automações rodam (minutos ilimitados no plano gratuito). O `fuseaprova` vai ficar privado em breve.
> - Todo workflow de coleta e de publicação fica em `fuseaprova-acervo/.github/workflows/`.
> - O código dos coletores fica no `fuseaprova` (`packages/crawler`). O workflow faz checkout dele com a secret `FUSEAPROVA_TOKEN`, que é obrigatória quando o repositório ficar privado. Se ela não existir, peça no PARA-O-DONO.md.
> - A coleta pela internet só funciona no Actions: o sandbox dos agentes na nuvem recebe 403 dos sites.
> - Nunca coloque segredo, `.env` nem dado de aluno no acervo, porque ele é público.

- [x] (2026-12-13) `ferramentas/{cegar,mostrar,conferir,pacote}.py` e `COMO-RESOLVER.md` genéricos por banca, testados com fixture; falta só o `crawler extrair` gerar `trabalho/<banca>/` (vai no item de infraestrutura) e o `assuntos-prod.tsv` (PARA-O-DONO). Ferramentas do Resolvedor:
  - Adaptar `fuseaprova-acervo/ferramentas/fau-2026/`, que tem o fluxo FAU (LEIA-ME, mostrar, conferir e pacote), para servir a qualquer banca. O resultado fica em `fuseaprova-acervo/ferramentas/`.
  - Entrada: um item `extraido` da `FILA.json`. Saída: `lotes/<banca>/lote-NNN.json` no formato do `pnpm --filter @fuse/db conteudo:aplicar`.
  - Escrever `ferramentas/COMO-RESOLVER.md` com o passo a passo do Resolvedor.

- [x] (2026-12-13) `src/bancas/` (tipos, acervo, comandos, registro), `crawler catalogar|baixar <banca>` com `--acervo`, 6 testes; registro de adaptadores vazio até o primeiro coletor. Falta o passo `extrair` (gera `trabalho/<banca>/`) — novo item abaixo. Infraestrutura: `packages/crawler/src/bancas/` com a interface comum e os comandos `crawler catalogar <banca>` e `crawler baixar <banca>`. O molde é o `fau/`. Os comandos gravam `catalogo/<banca>.json` e a `FILA.json` no acervo.
- [-] (substituído pelo coletor Python no acervo, decisão do dono em 13/12/2026) Comando `crawler extrair <banca>`: PDFs `baixado` → `trabalho/<banca>/lote-NNN.json` (formato de `ferramentas/COMO-RESOLVER.md`), dedupe por hash, estado `extraido`.
- [-] (com outra sessão, decisão do dono em 13/12/2026) Workflow `fuseaprova-acervo/.github/workflows/coleta.yml`. Ele roda todo dia às 3h, executa catalogar/baixar/extrair das bancas ativas e faz commit no acervo.
- [-] (com outra sessão, decisão do dono em 13/12/2026) Workflow `fuseaprova-acervo/.github/workflows/aplicar.yml`. Quando há lotes `conferido`, ele faz backup, roda `conteudo:aplicar --simular`, aplica só inserções e marca os lotes como `publicado`.
- [-] (substituído pelo coletor Python no acervo, decisão do dono em 13/12/2026) Um coletor para cada banca com prioridade 1, um item por banca. Cada um com teste usando uma página salva como fixture.

## Frente 3: radar no super admin

- [x] (13/12/2026, migração `0027_radar`, D60) Schema: tabelas `radar_concursos` e `radar_fontes`, com migração.
- [x] (13/12/2026, job `radar` toda segunda 04:00, D61) Job `apps/worker/src/jobs/radar.ts`, semanal. Ele coleta das fontes e, com a IA, extrai os dados do edital e calcula a nota de oportunidade.
- [x] (13/12/2026, D62) Rotas do super admin: listar o radar, mandar para a fila e salvar a chave da IA criptografada, com teto de gasto.
- [x] (13/12/2026, `/super/radar` com abas Concursos, Fontes e IA) Tela "Radar" e aba "Fontes" no super admin.

## Frente 5: app para vários concursos

- [ ] O aluno escolhe o concurso e o cargo, e a trilha e o simulado seguem o edital (`docs/NOVO-CONCURSO.md`).
- [ ] Filtro por banca no treino.
