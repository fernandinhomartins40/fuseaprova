# Plano de conteúdo: dezembro/2026 (meta: no ar até 09/12)

Junta os 4 levantamentos de 07/12/2026:
- [01-auditoria-videoaulas.md](01-auditoria-videoaulas.md): por que a animação atrasa e o estado de cada um dos 50 vídeos.
- [02-cobertura-novos-videos.md](02-cobertura-novos-videos.md): cobertura atual, backlog de vídeos e curva de cobertura.
- [03-lacunas-edital-por-cargo.md](03-lacunas-edital-por-cargo.md): o que o Anexo II pede, por cargo, e o app não tem.
- [04-legislacao-palmital.md](04-legislacao-palmital.md): as leis de Palmital-PR encontradas, salvas em `dados/legislacao/palmital-pr/`.

## Números de partida

- 14.049 questões publicadas, todas de provas da FAU. Nenhuma questão do app trata de Palmital.
- 50 vídeos cobrem 8,2% das questões: Português e Matemática perto de 80%; Conhecimentos Gerais e Específicos em 0%.
- 30 dos 50 vídeos têm defeito:
  - 23 com atraso;
  - 3 em que a animação não corresponde à fala;
  - 4 com tela parada.
- O Código de Obras vigente é a LC 09/2023, renumerada como LC 10/2023 e alterada pela LC 18/2026. O texto está salvo. Faltam os anexos I a VI, que precisam ser pedidos à Prefeitura.

## Decisões do dono (respondidas em 08/12/2026)

- **Questões autorais sobre Palmital:** pode escrever. Ficam escondidas (rascunho) até o dono revisar e liberar no painel.
- **Matéria nova "Leis de Palmital":** pode criar, com os assuntos ligados aos cargos que o edital cobra.
- **Questões de lei municipal de outras cidades:** saem da trilha dos alunos de Palmital, mas continuam no banco.
- **Execução:** pode lançar as frentes A, B e C. Vídeo só vai para o app depois da aprovação do dono.
- **Pedido à Prefeitura e Câmara (anexos do Código de Obras):** ainda não respondido.

## Decisões do dono (texto original das perguntas)

1. **Questões autorais na trilha do cargo.**
   - Problema: o foco por cargo (D46) vem da profissão da prova de origem, e uma questão autoral não tem prova.
   - Proposta: criar assuntos próprios ("Palmital: história e geografia", "Lei Orgânica de Palmital", "Código de Obras e Posturas de Palmital", "Zoneamento e Parcelamento de Palmital") e ligar cada um aos cargos que o edital cobra.
   - Essa ligação fica numa tabela de regras no shared, como `PROFISSOES_DO_CARGO_PALMITAL`.
2. **Publicar questões autorais.** Pela regra do projeto, elas nascem como `rascunho` e não citam prova real. Precisa do OK do dono para publicar depois da revisão, com o rótulo "Questão autoral Fuse".
3. **Pedido à Prefeitura e à Câmara.** Pedir os anexos do Código de Obras, a Lei Orgânica consolidada e os anexos do Zoneamento. A lista está na seção final do 04.
4. **As questões das provas que já estão no app de outros municípios** (Lei Orgânica, Código de Obras, Realidade municipal): continuar mostrando com o aviso "lei de outro município", ou tirar do foco dos cargos de Palmital.

## Frentes e agentes de execução

Cada frente é um agente. As frentes correm em paralelo, com duas exceções:
- os renders são feitos um por vez nesta máquina, nunca na VPS;
- nada é escrito na produção sem backup e sem OK do dono.

### A. Consertar as 50 videoaulas (fonte: 01)

- **A1 — alinhamento:** criar `scripts/alinha.py`.
  - Faz o alinhamento forçado dos WAV já aprovados pela API de Forced Alignment da ElevenLabs. Conferir o endpoint na documentação. A alternativa é o faster-whisper local.
  - Grava o instante de cada `em`.
  - O `modelo.tsx` passa a usar esse instante, menos cerca de 5 quadros de antecipação.
  - Trava no `lote.py`: não renderiza se houver mais de 5 s de fala sem animação nova.
- **A2 — roteiros:** ajustar à mão cerca de 10 roteiros: `crase`, `divisao-silabica`, `digrafo-encontro-consonantal`, `oxitonas-monossilabos`, `termos-da-oracao`, `paroxitonas` e `hiato-ditongo-tritongo`, mais os que o 01 lista.
- **A3 — re-render e publicação:**
  - Re-render dos 30 vídeos com defeito, cerca de 1h30.
  - Cada um vira `<slug>-v2`. O MP4 sobe primeiro, com conferência do sha256, e depois vem a migração que troca `questoes.videoaula`.
  - Copiar os originais para `backups-manuais/videoaulas-originais/`.

