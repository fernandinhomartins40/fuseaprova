# Auditoria das videoaulas: sincronia entre fala e animação

Data: 07/12/2026. Escopo: as 50 videoaulas publicadas em `videoaulas/<materia>/` (48 do modelo por dados `src/videoaula` e as 2 feitas à mão, `proparoxitonas-v2` e `aumento-e-desconto-v2`).
Queixa do dono: "a animação está atrasada com o áudio, não mostra a animação enquanto fala".
Nada foi alterado no código e nada foi renderizado.

## 1. Como o modelo calcula o tempo hoje

1. `src/linhaDoTempo.ts:18-33` (`montarLinha`): cada fala é um clipe. A 1ª fala da cena começa no quadro 8 (`ENTRADA`), e as falas seguintes vêm em sequência, com 3 quadros de intervalo e a duração tirada de `narracao/<slug>.json` (`segundos`, já sem o silêncio das pontas, `scripts/narracao.py:27-45`). **Essa parte está certa**: o áudio de cada fala toca exatamente em `fala.ini` (`src/Video.tsx:30-34`), e a duração calculada bate com a dos MP4 publicados (diferença ≤ 0,09 s, que é o enchimento do AAC) nos 48 vídeos.
2. `src/videoaula/modelo.tsx:72-78` (`quando`): o bloco entra no início da fala (`fala`), ou num ponto dentro dela (`em`). Quando `em` é uma palavra, o modelo **chuta** o instante pela posição do caractere:
   ```ts
   const fracao = typeof em === 'string' ? textos[i].indexOf(em) / textos[i].length : em;   // modelo.tsx:76
   return Math.round(f.ini + fracao * (f.fim - f.ini));                                      // modelo.tsx:77
   ```
3. Blocos sem `em` entram todos juntos no início da fala (`modelo.tsx:73-75`); nos cartões sem `em`, o intervalo é fixo de 8 quadros (`modelo.tsx:130`).

## 2. Causa raiz

**A. (principal) A posição é medida no texto escrito, mas a voz lê outro texto.** `modelo.tsx:76` usa `textos[i]`, que é o roteiro como aparece na tela. A narração foi gerada com `preparar(texto, pronuncia)` (`scripts/narracao.py:57` e `:76`; `scripts/fala.py:70-76`), que escreve os números por extenso e troca os símbolos e as siglas. Exemplos:
- "45 de 180: 45 dividido por 180, 0,25, ou seja, 25%" (118 caracteres na tela) vira "quarenta e cinco de cento e oitenta: … zero vírgula vinte e cinco, ou seja, vinte e cinco por cento" (203 caracteres na voz). O "45 de 180" está em 53% do texto escrito, mas em 31% do falado. **Resultado: a conta entra 4,2 s depois de ser dita.**
- Português com siglas: "RR, SS, SC" vira "erre erre, esse esse, esse cê". A parte inicial fica mais longa, e por isso as sílabas "car-ro" entram **2,1 s antes** de serem ditas.

Por isso a Matemática atrasa quase sempre (média de +0,58 s, 47 blocos com atraso de 1 s ou mais), e o Português fica perto do certo (média de +0,04 s, 0 blocos com atraso de 1 s ou mais, 3 adiantados 1 s ou mais).

**B. A conta supõe velocidade de fala constante.** A regra de três sobre os caracteres ignora pausas, vírgulas e trechos lentos. Isso soma de ±0,3 a 0,7 s mesmo quando o texto falado é igual ao escrito.

**C. Não há antecipação.** O bloco começa a entrar no início exato da palavra, e a mola de `Entra` (`src/componentes.tsx:6-10` e `:20-32`) leva cerca de 0,2 s para ficar legível. A animação sempre parece chegar um pouco depois da voz.

