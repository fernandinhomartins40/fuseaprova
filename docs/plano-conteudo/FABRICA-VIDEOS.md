# Fábrica de videoaulas

Meta: **100% das questões publicadas com uma videoaula que as explique.** São **1.546 vídeos** no total (50 no ar + 1.496 a produzir), que cobrem as 14.049 questões publicadas menos 235 com defeito ou que dependem de imagem (lista à parte), mais as 285 autorais em rascunho de `dados/autorais/`. Cada vídeo precisa ter a qualidade dos atuais, e o visual deve melhorar a cada lote.

**Os vídeos servem a qualquer concurso.** O app vai abrir para outros concursos: o vídeo ensina o conceito e não cita Palmital. A exceção são os de legislação e história de Palmital, marcados com `"concurso": "palmital-2026"` na fila e no mapa (8 vídeos). Os demais têm `"concurso": null`.

Não há calendário. Os agentes trabalham sem parar até o limite da sessão. Quando a sessão volta, a próxima continua da fila.

## Onde está o estado

- [mapa-questao-video.csv](mapa-questao-video.csv) liga cada questão a exatamente um vídeo (`id_questao, slug_video, tipo, concurso`). Tipos: `no-ar`, `roteiro`, `novo-tema`, `novo-pacote`. As autorais têm id `autoral:<pasta>/<arquivo>#<nº>`. As excluídas, com o motivo, estão em [mapa-questao-video-excluidas.csv](mapa-questao-video-excluidas.csv).
- [gera_mapa_videos.py](gera_mapa_videos.py) gera o mapa e os itens 301+ da fila a partir de uma exportação só de leitura da produção, e confere por `assert` que mapa + excluídas = 100% das publicadas.
- [fila-videos.json](fila-videos.json) é a fila, em ordem de prioridade. Os itens 1–300 são os temas do levantamento 02. Os itens 301–1.497 cobrem todo o resto e têm o campo `tipo`:
  - `roteiro`: roteiro já escrito fora dos 300 (20 da fase 2, os 3 de Palmital e o do Novo PNE);
  - `novo-tema`: tema com 5 ou mais questões;
  - `novo-pacote`: vídeo "pontos que mais caem", com 3 a 6 `topicos` curtos do mesmo assunto; cada tópico explica o conceito de uma questão solta (ou de 2 a 4 iguais);
  - `lacuna-edital`: item do Anexo II sem nenhuma questão no app (relatório 03), para virar vídeo também.
- Cada item tem um `estado`:
  - `sem-roteiro`
  - `roteiro-pronto`
  - `em-producao`
  - `renderizado`
  - `aprovado` (pelo dono)
  - `no-ar`
- Quem termina uma etapa atualiza o `estado` e faz o commit. Assim nenhuma sessão refaz o trabalho de outra.

Situação ao criar a fila:

| Estado | Quantidade |
|---|---:|
| em produção (lotes 21 e 22) | 20 |
| roteiro pronto | 43 |
| sem roteiro | 237 |

Situação depois da cobertura total (08/12/2026; questões publicadas e autorais):

| Tipo | Itens | Questões |
|---|---:|---:|
| no ar (50 vídeos; 118 questões novas só precisam da migração) | — | 1.287 |
| fila 1–300 (roteiro pronto ou em produção) | 300 | 4.027 |
| roteiros escritos fora dos 300 | 24 | 497 (120 autorais de Palmital e 20 do PNE) |
| temas novos | 397 | 3.372 |
| pacotes "pontos que mais caem" | 754 | 4.916 |
| lacunas do edital (0 questões) | 22 | 0 |

## Cobertura de 100%

Ordem: os 50 vídeos no ar e depois a fila, pelo campo `n`. A prioridade dos itens 301+ é a do levantamento 02: questões × peso, com peso = ½ × (cargos ÷ 49) + ½ × (alunos pagos ÷ 26). Num tema, um cargo conta com 2 ou mais questões; num pacote, com 1. As lacunas entram como se tivessem 5 questões. Temas sem cargo em Palmital (peso 0) ficam no fim.

| Vídeos | Questões publicadas cobertas | % das 14.049 |
|---:|---:|---:|
| 50 (no ar) | 1.270 | 9,0% |
| 100 | 2.381 | 16,9% |
| 200 | 3.825 | 27,2% |
| 300 | 4.750 | 33,8% |
| 400 | 5.638 | 40,1% |
| 500 | 6.284 | 44,7% |
| 750 | 8.077 | 57,5% |
| 1.000 | 10.100 | 71,9% |
| 1.250 | 11.953 | 85,1% |
| 1.500 | 13.601 | 96,8% |
| 1.546 (todos) | 13.814 | 98,3% (100% das válidas) |

