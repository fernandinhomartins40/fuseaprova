# Roteiros · Gerais, Português e Matemática (fábrica, VA-2501 em diante)

Itens da [fila-videos.json](../plano-conteudo/fila-videos.json) com área "Geral", "Português" ou "Matemática" e estado `sem-roteiro`, na ordem de `n`. Formato: ver [PLANO.md](PLANO.md#formato-do-roteiro).

- **Lote 0** no cabeçalho quer dizer "a definir na produção". Troque pelo lote real ao montar `roteiros/cenas/lote-NN.json`.
- Cada `_tela:_` começa pelo **recurso visual** da lista da [FABRICA-VIDEOS.md](../plano-conteudo/FABRICA-VIDEOS.md#visual-igual-na-qualidade-diferente-no-jeito). Acento verde nos Gerais (mapa do Paraná); Português e Matemática usam a base do app.
- Pacotes "Pontos que mais caem": abertura curta, um bloco de 15 a 30 s por tópico e resumo no fim, até 150 s.
- **Questões-alvo** são ids reais da produção (`questoes.id`), lidos só com SELECT em 08/12/2026, ou autorais de `dados/autorais/`. O roteiro ensina o conceito e não entrega o gabarito delas.
- Matemática: os números dos exemplos são inventados e foram conferidos; nenhuma questão real é resolvida no vídeo.
- Conhecimentos Gerais: sem fatos de um município específico. Os tópicos locais ficam listados em [Fora de vídeo](#fora-de-vídeo) no fim do arquivo.
- ⚖️ marca o dado a conferir de novo antes de gravar.

---

## VA-2501 · Lógica proposicional: conectivos, negação e argumentos
`logica-proposicional` · Lógica proposicional · 24 questões · lote 0
<!-- fila n=302 -->

1. **proposicao**
   - "Proposição é uma frase que dá para julgar: verdadeira ou falsa. 'O Sol é uma estrela' é proposição. 'Feche a porta' não é, porque ordem não tem valor de verdade."
   - "Pergunta, ordem, exclamação e frase com letra solta, como 'x é maior que 3', também não são. Essa última é a sentença aberta: depende de quanto vale o x."
   - _tela:_ **classificação em caixas**: "proposição (V ou F)" × "não é". Fala 1: as duas frases caem cada uma na sua caixa. Fala 2: um ponto de interrogação, um ponto de exclamação e um "x?" caem na caixa "não é".
2. **conectivos**
   - "Os conectivos juntam frases. O 'e' só é verdadeiro se as duas partes forem verdadeiras. O 'ou' só é falso se as duas forem falsas."
   - "O 'se, então' só é falso num caso: começa verdadeiro e termina falso. Já o 'se e somente se' é verdadeiro quando as duas partes têm o mesmo valor."
   - _tela:_ **tabela comparativa** que se monta: colunas "e", "ou", "se… então", "se e somente se"; cada coluna acende a única linha que a define (e: V e V; ou: F e F; se-então: V → F; bicondicional: iguais).
3. **tabela**
   - "Quantas linhas tem a tabela-verdade? Dois elevado ao número de proposições simples. Com 2 frases, 4 linhas. Com 3, 8 linhas."
   - _tela:_ **contador**: 2¹ = 2, 2² = 4, 2³ = 8, com a tabela crescendo de altura a cada número.
4. **negacao**
   - "Para negar 'e', troque por 'ou' e negue as duas partes. Para negar 'ou', troque por 'e' e negue as duas. É a regra de De Morgan."
   - "E a negação do 'se chove, levo guarda-chuva' é: chove e não levo. Mantém a primeira, nega a segunda, e o 'se' vira 'e'."
   - _tela:_ **cartões** que viram: "A e B" → "não A ou não B"; "A ou B" → "não A e não B"; "se A, então B" → "A e não B", com a parte negada em vermelho.
5. **quantificadores**
   - "Todo, algum e nenhum também se negam. A negação de 'todo médico é pontual' é 'algum médico não é pontual'. A de 'nenhum' é 'algum'. E a de 'algum' é 'nenhum'."
   - _tela:_ **fluxograma** em triângulo: "todo" ↔ "algum… não"; "nenhum" ↔ "algum", com setas de ida e volta.
6. **equivalencia-argumento**
   - "Equivalente do 'se A, então B': 'se não B, então não A'. Inverte e nega as duas. Ou ainda: 'não A ou B'."
   - "Num argumento, se você sabe que 'se A, então B' e que A aconteceu, conclui B. Mas saber que B aconteceu não prova A: a rua pode estar molhada por outro motivo."
   - _tela:_ **cartão** com "se A → B" e duas setas: "se não B → não A" (verde, equivale) e "se B → A" (vermelho, riscado). Fala 2: duas premissas empilhadas e a conclusão abaixo de uma linha; o caso inválido ganha um X.

**Resumo:** "Proposição: dá V ou F" · "Se-então só falha no V → F" · "Negar e vira ou; todo vira algum não".

> Questões-alvo: autoral:comuns/comum-logica-proposicional#1 a #24 (24 autorais em rascunho).
> Fonte: ALENCAR FILHO, Edgard de. *Iniciação à lógica matemática*. Nobel, 2002, caps. 1 a 7.

---

## VA-2502 · Conjuntos: união, interseção e diagrama de Venn
`operacoes-conjuntos` · Operações com conjuntos · 16 questões · lote 0
<!-- fila n=303 -->

1. **operacoes**
   - "Pense em duas listas. União é juntar tudo, sem repetir. Interseção é só o que está nas duas. Diferença, A menos B, é o que está em A e não está em B."
   - "Exemplo inventado: A tem 2, 4 e 6; B tem 4, 6 e 8. União: 2, 4, 6 e 8. Interseção: 4 e 6. A menos B: só o 2."
   - _tela:_ **diagrama de Venn** com dois círculos. Fala 1: cada região pinta conforme o nome (tudo, o meio, só a esquerda). Fala 2: os números entram nas regiões e as três respostas aparecem embaixo.
2. **complementar**
   - "O complementar é o que falta para completar o universo. Se o universo vai de 1 a 6 e A é 1, 2 e 3, o complementar de A é 4, 5 e 6."
   - _tela:_ retângulo do universo com o círculo A; a área de fora acende.
3. **venn**
   - "Na questão de pesquisa, comece sempre pelo meio. 40 pessoas usam ônibus, 30 usam bicicleta e 10 usam os dois. Põe 10 no meio."
   - "Só ônibus: 40 menos 10, 30. Só bicicleta: 30 menos 10, 20. Total que usa algum: 30 mais 10 mais 20, 60."
   - _tela:_ **diagrama de Venn** que se preenche: primeiro o 10 no meio, depois o 30 e o 20 nos lados, e a soma 60 aparece embaixo.
4. **formula**
   - "Atalho: total da união é A mais B menos o meio, porque o meio foi contado duas vezes. 40 mais 30 menos 10, 60."
   - "Se a questão disser quantos não usam nenhum, é o total do grupo menos a união."
   - _tela:_ **cartão** com n(A ∪ B) = n(A) + n(B) − n(A ∩ B); o "− meio" pisca. Fala 2: uma caixa "nenhum" fora dos círculos.
5. **subconjuntos**
   - "Um conjunto com n elementos tem 2 elevado a n subconjuntos, contando o vazio e ele mesmo. Com 3 elementos, 8 subconjuntos."
   - "E cuidado com os símbolos: 'pertence' liga elemento a conjunto; 'está contido' liga conjunto a conjunto. O vazio está contido em qualquer conjunto."
   - _tela:_ **contador** 2³ = 8 com os 8 subconjuntos de {a, b, c} surgindo. Fala 2: dois cartões, "∈ elemento" e "⊂ conjunto".
6. **numericos-diagramas**
   - "Os conjuntos numéricos são caixas uma dentro da outra: naturais dentro dos inteiros, inteiros dentro dos racionais, e todos dentro dos reais. Raiz de 2 fica fora dos racionais: é irracional."
   - "E 'todo A é B' se desenha como um círculo dentro do outro. 'Nenhum A é B', dois círculos separados."
   - _tela:_ **pirâmide e níveis** em círculos concêntricos N ⊂ Z ⊂ Q ⊂ R, com √2 numa bolha à parte. Fala 2: dois desenhos rápidos de círculos (dentro e separados).

**Resumo:** "União junta, interseção é o meio" · "Venn: comece pelo meio" · "n elementos, 2ⁿ subconjuntos".

> Questões-alvo: autoral:comuns/comum-conjuntos#1 a #16 (16 autorais em rascunho).
> Fonte: IEZZI, Gelson; MURAKAMI, Carlos. *Fundamentos de Matemática Elementar*, v. 1 (Conjuntos). Atual.

---

## VA-2503 · Pontos que mais caem: Atualidades 1 (Copa do Mundo e Fórmula 1)
`pontos-atualidades-1` · Atualidades · 13 questões · lote 0
<!-- fila n=304 -->

0. **abertura**
   - "Esporte cai muito em Atualidades. Seis pontos de Copa do Mundo e Fórmula 1 que a prova gosta de cobrar."
   - _tela:_ **cartões** com os seis tópicos entrando em leque sobre fundo verde.
1. **copa-2026**
   - "A Copa de 2026 foi a primeira com 48 seleções e a primeira em três países ao mesmo tempo: Estados Unidos, Canadá e México. Foram 104 jogos."
   - "A Espanha foi campeã, ao vencer a Argentina na final, e chegou ao segundo título. ⚖️ A próxima, a de 2030, será em Espanha, Portugal e Marrocos, com jogos de abertura na América do Sul pelo centenário do torneio."
   - _tela:_ **mapa animado** da América do Norte com os três países acendendo e um **contador** de 32 para 48 seleções. Fala 2: taça com "2010 · 2026" e o mapa desliza para a Península Ibérica e o Marrocos, com três pinos na América do Sul.
2. **futebol-feminino**
   - "A Copa do Mundo Feminina de 2023 foi na Austrália e na Nova Zelândia. A de 2027 será no Brasil, a primeira na América do Sul."
   - "E o grande nome brasileiro é a Marta, eleita seis vezes melhor jogadora do mundo e maior artilheira da história das Copas, somando homens e mulheres."
   - _tela:_ **linha do tempo** 2023 → 2027 com as bandeiras das sedes. Fala 2: **cartão** da Marta com "6× melhor do mundo" e "17 gols em Copas" ⚖️.
3. **golfo-persico**
   - "A Copa de 2022 foi no Catar, um país pequeno do Golfo Pérsico. Os vizinhos, como Arábia Saudita, Emirados e Kuwait, têm algo em comum: são ricos em petróleo e gás natural."
   - _tela:_ **mapa animado** do Golfo Pérsico com o Catar em destaque e ícones de barril e chama de gás sobre os países.
4. **titulos-brasil**
   - "O Brasil é o maior campeão do mundo, com cinco títulos: 1958, 1962, 1970, 1994 e 2002. E é a única seleção que jogou todas as edições."
   - _tela:_ **linha do tempo** com cinco estrelas acendendo uma por ano, e a camisa recebendo as estrelas.
5. **campeoes-f1**
   - "Na Fórmula 1, o Brasil tem três campeões mundiais. Emerson Fittipaldi, o primeiro, em 1972 e 1974. Nelson Piquet, tricampeão em 1981, 1983 e 1987. E Ayrton Senna, também tricampeão: 1988, 1990 e 1991, os três pela McLaren."
   - _tela:_ **tabela comparativa** que se monta: piloto × anos × número de títulos, uma linha por nome.
6. **pilotos-f1**
   - "Senna morreu num acidente em 1994, no GP de San Marino, e virou ícone nacional. Barrichello e Massa foram vice-campeões, mas não campeões. E o recorde de títulos, sete, é dividido entre Michael Schumacher e Lewis Hamilton, o primeiro piloto negro da categoria."
   - "Para eliminar alternativas: Alonso e Sainz são espanhóis, não brasileiros. E a Ferrari é a única equipe presente desde o primeiro campeonato, em 1950."
   - _tela:_ **classificação em caixas**: "campeões brasileiros" × "brasileiros vice" × "estrangeiros", com os nomes caindo em cada caixa. Fala 2: **cartão** "7 títulos: Schumacher e Hamilton" e um escudo vermelho com "desde 1950".

**Resumo:** "2026: 48 seleções em 3 países" · "Brasil: 5 Copas, 3 campeões na F1" · "Copa feminina de 2027 no Brasil".

> Questões-alvo: 9c61a72f-d49a-5ad8-bf34-dafdfe435002, 574af50d-3cff-5b94-9847-46559a44a856, 3a7b400c-b19c-5512-bff6-46a15ead3b00, 3f8077cd-af83-5afa-974b-a401044f185b, 6793a904-0a45-5ddd-9ad8-bc54570e44db, 08a08bd8-6cc8-5a4e-8395-773a1658c4e7, 31631006-23fa-53f1-82b7-4c9dd3123b51, 62219b6e-fdf1-5435-bca1-140ed2844b53, 63ed5e68-2682-5cbe-80b2-0d0cd4234e60, c5446e05-56f2-59f6-9331-5fcb2945127c, f031cf87-441e-500e-bf50-cf118d46516f, f08de2e7-2f2e-560c-90ea-c882b783ca71, ff49f2d3-6335-5261-9e46-e7b43dc4c15e
> Fonte: FIFA (fifa.com, sedes de 2026, 2027 e 2030); final de 19/07/2026, Espanha 1 × 0 Argentina na prorrogação (bemparana.com.br e folhabv.com.br, consultados em 08/12/2026; ⚖️ conferir na Agência Brasil antes de gravar); Fórmula 1 (formula1.com, campeões por ano). ⚖️ Gols da Marta em Copas: conferir o número atualizado na FIFA.

---

## VA-2504 · Pontos que mais caem: Porcentagem 1
`pontos-porcentagem-1` · Porcentagem · 11 questões · lote 0
<!-- fila n=305 -->

0. **abertura**
   - "Porcentagem é fração de cem. Seis jeitos em que ela aparece na prova, todos com a mesma ideia: transformar em decimal e multiplicar."
   - _tela:_ **cartão** "% = ÷ 100" e seis etiquetas entrando.
1. **de-um-valor**
   - "Quanto é 15% de 60? Quinze por cento é 0,15. 0,15 vezes 60 dá 9."
   - "No desconto, faça direto o que sobra: 20% de desconto em 150 é pagar 80%. 0,8 vezes 150, 120 reais."
   - _tela:_ **contador**: 15% → 0,15 × 60 = 9. Fala 2: barra de 100% com 20% cortado e o preço caindo de 150 para 120.
2. **valor-em-funcao**
   - "Às vezes um valor depende de outro. Numa conta, o item B custa 50% do item A. Se A é 120, B é 60. Somando uma taxa fixa de 10, o total é 120 mais 60 mais 10, 190."
   - _tela:_ **tabela** de conta que se preenche linha a linha: A 120, B = 50% de A → 60, taxa 10, total 190.
3. **parte-do-total**
   - "Para saber quanto uma parte representa, divida a parte pelo total e multiplique por 100. 27 de 180: 27 dividido por 180 dá 0,15. Quinze por cento."
   - "Se a tabela traz vários grupos, some todos primeiro para achar o total."
   - _tela:_ **contador**: 27 ÷ 180 = 0,15 → 15%, com uma pizza pintando a fatia. Fala 2: coluna de números somando até o total.
4. **quem-nao-atingiu**
   - "Cuidado com a pergunta ao contrário. Se 80% de 40 alunos passaram, quem não passou são os outros 20%. 20% de 40, oito."
   - _tela:_ **pessoas em grade**: 40 bonecos, 32 verdes e 8 cinzas, e a pergunta grifada "NÃO passaram".
5. **porcentagem-de-porcentagem**
   - "Porcentagem de porcentagem se multiplica. Uma máquina faz 30% de 5.000 peças, e 2% das peças dela saem com defeito. 30% de 5.000 é 1.500. 2% de 1.500 é 30 peças."
   - _tela:_ **fluxograma**: 5.000 → (× 0,30) → 1.500 → (× 0,02) → 30, cada seta acendendo.
6. **depreciacao**
   - "Na depreciação ano a ano, cada ano desconta sobre o valor do ano anterior, não sobre o original. Um carro de 50 mil perde 20% por ano: vai a 40 mil, depois a 32 mil."
   - "Não é 20% mais 20%, igual a 40%. Seria 30 mil, e está errado."
   - _tela:_ **linha do tempo**: ano 0 → 50.000; ano 1 → 40.000; ano 2 → 32.000, com "× 0,8" em cada seta. Fala 2: o "30.000" aparece riscado em vermelho.

**Resumo:** "Por cento = decimal e multiplica" · "Parte ÷ total × 100" · "Ano a ano: sobre o valor anterior".

> Questões-alvo: 83fdf467-606d-5f41-a37e-6a63d9815cf3, abdcdef8-44d9-5dd2-b551-79407b9678b5, 515185db-64fd-509a-8122-88017149dceb, ad8e2987-b9c5-57cb-abfa-391a51b3853a, b317a9f2-9d3d-52b1-b304-92e757ac9f8a, 2c7a0aa1-dd4d-5a73-a8ab-232c6c27960c, 7604e380-7528-5edb-9e8f-8691753a3040, 779eddd4-c6fe-573e-b273-a6823b92e0a3, 7ebac55b-a1ef-5d76-af60-aeef2581dc22, 9aea2ca0-6c3a-5b41-bed0-ba956a93df7b, 4a206390-7a54-56a5-96b7-8ec8a584e401
> Fonte: exemplos autorais, números conferidos (0,15 × 60 = 9; 0,8 × 150 = 120; 27 ÷ 180 = 0,15; 0,3 × 5.000 × 0,02 = 30; 50.000 × 0,8 × 0,8 = 32.000).

---

## VA-2505 · Pontos que mais caem: Atualidades 19 (esporte olímpico e TV brasileira)
`pontos-atualidades-19` · Atualidades · 10 questões · lote 0
<!-- fila n=306 -->

0. **abertura**
   - "Atletas de Paris 2024 e rostos da televisão: seis pontos que caem em Atualidades."
   - _tela:_ **cartões** com os seis tópicos; metade com ícone de medalha, metade com ícone de TV.
1. **tenis-de-mesa**
   - "No tênis de mesa, Hugo Calderano chegou à semifinal em Paris 2024 e ficou em quarto lugar. Foi o melhor resultado de um atleta das Américas na modalidade. ⚖️"
   - _tela:_ **linha do tempo** do torneio olímpico com a chave subindo até a semifinal e um "4º" acendendo.
2. **judo**
   - "No judô, Beatriz Souza ganhou o ouro na categoria acima de 78 quilos em Paris 2024, a primeira medalha de ouro do Brasil naqueles Jogos. E ainda levou bronze por equipes mistas."
   - _tela:_ **cartão** com quimono, "+78 kg", medalha de ouro e uma de bronze menor com "equipes mistas".
3. **ginastica**
   - "Na ginástica, três gerações. Daiane dos Santos, campeã mundial no solo em 2003, se apresentava ao som de 'Brasileirinho'."
   - "Rebeca Andrade venceu Simone Biles no salto do Mundial de 2023 e, em Paris, ganhou ouro no solo. E o Brasil levou bronze por equipes, com Rebeca, Flávia Saraiva, Jade Barbosa, Lorrane Oliveira e a paranaense Júlia Soares."
   - _tela:_ **linha do tempo** 2003 → 2023 → 2024 com uma ginasta em silhueta por ano. Fala 2: pódio por equipes com cinco nomes, e "PR" piscando ao lado de Júlia Soares.
4. **ancoras**
   - "No jornalismo, Glória Maria, repórter pioneira da Globo, morreu em 2023. César Tralli saiu do SP-TV para o Jornal Hoje e, em novembro de 2025, assumiu o Jornal Nacional no lugar de William Bonner."
   - _tela:_ **linha do tempo** do Tralli: SP-TV → Jornal Hoje → Jornal Nacional (03/11/2025), com uma bancada trocando de nome.
5. **humor**
   - "Os Trapalhões, grupo de humor que marcou gerações, eram Didi, Dedé, Mussum e Zacarias. Cuidado com as pegadinhas: Lineu e Agostinho são d'A Grande Família, e Seu Madruga é do Chaves, que é mexicano."
   - _tela:_ **classificação em caixas**: "Trapalhões" × "outros programas", com os nomes caindo em cada caixa.
6. **apresentadores**
   - "Para associar apresentador e programa: o quadro 'Lata Velha', que reforma carros antigos, é do Luciano Huck. Fausto Silva marcou o 'Domingão' por décadas, e Gugu Liberato, o 'Domingo Legal'."
   - _tela:_ **tabela comparativa** que se monta: apresentador × programa, com o ícone de carro no Lata Velha.

**Resumo:** "Paris 2024: Beatriz Souza ouro, Rebeca ouro no solo" · "Trapalhões: Didi, Dedé, Mussum, Zacarias" · "Tralli no JN desde 2025".

> Questões-alvo: 060b2967-d5d0-51ea-828c-94eae9c5021e, 0737e8f0-adeb-5874-8a0a-d7fa685bfd06, 304c6243-828d-55c7-a6e3-794ffc369edb, 4278f3b5-5305-5528-ae12-65f4c303743a, 44bf541b-0835-5318-b979-50d2bd9fad37, 69afde27-79b3-5040-b021-6058eba3b72c, 70f48153-89e1-58d5-b35e-390897308bf7, 9233d438-3ddb-5afd-bf7e-0400a8e206e9, e2d50616-3717-5a3b-a833-a6716d6fc4b4, ea3a99cb-079b-5fd8-ba37-767e63619e52
> Fonte: COB (cob.org.br, quadro de medalhas de Paris 2024); troca de bancada do JN em 03/11/2025 (cnnbrasil.com.br e itatiaia.com.br, consultados em 08/12/2026). ⚖️ Conferir o "melhor resultado das Américas" do Calderano no site da ITTF/COB.

---

## VA-2506 · Pontos que mais caem: Atualidades 2 (ídolos do esporte e empresários)
`pontos-atualidades-2` · Atualidades · 10 questões · lote 0
<!-- fila n=307 -->

0. **abertura**
   - "Muita questão de Atualidades começa com 'faleceu recentemente' ou 'qual é o atleta'. Seis pontos para não errar a associação."
   - _tela:_ **cartões** com os seis tópicos em leque.
1. **modalidades**
   - "Primeiro, ligue o nome ao esporte. Popó Freitas: boxe. Rodrigo Pessoa: hipismo, ouro olímpico em 2004. Hugo Hoyama: tênis de mesa. Oscar Schmidt: basquete. Nelson Piquet: Fórmula 1."
   - "E hoje o Brasil volta a ter piloto na Fórmula 1: Gabriel Bortoleto, que estreou em 2025."
   - _tela:_ **classificação em caixas** com o ícone de cada esporte; os nomes caem um a um na caixa certa. Fala 2: capacete com "2025".
2. **basquete**
   - "Oscar Schmidt, o Mão Santa, nasceu em Natal, jogou cinco Olimpíadas com a camisa 14 e é o maior pontuador da história dos Jogos. Morreu em abril de 2026, aos 68 anos."
   - _tela:_ **cartão** com a camisa 14, "5 Olimpíadas" e uma **linha do tempo** que termina em "17/04/2026".
3. **libertadores**
   - "O Botafogo ganhou a Libertadores de 2024. Um dos destaques foi o atacante Júnior Santos, que virou profissional só aos 23 anos, depois de trabalhar como servente de pedreiro."
   - _tela:_ **linha do tempo** curta da vida do jogador: obra → profissional aos 23 → taça de 2024.
4. **idolos-clubes**
   - "Ídolo de clube: Roberto Dinamite é o maior artilheiro da história do Vasco e morreu em 2023. Zico é do Flamengo; Garrincha, do Botafogo."
   - "E no Paraná, o Operário Ferroviário, de Ponta Grossa, ganhou o Campeonato Paranaense de 2026."
   - _tela:_ **tabela comparativa**: ídolo × clube, com o escudo genérico em cores do clube. Fala 2: **mapa animado** do Paraná com um pino em Ponta Grossa e uma taça.
5. **nomes-verdadeiros**
   - "Pelé se chamava Edson Arantes do Nascimento, nasceu em Três Corações, Minas Gerais, e morreu no fim de 2022. Garrincha era Manoel Francisco dos Santos."
   - _tela:_ **cartões** que viram: apelido na frente, nome verdadeiro no verso.
6. **empresarios**
   - "Abílio Diniz, que transformou o Pão de Açúcar numa das maiores redes de supermercados do país e trouxe os hipermercados, morreu em 2024, aos 87 anos."
   - _tela:_ **linha do tempo** do varejo: mercearia → supermercado → hipermercado → 2024.

**Resumo:** "Ligue o nome ao esporte" · "Oscar, Mão Santa, morreu em 2026" · "Pelé é Edson Arantes do Nascimento".

> Questões-alvo: f90bd7f1-3cb6-5e1e-b9f4-ad8e97b7bdb9, 4b27d77f-b6c1-5095-8c08-e7840878bc57, 07778b32-d5ae-59c1-9d84-3b5218da632e, e82bb7d5-6d59-51a0-875b-fe85559ac2df, 2e6ad71d-ae23-5c1b-b974-b65814e243d9, 51a2959a-dac0-56d8-a7d6-bb166411e843, 6ab22b79-b079-54bd-9700-7f20bc195220, 6d5cc1b9-e9e7-5dfc-85ae-9cc93648242a, 8461db12-da33-57ad-a13f-37012f287fad, 92b203cd-bef8-5127-8c96-e9ce676b6f8d
> Fonte: morte de Oscar Schmidt em 17/04/2026 (cnnbrasil.com.br, gazetadopovo.com.br, nota do Ministério do Esporte, consultados em 08/12/2026); CONMEBOL (Libertadores 2024); Federação Paranaense de Futebol ⚖️ (campeão de 2026).

---

## VA-2507 · Pontos que mais caem: Regência verbal e nominal 1
`pontos-regencia-verbal-nominal-1` · Regência verbal e nominal · 10 questões · lote 0
<!-- fila n=308 -->

0. **abertura**
   - "Regência é saber se a palavra pede preposição, e qual. Quatro pontos que a prova adora."
   - _tela:_ **cartão** "palavra + preposição?" com quatro etiquetas entrando.
1. **verbos-com-a**
   - "Alguns verbos mudam de sentido com a preposição. Assistir, no sentido de ver, pede 'a': assistimos ao jogo. Aspirar, no sentido de desejar, também: ele aspira a uma vaga."
   - "Obedecer e desobedecer sempre pedem 'a': obedeça ao regulamento, obedeça às regras. Com palavra feminina, o 'a' se junta ao artigo e vira crase."
   - _tela:_ **tabela comparativa** que se monta: verbo × sentido × preposição. Assistir (ver → a; ajudar → sem), aspirar (desejar → a; respirar → sem). Fala 2: "a + a = à" com o acento caindo sobre "às regras".
2. **chegar-ir**
   - "Quem chega, chega a algum lugar. Quem vai, vai a algum lugar. Na fala do dia a dia se diz 'cheguei no trabalho', mas a norma-padrão pede 'cheguei ao trabalho', 'fui à feira'."
   - _tela:_ **classificação em caixas**: "fala do dia a dia" (chegar em, ir em, riscados) × "norma-padrão" (chegar a, ir a), com uma seta de destino.
3. **regencia-nominal**
   - "Nomes também pedem preposição. Quem é residente ou morador mora em algum lugar: residente na rua tal. Favorável a, acessível a, apto para ou apto a, obediência a, necessidade de."
   - _tela:_ **cartões** com o nome à esquerda e a preposição acendendo à direita: residente → em; favorável → a; obediência → a; necessidade → de.
4. **antes-do-relativo**
   - "O ponto mais traiçoeiro: o pronome 'que' leva junto a preposição do verbo. Quem gosta, gosta de algo: o livro de que gosto. Quem se refere, se refere a algo: o assunto a que me referi."
   - "Teste rápido: desfaça a frase. 'Gosto de o livro'. Se o verbo pede preposição, ela vai para antes do 'que'."
   - _tela:_ **fluxograma**: "o livro ___ que gosto" → desfaz → "gosto DE o livro" → a preposição sobe e encaixa antes do "que". Fala 2: o mesmo movimento com "a que me referi".

**Resumo:** "Assistir e aspirar, no sentido certo, pedem a" · "Chega-se a, vai-se a" · "A preposição do verbo vai antes do que".

> Questões-alvo: a3e32c41-ec57-56ea-82d3-09994e457798, autoral:comuns/comum-regencia#1, #2, #3, #5, #6, #15, #16, #17, #18
> Fonte: BECHARA, Evanildo. *Moderna Gramática Portuguesa*. 39. ed. Nova Fronteira; LUFT, Celso Pedro. *Dicionário Prático de Regência Verbal* e *Nominal*. Ática.

---

## VA-2508 · Pontos que mais caem: Atualidades 10 (Olimpíadas, Pan e Chernobyl)
`pontos-atualidades-10` · Atualidades · 9 questões · lote 0
<!-- fila n=309 -->

0. **abertura**
   - "Medalhas, sedes e um aniversário histórico. Seis pontos de Atualidades."
   - _tela:_ **cartões** com os seis tópicos.
1. **chernobyl**
   - "Em abril de 2026, o acidente de Chernobyl completou 40 anos. A usina fica na Ucrânia, que na época, 1986, fazia parte da União Soviética. É lembrado como o pior acidente nuclear da história."
   - "Não confunda: Fukushima foi no Japão, em 2011, depois de um tsunami. Three Mile Island foi nos Estados Unidos, em 1979."
   - _tela:_ **linha do tempo** 1979 → 1986 → 2011 com o símbolo de radiação e a bandeira do país em cada ponto; 1986 cresce com "40 anos em 2026".
2. **inverno-2026**
   - "Os Jogos de Inverno de 2026 foram na Itália, em Milão e Cortina d'Ampezzo, em fevereiro. E o Brasil fez história: Lucas Pinheiro Braathen ganhou o ouro no slalom gigante do esqui alpino. Foi a primeira medalha da América do Sul em Jogos de Inverno."
   - _tela:_ **mapa animado** do norte da Itália com dois pinos e, em seguida, **cartão** com esquiador, "ouro · slalom gigante · 14/02/2026".
3. **medalhistas**
   - "Os maiores medalhistas olímpicos do Brasil: Rebeca Andrade, com seis, depois de Paris 2024. Com cinco, os velejadores Robert Scheidt e Torben Grael e o canoísta Isaquias Queiroz."
   - _tela:_ **contador** em barras: Rebeca 6; Scheidt 5; Grael 5; Isaquias 5, cada barra com o ícone do esporte.
4. **boxe**
   - "No boxe, Robson Conceição, baiano, ganhou o primeiro ouro olímpico do país na modalidade, na Rio 2016. Depois virou profissional e foi campeão mundial."
   - "Não confunda com lutadores de MMA, como Anderson Silva e José Aldo, nem com Éder Jofre e Maguila, campeões do boxe profissional, não olímpico."
   - _tela:_ **classificação em caixas**: "boxe olímpico", "boxe profissional", "MMA", com os nomes caindo.
5. **atletas-brasileiras**
   - "Rafaela Silva, do judô, campeã olímpica em 2016, perdeu o ouro do Pan de 2019 no antidoping e reconquistou o título no Pan de 2023."
   - _tela:_ **linha do tempo** 2016 (ouro olímpico) → 2019 (medalha retirada) → 2023 (ouro de volta).
6. **sedes-pan**
   - "O Pan de 2023 foi em Santiago, no Chile, e o Brasil teve sua melhor campanha fora de casa, com recorde de ouros. O próximo, em 2027, será em Lima, no Peru. ⚖️"
   - _tela:_ **mapa animado** da América do Sul com Santiago e Lima acendendo, e um **contador** de ouros subindo.

**Resumo:** "Chernobyl: 1986, Ucrânia soviética" · "Inverno 2026: Itália, ouro do Brasil no esqui" · "Pan 2023 em Santiago".

> Questões-alvo: b416f3c5-185f-5c7d-a860-45b7031c2d11, 08974378-dc9b-5725-9b5a-d425895f81cb, 9b673a14-8170-5dc7-9760-96891f0f58ff, 525b0d7c-fcee-56f0-bd3b-3ef1ee6e04de, 53723ea3-03a3-543e-80ed-5f25a20c9e4b, 72cd3c49-759a-54dc-9e4c-dcdd0abf6d88, 93df383d-6ee8-5d5d-97be-e52ed6ca0757, aabb2d8f-ccbf-5fa8-8100-fd26c1474dcf, e5f72701-4723-5a5a-9887-91230714d4fc
> Fonte: ouro de Lucas Pinheiro Braathen em 14/02/2026 (cnnbrasil.com.br, infomoney.com.br, consultados em 08/12/2026); COB (cob.org.br, Pan de Santiago 2023 e Paris 2024); AIEA (iaea.org, Chernobyl). ⚖️ Sede do Pan de 2027 (Lima): conferir na Panam Sports.

---

## VA-2509 · Pontos que mais caem: Atualidades 6 (segurança pública e operações)
`pontos-atualidades-6` · Atualidades · 9 questões · lote 0
<!-- fila n=310 -->

0. **abertura**
   - "Segurança pública aparece muito em Atualidades. Seis casos e conceitos, explicados sem opinião, só com o que aconteceu."
   - _tela:_ **cartões** com os seis tópicos sobre fundo de mapa do Brasil.
1. **fronteiras**
   - "Na fronteira, quem apoia os estados é a Força Nacional de Segurança Pública, formada por policiais cedidos pelos estados. Em Foz do Iguaçu fica o Centro Integrado de Operações de Fronteira, que reúne vários órgãos na divisa com o Paraguai e a Argentina."
   - _tela:_ **mapa animado** da Tríplice Fronteira com o pino de Foz do Iguaçu e ícones de cada órgão se juntando num prédio.
2. **fuga-federal**
   - "Em fevereiro de 2024 houve a primeira fuga da história de um presídio federal: dois presos ligados ao Comando Vermelho saíram da penitenciária de Mossoró, no Rio Grande do Norte. Foram recapturados cerca de 50 dias depois, em Marabá, no Pará."
   - "Os presídios federais são de segurança máxima e ficam em cinco cidades: Catanduvas, no Paraná, Campo Grande, Porto Velho, Mossoró e Brasília."
   - _tela:_ **linha do tempo**: fevereiro (fuga, RN) → abril (recaptura, PA), com uma seta no mapa ligando os dois estados. Fala 2: **mapa animado** com cinco pinos.
3. **operacoes-pf**
   - "As operações da Polícia Federal ganham nomes próprios. Na Tempus Veritatis, de fevereiro de 2024, o presidente do Partido Liberal, Valdemar Costa Neto, foi preso em flagrante por posse ilegal de arma, e os agentes acharam também uma pepita de ouro."
   - _tela:_ **cartão** de operação com o nome em latim e "08/02/2024", e dois ícones: arma e pepita.
4. **refinarias**
   - "A Refinaria Abreu e Lima, da Petrobras, fica em Ipojuca, Pernambuco. A obra nunca foi concluída por completo e virou um dos focos da Operação Lava Jato, que investigou desvios na estatal."
   - _tela:_ **mapa animado** de Pernambuco com a refinaria e um carimbo "Lava Jato" ⚖️.
5. **cameras-corporais**
   - "Câmeras corporais são presas à farda e gravam o trabalho do policial. Estudos ligam o uso à queda da violência policial e das queixas. Santa Catarina foi um dos primeiros estados a adotar, em 2019. ⚖️"
   - _tela:_ **fluxograma**: câmera na farda → gravação → menos uso indevido de força, com ícones em cada passo.
6. **politicos-casos**
   - "E um caso de 2022: o ex-deputado Roberto Jefferson atirou com fuzil e lançou granadas contra agentes da Polícia Federal que cumpriam um mandado de prisão na casa dele, no Rio de Janeiro."
   - _tela:_ **linha do tempo** com o ponto "outubro de 2022" e o ícone de mandado.

**Resumo:** "Fuga inédita: Mossoró, 2024" · "Força Nacional na fronteira, em Foz" · "Abreu e Lima: Lava Jato".

> Questões-alvo: 091e3dfe-197e-511f-9f66-663317292896, 4cc9becf-4beb-5de5-9ca8-42a712ed600e, 82b06350-9798-540e-8c9c-a09727e58211, 82f92e00-52d3-5084-87f2-5ac792fd1b1d, 865976dc-f476-559b-8d83-0b7abb38a923, 9471ac44-67fb-5a2a-b9a5-4011e2bbf482, bf0780d6-8809-5c46-9ef6-da4579ede13f, c4b2b359-d932-5300-a398-b0ef50e0f40c, f3aabe69-c299-59c3-97ab-72a9929c34b1
> Fonte: Agência Brasil (agenciabrasil.ebc.com.br: fuga de Mossoró em 14/02/2024 e recaptura em 04/04/2024; Operação Tempus Veritatis em 08/02/2024); gov.br/mj (Força Nacional e CIOF; Sistema Penitenciário Federal). ⚖️ Santa Catarina como pioneira das câmeras corporais (2019): conferir no Fórum Brasileiro de Segurança Pública.

---

## VA-2510 · Pontos que mais caem: Ortografia, acentuação e sentido 1
`pontos-ortografia-1` · Ortografia · Semântica · Acentuação gráfica · 9 questões · lote 0
<!-- fila n=311 -->

0. **abertura**
   - "Cinco pontos que misturam escrita certa, acento e sentido das palavras."
   - _tela:_ **cartões** com os cinco tópicos.
1. **palavra-por-palavra**
   - "Na questão 'todas as palavras estão corretas', a alternativa certa precisa ter tudo certo. Basta uma errada para eliminar. Leia uma palavra por vez e risque a alternativa no primeiro erro."
   - "Lembre as regras de acento: toda proparoxítona tem acento, como 'político' e 'análise'. E 'crise', 'conflito' e 'exército'? Crise e conflito são paroxítonas terminadas em vogal: sem acento. Exército é proparoxítona: com acento."
   - _tela:_ **fluxograma** de eliminação: três palavras por linha, a primeira errada fica vermelha e a linha inteira é riscada. Fala 2: **classificação em caixas** "proparoxítona: sempre acento" × "paroxítona em a, e, o: sem acento".
2. **mais-cobradas**
   - "Algumas palavras caem sempre. Exceção, com ç: vem de exceto. Análise e pesquisa, com s. Paralisação, com s, porque vem de paralisar. Privilégio, com i depois do pr."
   - _tela:_ **cartões** que viram: forma errada na frente (riscada), forma certa no verso, com a palavra de origem embaixo: exceto → exceção; paralisar → paralisação.
3. **g-j-lh-ss**
   - "Tecnologia se escreve com g, como toda palavra terminada em 'logia'. Familiares, com li, porque vem de família. E informação, com ç, como toda palavra que vem de um verbo em 'ar': informar, informação."
   - _tela:_ **tabela comparativa** que se monta: "-logia → g", "família → li", "verbo em -ar → -ção", com um exemplo inventado em cada linha.
4. **argumentativo**
   - "Como saber o tipo de texto? Narrativo conta uma história. Descritivo mostra como algo é. Injuntivo dá instruções. Expositivo informa sem tomar partido. E argumentativo defende uma ideia, a tese, com argumentos. Palavras como 'no entanto' e 'portanto' são pistas da argumentação."
   - _tela:_ **classificação em caixas** com cinco caixas e um ícone por tipo; na última, as palavras "tese", "no entanto" e "portanto" acendem.
5. **denotacao-conotacao**
   - "Denotação é o sentido literal, de dicionário: 'o termômetro marcou 10 graus'. Conotação é o sentido figurado: 'o frio mordeu a minha mão'. Frio não morde: é imagem."
   - "Texto técnico, com número e dado, costuma ser denotativo. Poema, crônica e propaganda abusam da conotação."
   - _tela:_ **tabela comparativa** A × B: "denotação · literal" × "conotação · figurado", com as duas frases-exemplo. Fala 2: um relatório com gráfico vai para a coluna denotação; um cartaz de propaganda, para a conotação.

**Resumo:** "Uma palavra errada elimina a alternativa" · "Exceção, análise, paralisação" · "Denotação literal, conotação figurada".

> Questões-alvo: 895da4b5-9308-5234-97ca-e8b81fde8e4d, 368ecdc6-05b2-5119-940a-f55454e20318, 6280906c-1f5e-5e92-bd97-cfbe054c3227, 6f5b4750-251b-554d-9354-88ff54be4d06, 8d291af9-edee-594b-ba89-39c9a282f355, 990f8649-9c6d-5f02-9c3f-7e8357a0fa02, d6ad7a07-2179-588a-8d3d-e65c4f6569f4, e965db65-51f3-5399-bcd3-251350c59a27, 921dc1b3-4051-5291-b359-8623303af127
> Fonte: Academia Brasileira de Letras, VOLP (academia.org.br/nossa-lingua/busca-no-vocabulario); Acordo Ortográfico de 1990 (Decreto 6.583/2008); BECHARA, *Moderna Gramática Portuguesa*.

---

## VA-2511 · Pontos que mais caem: como o município se organiza
`pontos-realidade-municipal-2` · Realidade municipal · 9 questões · lote 0
<!-- fila n=312 -->

0. **abertura**
   - "Toda Lei Orgânica, de qualquer cidade, segue a mesma lógica. Quatro pontos que servem para o seu município."
   - _tela:_ **cartão** "Lei Orgânica = a 'constituição' da cidade" e quatro etiquetas.
1. **poderes**
   - "O município tem só dois poderes: o Executivo, chefiado pelo prefeito, eleito pelo voto direto, e o Legislativo, que é a Câmara de Vereadores."
   - "Não existe Judiciário municipal. O juiz da comarca é do Poder Judiciário do estado. E o Ministério Público não é um poder."
   - _tela:_ **tabela comparativa**: União (3 poderes) × estado (3) × município (2), com a coluna "Judiciário" do município apagada. Fala 2: o martelo de juiz desliza para a coluna do estado.
2. **simbolos**
   - "A Lei Orgânica também define os símbolos do município: o brasão, a bandeira e o hino. Eles somam-se aos símbolos do estado e do país."
   - _tela:_ **classificação em caixas** "símbolo municipal" × "não é símbolo": brasão, bandeira e hino entram; prefeitura, praça e diário oficial ficam de fora.
3. **defesa-civil**
   - "A defesa civil municipal cuida de prevenir, preparar e responder a desastres, como enchente e vendaval. A lei federal de 2012 prevê um sistema em cada nível: o Sistema Nacional, os estaduais e o Sistema Municipal de Proteção e Defesa Civil."
   - _tela:_ **fluxograma** em ciclo: prevenção → mitigação → preparação → resposta → recuperação. Ao fim, **pirâmide e níveis**: nacional, estadual, municipal.
4. **ler-um-brasao**
   - "E como ler um brasão? Cada desenho conta a história da cidade. Trator, enxada, ramo de trigo ou de café falam do trabalho no campo. Serra, rio e pinheiro falam da paisagem. Coroa em forma de muralha, no alto, indica que é um município."
   - "Na prova, pense no que a cidade produz e onde fica. Elimine o que não combina, como navio numa cidade longe do mar."
   - _tela:_ **classificação em caixas** com um brasão genérico desmontado: "trabalho" (trator, trigo), "paisagem" (serra, rio, araucária), "cidade" (coroa mural). Fala 2: um navio é arrastado para fora e riscado.

**Resumo:** "Município: Executivo e Legislativo" · "Brasão, bandeira e hino" · "Brasão conta trabalho e paisagem".

> Questões-alvo (conceito): 857875fc-d465-517a-b0d2-ae1ed43c5621, 94c473cc-5776-5008-bf3e-ca45c3952d4a, bccd8203-8c37-5222-a1ca-001f31098e7d, c51aa400-691e-5fb6-86e5-7fc555dc1680. As de brasões e a do ginásio estão em [Fora de vídeo](#fora-de-vídeo).
> Fonte: Constituição Federal, arts. 18, 29 e 31 (planalto.gov.br); Lei 12.608/2012, arts. 3º a 8º (Política Nacional de Proteção e Defesa Civil).

---

## VA-2512 · Pontos que mais caem: café, conservação e futebol no Paraná
`pontos-realidade-municipal-4` · Realidade municipal · 9 questões · lote 0
<!-- fila n=313 -->

0. **abertura**
   - "Três assuntos do Paraná que aparecem em prova de muita cidade do interior."
   - _tela:_ **mapa animado** do Paraná, verde, com três ícones: grão de café, árvore e bola.
1. **ciclo-do-cafe**
   - "Entre as décadas de 1930 e 1960, o café ocupou o Norte do Paraná. Companhias colonizadoras dividiram a terra em lotes, e famílias de vários estados e imigrantes vieram plantar."
   - "Muitas cidades do norte e do Vale do Ivaí nasceram nesse período. Em 1975, uma geada forte, a 'geada negra', destruiu os cafezais, e a região passou para a soja, o trigo e o gado."
   - _tela:_ **mapa animado** do norte do estado sendo pintado de verde-café década a década. Fala 2: **linha do tempo** com o floco de neve em 1975 e os ícones de soja e trigo tomando o lugar.
2. **unidades-de-conservacao**
   - "Áreas verdes protegidas por lei se chamam unidades de conservação. Há dois grupos. Proteção integral: a natureza fica quase intocada, como a estação ecológica, a reserva biológica e o parque."
   - "Uso sustentável: dá para usar com regras, como a área de proteção ambiental e a floresta nacional. A estação ecológica é a mais restrita: serve à pesquisa, e a visita é só educativa."
   - _tela:_ **classificação em caixas**: "proteção integral" × "uso sustentável", com os tipos caindo em cada caixa e um cadeado na estação ecológica.
3. **clubes-parana**
   - "No futebol do Paraná, os três grandes da capital são Athletico, Coritiba e Paraná Clube. No interior, destacam-se o Londrina e o Operário Ferroviário, de Ponta Grossa, apelidado de Fantasma, que já disputou a Série B."
   - _tela:_ **mapa animado** com pinos em Curitiba (três escudos genéricos), Londrina e Ponta Grossa; um fantasminha aparece no pino de Ponta Grossa.

**Resumo:** "Café no Norte até a geada de 1975" · "Proteção integral × uso sustentável" · "Operário, o Fantasma de Ponta Grossa".

> Questões-alvo (conceito): 2f6e9b48-b6af-5fe0-85f3-03b37bb86fe4, ea6ffc44-d51d-5e34-b8d8-53e19dae819e, 1a368493-6369-5721-9871-6516b0f3268d, 3db40c47-ffaf-5367-939b-7b178acf57bc. As de fatos de um só município estão em [Fora de vídeo](#fora-de-vídeo).
> Fonte: Lei 9.985/2000 (SNUC), arts. 7º a 21 (planalto.gov.br); Instituto Água e Terra (iat.pr.gov.br, unidades de conservação); Museu Paranaense / SEED-PR (ocupação do Norte do Paraná). ⚖️ Ano da geada negra (18/07/1975): conferir no IDR-Paraná.

---

## VA-2513 · Pontos que mais caem: economia e regiões do Paraná
`pontos-realidade-municipal-6` · Realidade municipal · 9 questões · lote 0
<!-- fila n=314 -->

0. **abertura**
   - "Quatro pontos sobre o Paraná que ajudam em questão de qualquer cidade do interior."
   - _tela:_ **mapa animado** do Paraná com quatro ícones: folha de fumo, mapa dividido, árvore e engrenagem.
1. **fumo-centro-sul**
   - "No Centro-Sul e no Sudeste do Paraná, o fumo é cultura forte. É plantado por famílias em pequenas propriedades, com contrato com a indústria, que compra a safra. As folhas secam em estufas antes da entrega."
   - _tela:_ **fluxograma**: pequena propriedade → plantio → estufa → indústria, com o mapa do Centro-Sul destacado ao fundo.
2. **regioes-geograficas**
   - "O Paraná tem regiões com nome próprio. Os Campos Gerais ficam no Segundo Planalto, com campos e relevo suave ondulado, em torno de Ponta Grossa. O Norte Pioneiro fica na divisa com São Paulo. O Vale do Ribeira, no leste, é a região mais montanhosa e úmida."
   - _tela:_ **mapa animado** com as regiões acendendo uma a uma, e um corte de relevo mostrando o degrau dos Campos Gerais.
3. **biomas-turismo**
   - "Quase todo o Paraná está na Mata Atlântica, que inclui a floresta com araucárias e os campos. O Cerrado aparece só em manchas no norte e nos Campos Gerais. Pampa, Pantanal e Caatinga não estão no estado."
   - "E o estado é dividido em regiões turísticas. A do extremo oeste se chama 'Cataratas do Iguaçu e Caminhos ao Lago de Itaipu'. ⚖️"
   - _tela:_ **classificação em caixas**: "biomas do Paraná" (Mata Atlântica grande, Cerrado pequeno) × "fora do Paraná" (Pampa, Pantanal, Caatinga, riscados). Fala 2: **mapa animado** do oeste com cataratas e o lago.
4. **economia-local**
   - "Quando a pergunta é o setor que mais pesa numa cidade pequena do interior, pense no que ela tem. Longe do mar, não há indústria naval. Sem grande porto nem minério, não há siderúrgica nem fábrica de carros."
   - "No Oeste, o forte são as cooperativas agroindustriais: soja, milho, frango e ovos. Granja e grão andam juntos."
   - _tela:_ **classificação em caixas**: "combina" (grãos, granjas, cooperativa, confecção) × "não combina" (navio, siderurgia, montadora), cada item caindo com um som. Fala 2: **fluxograma** grão → ração → granja → frigorífico.

**Resumo:** "Fumo no Centro-Sul" · "Paraná é Mata Atlântica" · "Elimine o setor que não combina com a cidade".

> Questões-alvo (conceito): d20b554a-a2df-5295-aefe-d7f5b02cf365, f8c72763-ed08-5ee2-95d3-e096c1f2439b, f89e6ce3-2540-50a1-8eb7-f33a99b3ca97, 25d32c25-166b-5f7e-8094-6d868a29ab8d, acb901bf-c7b1-511d-9da6-021268357b68. As de fatos de um só município estão em [Fora de vídeo](#fora-de-vídeo).
> Fonte: IBGE, Mapa de Biomas do Brasil (2019); IPARDES (ipardes.pr.gov.br, regiões e economia); Secretaria do Turismo do Paraná (turismo.pr.gov.br, regiões turísticas). ⚖️ Nome atual da região turística do oeste.

---

## VA-2514 · Pontos que mais caem: Regência verbal 2 (verbos traiçoeiros)
`pontos-regencia-verbal-nominal-2` · Regência verbal e nominal · 9 questões · lote 0
<!-- fila n=315 -->

0. **abertura**
   - "Quatro grupos de verbos em que a fala do dia a dia e a norma-padrão brigam."
   - _tela:_ **tabela** com as colunas "no dia a dia" × "na norma" e quatro linhas vazias.
1. **preferir**
   - "Preferir já quer dizer 'querer mais'. Então nada de 'preferir mais', e nada de 'do que'. Prefere-se uma coisa a outra: prefiro café a chá."
   - _tela:_ **cartão** que se corrige: "prefiro ~~mais~~ café ~~do que~~ chá" → "prefiro café **a** chá".
2. **pagar-perdoar-informar**
   - "Pagar e perdoar: a coisa vai sem preposição, a pessoa vai com 'a'. Paguei a conta ao garçom. Perdoei a dívida ao amigo."
   - "Informar tem dois jeitos certos: informar alguém de algo, ou informar algo a alguém. Informei o cliente do horário, ou informei o horário ao cliente. Só não pode usar as duas preposições juntas."
   - _tela:_ **tabela comparativa** que se monta: verbo × "coisa (sem prep.)" × "pessoa (com a)". Fala 2: duas setas para "informar", cada uma com sua estrutura, e um X na mistura.
3. **esquecer-lembrar-simpatizar**
   - "Esquecer e lembrar: ou sem pronome e sem preposição, 'esqueci a chave', ou com os dois, 'esqueci-me da chave'. Misturar, como 'esqueci da chave', a norma não aceita."
   - "Já simpatizar não tem pronome: simpatizo com a ideia. 'Me simpatizo' está errado."
   - _tela:_ **classificação em caixas**: "sem me, sem de" e "com me, com de" (certas) × "metade de cada" (riscada). Fala 2: **cartão** "simpatizar com" e o "me" sendo removido.
4. **namorar-custar**
   - "Namorar é direto, sem 'com': ela namora o vizinho. E custar, no sentido de ser difícil, tem como sujeito a coisa difícil: custou-me aceitar. Não é 'eu custei a aceitar'."
   - _tela:_ **cartões** que viram: frase do dia a dia na frente, forma padrão no verso, com o sujeito sublinhado em "custou-me aceitar".

**Resumo:** "Prefere-se uma coisa a outra" · "Paga-se algo a alguém" · "Esqueci a chave ou esqueci-me da chave".

> Questões-alvo: autoral:comuns/comum-regencia#4, #7, #8, #9, #10, #11, #12, #13, #14
> Fonte: LUFT, Celso Pedro. *Dicionário Prático de Regência Verbal*. Ática; BECHARA, *Moderna Gramática Portuguesa*.

---

## VA-2515 · Pontos que mais caem: Atualidades 11 (surfe, skate, paratletas e Oscar)
`pontos-atualidades-11` · Atualidades · 8 questões · lote 0
<!-- fila n=316 -->

0. **abertura**
   - "Seis pontos de esporte e cultura que voltam sempre em Atualidades."
   - _tela:_ **cartões** com os seis tópicos.
1. **quadro-de-medalhas**
   - "O quadro de medalhas se ordena primeiro pelo número de ouros. Quem tem mais ouro fica na frente, mesmo com menos medalhas no total. Só no empate se olha a prata, e depois o bronze."
   - "No Pan de Santiago, em 2023, o Brasil bateu o recorde de medalhas: 205 no total. E também o recorde de ouros num Pan fora de casa."
   - _tela:_ **tabela comparativa** de dois países inventados: A com 10 ouros e 30 medalhas fica acima de B com 8 ouros e 50 medalhas. Fala 2: **contador** subindo até 205.
2. **modalidades-olimpicas**
   - "Entre as modalidades olímpicas em que o Brasil tem tradição de medalhas estão o judô, o vôlei, a vela, a ginástica e o skate. Futsal, boliche, bilhar e críquete não estão no programa olímpico."
   - _tela:_ **classificação em caixas**: "olímpico" × "não olímpico", com os ícones caindo.
3. **acao-surfe-skate**
   - "No surfe, Gabriel Medina foi o primeiro brasileiro campeão mundial, em 2014, aos 20 anos, e ganhou de novo em 2018 e 2021. ⚖️ Depois vieram Ítalo Ferreira, campeão em 2019 e ouro olímpico em Tóquio, e Filipe Toledo, campeão em 2022 e 2023."
   - "No skate, a Rayssa Leal, a 'Fadinha', ganhou prata em Tóquio aos 13 anos e bronze em Paris."
   - _tela:_ **linha do tempo** do surfe: 2014, 2018, 2019, 2021, 2022, 2023, cada ano com o nome do campeão. Fala 2: **cartão** da Fadinha com "prata 2021 · bronze 2024".
4. **atletas-brasileiras**
   - "Para não errar a associação: Maria Lenk é natação, Fernanda Garay é vôlei, Natália Falavigna é taekwondo e Marta é futebol."
   - _tela:_ **tabela** atleta × esporte, montando linha por linha com o ícone do esporte.
5. **oscar**
   - "Em 2025, 'Ainda Estou Aqui', de Walter Salles, foi o primeiro filme brasileiro a ganhar o Oscar de melhor filme internacional. Ele conta a história de Eunice Paiva, vivida por Fernanda Torres, que foi indicada a melhor atriz."
   - "'Central do Brasil' e 'Cidade de Deus' foram indicados antes, mas não ganharam."
   - _tela:_ **linha do tempo** do Brasil no Oscar: 1999 (indicação) → 2004 (indicações) → 2025 (estatueta dourada acende).
6. **paratletas**
   - "Gabriel Araújo, o Gabrielzinho, da natação, foi eleito o melhor paratleta do mundo de 2024 pelo jornal francês L'Équipe, depois de três ouros em Paris. ⚖️"
   - "E Oscar Pistorius, velocista sul-africano que corria com próteses, foi o primeiro amputado das duas pernas a disputar uma Olimpíada, em 2012. No ano seguinte, matou a namorada e foi condenado por homicídio."
   - _tela:_ **cartão** com medalhas de ouro e o logo genérico de jornal. Fala 2: **linha do tempo** de Pistorius: Londres 2012 → 2013 → condenação, com a bandeira da África do Sul.

**Resumo:** "Quadro de medalhas: ouro primeiro" · "Medina, Ítalo e Toledo no surfe" · "Ainda Estou Aqui: Oscar em 2025".

> Questões-alvo: 2b67ce4a-3b21-532f-afb1-ceff5da137d2, 40d5c5eb-cb68-5650-9c31-81bf2f3d4894, 4906933f-ceb1-50f1-87b4-b50288557ab2, 58efeffb-a923-5a35-8411-d599e08057c4, 8933bc6e-b593-588e-8778-a21414979c10, bdf11ace-603e-5562-9ab1-92ea8b367c04, c661b2d0-9a2a-592b-bfa7-d2665aeada2b, e0cb0e88-ec3b-5f82-9a4b-55f7281c5270
> Fonte: COB (cob.org.br, Santiago 2023); CPB (cpb.org.br, Paris 2024); Academia de Artes e Ciências Cinematográficas (oscars.org, 97ª edição, 02/03/2025); WSL (worldsurfleague.com, campeões mundiais). ⚖️ A questão e0cb0e88 fala em Medina com quatro títulos; a WSL lista três (2014, 2018, 2021): conferir e, se for o caso, registrar defeito na revisão de questões.

---

## VA-2516 · Pontos que mais caem: Atualidades 13 (conflitos e economia mundial)
`pontos-atualidades-13` · Atualidades · 8 questões · lote 0
<!-- fila n=317 -->

0. **abertura**
   - "Guerra e comércio no mundo: seis pontos, com quem é quem em cada um."
   - _tela:_ **mapa animado** do mundo com seis pinos.
1. **gaza**
   - "Em outubro de 2023, o grupo Hamas atacou Israel, e Israel respondeu com uma ofensiva na Faixa de Gaza. O bloqueio levou a uma das piores crises de fome e de deslocamento do século."
   - _tela:_ **mapa animado** de Israel e da Faixa de Gaza, com a **linha do tempo** começando em "07/10/2023".
2. **sudao**
   - "No Sudão, desde abril de 2023, o exército luta contra um grupo paramilitar, as Forças de Apoio Rápido, a RSF. Milhões fugiram, sobretudo para os vizinhos Chade e Egito."
   - _tela:_ **mapa animado** do nordeste da África com setas saindo do Sudão para o Chade e o Egito.
3. **siria**
   - "Na Síria, a guerra civil começou em 2011, com protestos contra o governo de Bashar al-Assad na Primavera Árabe. Em dezembro de 2024, uma ofensiva rebelde liderada pelo grupo HTS tomou Damasco, e Assad fugiu para a Rússia."
   - _tela:_ **linha do tempo** 2011 (protestos) → 2024 (queda de Assad), com o mapa da Síria mudando de cor.
4. **ucrania-otan**
   - "A Rússia invadiu a Ucrânia em fevereiro de 2022. A guerra virou teste de tecnologia, como os drones kamikazes usados contra a rede elétrica."
   - "Com medo da Rússia, dois países vizinhos deixaram a neutralidade e entraram na Otan, a aliança militar do Ocidente: a Finlândia, em 2023, e a Suécia, em 2024."
   - _tela:_ **mapa animado** da Europa: seta da Rússia para a Ucrânia e um drone cruzando. Fala 2: a Finlândia e depois a Suécia ganham a cor da Otan, com os anos.
5. **tarifas**
   - "Em 2025, os Estados Unidos, maior economia do mundo, aumentaram as tarifas de importação contra vários parceiros, inclusive o Brasil. Tarifa é um imposto sobre o produto que vem de fora: encarece a importação e protege a indústria local."
   - _tela:_ **fluxograma**: produto importado → alfândega com "+ tarifa" → preço maior na prateleira.
6. **avioes**
   - "Na aviação, três gigantes: a americana Boeing, a europeia Airbus e a brasileira Embraer, de São José dos Campos, forte em jatos regionais e executivos. A Bombardier é canadense."
   - _tela:_ **tabela comparativa** fabricante × país, com uma bandeira em cada linha e um avião decolando na linha da Embraer.

**Resumo:** "Gaza 2023, Sudão 2023, Síria 2024" · "Finlândia e Suécia na Otan" · "Embraer é brasileira".

> Questões-alvo: 005f863a-0e66-5344-9ffd-a7637a8b4c33, 04504399-336d-5bf9-b4b7-e27cff66f49a, 164b171a-9d30-58bb-9cd2-ef80601a960c, 5b16561c-8969-5be3-8e5b-93c216bc44cc, 622e1de4-86e7-589d-8fac-7902318f9082, cbb8920a-b744-57a5-91d9-2f313e5b7601, d5586521-ae3d-5ede-9489-9ec773418815, efee7558-bcf2-5401-b283-147cd763b2b6
> Fonte: Agência Brasil (agenciabrasil.ebc.com.br: queda de Assad em 08/12/2024; adesão da Suécia à Otan em 07/03/2024; tarifas dos EUA em 2025); ACNUR (acnur.org, Sudão); Otan (nato.int, países membros).

---

## VA-2517 · Pontos que mais caem: Atualidades 7 (COP30, SinPatinhas e Brasília)
`pontos-atualidades-7` · Atualidades · 8 questões · lote 0
<!-- fila n=318 -->

0. **abertura**
   - "A conferência do clima no Brasil, o RG dos animais e outros pontos que caem em Atualidades."
   - _tela:_ **cartões** com os tópicos e um globo verde ao fundo.
1. **cop30**
   - "COP é a conferência anual da ONU sobre mudança do clima. A 30ª, a COP30, foi em novembro de 2025, em Belém, no Pará. Foi a primeira numa cidade da Amazônia e marcou os dez anos do Acordo de Paris."
   - "Não confunda com a Rio+20, de 2012, sobre desenvolvimento sustentável, nem com a cúpula do G20, que reúne as maiores economias."
   - _tela:_ **mapa animado** do Brasil com o pino em Belém e a floresta ao redor; **linha do tempo** 2015 (Acordo de Paris) → 2025 (COP30). Fala 2: **classificação em caixas** "clima (COP)" × "outros encontros" (Rio+20, G20, Fórum Econômico).
2. **cop30-polemica**
   - "Durante a COP30, o chanceler da Alemanha, Friedrich Merz, gerou polêmica ao dizer que os jornalistas alemães ficaram felizes de deixar Belém. A fala teve resposta de autoridades brasileiras."
   - _tela:_ **cartão** com a bandeira da Alemanha, um balão de fala e o pino de Belém. ⚖️
3. **sinpatinhas**
   - "O SinPatinhas é o Cadastro Nacional de Animais Domésticos, lançado em abril de 2025 pelo Ministério do Meio Ambiente. Ele dá um RG gratuito a cães e gatos, feito pela internet com a conta gov.br."
   - "O cadastro é voluntário, vale para animal com ou sem microchip, e a carteirinha tem um QR Code que mostra só o telefone do tutor."
   - _tela:_ **fluxograma**: login gov.br → dados do animal e foto → carteirinha com QR Code. Fala 2: **cartões** "gratuito", "voluntário", "cães e gatos", "com ou sem chip".
4. **palacios-animais**
   - "Na troca de governo, em 2023, a morte de carpas do lago do Palácio da Alvorada virou polêmica: os peixes tinham sido presente do imperador do Japão. ⚖️"
   - "Lembre os palácios: Alvorada é a residência do presidente, Planalto é o local de trabalho, e Jaburu é a residência do vice."
   - _tela:_ **tabela comparativa** palácio × função, com o desenho de cada prédio. Fala 2 antes, fala 1 depois: um lago com carpas no Alvorada.
5. **cinebiografias**
   - "E no cinema, as cinebiografias brasileiras: 'Mussum, o Filmis', de 2023, conta a vida do trapalhão Mussum. 'Minha Fama de Mau' é sobre Erasmo Carlos, e 'Marighella', sobre o guerrilheiro."
   - _tela:_ **tabela** filme × biografado, com um rolo de filme passando.

**Resumo:** "COP30: Belém, novembro de 2025" · "SinPatinhas: RG gratuito de cães e gatos" · "Alvorada é a casa do presidente".

> Questões-alvo: ab21554e-6abc-5fc9-bd0d-125e031c3e79, 5710d102-1ffa-5cce-9abf-28ab8c8bfc47, 072ffd4f-507c-58d6-ad53-48bbdb1a3776, ce58731c-ff2e-5bcf-8a7e-ac66d79a24a5, 3566a88d-b5e2-58e0-89b0-8d4aa5e24d29, f00b3278-c430-5dac-b808-885ddd69bffd, 0cae9a26-c75a-5a44-acaa-8621d539cd3d, e1330c0c-0cb5-560b-b035-e6f119fc9e47
> Fonte: Agência Brasil, "Saiba como funciona o SinPatinhas" (abril de 2025); gov.br/mma, perguntas e respostas sobre o SinPatinhas (Lei 15.046/2024); cop30.br e gov.br/planalto (COP30 em Belém, 10 a 21/11/2025). ⚖️ Fala de Merz e o caso das carpas: conferir data e detalhes na Agência Brasil antes de gravar.

---

## VA-2518 · Pontos que mais caem: Concordância 1
`pontos-concordancia-verbal-1` · Concordância verbal · Concordância nominal · Acentuação gráfica · 8 questões · lote 0
<!-- fila n=319 -->

0. **abertura**
   - "Concordância é fazer as palavras combinarem. Cinco pontos que a prova cobra sempre."
   - _tela:_ **cartão** com duas peças de quebra-cabeça se encaixando e cinco etiquetas.
1. **verbo-e-sujeito**
   - "O verbo concorda com o sujeito em número e pessoa. 'A meta é crescer' vai para o plural como 'as metas são crescer'. Se o sujeito vira 'nós', o verbo vira 'nós': nós queríamos."
   - "Cuidado: só mude o que depende do sujeito. O resto da frase fica como está."
   - _tela:_ **fluxograma**: o sujeito muda para o plural e uma seta puxa o verbo junto; as outras palavras ficam cinzas, paradas.
2. **concordancia-nominal**
   - "Artigo, adjetivo e numeral acompanham o substantivo: as cadeiras novas, os dois alunos. E 'anexo' é adjetivo: concorda com o que vem anexado. Seguem anexas as notas. Segue anexo o recibo."
   - _tela:_ **tabela comparativa**: substantivo × anexo, com "notas → anexas" e "recibo → anexo" acendendo juntos.
3. **haver-fazer**
   - "Haver no sentido de existir e fazer indicando tempo não têm sujeito. Ficam sempre no singular: havia muitas pessoas; faz cinco anos. E o verbo que acompanha também fica no singular: deve haver soluções."
   - "Já existir tem sujeito e vai para o plural: existem soluções."
   - _tela:_ **classificação em caixas**: "sempre singular" (haver = existir, fazer = tempo) × "concorda" (existir), com exemplos caindo. "Houveram" e "fazem anos" aparecem riscados.
4. **oracao-restritiva**
   - "Vírgula também muda o sentido. 'Os funcionários que chegaram cedo ganharam folga': só os que chegaram cedo. É restritiva e não tem vírgula."
   - "Com vírgulas, 'os funcionários, que chegaram cedo, ganharam folga', quer dizer todos. E nunca separe o sujeito do verbo com uma vírgula só."
   - _tela:_ **tabela comparativa** A × B: sem vírgula (um grupo destacado dentro da multidão) × com vírgulas (a multidão toda acesa). Fala 2: uma vírgula solta entre sujeito e verbo é arrancada.
5. **monossilabos-tonicos**
   - "E o acento dos monossílabos: os tônicos terminados em a, e, o, seguidos ou não de s, levam acento. Pá, pé, nós, três. Já 'jovens' é paroxítona terminada em 'ens': sem acento."
   - _tela:_ **cartões** com pá, pé, pó e mais "jovens" sem acento numa caixa à parte.

**Resumo:** "Verbo acompanha o sujeito" · "Haver e fazer de tempo: singular" · "Restritiva não tem vírgula".

> Questões-alvo: 5000a7ce-9c7c-533e-8385-468dfc8da32d, 0fab25d9-ec4c-58ec-9974-9afff7bd4fde, 11c05312-bb15-50f2-9b57-2f76b01e011c, 3abbcf5a-6bc3-5be9-b386-dd32e8651d52, 3eb9c23a-0f38-5c08-98f3-21db9eb0e735, d29a40bf-5f2b-527f-8634-4230ed397bd3, f8b2ebb8-39f3-50fb-9b8a-b0062f9014c2, fbf803ad-4374-5125-861f-8278c9389c68
> Fonte: BECHARA, *Moderna Gramática Portuguesa*; CUNHA, Celso; CINTRA, Lindley. *Nova Gramática do Português Contemporâneo*; Acordo Ortográfico (Decreto 6.583/2008), bases VIII e IX.

---

## VA-2519 · Pontos que mais caem: Frações e decimais 1
`pontos-fracoes-decimais-1` · Frações e decimais · 8 questões · lote 0
<!-- fila n=320 -->

0. **abertura**
   - "Fração é parte de um inteiro. Seis situações que a prova repete, todas com números de exemplo."
   - _tela:_ **cartão** com uma pizza dividida e seis etiquetas.
1. **fracao-de-um-total**
   - "Para achar uma fração de um total, divida pelo de baixo e multiplique pelo de cima. 3 de cada 8 de 400 pessoas: 400 dividido por 8 dá 50. Vezes 3, 150."
   - _tela:_ **pessoas em grade**: 8 bonecos com 3 coloridos; depois a grade se multiplica até 400 e o **contador** marca 150.
2. **somar-e-o-resto**
   - "Quando o total é dividido em várias frações e a pergunta é o que sobra, calcule cada parte e subtraia. De 120 metros, um quarto vai para um uso e um sexto para outro. Um quarto de 120 é 30. Um sexto é 20. Sobram 120 menos 50, 70."
   - "Ou some as frações com o mesmo denominador: um quarto é 3 doze avos, um sexto é 2 doze avos. Total 5 doze avos, sobram 7 doze avos de 120, que é 70."
   - _tela:_ **barra** de 120 sendo pintada: 30 de uma cor, 20 de outra, e o resto, 70, acende. Fala 2: as frações trocam de roupa para doze avos e somam.
3. **quanto-falta**
   - "Quanto falta para encher? O inteiro menos o que já tem. Um tanque com 5 oitavos ocupados precisa de 3 oitavos para ficar cheio."
   - _tela:_ tanque dividido em 8 faixas, 5 azuis e 3 vazias piscando.
4. **aumentar-uma-fracao**
   - "Aumentar um quarto é somar um quarto do próprio valor. 80 mais um quarto de 80: 80 mais 20, 100."
   - _tela:_ **fluxograma**: 80 → (÷ 4) → 20 → (+ 80) → 100.
5. **arredondar-para-cima**
   - "Se a fração dá número quebrado de pessoas ou votos, pense no mínimo necessário. Dois terços de 25 é 16,66. Como não existe 0,66 de pessoa, o mínimo para chegar a dois terços é 17."
   - _tela:_ **contador** 16,66 com o "0,66" virando uma pessoa inteira e o número saltando para 17.
6. **dividir-o-que-sobrou**
   - "Três amigos dividiriam 12 fatias, 4 para cada. Um comeu só 2. As 2 que ele deixou foram divididas pelos outros dois: cada um comeu 4 mais 1, 5 fatias. Em fração da pizza: 5 de 12, cinco doze avos."
   - _tela:_ pizza de 12 fatias com três cores; duas fatias do primeiro migram, uma para cada amigo, e a fração 5/12 aparece.

**Resumo:** "Divide pelo de baixo, multiplica pelo de cima" · "Sobra = inteiro menos as partes" · "Pessoa quebrada? Arredonda para cima".

> Questões-alvo: 16a04be2-e47f-5e37-8fdc-3785400db8f4, 3460484f-bb60-58b4-a797-20060417c023, 55fd16ec-bb6e-52b2-8e04-bee52be8ea75, 609f4031-6320-50f0-a053-4c6286117a7b, 85cf13e0-0acd-52ca-aa11-3d15eb028c2d, a0c50d4d-0fa0-5c13-b535-f854cf341233, ca55276f-5d77-5384-b09a-da420e44c6b2, daada23c-4214-5284-b67a-91e01860ad75
> Fonte: exemplos autorais, números conferidos (400 ÷ 8 × 3 = 150; 30 + 20 = 50 e 120 − 50 = 70; 7/12 × 120 = 70; 80 + 20 = 100; 2/3 × 25 = 16,67 → 17; 4 + 1 = 5 de 12).

---

## VA-2520 · Pontos que mais caem: Interpretação de texto 1
`pontos-interpretacao-texto-1` · Interpretação de texto · 8 questões · lote 0
<!-- fila n=321 -->

0. **abertura**
   - "Interpretar é ler o que o texto diz e o que ele deixa entender, sem inventar. Seis pontos para acertar."
   - _tela:_ **cartão** com uma lupa sobre um parágrafo e seis etiquetas.
1. **ideia-central**
   - "A ideia central é a frase que resume o texto todo, não um detalhe. Pergunte: se eu tivesse uma linha para contar o texto, o que diria?"
   - "Desconfie das alternativas com 'sempre', 'nunca', 'apenas' e 'exclusivamente'. Quase sempre exageram o que o texto disse."
   - _tela:_ **pirâmide e níveis**: ideia central no topo, detalhes embaixo. Fala 2: as palavras "sempre", "nunca", "apenas", "exclusivamente" caem com um selo vermelho "exagero".
2. **opiniao-e-justificativa**
   - "A opinião é o que o autor defende. A justificativa vem depois de palavras como 'pois', 'porque' e 'já que'. 'O parque deve abrir à noite, porque muita gente só tem esse horário livre': a justificativa é a parte depois do 'porque'."
   - _tela:_ **fluxograma**: opinião → "porque" → justificativa, com a frase de exemplo dividida em duas cores.
3. **confronto-de-argumentos**
   - "Quando o texto mostra quem é a favor e quem é contra, com 'por outro lado' ou 'no entanto', o objetivo é confrontar argumentos e fazer o leitor pensar, não defender um lado só."
   - _tela:_ **tabela comparativa** A × B, "a favor" × "contra", com uma balança no meio que fica equilibrada.
4. **inferencia**
   - "Inferir é concluir pelas pistas. 'Maria olhou o céu escuro e pegou o guarda-chuva'. O texto não diz que vai chover, mas dá para inferir que ela acha que vai."
   - "A inferência precisa de apoio no texto. Se a alternativa vai além das pistas, é invenção."
   - _tela:_ **cartões**: pista 1 (céu escuro) + pista 2 (guarda-chuva) = conclusão. Fala 2: uma alternativa exagerada flutua para fora do quadro do texto.
5. **inferencia-poema**
   - "No poema, a linguagem é figurada. Leia a imagem: quando um poeta compara o amor a uma chama, está falando de algo intenso, que pode acabar. Pense no que a imagem sugere, não no sentido literal."
   - _tela:_ **cartão** com uma chama que cresce e depois diminui, e as palavras "intenso" e "passageiro" surgindo.
6. **conclusoes-possiveis**
   - "Na conclusão possível, fique com a alternativa mais moderada. Se o texto diz que um projeto ajudou, a conclusão é que ajudou, não que resolveu todos os problemas nem que foi a única causa."
   - _tela:_ **classificação em caixas**: "o texto permite" (ajudou, contribuiu) × "vai além" (resolveu tudo, apenas por isso).

**Resumo:** "Ideia central resume tudo" · "Justificativa vem depois do porque" · "Inferência tem pista no texto".

> Questões-alvo: 64115360-8107-51d5-8e39-c7989b762b9a, 6889e698-a8e1-5f2a-ac48-bcf34cd92736, ac071cc5-235e-530b-bad0-dc833064f163, e3054d70-8412-5fac-8930-3e3fbe393e90, ebd3b602-899b-5926-8a36-cbb5e1e166b0, edb4102a-1feb-52e3-a505-d3a87e1691cd, fa9b9e2a-3b31-501a-8451-3e186a9ce46d, fd3e6636-4c10-565f-81a1-58032c39a3bd
> Fonte: KOCH, Ingedore; ELIAS, Vanda. *Ler e compreender os sentidos do texto*. Contexto; FIORIN, José Luiz; SAVIOLI, Francisco Platão. *Para entender o texto*. Ática.

---