**D. ("não mostra enquanto fala") Falas longas com um só ponto de entrada.** Há falas de 13 a 16 s cujos blocos estão presos no começo ou no fim. A tela fica parada enquanto a voz explica: `digrafo-encontro-consonantal` (13,5 s parada), `oxitonas-monossilabos` (11,8 s), `sistemas-de-equacoes` (10,4 s) e `termos-da-oracao` (9,2 s). Isso vem do roteiro (âncoras escolhidas), não do código.

**Conferência em quadros** (ffmpeg nos MP4 publicados):
- `porcentagem-parte-total`: aos 16,5 s a voz já disse "45 de 180", e a tela só mostra "Parte ÷ total". A conta "45 ÷ 180 = 0,25" aparece aos ~20 s.
- `divisao-silabica`: aos 12,6 s "car ro" já está na tela, e a voz ainda está em "esse cê cedilha…". A palavra "Car-ro" só é dita aos 14,4 s.

## 3. Método da medição

Script de auditoria, só leitura: `C:/Users/fusea/AppData/Local/Temp/claude/2eda72eeee37ba6a/54ae4379-e6ab-4c92-b3fc-fcb11f3ef114/scratchpad/auditar.py` (resultado bruto em `auditoria.json`, na mesma pasta).
- Reproduz `montarLinha` e `quando` e calcula o instante em que cada bloco entra.
- Para saber quando a palavra é de fato dita, usa o texto **falado** (`preparar`) e ancora a posição nas **pausas reais do WAV** (silêncios ≥ 120 ms casados com a pontuação), com interpolação entre elas. A margem de erro é de cerca de ±0,3 a 0,5 s. Não havia Whisper instalado; o plano abaixo usa um alinhamento exato.
- **Atraso** = entrada do bloco − instante da palavra, contado só nos 359 blocos com `em` de texto. Positivo quer dizer animação atrasada.
- **Tela parada**: o maior trecho de fala sem nenhum bloco novo.
- Critérios:
  - atraso grave: atraso máximo ≥ 1,5 s, ou 3 ou mais blocos com atraso ≥ 1 s;
  - atraso leve: atraso máximo entre 0,7 e 1,5 s;
  - não corresponde: bloco adiantado 1 s ou mais, ou bloco ligado à fala errada (conferido à mão);
  - conteúdo fraco: sincronia boa, mas com trecho parado ≥ 7 s ou com 25% ou mais da fala sem novidade.

## 4. Resultado por vídeo