As 235 que faltam estão em [mapa-questao-video-excluidas.csv](mapa-questao-video-excluidas.csv): 86 dependem de uma imagem (24 sem a imagem no app), 50 dependem de imagem ausente segundo a revisão das mini-aulas, e 99 têm defeito de enunciado ou gabarito em `docs/conteudo/revisao-questoes-aulas.md`. Elas ganham vídeo depois de corrigidas: basta rodar o gerador de novo.

**Vídeos novos por área (itens 301+):**

| Área | Temas | Pacotes | Roteiros já escritos | Lacunas | Questões |
|---|---:|---:|---:|---:|---:|
| Saúde | 177 | 318 | 10 | 6 | 3.789 |
| Operacional | 68 | 88 | 6 | 0 | 1.270 |
| Gestão pública | 47 | 87 | 1 | 8 | 928 |
| Obras/ambiente | 52 | 61 | 1 | 6 | 907 |
| Geral | 3 | 83 | 4 | 0 | 689 |
| Educação | 25 | 57 | 1 | 0 | 569 |
| Social | 21 | 29 | 1 | 2 | 393 |
| Matemática | 4 | 17 | 0 | 0 | 152 |
| Português | 0 | 14 | 0 | 0 | 88 |

Português e Matemática não têm arquivo de roteiro da fábrica: o `atualiza_fila.py` não marca esses itens sozinho. Ao escrever os roteiros deles, crie um `roteiros-13-*.md` e acrescente a área em `ARQS`.

### Específicos por cargo (os 49 do edital)

Todos os cargos ficam com os específicos 100% em vídeo, fora as excluídas. Português, Matemática e Gerais valem para todos. "Último nº" é a posição na fila do último vídeo de que o cargo precisa. Lacunas são os itens `lacuna-edital` do cargo.

| Cód. | Cargo | Questões de específicos | Roteiro (1–300 e escritos) | Tema novo | Pacote | Excluídas | Vídeos | Lacunas | Último nº |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 101 | Agente Sanitário | 284 | 123 | 95 | 61 | 5 | 60 | 2 | 1.483 |
| 102 | Assistente Social | 268 | 99 | 110 | 54 | 5 | 44 | 1 | 1.362 |
| 103 | Arquiteto Urbanista | 141 | 8 | 35 | 89 | 9 | 42 | 3 | 1.445 |
| 104–105 | Enfermeiro e Enfermeiro 12/36 | 399 | 184 | 59 | 152 | 4 | 158 | 0 | 1.483 |
| 106 | Engenheiro Agrônomo | 254 | 1 | 113 | 136 | 4 | 33 | 0 | 1.315 |
| 107 | Farmacêutico | 310 | 92 | 101 | 114 | 3 | 71 | 1 | 1.318 |
| 108 | Fiscal de Tributos | 265 | 133 | 96 | 32 | 4 | 35 | 1 | 923 |
| 109 | Fisioterapeuta | 246 | 1 | 50 | 195 | 0 | 47 | 0 | 1.314 |
| 110 | Fonoaudiólogo | 292 | 0 | 211 | 79 | 2 | 34 | 1 | 1.009 |
| 111 | Jornalista | 28 | 2 | 6 | 19 | 1 | 7 | 1 | 1.369 |
| 112 | Médico Veterinário | 242 | 4 | 94 | 144 | 0 | 44 | 0 | 1.483 |
| 113–117 | Médicos (CG 40h e 20h, Ginecologista, Neuropediatra, Pediatra) | 811 | 242 | 13 | 532 | 24 | 176 | 1 (115) | 1.390 |
| 118 | Nutricionista | 368 | 22 | 167 | 173 | 6 | 74 | 0 | 1.483 |
| 119 | Odontólogo | 297 | 94 | 116 | 81 | 6 | 74 | 0 | 1.290 |
| 120 | Profissional em TI | 224 | 34 | 133 | 54 | 3 | 36 | 0 | 1.310 |
| 121 | Psicólogo | 291 | 66 | 120 | 101 | 4 | 56 | 0 | 1.077 |
| 122–129 | Técnicos de Controle (8 cargos) | 1.073 | 905 | 9 | 151 | 8 | 148 | 5 | 1.448 |
| 201 | Professor Licenciatura Plena | 687 | 498 | 36 | 147 | 6 | 98 | 0 | 1.364 |
| 301 | Agente Comunitário de Saúde | 390 | 197 | 53 | 136 | 4 | 126 | 0 | 1.443 |
| 302 | Atendente de Farmácia | 143 | 76 | 17 | 48 | 2 | 45 | 0 | 1.443 |
| 303 | Educador Social | 157 | 48 | 43 | 60 | 6 | 42 | 1 | 1.357 |
| 304 | Eletricista | 93 | 5 | 42 | 43 | 3 | 19 | 0 | 1.204 |
| 305 | Fiscal de Obras | 73 | 30 | 10 | 32 | 1 | 33 | 3 | 1.365 |
| 306 | Mecânico de Máquinas Pesadas | 190 | 21 | 83 | 76 | 10 | 42 | 0 | 1.289 |
| 307 | Técnico Ambiental | 122 | 17 | 60 | 44 | 1 | 20 | 3 | 1.336 |
| 308 | Técnico de Enfermagem | 358 | 171 | 48 | 136 | 3 | 146 | 0 | 1.483 |
| 309 | Técnico em Radiologia | 70 | 5 | 23 | 38 | 4 | 23 | 2 | 1.280 |
| 401 | Agente de Combate a Endemias | 191 | 59 | 82 | 46 | 4 | 44 | 0 | 1.483 |
| 402 | Auxiliar Consultório Dentário | 387 | 93 | 179 | 85 | 30 | 82 | 0 | 1.317 |
| 403 | Auxiliar Administrativo | 485 | 422 | 2 | 54 | 7 | 85 | 0 | 1.110 |
| 404 | Agente Coletor de Resíduos | 482 | 240 | 82 | 149 | 11 | 105 | 0 | 1.390 |
| 405 | Lavador de Veículos | 437 | 218 | 75 | 135 | 9 | 101 | 0 | 1.390 |
| 406 | Motorista | 387 | 181 | 117 | 78 | 11 | 60 | 0 | 1.420 |
| 407 | Operador de Máquinas | 306 | 113 | 127 | 52 | 14 | 67 | 0 | 1.289 |
| 408 | Pedreiro | 98 | 28 | 24 | 40 | 6 | 32 | 0 | 1.299 |
| 409–410 | Vigia e Vigia 12x36 | 489 | 235 | 90 | 155 | 9 | 105 | 0 | 1.390 |