### B. Vídeos novos (fonte: 02)

- **B0 — ligar questões sem gravar:** migração que liga as 64 questões das provas de 2026 aos vídeos que já existem.
- **B1 — conferir roteiros:**
  - Atualizar 4 roteiros: VA-055 (o NASF virou eMulti), VA-080 (pontos e multas do CTB), VA-090 (limites da LRF) e VA-058 (MCASP).
  - Conferir as questões do VA-113 (EPI) e do VA-121 (feriados).
- **B2 — lote 21, em 08/12:** VA-108, 054, 055, 110, 075, 078, 058, 070, 113 e 080.
- **B3 — lote 22, em 09/12:** VA-119, 116, 117, 120, 122, 076, 059, 105, 051 e 090.
- **Resultado esperado:** mais 553 questões com vídeo, cobertura de cerca de 13% e o primeiro vídeo de específicos para 36 dos 49 cargos.
- Os vídeos novos já saem com o alinhamento da frente A1. Por isso, B2 só começa depois de A1.
- **Depois:**
  - lotes 23 a 28, de 10 a 19/12: os outros 62 roteiros, chegando a ~21%;
  - janeiro: roteiros novos, chegando a ~26% com ~200 vídeos.

### C. Material de Palmital e lacunas do edital (fontes: 03 e 04)

Prioridade P1, nesta ordem:
- **C1 — Legislação urbanística de Palmital** (caso do aluno; Fiscal de Obras 305, Arquiteto 103, Técnico Ambiental 307, Fiscal de Tributos 108):
  - um resumo por lei: Código de Obras, Posturas (Lei 858/2011), Zoneamento, Parcelamento, Plano Diretor;
  - 80 questões autorais;
  - 1 videoaula para o Código de Obras;
  - uma unidade própria na trilha do 305.
- **C2 — Lei Orgânica de Palmital:**
  - OCR do texto de 1990 e aplicação das emendas 07 a 15, para ter um texto consolidado nosso, marcado como "não oficial";
  - resumo, 30 questões e 1 videoaula.
- **C3 — Palmital: história, geografia, economia e turismo** (cobrado dos 49 cargos):
  - apostila de 8 a 12 páginas, 60 questões e 2 videoaulas;
  - fontes: Prefeitura, IBGE Cidades e IPARDES.
- **C4 — Professor (25 vagas):**
  - Novo PNE (Lei 15.388/2026), Referencial Curricular do Paraná, ECA Digital e DCN 2013;
  - resumos, 50 questões e 1 videoaula.
- **C5 — Comuns fracos** (lógica proposicional, conjuntos, regência e concordância):
  - primeiro, procurar questões reais nos rascunhos da FAU 2026 (lotes 91 a 124 da importação);
  - só depois escrever questões autorais.
- **C6 — Atualidades 2026:** 50 questões em lotes mensais.

P2 e P3 (Agente Sanitário, Endemias, Técnico de Controle, códigos de ética das profissões, NRs etc.) ficam para depois de 09/12. A tabela completa está na seção 4 do 03.

### D. App: assuntos novos no foco do cargo

- **D1:** depende da decisão 1. Criar os assuntos de Palmital no seed e por migração, ligá-los aos cargos no shared, e escrever testes.
- Rodar o relatório `cli foco:cargo` antes e depois.
- O app não muda de tela: é só dado e regra.

## Calendário até 09/12

| Quando | O quê |
|---|---|
| 07/12 (noite) | A1 e D1 começam. C1 e C2 começam os resumos. B1 confere os roteiros. |
| 08/12 | A2 e A3. B0. B2, o lote 21. C1 e C2 com as questões em rascunho para o dono revisar. C3 começa. |
| 09/12 | B3, o lote 22. C3 e C4. Revisão do dono, publicação e deploy. |

## Riscos

- Os renders competem pela CPU, e o render das 76 "resposta do dia" ainda está rodando. Os renders vão em fila, um de cada vez.
- O texto da Lei Orgânica e o do Código Tributário estão incompletos ou só em imagem. As questões precisam citar o artigo e passar pela revisão do dono.
- Os anexos do Código de Obras não estão publicados. Questões sobre as tabelas de medidas ficam para quando a Prefeitura entregar os anexos.
- Questão autoral nunca cita uma prova real da FAU.