| Slug | Mat. | Blocos com `em` | Pior atraso (s) | Maior adiantamento (s) | Blocos ≥ 1 s | Maior trecho parado (s) | Classe | Observação |
|---|---|---:|---:|---:|---:|---:|---|---|
| `areas-figuras-planas` | mat | 4 | +0,6 | +0,1 | 0 | 6,0 | OK |  |
| `aumentos-sucessivos` | mat | 8 | +1,6 | -0,9 | 3 | 5,6 | **atraso grave** | "100 → 90 → 81" +1,6 s; "+20%" +1,3 s |
| `contagem-principio-multiplicativo` | mat | 6 | +1,4 | +0,3 | 4 | 6,4 | **atraso grave** | 4 contas entre +1,1 e +1,4 s |
| `conversao-de-unidades` | mat | 11 | +0,7 | -0,3 | 0 | 3,9 | OK |  |
| `custo-fixo-variavel-lucro` | mat | 7 | +1,2 | -0,3 | 1 | 5,2 | atraso leve |  |
| `datas-idades-calendario` | mat | 6 | +2,5 | -0,6 | 2 | 8,5 | **atraso grave** | "2016, 2020…" +2,5 s; "3 × 6" +1,4 s; dia-da-semana parada 8,5 s |
| `equacao-segundo-grau` | mat | 8 | +2,2 | -0,3 | 3 | 7,0 | **atraso grave** | "x = −b ÷ 2a" +2,2 s; "x = 5 ÷ 2" +1,9 s |
| `fracoes-de-uma-quantidade` | mat | 6 | +1,3 | -0,4 | 2 | 7,5 | atraso leve |  |
| `funcao-primeiro-grau` | mat | 9 | +1,0 | -0,3 | 1 | 4,6 | atraso leve |  |
| `horas-e-minutos` | mat | 9 | +2,0 | -0,7 | 3 | 8,2 | **atraso grave** | "de 9h a 12h15" +2,0 s; "18 × 7,5" +1,8 s; base-60 parada 8,2 s |
| `media-simples-ponderada` | mat | 8 | +1,4 | +0,0 | 2 | 7,2 | atraso leve |  |
| `mediana-moda` | mat | 6 | +1,3 | -0,3 | 2 | 4,8 | atraso leve |  |
| `multiplicar-dividir-arredondar` | mat | 5 | +0,8 | +0,0 | 0 | 6,5 | atraso leve |  |
| `numeros-decimais` | mat | 6 | +2,9 | +0,4 | 5 | 8,7 | **atraso grave** | "1,2 × 0,3" +2,9 s; "3,25 × 100" +2,4 s; cena multiplicar parada 8,7 s |
| `porcentagem-parte-total` | mat | 7 | +4,2 | +0,4 | 4 | 8,8 | **atraso grave** | "45 ÷ 180" entra 4,2 s depois de ser dito; "30% = 0,3" +2,4 s |
| `preco-troco-lucro` | mat | 4 | +2,3 | +0,6 | 1 | 6,1 | **atraso grave** | parcelas "100 + 6 × 80" +2,3 s |
| `progressao-aritmetica-geometrica` | mat | 9 | +1,9 | -0,3 | 5 | 6,8 | **atraso grave** | 5 contas entre +1,1 e +1,9 s |
| `raciocinio-logico` | mat | 9 | +1,2 | -0,2 | 2 | 8,0 | atraso leve |  |
| `razao-divisao-proporcional` | mat | 8 | +0,8 | -0,1 | 0 | 7,2 | atraso leve |  |
| `regra-de-tres` | mat | 11 | +1,6 | -0,0 | 2 | 5,4 | **atraso grave** | "4 × 6 = 8 × x" +1,6 s; "3 kg → R$ 24" +1,0 s |
| `sequencias-repetitivas` | mat | 6 | +1,3 | -0,5 | 2 | 4,8 | atraso leve |  |
| `sistemas-de-equacoes` | mat | 11 | +2,4 | +0,1 | 2 | 10,4 | **atraso grave** | "20x + 30y" +2,4 s; "x + y" +1,8 s; fala de 16 s com 10 s parada |
| `tabela-de-frequencia` | mat | 6 | +1,3 | -0,3 | 1 | 7,7 | atraso leve |  |
| `volume-capacidade` | mat | 7 | +0,4 | +0,0 | 0 | 6,2 | OK |  |
| `adjunto-adverbial` | por | 12 | +0,3 | -0,5 | 0 | 5,3 | OK |  |
| `adverbios-circunstancias` | por | 4 | +0,5 | +0,1 | 0 | 5,8 | OK |  |
| `classes-de-palavras` | por | 8 | +0,5 | -0,5 | 0 | 5,3 | OK |  |
| `concordancia` | por | 9 | +0,6 | -0,7 | 0 | 5,2 | OK |  |
| `conectivos-relacoes-de-sentido` | por | 4 | +0,4 | -0,3 | 0 | 4,0 | OK |  |
| `crase` | por | 9 | +0,3 | -0,4 | 0 | 5,8 | **não corresponde** | cena "nunca": as 3 categorias são ditas na 1ª fala, os cartões só entram na 2ª (≈ +4 s); 5,7 s só com o rótulo |
| `digrafo-encontro-consonantal` | por | 4 | +0,5 | -1,7 | 0 | 13,5 | **não corresponde** | lista CH…un inteira de uma vez numa fala de 13,4 s (tela parada 13,5 s); "braço" −1,7 s |
| `divisao-silabica` | por | 8 | -0,4 | -2,1 | 0 | 7,3 | **não corresponde** | sílabas "car-ro" entram 2,1 s ANTES (a voz ainda lê "erre erre, esse esse…") |
| `formacao-de-palavras` | por | 10 | +0,5 | +0,1 | 0 | 6,0 | OK |  |
| `hiato-ditongo-tritongo` | por | 5 | +0,4 | -0,0 | 0 | 6,5 | conteúdo fraco (tela parada) | trechos de 6,5 s sem novidade |
| `interpretacao-o-que-o-texto-nao-diz` | por | 5 | +0,2 | +0,1 | 0 | 4,7 | OK |  |
| `letras-e-sons` | por | 7 | +0,4 | -0,2 | 0 | 6,1 | OK |  |
| `oracoes-substantivas` | por | 6 | +0,6 | +0,1 | 0 | 6,2 | OK |  |
| `oxitonas-monossilabos` | por | 14 | +0,2 | -0,5 | 0 | 11,8 | conteúdo fraco (tela parada) | fala de 15,3 s: cartões A(S), E(S)… esperam os exemplos do fim; 11,8 s só com o rótulo |
| `paroxitonas` | por | 9 | +0,2 | -0,7 | 0 | 8,2 | conteúdo fraco (tela parada) | terminações paradas 8,2 s |
| `preposicoes` | por | 13 | +0,7 | -0,6 | 0 | 4,6 | atraso leve |  |
| `referencia-pronominal` | por | 7 | +0,4 | -0,3 | 0 | 4,3 | OK |  |
| `s-final-plural` | por | 11 | +0,2 | -0,2 | 0 | 5,8 | OK |  |
| `sinonimos-antonimos-contexto` | por | 7 | +0,6 | +0,0 | 0 | 6,0 | OK |  |
| `tema-central-do-texto` | por | 7 | +0,2 | -0,3 | 0 | 3,8 | OK |  |
| `tempos-e-modos-verbais` | por | 9 | +0,2 | -0,3 | 0 | 4,7 | OK |  |
| `termos-da-oracao` | por | 2 | +0,4 | +0,2 | 0 | 9,2 | conteúdo fraco (tela parada) | predicativo: 9,1 s de fala com a tela parada |
| `tipos-e-generos-textuais` | por | 10 | +0,8 | -0,3 | 0 | 5,3 | atraso leve |  |
| `virgula` | por | 2 | +0,6 | +0,5 | 0 | 4,5 | OK |  |
| `proparoxitonas-v2` | por | 10 (à mão) | +0,5 | −2,1 | 0 | — | OK | Tempos à mão em `src/aula1/cenas.tsx`: nunca atrasa e às vezes adianta ("Antepenúltima" 2,1 s antes; "rúbrica/rubrica" 1,3 a 1,7 s antes) |
| `aumento-e-desconto-v2` | mat | 16 (à mão) | +0,3 | −1,6 | 0 | — | OK | `src/aula2/cenas.tsx`: adianta até 1,6 s ("cento e dez"), sem atraso |