Contagem pelo foco do cargo (D46: profissão da prova de origem e as autorais do cargo). Há ainda 2.277 questões de provas sem regra de profissão (engenharia civil, TO, educação física etc.): elas estão no mapa, mas não contam para nenhum cargo e ficam no fim da fila.

## Linha de produção

As etapas correm em paralelo, cada uma com seus agentes.

1. **Roteiro** (vários agentes ao mesmo tempo, pegando os itens `sem-roteiro` pela ordem da fila):
   - ler 5 questões reais do tema, que vêm da produção, só com SELECT (as do item estão no `mapa-questao-video.csv`); num pacote, ler a questão de cada tópico;
   - conferir a regra vigente em fonte oficial (planalto.gov.br, gov.br, normas do MS e do MEC);
   - escrever o roteiro no formato de `docs/videoaulas/roteiros-0X-*.md`, com o recurso visual de cada fala;
   - o roteiro ensina o conceito e não entrega o gabarito de uma questão específica;
   - nos Gerais, nenhum fato de outros municípios;
   - sem citar Palmital, exceto nos itens com `"concurso": "palmital-2026"`;
   - pacote: abertura curta, um bloco de 15 a 25 s por tópico, resumo no fim; a duração pode chegar a 150 s.
2. **Narração**: ElevenLabs, voz Isabela, e depois o `alinha.py`, que marca o segundo exato de cada palavra.
3. **Render** (uma fila só nesta máquina, um vídeo por vez, de 2 a 4 min cada, nunca na VPS):
   - formato 720×1280, 24 fps, CRF 30;
   - saída em `videoaulas/<materia>/<slug>.mp4`.
4. **Controle automático**, que reprova o vídeo e o devolve à etapa 1 ou 3:
   - a animação de cada fala entra até 0,3 s depois da palavra;
   - nenhum trecho fica mais de 5 s sem animação nova;
   - uma grade de quadros é conferida pelo agente;
   - a duração fica entre 60 e 150 s.
5. **Aprovação do dono**: em pacotes de 10 vídeos, numa pasta da Área de Trabalho, com a lista do que cada um ensina.
6. **Publicação**, só depois da aprovação:
   - o MP4 sobe para `/root/fuseaprova/arquivos/videoaulas/` e o sha256 é conferido;
   - depois entra a migração que liga as questões;
   - cópia em `backups-manuais/videoaulas-originais/`.

## Visual: igual na qualidade, diferente no jeito

O modelo (`src/videoaula`) continua o mesmo para garantir a sincronia, mas a biblioteca de recursos visuais cresce.

- **Família visual por área**: a mesma base de tokens do app, com acento, ícones e cenário próprios de cada área.

  | Área | Acento | Visual |
  |---|---|---|
  | Saúde | verde-água | ícones de corpo, rede e unidade de saúde |
  | Gestão pública | azul | documentos, carimbos, fluxos de orçamento |
  | Operacional | laranja | placas, EPI, máquinas |
  | Educação | roxo | lousa, caderno, criança |
  | Social | rosa | pessoas e rede de proteção |
  | Obras e ambiente | ocre | planta baixa, régua, terreno |
  | Gerais | verde | mapa do Paraná |
