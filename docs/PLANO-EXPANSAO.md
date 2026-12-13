# Plano de expansão nacional — acervo de todas as bancas

Prazo: **12/12/2026 a 08/01/2027** (4 semanas). Orçamento: **US$ 500 por semana**, cerca de US$ 2.000 no total.
Depois de 08/01 não há mais orçamento. Por isso, o que precisa de IA (resolver e classificar questões) é feito agora. O que é só script (coletar, baixar, radar) fica pronto para rodar sozinho depois, sem custo.

## 1. Regras

- **Coleta**
  - Só fontes públicas: sem captcha, sem login e respeitando o robots.txt e o rate limit (regra do CLAUDE.md).
  - QConcursos e TEC ficam de fora.
- **Importação**
  - Importar só com o gabarito **definitivo**, nunca com o preliminar.
  - Publicar só o que bate com a resolução às cegas. O resto vai para revisão.
  - Nunca alterar enunciado, alternativas nem gabarito.
  - Em produção, **só inserir** questões novas. Não se mexe no que já está publicado.
  - Antes de toda aplicação, fazer um backup e rodar com `--simular`.
- **Processamento pesado**
  - OCR, PDF e IA rodam fora da VPS: no sandbox dos agentes ou no runner do GitHub Actions.
  - Motivo: a VPS é um KVM 2 compartilhado, e a Hostinger já limitou a CPU dela.
- **Agentes**
  - No máximo 2 ao mesmo tempo.
  - O trabalho repetitivo vai para o Sonnet.
  - Uma frente termina antes de a próxima abrir.
- **Riscos**
  - Algumas bancas (FGV, Cebraspe) dizem que o caderno é delas. Antes de vender no Brasil inteiro, passar por um advogado.

## 2. Onde as coisas ficam

| O quê | Onde |
|---|---|
| Código (scripts das fontes, radar, coletores por banca) | este repositório: `packages/crawler`, `apps/worker`, `apps/api`, `apps/web` |
| Dados do acervo (catálogo, lotes, figuras) | repositório **público** `fuseaprova-acervo`. É nele que rodam os workflows de coleta e de publicação |
| PDFs | não são guardados. Ficam só a URL e o sha256, porque dá para baixar de novo |
| Fila de trabalho | `fuseaprova-acervo/FILA.json`, com o estado de cada certame |
| Publicação em produção | workflow `fuseaprova-acervo/.github/workflows/aplicar.yml`: backup, depois simular, depois aplicar. A secret de deploy ainda vai ser cadastrada no acervo |

Os agentes na nuvem só precisam do GitHub. Quem mexe na VPS é o workflow. Por isso o agente não precisa da Hostinger nem de SSH.

### Repositório `fuseaprova-acervo`

```
bancas.json             mapa das bancas: site, URL de "encerrados", coletável sim/não e o motivo
fontes.json             fontes do radar: PCI, PNCP, Querido Diário e páginas das bancas
catalogo/<banca>.json   certames: órgão, UF, ano, cargos, URL do caderno e URL do gabarito definitivo
FILA.json               um item por caderno, com o estado (veja abaixo)
lotes/<banca>/lote-NNN.json   questões resolvidas, no formato do conteudo:aplicar
figuras/<banca>/<id>.png
CUSTO.md                lotes processados por semana, para controlar o gasto
```

Os estados da fila são `descoberto → baixado → extraido → resolvido → conferido → publicado`. Quando dá errado, o item vai para `revisao` ou `descartado`, com o motivo.

## 3. As frentes

### Frente 1: varredura e mapa das bancas (semana 1, ~US$ 100)

- Listar todas as bancas do país, das grandes às regionais e pequenas.
- Para cada banca, registrar em `bancas.json`:
  - onde ficam as provas encerradas;
  - se publica o caderno e o gabarito definitivo;
  - se tem captcha ou login, e o que diz o robots.txt.
- Fontes para descobrir quem fez cada concurso:
  - o PNCP, que tem os contratos das prefeituras com as bancas;
  - o Querido Diário, uma API de diários oficiais;
  - o PCI Concursos, para o qual já existe coletor.
- **Prioridade:** bancas com muitas prefeituras e PDFs abertos. A ordem sai da varredura e é gravada em `bancas.json` (campo `prioridade`).