**Contagem (50 vídeos):**

| Classe | Vídeos |
|---|---:|
| OK | 20 (18 do modelo e as 2 feitas à mão) |
| Atraso leve | 12 |
| Atraso grave | 11 (todos de Matemática) |
| Não corresponde à fala | 3 (`crase`, `divisao-silabica`, `digrafo-encontro-consonantal`) |
| Conteúdo fraco (tela parada) | 4 (`hiato-ditongo-tritongo`, `oxitonas-monossilabos`, `paroxitonas`, `termos-da-oracao`) |

Dos 30 vídeos com problema, 21 são de Matemática: só 3 dos 24 vídeos de Matemática do modelo estão OK.

O indicador "tela parada" é alto em quase todos (trechos de 5 a 6 s sem novidade são comuns). Ele só define a classe nos 4 casos acima, mas vale como meta geral: nenhum trecho parado com mais de 4 a 5 s.

## 5. Plano de correção

### 5.1 Correção central (conserta A, B e C de uma vez, sem regravar a voz)

1. **Alinhar o áudio que já existe (sem gerar voz nova).** Criar `scripts/alinha.py <slug>`. Ele roda o alinhamento forçado de cada WAV aparado (`public/audio/<slug>/voz-*.wav`) com o texto falado (`preparar(texto, pronuncia)`) e devolve o início de cada palavra.
   - Opção 1: a API de *Forced Alignment* da ElevenLabs (`POST /v1/forced-alignment`, áudio e texto), com a mesma chave. **Confira o endpoint e o custo em https://elevenlabs.io/docs antes de codar.**
   - Opção 2, sem custo: `faster-whisper` local, com `word_timestamps=True`.
   - A voz aprovada não muda, então não há risco de pronúncia nova.