- **Recursos visuais por tipo de conteúdo.** O roteiro escolhe o que cabe:
  - linha do tempo (leis e prazos);
  - fluxograma (etapas da despesa, processo);
  - tabela comparativa que se monta (A × B);
  - contador e percentuais (LRF, limites);
  - mapa animado (Paraná, rios, fronteiras);
  - pirâmide e níveis (atenção básica, hierarquia);
  - cartão de lei com o artigo destacado;
  - classificação em caixas (leve, média, grave, gravíssima);
  - pergunta-relâmpago no fim (sem entregar questão real).
- **Regra de evolução**: cada lote de 10 vídeos acrescenta pelo menos um recurso visual novo ou melhora um que já existe. O recurso fica registrado na tabela abaixo e passa a valer para os lotes seguintes.
- Valem as regras de motion da memória `motion-regras`: easing, blur, parallax e grão leve. Sem a Capi e sem venda, com a logo pequena (ModoVideoaula).

### Recursos visuais registrados

| Recurso | Entrou no lote | Arquivo |
|---|---|---|
| (base atual do modelo) | 1–4 | `src/videoaula/modelo.tsx` |
| Família por área (`"familia"` no JSON de cenas: saude, operacional, gestao, social, educacao): fundo e acento próprios | 23 | `modelo.tsx` (`FAMILIA`) |
| Tabela A × B que se monta (`tabela`): cabeçalho com pulo e cada linha revelada por máscara na sua palavra | 23 | `modelo.tsx` |
| Cartão de lei (`lei`): referência como etiqueta, texto revelado por máscara e brilho no trecho que cai | 23 | `modelo.tsx` |
| Faixa de cor no cartão (`"cor"` no item de `cartoes`): mapa de riscos, lixeiras | 23 | `modelo.tsx` |

## Limites reais

O que segura a velocidade não é calendário:
- **CPU do render:** de 2 a 4 min por vídeo. São ~75 h de máquina para os ~1.500 vídeos, sempre um por vez.
- **Créditos da ElevenLabs:** conferir o saldo antes de cada pacote grande.
- **Limite de tokens da sessão:** quando acaba, a próxima sessão continua pela fila.
- **Aprovação do dono:** nada vai ao ar sem o OK dele. Os pacotes ficam prontos na pasta, esperando.

## Ordem da fila

1. Terminar os lotes 21 e 22 e corrigir os 30 vídeos antigos (frente A do PLANO.md).
2. Os 43 com roteiro pronto, na ordem da fila.
3. A migração que liga as 118 questões novas aos vídeos que já estão no ar (tipo `no-ar` no mapa sem `videoaula` no banco).
4. Os itens 301–1.497, na ordem da fila: temas, pacotes e lacunas misturados pela prioridade. Os roteiros são escritos em paralelo enquanto o render avança.
5. Os temas sem cargo em Palmital (peso 0) já estão no fim da fila.
6. Quando entrarem questões novas ou as excluídas forem corrigidas, rodar de novo o `gera_mapa_videos.py`: ele refaz os itens 301+ e não mexe nos 1–300.

## Modo econômico (08/12/2026, pedido do dono)

Lançar 7 agentes juntos estourou o limite de uso da conta três vezes. Nenhuma frente chegou ao fim. Com 745 roteiros prontos e só cerca de 80 vídeos renderizados, quem segura a fila é o render, não a escrita.

Regras:
1. **No máximo 2 agentes ao mesmo tempo.** Uma frente só começa depois que a anterior foi entregue.
2. **Roteiristas parados** enquanto houver mais de 100 roteiros prontos sem vídeo. Quando voltarem, rodam com um modelo mais barato (Sonnet), e o Opus fica para conferir.
3. **Render sem agente.** Um script em lote (`lote.py` + `alinha.py`) lê a fila e faz narração, alinhamento, render e checagem automática sozinho. Ele não gasta tokens, só CPU. O agente entra só para conferir uma amostra de cada pacote de 10.
4. **Sessão nova a cada frente.** A conversa longa custa caro a cada mensagem, então o estado fica nos arquivos (fila, PLANO, memória) e não na conversa.

Ordem:
1. Terminar o alinhamento trilha × edital (1 agente).
2. Terminar as videoaulas: os 30 vídeos -v2 e os 20 novos (1 agente). Fecha o pacote para a aprovação do dono.
3. Deploy de Leis de Palmital + D53 + alinhamento, com o OK do dono, sem agente.
4. Script de render em lote rodando direto pela fila, com conferência por amostra.
5. Roteiristas só quando a fila de roteiros prontos cair abaixo de 100.