### Frente 2: coletores por banca (semana 1, ~US$ 100)

- Um adaptador por banca em `packages/crawler/src/bancas/<banca>/`. O molde é o `fau/`, e a interface é a mesma do coletor que já existe.
- Comandos `crawler catalogar <banca>` e `crawler baixar <banca>`. Os dois rodam sem IA.
- Um workflow agendado no GitHub Actions roda a coleta todo dia e atualiza a `FILA.json`. Ele continua rodando depois de 08/01, de graça.

### Frente 3: radar no super admin (semana 1, ~US$ 100)

- **Job semanal no worker** (`apps/worker/src/jobs/radar.ts`):
  - Os scripts leem as fontes de `fontes.json`, sem IA.
  - A IA lê só os editais novos, extrai banca, cargos, vagas, salário, data e disciplinas, e dá a **nota de oportunidade**.
- **Nota de oportunidade**, calculada a partir de:
  - vagas;
  - tempo até a prova;
  - acervo que já temos da banca;
  - cobertura das disciplinas do edital.
- **Tela "Radar" no super admin:**
  - concursos da semana em ordem de nota, cada um com o link da fonte e a cobertura;
  - botões "Abrir no app" (segue o `docs/NOVO-CONCURSO.md`) e "Mandar para a fila de coleta";
  - aba **Fontes** com a última coleta, se deu certo e quantos itens trouxe;
  - campo para a chave da IA, guardada criptografada, com teto de gasto por mês. O padrão é a Fusai que já existe (`FUSAI_*`).

### Frente 4: fábrica do acervo (semanas 1 a 4, ~US$ 1.600)

- É o mesmo fluxo da FAU 2026 (`C:/FuseDev/provas/novas-provas/fau-2026/importacao/LEIA-ME.md`), levado para o repositório do acervo. Cada lote tem até 40 questões e passa por estas etapas:
  1. extrair o texto do PDF (por script);
  2. resolver às cegas, sem ver o gabarito (IA);
  3. conferir contra o gabarito definitivo (script);
  4. classificar por disciplina e assunto, com os nomes que a produção já usa (IA);
  5. tirar as duplicadas por hash do texto normalizado (script).
- **Ordem:**
  1. disciplinas comuns (Português, Matemática, Raciocínio Lógico, Informática, Direito Administrativo e Constitucional, Conhecimentos Gerais), que servem para qualquer concurso;
  2. os específicos dos cargos de prefeitura que mais aparecem.
- **Meta estimada:**
  - Os números certos saem do piloto da semana 1, medindo o custo por lote.
  - Pela conta de hoje, um lote custa entre US$ 1 e US$ 2. Isso dá de 10 a 15 mil questões por semana, ou **de 30 a 45 mil até 08/01**.
- "Todas as provas de todas as bancas" (milhões de questões) não cabem em US$ 2.000. O que não for resolvido fica catalogado e baixado na fila, pronto para quando houver orçamento.
- **Publicação:**
  - Pelo `aplicar.yml` do acervo, em lotes, com backup antes.
  - Questões de lei que mudou (licitações, reforma tributária) entram marcadas para revisão.

### Frente 5: app para vários concursos (semana 4, ~US$ 100)

- O aluno escolhe o concurso e o cargo, e a trilha e o simulado seguem o edital (`docs/NOVO-CONCURSO.md`).
- Filtro por banca no treino.
- Pendente de decisão do dono: cobrar por concurso ou ter uma assinatura nacional.

## 3.1 Como a busca funciona e quais bancas entram

A lista abaixo é o ponto de partida. A varredura confirma cada banca e grava em `bancas.json` se ela publica o caderno e o gabarito definitivo.

**Ondas, em ordem:**