2. **Resolver as âncoras no Python.** O próprio `alinha.py` lê os blocos do roteiro. Para cada `em` de texto (inclusive `forteEm`, `contarEm` e os itens), ele procura `preparar(em, pronuncia)` na sequência de palavras alinhadas e grava em `narracao/<slug>.json`, em cada fala, `"marcas": { "<em como escrito>": <segundos> }`. Se não achar, **o script falha** e diz qual bloco.
3. **`modelo.tsx:76-77`**: quando `f.marcas?.[em]` existir, usar `f.ini + round(marcas[em] * FPS) - ANTECIPA`, com `ANTECIPA ≈ 5 quadros` (0,17 s), para a animação ficar legível quando a palavra soa. Manter o cálculo atual só como plano B para os roteiros antigos. Também é preciso passar `marcas` adiante no tipo `Fala` e em `montarLinha` (`linhaDoTempo.ts:9` e `:23-25`, hoje só `arquivo`, `ini` e `fim`).
4. **Verificação automática** em `alinha.py`, ou num `scripts/sincronia.py` chamado pelo `lote.py` antes do render:
   - lista, por vídeo, os trechos de fala com mais de 5 s sem bloco novo;
   - lista os `em` não encontrados.

   É uma checagem simples, que barra o render quando falha (ver o autoteste no fim de `fala.py`).

Só com isso, os **11 graves e os 12 leves** passam a OK sem mexer nos roteiros, e os adiantamentos de `divisao-silabica` e `digrafo` também se resolvem.

### 5.2 Ajustes manuais nos roteiros (causa D, conteúdo)

| Vídeo | Ajuste |
|---|---|
| `crase` (nunca) | Ancorar os 3 cartões na 1ª fala (`"palavra masculina"`, `"de verbo"`, `"de pronome"`) e deixar os exemplos da 2ª fala para destacar os cartões, ou trocar o texto do cartão. |
| `digrafo-encontro-consonantal` (digrafo) | Quebrar a frase única com 15 siglas em 3 ou 4 grupos (`cartoes` com `em` em "CH", "RR", "QU", "SC", "am"). |
| `oxitonas-monossilabos` (oxitonas) | Ancorar os cartões no momento em que a regra é dita ("em A", "E ou O", "em EM e ENS"), não só nos exemplos do fim. |
| `termos-da-oracao` (predicativo) | Somar um `chip` ou cartões "ser · estar · ficar · parecer" com `em` em cada verbo; 9 s hoje com tela parada. |
| `paroxitonas` (terminações, fecho), `hiato-ditongo-tritongo` | Mais âncoras por fala: as terminações uma a uma. |
| Matemática com falas de 13 a 16 s (`sistemas-de-equacoes/montar`, `numeros-decimais/multiplicar`, `porcentagem-parte-total/quanto-representa`, `horas-e-minutos/base-60`, `datas-idades-calendario/dia-da-semana`, `raciocinio-logico/pior-caso`) | Depois do 5.1, rodar a verificação e pôr um bloco intermediário (por exemplo, o enunciado em `palavras` ou cada parcela da conta) onde sobrar trecho parado de mais de 5 s. |

