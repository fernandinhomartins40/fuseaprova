# Molde dos vídeos de cada concurso (piloto de Sengés, aprovado em 20/12/2026)

Os 8 vídeos do piloto de Sengés-PR foram aprovados pelo dono. Eles são a **REGRA** para todo concurso: os que já estão abertos e os que abrirem depois.
Nenhum vídeo novo sai fora deste padrão sem o ok do dono.

- Originais aprovados: `C:\Users\fusea\Downloads\Campanhas Concursos\9 - ARQUIVO (não usar)\PILOTO Sengés\` (há uma cópia deste documento lá, em `LEIA-ME-PADRAO.md`).
- Código: `marketing/stories-palmital`. O roteiro está em `scripts/anuncio.py`, as cenas em `src/concursos/piloto.tsx` e `src/concursos/grupoIA.tsx`, e a Mega em `src/mundos/fimdeano.tsx`.
- Dados do concurso: `dados/concursos-campanha.json`, `dados/questoes-anuncio.json` e `dados/apresentadores.json`.

## 1. O que cada cidade recebe

| Arquivo | O que é | De onde vem |
|---|---|---|
| 1-salario | O salário do cargo primeiro, depois as vagas e a data, a banca, o app, a oferta e o botão | `anuncio.py <slug> 1` |
| 2-questao | "Você acerta esta questão?" com uma questão real da banca, a resposta, o app, a oferta e o botão | `anuncio.py <slug> 2` |
| 3-prazo | A data da prova, "não dá tempo de estudar tudo, dá tempo de estudar o que cai", a banca, o app, a oferta e o botão | `anuncio.py <slug> 3` |
| 4-oferta | O preço de R$ 197, as parcelas (maquininha), o salário ao lado, o app, o prazo da promoção (calendário com carimbo) e o botão | `anuncio.py <slug> 4` |
| 5-mega | A Mega da Virada contra o concurso (só vai ao ar até 31/12) | cópia do v94 com `CidadeAno` (ver 6) |
| 6-grupo-paroquia | **Clipe de IA:** duas amigas conversando sobre o grupo do WhatsApp na frente da igreja matriz da cidade, depois a enquete, o app e o botão | `anuncio.py <slug> grupo-paroquia` |
| 7-apresentador | **Clipe de IA:** um apresentador fala o gancho, depois vêm o salário, a vaga, o app, a oferta e o logo | `anuncio.py <slug> apresentador` |

- **São sempre 2 clipes de IA por cidade:** o apresentador (7) e a conversa na paróquia (6).
- O 8-grupo-sala só existe em Sengés, porque a primeira geração saiu errada. As outras cidades não têm o 8.
- O antigo 6-grupo, uma animação, foi eliminado.

## 2. Roteiro (técnica aprovada)

**Técnica**
- O valor vem primeiro: salário, data ou preço.
- Cada frase puxa a próxima, com fatos curtos e fala natural, nunca uma lista robótica.
- Todo vídeo termina com o app, depois o preço, depois o fecho: "Toca no botão e começa hoje."

**Regra de copy**
- Diga "curso preparatório pra você **passar no concurso da Prefeitura de X**" umas 2 vezes por vídeo, na abertura e na oferta. Nunca diga "curso da Prefeitura".
- Sempre que falar de preço:
  - diga que **R$ 197 é promoção** e até quando vale;
  - diga "em até **6x sem juros**";
  - diga o preço de depois, R$ 297.
  - Exceção: Palmital nunca anuncia R$ 297 (D88).
- O curso é pago, então **nunca chame o curso de "grátis"**. Só o grupo do WhatsApp é "de graça".
- **Nunca** diga "simulado igual à prova". Diga "simulado **no estilo da banca**".
- **Nunca** prometa aprovação.
- **Nunca** pareça ser a prefeitura.
- Use só questões da banca do concurso.
- Banca sem explicação no banco (UniFil): nunca diga "explicadas".

**Salário e cargo**
- Se o concurso tem **um cargo só**, ou um cargo forte, o vídeo fala o salário e o cargo (em Sengés, Guarda Civil, R$ 2.832,09). O nome curto do cargo vai em `CARGO_CURTO`.
- Se tem **vários cargos**, não fale um salário só como se fosse de todos. Use o cargo escolhido por `escolhido()` e, na Mega, deixe `cargo`/`salario` de fora.

## 3. Pronúncia (conferir sempre)

- Escreva o nome da cidade como se fala e indique a sílaba tônica no prompt do Wan (ex.: "Senjés, sen-JÉS"; "Canelinha, ca-ne-LI-nha").
- Fuse Aprova se escreve "Fúzi Apróva" no Wan. Na narração do Paulo, o nome é colado de `audio/nome-paulo.wav`.
- A cidade sai melhor depois de "da Prefeitura de X" do que depois de "concurso de X". Em Sengés, "concurso de Sengés" virou CEMGES.
- Se a fala sair errada, troque a semente da voz: `"sementes": {"fala:1": N}` no roteiro do clipe, depois `narracao.py concursos/<slug>/c-<id>`.
- Confira a cidade em todas as falas com `confere_nome.transcreve(...)` antes de renderizar.

## 4. Visual (o que o dono exige)

- **Refinamento profissional.** Não é porque é molde que pode sair simples.
- **Um objeto 3D realista por cena, cada cena com um fundo diferente.** Nunca a mesma letra grande em todas as cenas. Peças em `public/img/pecas3d/`:
  - crachá;
  - calendário;
  - prova;
  - livros;
  - maquininha.
  Números 3D com o componente `Valor3D`/`Numero4`.
- **Peça nova:** o Codex gera, com direção flat, limpa e comercial, nada infantil. Pode usar a foto de referência da cidade.
- **Grade:** margem lateral de 80 px. O título desce até ~500, o conteúdo fica entre 580 e 1580, e a legenda começa em ~1660.
- **R$ acima e à esquerda do número.** Nada encosta na borda.
- **Regra de tempo:** a animação **nunca espera a fala**. Ela entra antes, já cheia, e sai logo, para prender quem está assistindo.
- Telas do app sempre dentro do celular 3D.
- Transições, blur, parallax e grão seguem `motion-regras`.
- **A Capi** entra na **última** menção da cidade, para não cobrir as etiquetas.
- **Logo grande só no fim.** No clipe do apresentador, nenhum logo.
- **Identidade:** tarja, cores (petróleo, turquesa, marfim, laranja) e a Capi. Fotos genéricas nunca.

## 5. Clipes de IA (Wan 3.0 pelo OpenRouter), passo a passo

Os dois clipes passam pelo mesmo caminho. **A voz original do Wan nunca vai ao ar.**

1. **Foto real da igreja matriz da cidade.**
   - Fontes, na ordem:
     1. site da arquidiocese ou diocese (ex.: arquifln.org.br/igrejas/...);
     2. Wikimedia Commons;
     3. site da prefeitura.
   - Guardar numa pasta temporária, nunca no repositório.
2. **Primeiro quadro pelo Codex** (imagegen, 1080×1920, com a foto da igreja anexada com `-i igreja.jpg`). O prompt-base está no Anexo A.
   - Mulher 1 fica à esquerda, com o celular. Mulher 2 fica à direita.
   - Roupas lisas, sem texto e sem logo.
   - Olhar o quadro antes de seguir: a igreja tem que ser reconhecível.
3. **Vídeo no Wan 3.0** em **480p** (US$ 0,05/s; 30 s ≈ US$ 1,50). Aprovado pelo dono em 20/12 (teste de Canelinha, US$ 0,90).
   ```
   python scripts/video_ia.py alibaba/wan-3.0 <saida.mp4> '{"duration":30,"resolution":"480p","first_frame_file":"<quadro.png>"}' "<prompt do Anexo B>"
   ```
4. **Trocar a voz no ElevenLabs** (speech-to-speech), **obrigatório** e sempre com as vozes padrão:
   ```
   python scripts/troca_voz.py <wan.mp4> <com-voz.mp4> GM2UA3fbsIaLHcswCDX9 cabLxBh81HurPAAJfEHo '[[ini,fim],...]'
   ```
   - Na conversa: mulher 1 = **Nina** (GM2UA3fbsIaLHcswCDX9), mulher 2 = **Bea** (cabLxBh81HurPAAJfEHo).
   - Os intervalos são os trechos em que a **mulher 2** fala: ouça o clipe ou use o STT com diarize.
   - No apresentador masculino: Davi Andrei (2CECaLAGTS5NRGxgbcxr), Eduardo sulista (4J31DrhygVjvFsoj7BsM, no Sul) ou Thiago (th5FCJmMnbjdtjRCPt3A).
   - **Nunca** a Raquel (GDzHdQOi6jjf8zaXhCYD).
   - As amostras ficam em `C:\Users\fusea\Downloads\Amostras de vozes`.
5. **Registrar** em `dados/apresentadores.json`:
   - em `<slug>.grupo-paroquia` (ou `.apresentador`), o `video` apontando para o mp4 com a voz trocada;
   - em `texto`, a fala palavra por palavra, com `{{tela|voz}}`;
   - em `destaques`, `[cidade, "de graça"]`.
6. **Render:** `anuncio.py` amplia sozinho para 1080×1920 com `scale lanczos + unsharp` (função `apresentador()`), por isso o 480p basta. Ele também alinha a legenda à fala.

## 6. Comandos por cidade

Rodar de `marketing/stories-palmital`, com `PYTHONIOENCODING=utf-8`. Para uma pasta à parte, usar `PILOTO="<pasta>"`.

```
python scripts/anuncio.py <slug> <tipo> voz      # gera as falas (Paulo); confira a cidade
python scripts/anuncio.py <slug> <tipo> previa   # quadros para conferir
python scripts/anuncio.py <slug> <tipo> render   # mp4 na pasta de entrega
python scripts/anuncio.py pastas                 # LEGENDAS.txt de cada concurso
```

- Tipos: `1`, `2`, `3`, `4`, `apresentador`, `grupo-paroquia`.
- Depois do bundle, copie os clipes de IA: `cp -al public/video/apresentador tmp/bundle-anuncio/public/video/apresentador`.
- Renderize um vídeo por vez, em segundo plano. Dois renders juntos falharam.
- Confira cada mp4 por um mosaico antes de entregar: `ffmpeg -vf "fps=14/<dur>,scale=290:-2,tile=7x2"`.

**Mega (5):** só até 31/12.
- Criar uma constante `CidadeAno` em `src/mundos/fimdeano.tsx`, como `SENGES`, com cidade, chave falada, salário (só se houver um cargo), número de questões, simulados, selo e aviso.
- Criar uma cópia do v94, como `src/v94s/`, com as cenas envolvidas por `comCidade`.
- Criar o roteiro `roteiros/v94<x>.json` com as falas da vida, do app e da oferta da cidade.
- Renderizar com `scripts/render.py`.

## 7. Entrega e conferência

- Pasta: `Downloads\Campanhas Concursos\2 - Vídeos por cidade\<mês da prova>\<dia-mês Cidade-UF (órgão)>\`, com os mp4 numerados, `LEGENDAS.txt` e os mosaicos.
- Antes de mostrar ao dono, conferir:
  - a cidade aparece certa em todas as falas;
  - preço, data da promoção e 6x estão certos;
  - nenhuma palavra proibida ("grátis" para o curso, "igual à prova", "explicadas" para UniFil);
  - nenhum objeto cobre outro;
  - a animação entra antes da fala.

## Anexo A: prompt do primeiro quadro (Codex)

> Use a skill de imagegen para gerar UMA foto fotorrealista, vertical 9:16 (1080x1920), que vai ser o primeiro quadro de um vídeo. Use a imagem igreja.jpg desta pasta como referência da igreja.
> Cena: duas amigas brasileiras de uns 28 anos sentadas lado a lado num banco no gramado em frente à <NOME DA IGREJA> de <CIDADE> (a igreja da imagem igreja.jpg: <descrição curta: torre, cores, fachada, entorno>). A igreja aparece inteira e reconhecível ao fundo, um pouco desfocada, céu azul com nuvens, luz de fim de tarde.
> Mulher 1 à esquerda: <cabelo>, blusa <cor> lisa, segurando o celular, sorrindo e começando a falar com a amiga.
> Mulher 2 à direita: <cabelo>, camiseta branca lisa, olhando para ela com curiosidade.
> Enquadramento de celular na mão (selfie de terceiro, plano médio, rostos bem visíveis e nítidos no terço superior-médio), aparência de vídeo real de celular, natural, nada de IA artificial.
> Sem texto, sem legenda, sem logos nas roupas, sem marca d'água. Não escreva nada na imagem.
> Salve o PNG nesta pasta como quadro.png.

Para variar entre as cidades, mude o cabelo e a cor da blusa.

## Anexo B: prompt do Wan (conversa na paróquia)

> Realistic vertical video continuing from the first frame: two Brazilian women friends sitting on a bench on the lawn in front of <descrição da igreja> (<nome da igreja>), keep the church, background and the two women exactly as in the first frame. Natural handheld phone camera, late afternoon light, subtle natural movement. They speak Brazilian Portuguese with natural lip sync, alternating turns.
> Woman on the left (<cabelo, blusa>, holding a phone), excited: "Você viu que dá pra estudar pro concurso da Prefeitura de <CIDADE FALADA> no grupo do WhatsApp, de graça?"
> Woman on the right (<cabelo>, white t-shirt), surprised: "Sério? Como assim?"
> Woman on the left, showing her phone screen to her friend: "É o grupo do Fúzi Apróva. Todo dia, às oito da manhã, chega uma questão da banca. E às oito da noite vem a resposta comentada."
> Woman on the right, smiling: "Nossa, que demais! Me manda o link?"
> Woman on the left: "Mando agora! A prova é dia <dia por extenso> de <mês>, bora estudar juntas!"
> Woman on the right laughs and nods: "Bora!"
> The city name <CIDADE FALADA> is pronounced <sí-la-BA>, stress on <SÍLABA>. No text on screen, no subtitles, no logos.

O apresentador segue o mesmo caminho: um homem de uns 30 anos, camisa polo lisa, num lugar da cidade, dizendo "Vai fazer o concurso da Prefeitura de <CIDADE>? Olha isso!". O roteiro do resto do vídeo é o de `anuncio.py` (tipo `apresentador`).

## Regras acrescentadas em 21/12/2026

- **Conversa do grupo (6):** clipe do Wan 3.0 de 15 s em 480p (cerca de US$ 0,45 por cidade). O apresentador (7) tem 5 s (US$ 0,15). A voz é sempre trocada no ElevenLabs pelas vozes padrão.
- **Lugar da conversa:** a paróquia ou outro ponto conhecido da cidade, sentadas ou em pé. A foto do lugar vem do dono ou de fonte confirmada.
- **Foto do grupo no WhatsApp:** 3D, gerada inteira pelo Codex (`marketing/grupos-concursos/capa_grupo.py`), com paisagem e nome da cidade, logo e a nossa Capi sem mudança. Sem círculo e sem montagem.
- **Questão do anúncio:** só de caderno público, fonte livre ou autoral. Questão da Quest não sai do app, e o `anuncio.py` recusa.
- **Banca sem caderno público** (Actio, GL Consultoria): a questão é nossa, com "no estilo da banca" na tela, na fala e na legenda. O diálogo do grupo também não pode dizer "questão da banca".
- **Vagas:** o crachá e a fala dizem o total do concurso. Cargo sem vaga imediata sai como "cadastro reserva". Se a cidade tem um cargo só, vale o nome do cargo.
- **Processo seletivo** (slug com `-ps`): nunca chamar de concurso, na tela ou na fala.
- **Conferência antes de entregar:** mosaico de cada tipo com todas as cidades, texto longe das bordas, legenda sem cobrir a questão e a pronúncia da cidade conferida por transcrição.