| Onda | Bancas | Por quê |
|---|---|---|
| 0 | **PCI Concursos, seção de provas** | Junta provas de centenas de bancas num lugar só, e o coletor já existe (`packages/crawler/src/pci`). É a maior alavanca |
| 1 (Sul, o público de hoje) | Fundatec, Objetiva, Legalle, La Salle, FEPESE, NC-UFPR, FAUEL, Fafipa, IOBV | Muitas prefeituras pequenas e médias, perto do público atual. A FAU já foi feita |
| 2 (SP e MG) | Vunesp, Ibam, Instituto Mais, Avança SP, Consesp, Fundep, IBGP, Fumarc | Volume grande de prefeituras |
| 3 (nacionais) | Cebraspe, FGV, FCC, Cesgranrio, IBFC, Quadrix, Instituto AOCP, Consulplan, IDECAN, Ibade, Selecon, IADES | Concursos grandes. Cebraspe usa o formato certo/errado, e FGV e Cebraspe têm risco maior de direito autoral |
| 4 (Norte e Nordeste) | IDIB, Consulpam, Fadesp, Cetap e as regionais que a varredura achar | Completa a cobertura do país |

**Onde procurar cada coisa:**

| O quê | Fonte | Observação |
|---|---|---|
| Quais bancas existem | Lista de organizadoras do PCI e contratos no PNCP | O PNCP mostra qual banca cada prefeitura contratou |
| Provas antigas (caderno) | 1º a seção de provas do PCI; 2º a área "encerrados" ou "provas e gabaritos" do site da banca; 3º a página do concurso no site da prefeitura | |
| Gabarito definitivo | Site da banca; diário oficial (Querido Diário) na homologação | Sem o definitivo, a prova não entra |
| Concursos novos (radar) | PCI (abertos e previstos), PNCP (contrato de banca), Querido Diário ("edital de concurso") | |
| **Fora** | QConcursos, TEC, Gran, Estratégia e qualquer site com login, captcha ou paywall | Regra do CLAUDE.md |

**Como a busca é feita, passo a passo, para cada banca:**
1. Abrir o site, ler o robots.txt e achar a lista de concursos encerrados.
2. Para cada concurso, guardar órgão, UF, ano, cargos, link do caderno e link do gabarito definitivo em `catalogo/<banca>.json`.
3. Se faltar o caderno ou o gabarito no site da banca, procurar no PCI e no site da prefeitura.
4. Baixar, extrair e colocar na fila. A partir daí, o Resolvedor assume.

**Critério para escolher a próxima banca:**
- quantidade de concursos de prefeitura;
- se publica os PDFs abertos;
- concursos abertos agora que usam essa banca (pelo radar).

## 4. Como roda sozinho

São duas tarefas agendadas na nuvem (o limite de 2 agentes), cada uma com acesso aos dois repositórios no GitHub:

| Tarefa | Frequência | O que faz em cada execução |
|---|---|---|
| **Programador** | 2× por dia | Pega o próximo item das frentes 1, 2, 3 e 5 em `docs/PLANO-EXPANSAO-FILA.md`, implementa, testa, faz commit e push e marca o item como feito |
| **Resolvedor** | 4× por dia | Pega até 5 lotes `extraido` da `FILA.json`, resolve, confere, classifica, faz commit no acervo e atualiza o `CUSTO.md` |

Regras de cada execução:

- Ler primeiro este plano, a `FILA.json` e o `CUSTO.md`.
- Se o gasto da semana passou do teto, parar.
- Trabalhar só em itens pequenos e fechados. Nunca deixar nada pela metade sem registrar.
- Decisão ambígua (banca duvidosa, gabarito suspeito) vai para `fuseaprova-acervo/PARA-O-DONO.md`, sem travar a fila.

## 5. Calendário

| Semana | Entregas |
|---|---|
| 12 a 18/12 | Repositório do acervo e workflows; varredura e `bancas.json`; coletores das 5 primeiras bancas; piloto de custo; radar com a primeira versão no super admin |
| 19 a 25/12 | Fábrica a pleno; coletores de +10 bancas; o radar completo |
| 26/12 a 01/01 | Fábrica a pleno; coletores de +10 bancas |
| 02 a 08/01 | Fábrica até o fim do orçamento; app para vários concursos; relatório final do que ficou na fila |

## 6. O que o dono precisa fazer (uma vez só)

1. ~~Criar o `fuseaprova-acervo`~~: criado e público desde 12/12.
2. No claude.ai, em Claude Code na web, ligar o acesso do GitHub aos dois repositórios.
3. Aprovar a regra "a fábrica publica só questões novas, sozinha, com backup" (registrar como decisão em `docs/DECISOES.md`).