Estimativa: cerca de 15 a 20 min por roteiro, já com a revisão. Não precisa regravar voz, exceto se o texto da fala mudar; nesse caso, `narracao.py <slug> --so cena:N` refaz só a fala alterada.

### 5.3 Ordem de execução

1. Implementar o 5.1, mais o teste da busca de âncoras. Rodar `alinha.py` nos 48 e revisar o relatório da verificação.
2. Fazer os ajustes do 5.2.
3. Renderizar **depois** de terminar o render das 76 "resposta do dia" que está em segundo plano, para não competir por CPU.
4. Fotos de conferência (`videoaulas/_trabalho/quadros/`) e revisão do dono, como manda o PLANO §5.
5. Publicar (5.5).

### 5.4 Tempo de re-render

Pelos registros dos lotes 1 a 4 (`videoaulas/_trabalho/*-final.mp4`), cada vídeo leva de **2 a 4 min**, somando o render 1080×1920 de cerca de 50 s, o `master.py` e a versão do app com x264 `veryslow`.

| Cenário | Tempo |
|---|---|
| Só os 30 com problema | ≈ 1 h a 1 h 30 |
| Os 48 do modelo (recomendado: o `ANTECIPA` muda todos e o visual fica uniforme) | ≈ 2 h a 2 h 30, em sequência |
| As 2 feitas à mão | Não precisam de re-render |

### 5.5 Publicação (padrão D41: slug novo e arquivo antes do banco)

1. Todo vídeo que mudar ganha slug **`<slug>-v2`** (por exemplo, `porcentagem-parte-total-v2`). Nunca se sobrescreve o MP4 na VPS.
   - O `render.py` hoje grava `videoaulas/<materia>/<slug>.mp4` pelo nome da composição (`scripts/render.py:32`).
   - Para gerar o `-v2` sem duplicar roteiro e áudio, basta um sufixo de saída no `render.py`, ou renomear o arquivo depois do render, antes de subir.
2. **Primeiro o arquivo:** `scp` dos `*-v2.mp4` para `/root/fuseaprova/arquivos/videoaulas/`, com permissão 644, e conferência do `sha256sum` dos dois lados.
3. **Depois o banco:** migração nova (a última hoje é a `0022`, então esta será a `0023_videoaulas_sincronia_v2.sql`), com o journal e o snapshot do drizzle, como na `0017`. Uma linha por vídeo:
   `UPDATE "questoes" SET "videoaula" = '<slug>-v2' WHERE "videoaula" = '<slug>';`
4. Commit, push e deploy. Depois, conferir em produção uma questão de cada vídeo e rodar o script de conferência (slugs sem arquivo e arquivos sem questão).
5. Atualizar o índice do `docs/videoaulas/PLANO.md` §9 (coluna Slug) e registrar a decisão em `docs/DECISOES.md`.
6. Os MP4 antigos ficam na VPS até nenhuma sessão apontar para eles (como no §8 do PLANO).

## 6. Riscos e limites desta auditoria

- O instante "real" das palavras foi estimado por pausas, não por reconhecimento de fala. A margem é de cerca de ±0,4 s, então a fronteira entre "OK" e "leve" (0,7 s) pode mudar um ou outro vídeo. Os casos graves, de 1,5 a 4,2 s, ficam bem acima dessa margem e foram conferidos em quadros.
- O teste "não corresponde" por palavra-chave gerou muitos falsos positivos (números repetidos no enunciado). Só ficaram os casos conferidos à mão.
- Os 2 vídeos feitos à mão só foram medidos nas âncoras principais (26 pontos).
