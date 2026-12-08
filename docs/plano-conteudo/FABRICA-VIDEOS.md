# Fábrica de videoaulas

Meta: fazer em vídeo todos os temas com 5 ou mais questões. São cerca de 800 temas, que cobrem até ~60% das questões. Cada vídeo precisa ter a qualidade dos atuais, e o visual deve melhorar a cada lote.

Não há calendário. Os agentes trabalham sem parar até o limite da sessão. Quando a sessão volta, a próxima continua da fila.

## Onde está o estado

- [fila-videos.json](fila-videos.json) é a fila, em ordem de prioridade, com os 300 primeiros temas do levantamento 02. Cada item tem um `estado`:
  - `sem-roteiro`
  - `roteiro-pronto`
  - `em-producao`
  - `renderizado`
  - `aprovado` (pelo dono)
  - `no-ar`
- Os outros ~500 temas, de 5 a 9 questões, entram na fila quando os 300 primeiros acabarem. Antes disso, é preciso gerar de novo o `docs/conteudo/videos-temas.csv`, já com as provas FAU 2026.
- Quem termina uma etapa atualiza o `estado` e faz o commit. Assim nenhuma sessão refaz o trabalho de outra.

Situação ao criar a fila:

| Estado | Quantidade |
|---|---:|
| em produção (lotes 21 e 22) | 20 |
| roteiro pronto | 43 |
| sem roteiro | 237 |

## Linha de produção

As etapas correm em paralelo, cada uma com seus agentes.

1. **Roteiro** (vários agentes ao mesmo tempo, pegando os itens `sem-roteiro` pela ordem da fila):
   - ler 5 questões reais do tema, que vêm da produção, só com SELECT;
   - conferir a regra vigente em fonte oficial (planalto.gov.br, gov.br, normas do MS e do MEC);
   - escrever o roteiro no formato de `docs/videoaulas/roteiros-0X-*.md`, com o recurso visual de cada fala;
   - o roteiro ensina o conceito e não entrega o gabarito de uma questão específica;
   - nos Gerais, nenhum fato de outros municípios.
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

## Limites reais

O que segura a velocidade não é calendário:
- **CPU do render:** de 2 a 4 min por vídeo. São ~40 h de máquina para 800 vídeos, sempre um por vez.
- **Créditos da ElevenLabs:** conferir o saldo antes de cada pacote grande.
- **Limite de tokens da sessão:** quando acaba, a próxima sessão continua pela fila.
- **Aprovação do dono:** nada vai ao ar sem o OK dele. Os pacotes ficam prontos na pasta, esperando.

## Ordem da fila

1. Terminar os lotes 21 e 22 e corrigir os 30 vídeos antigos (frente A do PLANO.md).
2. Os 43 com roteiro pronto, na ordem da fila.
3. Os 237 sem roteiro, na ordem da fila. Os roteiros são escritos em paralelo enquanto o render avança.
4. Os ~500 temas restantes, depois de gerar de novo o levantamento de temas.
5. Os 90 temas sem cargo em Palmital ficam por último.
