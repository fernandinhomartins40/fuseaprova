# Campanhas e vídeos: andamento

Atualizado em 01/01/2027. É o ponto de partida para continuar os vídeos em uma conversa nova. As decisões completas estão em `docs/DECISOES.md` (D97 e D107).

## Situação de Palmital (prova em 21/02/2027)

- **Vídeos diários de 02 a 15/01:** 14 prontos e agendados. São 47 publicações, conferidas em 01/01: Reels e Facebook às 12h, story às 18h e grupo às 12h30 nos dias 02, 04, 07, 11 e 14.
- **Quatro campanhas na Meta, pausadas:** 60 pontos, parcela, professor e agente de saúde. R$ 10 por dia cada, em Palmital e 25 km ao redor.
  - **O dono ativa e põe o crédito. Não ligar por conta própria.** É preciso ligar a campanha, o conjunto e o anúncio.
  - Recomendação: ligar a partir de 04/01, quando o site passa a mostrar o preço novo.
  - As três campanhas "Jan27" são do lote reprovado e não devem ser ligadas.
- **Preço:** R$ 197 até 03/01. A partir de 04/01, R$ 247 no Pix ou R$ 297 em até 10x sem juros no cartão.

## Próximo passo dos vídeos

| Data | Vídeo | Situação |
| --- | --- | --- |
| 16 a 21/01 | 6 vídeos novos | Falta gravar a narração, cerca de 2 mil caracteres na voz Paulo. É pago: **esperar o ok do dono** |
| 22/01 | Intensivão (j10) | Voz gravada; falta refazer a imagem no padrão aprovado |
| 01/02 | Vinte dias (j14) | Voz gravada; falta refazer a imagem |
| 14/02 | Domingo que vem (j17) | Voz gravada; falta refazer a imagem |
| Demais dias até 20/02 | A planejar | Sem tema nem narração |

## O padrão aprovado

- Referência: o piloto "seis domingos" e os vídeos v83 a v95. O estilo "gigante" foi reprovado para Palmital, e o molde dos concursos (`MOLDE-VIDEOS-CONCURSO.md`) vale só para a expansão.
- Estilo ou formato novo começa por um piloto. O lote só vem depois da aprovação.
- Peças 3D próprias feitas no Codex, uma ideia visual por vídeo, e nada cobrindo o título ou a fala.
- Frase da marca: "curso preparatório pra você PASSAR NO CONCURSO da Prefeitura de Palmital".
- Nunca prometer aprovação nem "simulado igual à prova". Questão real não é reescrita e leva o ano e o órgão.
- Gasto com voz, clipe de IA ou anúncio: mostrar a lista e o valor, e esperar o ok.

## Como fazer mais um vídeo

Tudo fica em `marketing/stories-palmital`:

1. Texto falado em `src/palmital-2027/narracoes.json`, e legenda, data e mensagem do grupo em `roteiros/palmital-2027.json`.
2. Cenas em `src/palmital-2027` (`kit.tsx` tem as peças comuns) e imagens em `public/img/palmital27`.
3. `scripts/palmital2027.sh bundle` e depois `render`, um de cada vez. Rodar os dois juntos deixa o pacote incompleto.
4. `scripts/palmital2027_quadros.mjs` gera os mosaicos para conferir cada cena antes de mostrar ao dono.
5. `python -X utf8 scripts/palmital2027_agenda.py` com `subir`, `simular`, `gravar` e `conferir`, nessa ordem. Ele só age no que ainda não foi feito. O estado fica fora do repositório, em `~/.zapfuse/palmital-2027.json`.

Os vídeos finais ficam em `out/palmital-2027`, fora do Git: existem só neste computador.

## Decisões do dono em aberto

- Gravar as 6 narrações de 16 a 21/01.
- Cargo de Fiscal de Tributos: o TCE-PR suspendeu em 18/12/2026, e em 31/12 o app ainda vendia.

## TikTok

Virou um produto à parte, o Fuzitalk, no repositório privado `fernandinhomartins40/fuzitalk` (pasta `C:\FuseDev\fuzitalk`). O que falta está no `docs/ANDAMENTO.md` de lá. Quando o TikTok aprovar, os vídeos daqui podem ser enviados em lote, e o dono confirma cada um no painel.
