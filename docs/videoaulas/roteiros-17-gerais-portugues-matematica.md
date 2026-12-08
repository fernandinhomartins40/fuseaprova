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

## VA-2521 · Pontos que mais caem: Meio ambiente 1 (clima, biomas e parques)
`pontos-meio-ambiente-1` · Meio ambiente · 8 questões · lote 0
<!-- fila n=322 -->

0. **abertura**
   - "Clima, biomas e áreas protegidas: seis pontos de meio ambiente que caem em prova."
   - _tela:_ **mapa animado** do Brasil verde com seis ícones.
1. **el-nino-la-nina**
   - "El Niño é o aquecimento anormal das águas do Oceano Pacífico perto da linha do Equador. No Brasil, costuma trazer chuva forte no Sul e seca no Norte e no Nordeste."
   - "La Niña é o contrário: o Pacífico esfria, e os efeitos se invertem, com mais risco de estiagem no Sul."
   - _tela:_ **mapa animado** do Pacífico ficando vermelho, e setas sobre o Brasil: nuvens de chuva no Sul, sol forte no Norte. Fala 2: o Pacífico fica azul e os ícones trocam de lugar.
2. **biomas**
   - "O Brasil tem seis biomas: Amazônia, Cerrado, Caatinga, Mata Atlântica, Pantanal e Pampa. A Mata Atlântica, que cobre quase todo o Paraná, é um dos mais ameaçados: restam pequenos pedaços da floresta original."
   - _tela:_ **mapa animado** com os seis biomas coloridos um a um; a Mata Atlântica pisca com o selo "mais ameaçado".
3. **parques-nacionais**
   - "Parque nacional é a unidade de conservação federal mais conhecida. No Paraná, o mais famoso é o Parque Nacional do Iguaçu, com as Cataratas, no extremo oeste. Fora do estado: Lençóis Maranhenses no Maranhão, Serra da Capivara no Piauí, Tijuca no Rio e São Joaquim em Santa Catarina."
   - "Em 2024, os Lençóis Maranhenses viraram Patrimônio Natural da Humanidade pela Unesco."
   - _tela:_ **mapa animado** com pinos dos parques, cada um com o estado. Fala 2: **cartão** "Unesco · julho de 2024" sobre as dunas.
4. **araucaria-perobas**
   - "A floresta com araucárias, chamada Floresta Ombrófila Mista, quase sumiu. Para protegê-la, foram criadas unidades no Paraná, e no noroeste do estado fica a Reserva Biológica das Perobas, federal, criada em 2006. ⚖️"
   - _tela:_ **classificação em caixas** de tipos de unidade (parque, reserva biológica, estação ecológica) com a araucária na caixa "reserva biológica".
5. **yanomami**
   - "Em 2023, veio a público uma crise humanitária na Terra Indígena Yanomami, em Roraima: fome, malária e rios contaminados por mercúrio, usado pelo garimpo ilegal de ouro."
   - _tela:_ **fluxograma**: garimpo ilegal → mercúrio no rio → peixe contaminado → saúde das aldeias, com o mapa de Roraima ao fundo.

**Resumo:** "El Niño: chuva no Sul, seca no Norte" · "Seis biomas; Mata Atlântica ameaçada" · "Iguaçu no Paraná, Lençóis no Maranhão".

> Questões-alvo: 4234dc99-19fc-5e83-8fac-e295d807c70b, 3676d66a-bec7-50ed-a686-c0d5ac080738, 42583d80-0d8b-5ba0-8e9d-0dfeb7623ccf, 5bc14083-e8b9-5979-abfa-4a9c84d909b4, 91db07f0-d47a-5fa6-92e7-cc92edf1f359, bf23cf5f-570b-578a-8f42-162d1918edb6, c21925f6-970b-5684-9862-35b36971f257, c596c1d8-cede-5d89-846d-3d5159fa40f9
> Fonte: INPE/CPTEC (El Niño e La Niña); IBGE, Biomas (2019); ICMBio (gov.br/icmbio, parques e reservas); Unesco (whc.unesco.org, Lençóis Maranhenses, 2024); Agência Brasil (emergência Yanomami, janeiro de 2023). ⚖️ Ano de criação da Rebio das Perobas.

---

## VA-2522 · Pontos que mais caem: Operações e problemas 5 (consumo, unitário e lucro)
`pontos-operacoes-problemas-5` · Operações e problemas · 8 questões · lote 0
<!-- fila n=323 -->

0. **abertura**
   - "Seis problemas do dia a dia que se resolvem com as quatro operações. A chave é saber qual conta fazer."
   - _tela:_ **cartões** com os seis tópicos e os sinais +, −, ×, ÷.
1. **consumo-acumulado**
   - "Consumo por dia, de vários, por vários dias: multiplique tudo. 20 animais comem 300 gramas cada por dia. Por dia são 6 mil gramas, 6 quilos. Em 30 dias, 180 quilos."
   - "Atenção à unidade: gramas viram quilos dividindo por mil."
   - _tela:_ **fluxograma**: 300 g × 20 = 6.000 g → ÷ 1.000 = 6 kg → × 30 = 180 kg.
2. **combustivel**
   - "Combustível: divida a distância pelo rendimento. Um carro faz 5 quilômetros por litro e vai a uma cidade a 200 quilômetros, ida e volta. São 400 quilômetros: 400 dividido por 5, 80 litros. A 6 reais o litro, 480 reais."
   - "O erro comum é esquecer a volta."
   - _tela:_ **mapa** com duas cidades e uma seta indo e outra voltando; **contador** 400 km → 80 L → R$ 480. Fala 2: a seta de volta pisca.
3. **valor-unitario**
   - "Valor unitário é o total dividido pela quantidade. 48 cadernos por 2.400 reais: 50 reais cada. E quantas voltas de 500 metros dá uma corrida de 3 mil? 3.000 dividido por 500, 6 voltas."
   - _tela:_ **contador**: 2.400 ÷ 48 = 50. Fala 2: pista de corrida com 6 voltas marcadas.
4. **numero-de-pessoas**
   - "Para descobrir quantas pessoas: total dividido pelo valor de cada uma. Uma conta de 900 reais, 45 por pessoa: 20 pessoas. Com esse número, você calcula qualquer outro gasto do grupo."
   - _tela:_ **pessoas em grade**: 20 bonecos aparecendo enquanto 900 ÷ 45 se resolve.
5. **comparar-lucros**
   - "Para comparar pedidos, calcule o lucro de cada um. Lucro de 100 por banco e 250 por mesa. Pedido 1: 5 bancos e 2 mesas, 500 mais 500, mil. Pedido 2: 3 bancos e 3 mesas, 300 mais 750, 1.050. O segundo dá mais."
   - _tela:_ **tabela comparativa** pedido × conta × lucro, com o maior lucro acendendo.
6. **lucro-por-unidade**
   - "Lucro por unidade é preço de venda menos custo. Compra a 2 e vende a 5: lucro de 3 por unidade. Para lucrar 90, precisa vender 90 dividido por 3, 30 unidades."
   - _tela:_ **fluxograma**: venda 5 − custo 2 = 3 → 90 ÷ 3 = 30.

**Resumo:** "Por dia, por cabeça, por dias: multiplica" · "Ida e volta conta duas vezes" · "Lucro por unidade = venda − custo".

> Questões-alvo: c21e6499-c024-51e5-97e0-76dab87e3bbc, db94c570-5468-5e3a-a5e0-9b4477310b6e, e4e7e665-2c20-53f9-b2f9-3d428a5a831f, 5cf32539-4ead-5d2b-92ae-d375a6b9bb0d, 7182d32c-e667-555f-8ab4-30014f10242c, 3b98b19a-7092-56fd-9b3e-5e565c4bbb40, 4a51279a-3f9b-5ad2-9eb4-1d4d5366827f, d4124c21-651d-5f34-989a-5e24f7e03ac3
> Fonte: exemplos autorais, números conferidos (300 × 20 × 30 = 180.000 g = 180 kg; 400 ÷ 5 × 6 = 480; 2.400 ÷ 48 = 50; 3.000 ÷ 500 = 6; 900 ÷ 45 = 20; 500 + 500 = 1.000 e 300 + 750 = 1.050; 90 ÷ 3 = 30).

---

## VA-2523 · Pontos que mais caem: Política e economia 2 (STF, Fazenda e Mercosul)
`pontos-politica-economia-2` · Política e economia · 8 questões · lote 0
<!-- fila n=324 -->

0. **abertura**
   - "Quem é quem na política e nos acordos do Brasil. Seis pontos, só com fatos."
   - _tela:_ **cartões** com os seis tópicos sobre fundo de Praça dos Três Poderes estilizada.
1. **stf-escolha**
   - "O Supremo Tribunal Federal tem 11 ministros. O presidente da República indica, o Senado sabatina e precisa aprovar por maioria absoluta, 41 votos dos 81 senadores."
   - "Em abril de 2026 aconteceu algo raro: o Senado rejeitou um indicado, Jorge Messias, para a vaga de Luís Roberto Barroso. Não acontecia desde 1894."
   - _tela:_ **fluxograma**: presidente indica → CCJ sabatina → plenário vota (41 de 81) → nomeação. Fala 2: o último passo fica vermelho, com "29/04/2026" e "1894" numa **linha do tempo** curta.
2. **stf-ministros**
   - "Depois dos ataques às sedes dos Três Poderes, em 8 de janeiro de 2023, o ministro Alexandre de Moraes conduziu as decisões para desfazer acampamentos e investigar financiadores."
   - _tela:_ **linha do tempo** com "08/01/2023" e ícones de prédio, martelo e lupa.
3. **ex-presidentes**
   - "Fernando Collor, que sofreu impeachment em 1992, foi condenado pelo STF em 2023 por corrupção passiva e lavagem de dinheiro. Foi preso em 2025 e depois passou para a prisão domiciliar."
   - _tela:_ **linha do tempo** de Collor: 1990 posse → 1992 afastamento → 2023 condenação → 2025 prisão e domiciliar.
4. **ministros-fazenda**
   - "No governo iniciado em 2023, o Ministério da Economia voltou a se chamar Ministério da Fazenda. O ministro foi Fernando Haddad, ex-prefeito de São Paulo e ex-ministro da Educação. ⚖️ No governo anterior, o ministro da Economia era Paulo Guedes."
   - _tela:_ **tabela comparativa**: governo × nome do ministério × ministro, montando em duas linhas.
5. **vizinhos**
   - "Na Argentina, o presidente é Javier Milei, desde dezembro de 2023. Houve casos de brasileiros barrados em aeroportos argentinos sob a suspeita de serem 'falsos turistas'."
   - _tela:_ **mapa animado** da América do Sul com a Argentina em destaque e um avião sendo parado no portão.
6. **mercosul**
   - "O Mercosul reúne Brasil, Argentina, Paraguai, Uruguai e, desde 2024, a Bolívia. Depois de mais de 25 anos de negociação, o acordo com a União Europeia foi assinado em janeiro de 2026, em Assunção. O Congresso brasileiro aprovou em março, e a parte comercial passou a valer de forma provisória."
   - "Antes, em 2025, o bloco já tinha fechado acordo com a EFTA, a associação de Suíça, Noruega, Islândia e Liechtenstein. ⚖️"
   - _tela:_ **mapa animado** com os países do Mercosul e uma linha até a Europa; **linha do tempo** 1999 (início) → 17/01/2026 (assinatura) → 03/2026 (Congresso). Fala 2: a linha ganha um ramo até os quatro países da EFTA.

**Resumo:** "STF: presidente indica, Senado aprova com 41" · "Messias rejeitado em 2026" · "Mercosul–UE assinado em 2026".

> Questões-alvo: df60124d-a6b1-5a7f-8557-c78db8ba5e3f, 0a7dbf1a-8e13-58bf-b4ed-d7dc37cf69ec, 42e08ad5-0339-5349-a170-9553cd11fbc5, f0f5040d-4b81-52bc-a4c3-bc04c12251c5, f99f5fcd-5367-5ddc-9944-4dea67743e30, 0cfe64aa-ecb4-590f-b98b-7aeec6e6ec46, 2e1f0572-181a-5817-8a17-e0d1899b60c5, ab3ce6c9-e4d6-537d-8d4e-ecb12d0d4403
> Fonte: Agência Senado (senado.leg.br/noticias, 29/04/2026: rejeição de Jorge Messias, 42 votos contra); Constituição Federal, arts. 101 e 52, III, a; gov.br/siscomex, acordo Mercosul–União Europeia (assinado em 17/01/2026); agenciagov.ebc.com.br, comunicado conjunto da assinatura. ⚖️ Conferir se Haddad continua no cargo na data da gravação e a data de assinatura do acordo com a EFTA (gov.br/mdic).

---

## VA-2524 · Pontos que mais caem: participação popular, servidor e usinas do Iguaçu
`pontos-realidade-municipal-7` · Realidade municipal · 8 questões · lote 0
<!-- fila n=325 -->

0. **abertura**
   - "Três assuntos que toda Lei Orgânica e todo estatuto repetem, e um de geografia do Paraná."
   - _tela:_ **cartões** com os quatro tópicos.
1. **plebiscito-referendo**
   - "O povo decide de três jeitos diretos. Plebiscito é a consulta antes: primeiro o povo diz sim ou não, depois se faz a lei. Referendo é depois: a lei já existe e o povo confirma ou rejeita."
   - "E a iniciativa popular é quando os próprios cidadãos apresentam um projeto de lei, com assinaturas."
   - "Para mudar os limites de um município, a Constituição exige plebiscito com a população interessada antes da lei estadual."
   - _tela:_ **linha do tempo** com a lei no meio: plebiscito à esquerda (antes), referendo à direita (depois). Fala 2: uma pilha de assinaturas vira um projeto. Fala 3: mapa de dois municípios com a linha de divisa piscando e uma urna.
2. **jornada**
   - "A Constituição limita a jornada a 8 horas por dia e 44 por semana. Cada estatuto de servidor pode fixar um limite menor, e muitos municípios usam 40 horas semanais, com regras próprias para plantão e revezamento."
   - _tela:_ **contador** semanal: 44 h (teto da Constituição) e uma barra menor "estatuto local", com ⚖️ "confira o seu estatuto".
3. **perda-do-cargo**
   - "O servidor estável, depois de 3 anos de exercício, só perde o cargo em casos previstos: sentença judicial transitada em julgado, processo administrativo com ampla defesa, ou avaliação periódica de desempenho, na forma de lei complementar."
   - "Há ainda um quarto caso, mais raro: corte de pessoal quando a despesa passa do limite da Lei de Responsabilidade Fiscal."
   - _tela:_ **cartão de lei** "CF, art. 41, § 1º" com os três incisos acendendo; Fala 2: um quarto cartão "art. 169, § 4º" entra ao lado.
4. **usinas-do-iguacu**
   - "O rio Iguaçu corta o Paraná de leste a oeste e tem uma escada de usinas: Foz do Areia, Segredo, Salto Santiago, Salto Osório, Salto Caxias e Baixo Iguaçu. Os lagos dessas usinas viraram praias de água doce em várias cidades."
   - "Itaipu não está no Iguaçu: está no rio Paraná. E Belo Monte fica no Pará."
   - _tela:_ **mapa animado** do rio Iguaçu com as usinas surgindo como degraus de leste a oeste e um guarda-sol num dos lagos. Fala 2: Itaipu aparece no rio Paraná, fora da linha do Iguaçu.

**Resumo:** "Plebiscito antes, referendo depois" · "Estável perde o cargo em casos da Constituição" · "Itaipu é no rio Paraná".

> Questões-alvo (conceito): 5e339985-6977-52a6-992d-acf0d8d870a9, bfd2a719-eae3-5739-812f-d2c71ff2db5a, ce8cb512-211b-50d5-beb0-4f5103936422, deea33e9-88e7-5402-8efb-e93801143d80, 6edb67ef-33ca-53e7-a6df-7e61aa5fb903, 23a01778-ffea-543d-b294-27193c671bbd, 35eb3f1a-e9ae-5ca4-9118-331619c0d275. A de Porto Amazonas está em [Fora de vídeo](#fora-de-vídeo).
> Fonte: Constituição Federal, arts. 7º, XIII; 14; 18, § 4º; 39, § 3º; 41, § 1º; 169, § 4º (planalto.gov.br); Lei 9.709/1998 (plebiscito e referendo); Copel (copel.com, usinas do rio Iguaçu). ⚖️ Ordem e nomes atuais das usinas.

---

## VA-2525 · Pontos que mais caem: Atualidades 12 (Oriente Médio e The Best)
`pontos-atualidades-12` · Atualidades · 7 questões · lote 0
<!-- fila n=326 -->

0. **abertura**
   - "O Oriente Médio aparece toda hora em Atualidades. Cinco pontos para se localizar no mapa, e um de futebol."
   - _tela:_ **mapa animado** do Oriente Médio entrando com zoom a partir do globo.
1. **regiao**
   - "Oriente Médio é a região entre o leste do Mar Mediterrâneo e o Golfo Pérsico: Israel, territórios palestinos, Líbano, Síria, Jordânia, Iraque, Irã, Arábia Saudita e os países do Golfo. Egito e Turquia ficam na borda."
   - _tela:_ **mapa animado** com os países acendendo um a um e o nome em cada um.
2. **israel-hamas**
   - "Em 7 de outubro de 2023, o Hamas, grupo armado que controlava a Faixa de Gaza, atacou o sul de Israel. Israel respondeu com uma guerra em Gaza. A população de Gaza é palestina."
   - _tela:_ **linha do tempo** com "07/10/2023" e o mapa de Israel com a Faixa de Gaza em destaque.
3. **gaza-fronteiras**
   - "A Faixa de Gaza faz fronteira com Israel e, ao sul, com o Egito, pela passagem de Rafah. Foi por ali que brasileiros resgatados saíram de Gaza em 2023."
   - _tela:_ **mapa animado** aproximado de Gaza com a passagem de Rafah piscando e uma seta saindo para o Egito.
4. **libano**
   - "Em outubro de 2024, com a guerra entre Israel e o Hezbollah, o Brasil fez a operação Raízes do Cedro, com voos de Beirute, capital do Líbano, para São Paulo. O cedro é o símbolo da bandeira libanesa."
   - _tela:_ **cartão** com a bandeira do Líbano (cedro em destaque) e uma rota de avião Beirute → São Paulo.
5. **grupos-armados**
   - "Para não confundir os grupos: Hamas, em Gaza; Hezbollah, no Líbano; Estado Islâmico, que atuou na Síria e no Iraque; Boko Haram, na Nigéria, na África."
   - _tela:_ **tabela comparativa** grupo × onde atua, com um pino no mapa para cada linha.
6. **the-best**
   - "No futebol, Vinícius Júnior, do Real Madrid, foi eleito o melhor jogador do mundo no prêmio The Best da FIFA de 2024. O último brasileiro antes dele tinha sido Kaká, em 2007, quando o prêmio ainda tinha outro nome."
   - _tela:_ **linha do tempo** de brasileiros eleitos: Romário 1994, Ronaldo, Rivaldo, Ronaldinho, Kaká 2007 e Vini Jr. 2024, com o troféu acendendo no fim.

**Resumo:** "Gaza: palestinos, fronteira com Israel e Egito" · "Hamas em Gaza, Hezbollah no Líbano" · "Vini Jr., The Best 2024".

> Questões-alvo: 081b064c-c8bc-51fe-ad6d-178cc5543dd4, 08d61c21-313d-5f1e-be76-9954ef01e16a, 2bc45798-7c23-530b-812b-0fe913e6ed18, 5626e18c-3427-538b-b6b3-a4da2bcfe763, b670e47f-c8fe-5b47-af42-78c79ed6362b, c23658d4-1a85-5f3f-8c88-b4343702dacb, f274cc50-8a3c-53ae-84ed-e2fb213c1aee
> Fonte: gov.br/mre (Operação Raízes do Cedro, 2024; repatriação de Gaza, 2023); FIFA (fifa.com, The Best 2024). ⚖️ Conferir a lista de brasileiros premiados (Romário 1994, Ronaldo 1996, 1997 e 2002, Rivaldo 1999, Ronaldinho 2004 e 2005, Kaká 2007).

---

## VA-2526 · Pontos que mais caem: Atualidades 18 (cultura, tênis e o rio Tocantins)
`pontos-atualidades-18` · Atualidades · 7 questões · lote 0
<!-- fila n=327 -->

0. **abertura**
   - "Cinema, design, tênis e uma tragédia numa ponte: seis pontos de Atualidades."
   - _tela:_ **cartões** com os seis tópicos.
1. **ponte-tocantins**
   - "Em dezembro de 2024, desabou a ponte Juscelino Kubitschek, na BR-226, sobre o rio Tocantins. Ela ligava o Maranhão ao Tocantins, e 14 pessoas morreram."
   - "O rio Tocantins serve de divisa entre estados em vários trechos. Por isso, ponte sobre ele costuma ligar dois estados."
   - _tela:_ **mapa animado** do rio Tocantins com os estados dos dois lados e a ponte se partindo no ponto da divisa Maranhão–Tocantins. Fala 2: o rio acende como linha de divisa.
2. **olhar-de-cinema**
   - "Curitiba tem um festival internacional de cinema, o Olhar de Cinema. A edição de 2024, a 13ª, foi entre junho e julho, com sessões em vários espaços da cidade. ⚖️"
   - _tela:_ **mapa animado** do Paraná com o pino em Curitiba e uma claquete.
3. **cinema-brasileiro**
   - "No fim de 2024 estreou 'O Auto da Compadecida 2', continuação das aventuras de João Grilo e Chicó, em Taperoá, no sertão da Paraíba. A história vem da peça de Ariano Suassuna."
   - _tela:_ **linha do tempo** 1955 (peça) → 2000 (filme) → 2024 (continuação), com um chapéu de couro.
4. **irmaos-campana**
   - "Os irmãos Fernando e Humberto Campana ficaram famosos no design por transformar materiais simples e reaproveitados, como cordas, bichos de pelúcia e retalhos, em móveis de arte. ⚖️"
   - _tela:_ **fluxograma**: corda, pelúcia e retalho → cadeira de design, com os materiais girando até virar o móvel.
5. **tenis**
   - "No tênis, Gustavo Kuerten, o Guga, é o único brasileiro que chegou a número 1 do mundo, em 2000, e ganhou três vezes Roland Garros. Hoje a grande promessa é João Fonseca, carioca nascido em 2006."
   - _tela:_ **linha do tempo** Guga: 1997, 2000 e 2001 em Roland Garros, número 1 em 2000; depois uma raquete passa para "João Fonseca".
6. **crimes-contra-criancas**
   - "E nas notícias policiais, a lei brasileira trata como crime grave guardar material de abuso sexual infantil e o estupro de vulnerável, que é qualquer ato sexual com menor de 14 anos. Em 2023, um ator conhecido foi condenado por esses crimes."
   - _tela:_ **cartão de lei** "ECA, art. 241-B" e "Código Penal, art. 217-A", sem imagens de pessoas.

**Resumo:** "Ponte do Tocantins: MA e TO, 2024" · "Guga, único número 1" · "Campana: material simples vira arte".

> Questões-alvo: 22347bd3-fb4e-55d3-a7d8-a421ffbb4c82, 74c663ea-fd4c-5140-87c2-cad3e7a78bd4, 7616cc73-b7ce-547a-bff4-8f440c8678a2, 88192ac6-005e-5254-b7c6-e39a7ec8b6d7, c955a112-63f1-5fad-82e9-d5220cd875ee, caf77d12-375f-5c39-80f7-1fb918853136, fdc8dca4-4a9d-5da1-899d-90a11688cfea
> Fonte: Agência Brasil (desabamento da ponte JK, 22/12/2024); ECA (Lei 8.069/1990, art. 241-B) e Código Penal, art. 217-A (planalto.gov.br); ATP (atptour.com, ranking). ⚖️ Datas e local do Olhar de Cinema 2024 (olhardecinema.com.br) e a obra recente de Humberto Campana citada na questão.

---

## VA-2527 · Pontos que mais caem: Atualidades 20 (Amazônia, eleições e TV)
`pontos-atualidades-20` · Atualidades · 7 questões · lote 0
<!-- fila n=328 -->

0. **abertura**
   - "Seis pontos de Atualidades que misturam política, Amazônia e televisão."
   - _tela:_ **cartões** com os seis tópicos.
1. **dom-e-bruno**
   - "Em junho de 2022, o jornalista britânico Dom Phillips e o indigenista brasileiro Bruno Pereira foram assassinados no Vale do Javari, no Amazonas, perto da fronteira com o Peru e a Colômbia. A região tem a maior concentração de povos isolados do mundo."
   - _tela:_ **mapa animado** do oeste do Amazonas com o Vale do Javari destacado e as fronteiras com Peru e Colômbia.
2. **violencia-amazonia**
   - "O caso mostrou a violência ligada à pesca ilegal, ao garimpo e ao tráfico em terras indígenas. Para eliminar alternativas, lembre que nomes como Munduruku, Kayapó e Guajajara são de povos indígenas, não do vale onde o crime ocorreu."
   - _tela:_ **classificação em caixas**: "lugar" (Vale do Javari) × "povos indígenas" (Munduruku, Kayapó, Guajajara).
3. **eleicao-2022**
   - "Na eleição presidencial de 2022, o segundo turno foi entre Lula, do PT, o Partido dos Trabalhadores, e Jair Bolsonaro, do PL, o Partido Liberal. Lula venceu."
   - _tela:_ **tabela comparativa** candidato × partido × sigla, montada em duas linhas, com a urna ao centro.
4. **eleicao-eua-2024**
   - "Nos Estados Unidos, em 2024, o presidente Joe Biden desistiu da reeleição, e a vice, Kamala Harris, de ascendência indiana e jamaicana, virou a candidata democrata. Donald Trump, republicano, venceu."
   - "Não confunda: Claudia Sheinbaum é a presidente do México, Giorgia Meloni é a primeira-ministra da Itália."
   - _tela:_ **linha do tempo** 2024: Biden desiste → Kamala candidata → eleição em novembro → Trump eleito. Fala 2: **tabela** mulher × país × cargo.
5. **imigracao**
   - "Na fronteira entre o México e os Estados Unidos, quem cobra para atravessar imigrantes de forma ilegal é chamado de 'coiote'."
   - _tela:_ **mapa animado** da fronteira México–EUA com uma linha tracejada cruzando e a palavra "coiote" num balão.
6. **duplas-tv**
   - "E na TV brasileira: Pedro e Bino eram os caminhoneiros do seriado 'Carga Pesada'. Didi e Dedé eram dos Trapalhões, e Chaves e Kiko são do seriado mexicano 'Chaves'."
   - _tela:_ **tabela** dupla × programa × profissão, com um caminhão na linha de Pedro e Bino.

**Resumo:** "Dom e Bruno: Vale do Javari, 2022" · "2022: PT × PL" · "Coiote atravessa a fronteira".

> Questões-alvo: 0b4dee3f-1c00-525d-a42e-0b9e6dc4259b, 3d1a4601-a139-55a3-a94a-4456b00da7ac, 4342017c-1de0-5246-86bc-a7d578b40688, 76579ac6-b5d7-5991-9c07-03b3f4371c93, 7eeb845c-3c47-58e5-beb1-561fb0181827, bc59fb7c-d688-596c-9551-cc17338dccab, e262a057-5d8a-5a4d-b88f-7740abf009b8
> Fonte: Agência Brasil (caso Dom Phillips e Bruno Pereira, junho de 2022); TSE (tse.jus.br, resultado de 2022); Memória Globo (Carga Pesada).

---

## VA-2528 · Pontos que mais caem: Atualidades 3 (música e mulheres em destaque)
`pontos-atualidades-3` · Atualidades · 7 questões · lote 0
<!-- fila n=329 -->

0. **abertura**
   - "Cantoras, bandas e mulheres que viraram notícia: seis pontos de Atualidades."
   - _tela:_ **cartões** com os seis tópicos e um disco de vinil girando ao fundo.
1. **cantoras-mpb**
   - "Gal Costa, baiana de Salvador, uma das maiores vozes da MPB e da Tropicália, morreu em novembro de 2022, com quase 60 anos de carreira."
   - _tela:_ **linha do tempo** de Gal: 1965 (início) → Tropicália → 2022, com o mapa da Bahia.
2. **rainha-do-rock**
   - "Rita Lee, a 'Rainha do Rock', fez parte dos Mutantes e é autora de 'Ovelha Negra'. Morreu em maio de 2023."
   - "Para separar os estilos: Elis Regina e Maria Bethânia são MPB; Cássia Eller, rock e MPB; Marisa Monte, pop e MPB."
   - _tela:_ **cartão** com uma guitarra e "Mutantes · Ovelha Negra · 2023". Fala 2: **classificação em caixas** por estilo, com as cantoras caindo.
3. **rock-brasileiro**
   - "O Capital Inicial, de Brasília, liderado por Dinho Ouro Preto, comemorou 40 anos com turnê em 2023. De fora, o Red Hot Chili Peppers, banda de Los Angeles, também tocou no Brasil naquele ano."
   - _tela:_ **mapa animado** do Brasil com o pino em Brasília e um **contador** "40 anos".
4. **anos-1990**
   - "Os Mamonas Assassinas, de Guarulhos, fizeram sucesso enorme com humor e roupas coloridas. Em março de 1996, todos morreram num acidente de avião. Em 2026, a tragédia completou 30 anos."
   - _tela:_ **linha do tempo** 1995 (disco) → 1996 (acidente) → 2026 (30 anos).
5. **mulheres-influentes**
   - "Em 2023, duas brasileiras entraram em listas internacionais de pessoas influentes: Tarciana Medeiros, primeira mulher a presidir o Banco do Brasil em mais de 200 anos, e a ministra do Meio Ambiente, Marina Silva."
   - _tela:_ **cartões** com o perfil das duas e os selos "Banco do Brasil · 1808" e "Meio Ambiente".
6. **livrarias**
   - "As grandes redes de livrarias entraram em crise com a venda pela internet. Em 2023, a Livraria Cultura teve a falência decretada, e editoras recolheram os livros das prateleiras da loja de São Paulo. A Saraiva também fechou lojas e pediu recuperação judicial."
   - _tela:_ **fluxograma**: venda online cresce → lojas físicas perdem cliente → recuperação judicial → falência, com prateleiras se esvaziando.

**Resumo:** "Gal Costa 2022, Rita Lee 2023" · "Mamonas: 30 anos do acidente em 2026" · "Tarciana Medeiros, primeira no Banco do Brasil".

> Questões-alvo: 6d1de0cc-a534-5d4a-b3f8-6ed213d90f4a, 434ae6c5-0a44-5fc1-925d-82c92e83994e, 5aacd3ac-521e-58c8-8d02-5617e9e76f58, ac40794c-3ebb-5796-b1d8-351cb899e425, ae638fc1-0368-5fd3-bcf5-899ccb5ed69d, d93eac04-4787-50f2-aaa3-75d15312aed4, fcde52b4-4744-56c5-ba31-2d2e65b4e659
> Fonte: Agência Brasil (morte de Gal Costa, 09/11/2022; morte de Rita Lee, 08/05/2023; falência da Livraria Cultura, fevereiro de 2023); Banco do Brasil (bb.com.br, posse de Tarciana Medeiros, janeiro de 2023); revista Time, lista TIME100 2023 ⚖️.

---

## VA-2529 · Pontos que mais caem: Cultura brasileira 2 (atores, atrizes e comunicadores)
`pontos-cultura-brasileira-2` · Cultura brasileira · 7 questões · lote 0
<!-- fila n=330 -->

0. **abertura**
   - "Muitas questões pedem o nome de um artista que morreu ou foi premiado. Cinco pontos com o truque de ligar o nome ao papel."
   - _tela:_ **cartões** com os cinco tópicos e uma claquete.
1. **premiadas-exterior**
   - "Fernanda Torres ganhou o Globo de Ouro de melhor atriz em 2025 por 'Ainda Estou Aqui' e foi indicada ao Oscar. Bem antes, em 1986, já tinha levado o prêmio de melhor atriz em Cannes."
   - _tela:_ **linha do tempo** 1986 (Cannes) → 2025 (Globo de Ouro e indicação ao Oscar), com troféus acendendo.
2. **atrizes-veteranas**
   - "Três atrizes que partiram em 2023 e 2024: Aracy Balabanian, a Dona Cassandra de 'Sai de Baixo', em 2023. Elisângela, de novelas desde os anos 1960, em novembro de 2023. E Jandira Martini, a Zoraide de 'O Clone', em janeiro de 2024."
   - "Dica: a questão quase sempre cita um papel famoso. Ligue o papel à atriz."
   - _tela:_ **tabela comparativa** atriz × papel marcante × ano, montando linha a linha.
3. **atores-veteranos**
   - "Pedro Paulo Rangel, de novelas como 'O Cravo e a Rosa' e 'A Indomada', morreu em dezembro de 2022. Para eliminar: Antônio Fagundes, Stênio Garcia e José de Abreu seguem vivos ⚖️."
   - _tela:_ **cartão** com uma máscara de teatro e "dezembro de 2022".
4. **comunicadores-pr**
   - "No Paraná, Jasson Goulart fez carreira de décadas na RPC e depois foi para a RIC, como âncora do 'Balanço Geral'. Já Milton Leite, Everaldo Marques e André Henning são narradores esportivos de alcance nacional."
   - _tela:_ **classificação em caixas**: "jornalismo no Paraná" × "narradores esportivos", com microfones caindo em cada caixa.
5. **musicos-gauchos**
   - "Bebeto Alves, cantor e compositor gaúcho de Uruguaiana, com mais de 30 discos, morreu em 2022. Milionário e José Rico eram dupla sertaneja, e Amado Batista é cantor romântico de Goiás."
   - _tela:_ **mapa animado** do Brasil com o pino em Uruguaiana e os outros nomes em suas regiões.

**Resumo:** "Fernanda Torres: Globo de Ouro 2025" · "Na dúvida, ligue o papel à atriz" · "Narrador esportivo não é âncora".

> Questões-alvo: 065ed8bf-243d-5041-a9cd-c2b6ca205c6f, 0894b3c3-e8d0-5fb5-8c5a-7337a23ffb08, 2441763f-d2d4-51b5-9de4-0ea7dd1a6cfa, 500f3f9b-6243-5c17-9136-2fe46a8eaed0, 5d987f8a-773a-5131-a737-66cb6e224ad7, be8dc6e4-b6c3-5fc9-8bda-2d152dd5a190, f2a0355e-25d6-56cc-ad5c-13b7951d9797
> Fonte: Agência Brasil (mortes de Pedro Paulo Rangel, dez. 2022; Aracy Balabanian, ago. 2023; Elisângela, nov. 2023; Jandira Martini, jan. 2024; Globo de Ouro de Fernanda Torres, 05/01/2025). ⚖️ Conferir se os atores citados como vivos continuam vivos na data da gravação.

---

## VA-2530 · Pontos que mais caem: Operações e problemas 7 (contas do dia a dia)
`pontos-operacoes-problemas-7` · Operações e problemas · 7 questões · lote 0
<!-- fila n=331 -->

0. **abertura**
   - "Cinco contas de rotina que a prova adora: estoque, litros, promoção, pontos e dúzias."
   - _tela:_ **cartões** com os cinco tópicos.
1. **em-sequencia**
   - "Quando entra e sai, faça na ordem. Um estoque tem 1.500 caixas. Saem 320, ficam 1.180. Chegam 200, vão a 1.380. Saem 150, sobram 1.230."
   - "Ou some todas as saídas, some todas as entradas e faça uma conta só: 1.500 mais 200 menos 470, 1.230."
   - _tela:_ **linha do tempo** do estoque com setas verdes (entrada) e vermelhas (saída) e o número mudando a cada passo. Fala 2: duas colunas, entradas e saídas, e o resultado igual.
2. **litros-mililitros**
   - "Um litro tem mil mililitros. Para passar de litro para mililitro, multiplique por mil. 8,5 litros são 8.500 mililitros. Se cada copo leva 250, são 8.500 dividido por 250, 34 copos."
   - _tela:_ **contador**: 8,5 L × 1.000 = 8.500 mL → ÷ 250 = 34, com uma jarra enchendo copos.
3. **promocao-leve-mais**
   - "Na promoção 'compre 10, leve 12', cada grupo pago traz 12 unidades. Para ter 600, quantos grupos? 600 dividido por 12, 50 grupos. Você paga 50 vezes 10, 500 unidades."
   - _tela:_ **pessoas em grade** de pacotes: blocos de 10 azuis + 2 dourados, repetidos até 600, e o **contador** de pagos parando em 500.
4. **pontuacao**
   - "Pontos por resultado: multiplique cada resultado pelo seu valor e some. Vitória vale 3, empate 1, derrota 0. Com 8 vitórias, 5 empates e 3 derrotas: 24 mais 5 mais 0, 29 pontos."
   - _tela:_ **tabela** resultado × quantidade × pontos, com a soma no rodapé.
5. **cento-e-duzia**
   - "Cento é 100. Dúzia é 12, e meia dúzia, 6. Três dúzias de pães são 36. Divididos por 9 pessoas, 4 para cada."
   - _tela:_ **cartões** "cento = 100", "dúzia = 12", "meia dúzia = 6"; depois 36 pães sendo distribuídos em 9 pratos.

**Resumo:** "Entrou soma, saiu subtrai" · "Litro × 1.000 = mililitro" · "Leve mais: divida pelo grupo inteiro".

> Questões-alvo: 01d024e8-92cc-5aea-b23e-c22f24499899, 2739f403-9b88-5491-b412-9c123075f295, ecc9cf86-260f-5ad4-bca9-bfd9caf9006a, 65472b78-954d-5246-802a-7cb0616ae095, 2e0153ca-bf9d-5bd3-a425-9115caf60144, 656b7118-8ef9-557a-aa92-f3f2a67f8418, e9043e15-d0b5-5197-9519-9f09bad630e2
> Fonte: exemplos autorais, números conferidos (1.500 − 320 + 200 − 150 = 1.230; 8.500 ÷ 250 = 34; 600 ÷ 12 = 50 e 50 × 10 = 500; 8 × 3 + 5 = 29; 36 ÷ 9 = 4).

---

## VA-2531 · Pontos que mais caem: Política e economia 1 (BRICS, blocos e corredores)
`pontos-politica-economia-1` · Política e economia · 7 questões · lote 0
<!-- fila n=332 -->

0. **abertura**
   - "O Brasil no mundo: blocos, siglas e rotas. Seis pontos de política e economia."
   - _tela:_ **mapa animado** do globo com o Brasil aceso e linhas saindo para outros países.
1. **organizacoes**
   - "Cada organização tem um papel. A ONU cuida da paz e da cooperação entre quase todos os países. O FMI empresta dinheiro a países em crise. A OEA reúne os países das Américas. E o Mercosul é um bloco econômico da América do Sul."
   - _tela:_ **tabela comparativa** sigla × para que serve × quem participa, montada linha a linha.
2. **mercosul-origem**
   - "O Mercosul nasceu em 1991, com o Tratado de Assunção, assinado por Brasil, Argentina, Paraguai e Uruguai."
   - _tela:_ **linha do tempo** com "1991 · Assunção" e as quatro bandeiras entrando.
3. **bric-brics**
   - "A sigla BRIC foi criada em 2001 por um economista de um banco americano, Jim O'Neill, para reunir quatro grandes economias emergentes: Brasil, Rússia, Índia e China. Em 2011 entrou a África do Sul, o 'S'."
   - "Desde 2024, o grupo cresceu, com Egito, Etiópia, Irã e Emirados Árabes, e depois a Indonésia. ⚖️ Juntos, reúnem quase metade da população do mundo."
   - _tela:_ **linha do tempo** 2001 (sigla) → 2009 (primeira cúpula) → 2011 (+ África do Sul) → 2024 (ampliação). Fala 2: **contador** de países subindo e um globo com metade das pessoas acesas.
4. **corredores-bioceanicos**
   - "Corredor bioceânico é uma rota por terra que liga o Atlântico ao Pacífico, para o Brasil exportar mais rápido para a Ásia. Um deles, a Rota de Capricórnio, ligaria o porto de Paranaguá, no Paraná, aos portos do norte do Chile, passando por Paraguai e Argentina."
   - _tela:_ **mapa animado** da América do Sul com uma linha cruzando o continente de Paranaguá ao Chile, e um navio em cada ponta.
5. **polos-industriais-pr**
   - "O Paraná tem polos industriais fortes: automóveis na região de Curitiba, agroindústria no oeste e no norte, e madeira, papel e pneus nos Campos Gerais. Em 2025, uma fabricante chinesa de pneus anunciou sua primeira fábrica na América do Sul no estado. ⚖️"
   - _tela:_ **mapa animado** do Paraná com ícones por região: carro, grão, árvore e pneu.
6. **ministras**
   - "E quem é quem: Marina Silva é a ministra do Meio Ambiente e Mudança do Clima, ligada ao Fundo Amazônia, que recebe doações de outros países para proteger a floresta."
   - _tela:_ **cartão** com o ministério e uma árvore, e moedas de bandeiras estrangeiras caindo num cofre "Fundo Amazônia".

**Resumo:** "Mercosul: Assunção, 1991" · "BRIC em 2001, S em 2011" · "Bioceânico liga Atlântico e Pacífico".

> Questões-alvo: 6bf349ad-0119-5a99-9cb9-21b2c194e227, ed4fdbe4-fba6-5560-a0c0-abaa453190ad, 013f69e8-b5f1-5b69-8414-f788a2b6e265, 21127784-71b7-5e95-9212-4d8ebd79e574, 24ebf410-1a84-5294-9c1e-76b09f22676f, 264cad63-a200-5b9e-b26a-ccfa7994a273, 37fd06f9-7e23-5a22-8052-815c479590ad
> Fonte: gov.br/mre (BRICS e Mercosul); mercosur.int (Tratado de Assunção, 26/03/1991); Fundo Amazônia (fundoamazonia.gov.br); Governo do Paraná (aen.pr.gov.br, Corredor Bioceânico e anúncio da fábrica de pneus, 2025). ⚖️ Lista atual de membros plenos do BRICS e cidade da fábrica de pneus.

---

## VA-2532 · Pontos que mais caem: Política e economia 3 (comércio e grandes empresas)
`pontos-politica-economia-3` · Política e economia · 7 questões · lote 0
<!-- fila n=333 -->

0. **abertura**
   - "Para onde o Brasil vende, por onde sai a carga e quais empresas viram notícia. Seis pontos."
   - _tela:_ **cartões** com os seis tópicos e um navio cargueiro ao fundo.
1. **mercosul-membros**
   - "Fundadores do Mercosul: Brasil, Argentina, Paraguai e Uruguai, em 1991. A Venezuela entrou depois e está suspensa desde 2016. A Bolívia virou membro pleno em 2024."
   - _tela:_ **mapa animado** com quatro países fundadores acesos, a Venezuela em cinza com o selo "suspensa" e a Bolívia acendendo com "2024".
2. **parceiros**
   - "O maior parceiro comercial do Brasil é a China, desde 2009. Depois vêm os Estados Unidos e a Argentina."
   - _tela:_ **contador** em barras: China, EUA, Argentina, com a da China bem maior.
3. **portos**
   - "O porto de Santos, em São Paulo, é o maior do Brasil e lidera a exportação de soja e milho. Paranaguá, no Paraná, é um dos maiores do país em grãos. ⚖️"
   - _tela:_ **mapa animado** do litoral com Santos e Paranaguá, e caminhões de grãos chegando aos dois.
4. **empresas-brasileiras**
   - "Algumas empresas brasileiras são referência no mundo: a WEG, de Santa Catarina, em motores elétricos; a Embraer, em aviões; a Gerdau, em aço. Pratt & Whitney, Rolls-Royce e General Electric são estrangeiras."
   - _tela:_ **classificação em caixas**: "brasileira" × "estrangeira", com os logos genéricos caindo e uma bandeira em cada caixa.
5. **varejo**
   - "Em janeiro de 2023, a Americanas revelou inconsistências contábeis de cerca de 20 bilhões de reais e pediu recuperação judicial, com dívidas declaradas de mais de 40 bilhões."
   - _tela:_ **linha do tempo** curta: anúncio do rombo → queda das ações → pedido de recuperação, com um carrinho de compras se partindo.
6. **recuperacao-judicial**
   - "Recuperação judicial é o processo em que uma empresa em crise pede à Justiça um prazo para renegociar dívidas e continuar funcionando. Se não der certo, vem a falência, que encerra a empresa e vende os bens para pagar os credores."
   - "Grandes casos recentes: Oi, Americanas, Odebrecht, hoje Novonor, e Saraiva."
   - _tela:_ **fluxograma**: crise → pedido à Justiça → plano aprovado pelos credores → empresa segue; e um desvio "plano falha → falência".

**Resumo:** "Mercosul: 4 fundadores, Bolívia em 2024" · "China, maior parceira" · "Recuperação judicial antes da falência".

> Questões-alvo: f2670d5b-8326-5374-89d2-03b1992f77bc, 21e95320-7d75-5d11-b0ca-f62f22a6744a, 3e1df831-9a36-59da-a9c6-c6a0ea7686f9, 59006458-1178-5221-8c83-09e88be57945, 674f99e4-fee7-585c-b151-4f58f5d02db1, 6edd14c3-e076-581c-be2d-1d032e4b4f22, 8baf2043-8a9a-53cd-9da1-3b20780fab3d
> Fonte: gov.br/mdic, Comex Stat (parceiros comerciais); ANTAQ (gov.br/antaq, movimentação de portos); Lei 11.101/2005 (recuperação judicial e falência, planalto.gov.br); Agência Brasil (Americanas, janeiro de 2023). ⚖️ Ranking atual de soja e milho por porto e a empresa responsável pela ponte de Guaratuba.

---

## VA-2533 · Pontos que mais caem: Política e economia 4 (montadoras, aviação e bancos)
`pontos-politica-economia-4` · Política e economia · 7 questões · lote 0
<!-- fila n=334 -->

0. **abertura**
   - "Carros, aviões, armas e bancos: seis pontos de economia que viram questão."
   - _tela:_ **cartões** com os seis tópicos.
1. **montadoras-origem**
   - "Ligue a montadora ao país. Volkswagen, Mercedes-Benz e BMW são alemãs. Fiat é italiana, hoje no grupo Stellantis. Ford e GM são americanas. Volvo é sueca."
   - "Em 2024, a Volkswagen anunciou 9 bilhões de reais de investimento no Brasil para 2026 a 2028."
   - _tela:_ **tabela comparativa** montadora × país, com a bandeira acendendo em cada linha. Fala 2: **contador** "R$ 9 bi · 2026–2028".
2. **asiaticas**
   - "Toyota, Honda, Nissan e Mitsubishi são japonesas. Hyundai é sul-coreana. BYD, JAC e Great Wall são chinesas. No fim de 2023, a chinesa BYD passou a Tesla e virou a maior vendedora de carros elétricos do mundo num trimestre."
   - "Em 2024, Honda e Nissan anunciaram estudos de fusão, mas a negociação foi encerrada no início de 2025."
   - _tela:_ **mapa animado** da Ásia com logos genéricos em Japão, Coreia e China. Fala 2: duas engrenagens se aproximam e se afastam.
3. **abc-paulista**
   - "O ABC paulista, na Grande São Paulo, foi o berço da indústria automobilística a partir dos anos 1950. Nas reestruturações recentes, montadoras fecharam ou mudaram fábricas da região, como a Toyota em São Bernardo do Campo. ⚖️"
   - _tela:_ **linha do tempo** 1950 (primeiras fábricas) → hoje (fábricas fechando), com o mapa do ABC.
4. **embraer-aviacao**
   - "A Embraer, de São José dos Campos, vende jatos comerciais, executivos e militares para companhias de vários países, como o cargueiro militar C-390, comprado por países da Europa e da Ásia. ⚖️"
   - _tela:_ **mapa animado** do mundo com rotas saindo de São José dos Campos para os países compradores.
5. **defesa**
   - "A Avibras, fabricante brasileira de foguetes e sistemas de defesa, entrou em crise e em recuperação judicial. Entre 2024 e 2026, grupos privados negociaram a compra da empresa. ⚖️"
   - _tela:_ **fluxograma**: crise → recuperação judicial → proposta de compra, com o ícone de um foguete.
6. **banco-master**
   - "Em novembro de 2025, o Banco Central decretou a liquidação do Banco Master, do empresário Daniel Vorcaro. Antes, o BRB, o Banco de Brasília, tinha tentado comprar o Master, e o Banco Central vetou o negócio. O caso virou alvo da Polícia Federal e do Congresso."
   - "Liquidação extrajudicial é quando o Banco Central fecha um banco sem condições de continuar e nomeia um liquidante para pagar os credores."
   - _tela:_ **linha do tempo**: tentativa de compra pelo BRB → veto do BC → liquidação em novembro de 2025 → investigações. Fala 2: **fluxograma** BC → liquidante → credores.

**Resumo:** "VW alemã, Toyota japonesa, BYD chinesa" · "ABC: berço das montadoras" · "Master liquidado pelo BC em 2025".

> Questões-alvo: 4fb58910-4b99-5e2a-8164-7963effca971, b75b5bda-1c26-5817-8639-6321544c4099, fa7a3c6a-4919-5b77-b05d-04e47870e8ca, 376d37ad-42e8-5e17-af70-2612f0309fba, bf836c3f-b174-5c51-ad47-c078a3291159, dd2479ee-bc45-5992-830b-3e02303ccbac, e420971f-2882-548a-b453-8b5d0fd09c5a
> Fonte: Banco Central (bcb.gov.br, liquidação do Banco Master, 18/11/2025); cnnbrasil.com.br e istoedinheiro.com.br (caso Master, consultados em 08/12/2026); Agência Brasil (investimento da Volkswagen, fevereiro de 2024). ⚖️ Compradora da Avibras, fábrica da Toyota no ABC e os países dos negócios da Embraer em 2025 (Malásia e Japão, segundo a questão 376d37ad): conferir em fonte oficial antes de gravar.

---

## VA-2534 · Pontos que mais caem: Política e economia 6 (Poderes, mandatos e G20)
`pontos-politica-economia-6` · Política e economia · 7 questões · lote 0
<!-- fila n=335 -->

0. **abertura**
   - "Como funcionam os Poderes e quem ocupou cargos-chave. Seis pontos."
   - _tela:_ **cartões** com os seis tópicos sobre a silhueta da Praça dos Três Poderes.
1. **tres-poderes-tse**
   - "Executivo governa, com o presidente e os ministros, inclusive o da Defesa. Legislativo faz as leis. Judiciário julga. As eleições são organizadas pela Justiça Eleitoral, cujo órgão máximo é o Tribunal Superior Eleitoral, o TSE, que faz parte do Judiciário."
   - _tela:_ **pirâmide e níveis** com três colunas; o TSE aparece dentro da coluna do Judiciário com uma urna eletrônica.
2. **inelegibilidade**
   - "Em junho de 2023, o TSE declarou o ex-presidente Jair Bolsonaro inelegível por oito anos, por abuso de poder político e uso indevido dos meios de comunicação."
   - _tela:_ **linha do tempo** "junho de 2023" com uma barra de oito anos se estendendo à frente.
3. **perda-de-mandato**
   - "Um parlamentar pode perder o mandato de dois jeitos: pela própria Casa, por quebra de decoro, depois de passar pelo Conselho de Ética e pelo plenário; ou pela Justiça Eleitoral, quando o registro ou a eleição são anulados."
   - _tela:_ **fluxograma** com dois caminhos: Conselho de Ética → plenário → cassação; Justiça Eleitoral → decisão → perda do mandato. Ao lado, **cartão de lei** "CF, art. 55".
4. **camara**
   - "Arthur Lira, de Alagoas, presidiu a Câmara dos Deputados de 2021 a 2025. Em fevereiro de 2025, Hugo Motta, da Paraíba, assumiu."
   - _tela:_ **linha do tempo** da presidência da Câmara com os dois nomes e o mapa do Nordeste marcando os estados.
5. **g20**
   - "O G20 reúne as maiores economias do mundo, e a presidência roda a cada ano. A Índia presidiu em 2023 e passou ao Brasil, que presidiu em 2024 e fez a cúpula no Rio de Janeiro. Depois vieram a África do Sul, em 2025, e os Estados Unidos, em 2026."
   - _tela:_ **linha do tempo** em roda com as bandeiras: Índia → Brasil → África do Sul → EUA.
6. **justica-e-cooperacao**
   - "José Gregori, defensor dos direitos humanos na ditadura e ministro da Justiça no governo Fernando Henrique, morreu em 2023, aos 92 anos. E em novembro de 2023, o Brasil sediou a assinatura do Tratado de Brasília, que criou a Ameripol, a comunidade das polícias das Américas, para cooperação contra o crime."
   - _tela:_ **cartão** com a balança da Justiça e "1931–2023". Fala 2: **mapa animado** das Américas com distintivos se ligando por linhas.

**Resumo:** "TSE é Judiciário" · "Cassação: Casa ou Justiça Eleitoral" · "G20: Índia → Brasil → África do Sul".

> Questões-alvo: 01c5a1d2-7174-5c58-a39b-aab8a7e49934, 0783c3ee-b205-54f3-9d1a-ff3dcc9f6e87, 14f5143c-a4f3-52d1-aa99-52a3b5914739, 5e58d391-3028-508b-bb98-7b18214276c4, 745fb5ad-645a-521c-ac26-dd708167b276, ad3d0388-1f8f-57de-a94c-0c161d33a475, f823dbef-5133-5bb4-9ff4-ad91188e8f08
> Fonte: Constituição Federal, arts. 2º, 55 e 118 a 121 (planalto.gov.br); TSE (tse.jus.br, julgamento de 30/06/2023); Câmara dos Deputados (camara.leg.br, presidentes); gov.br/mre (presidências do G20); gov.br/mj (Tratado de Brasília e Ameripol, novembro de 2023).

---

## VA-2535 · Pontos que mais caem: Política e economia 8 (governos, obras e trabalho)
`pontos-politica-economia-8` · Política e economia · 7 questões · lote 0
<!-- fila n=336 -->

0. **abertura**
   - "Quem governa, quem paga a obra, quem fiscaliza e o debate da escala de trabalho. Seis pontos."
   - _tela:_ **cartões** com os seis tópicos.
1. **governo-parana**
   - "O governador do Paraná eleito em 2018 e reeleito em 2022 é Carlos Massa Júnior, o Ratinho Júnior. O vice é Darci Piana. O mandato vai até o fim de 2026."
   - _tela:_ **mapa animado** do Paraná com o Palácio Iguaçu e a **linha do tempo** 2019 → 2026 com os dois mandatos.
2. **eleicao-2022**
   - "Na política nacional, a socióloga Rosângela da Silva, a Janja, é a primeira-dama desde 2023. Simone Tebet foi candidata a presidente em 2022, ficou em terceiro e depois virou ministra do Planejamento."
   - _tela:_ **cartões** que viram: nome na frente, cargo no verso.
3. **escandalos-rj**
   - "No Rio de Janeiro, em 2022, o caso da 'folha secreta' da Fundação Ceperj investigou pagamentos em dinheiro a pessoas sem função comprovada, os chamados funcionários fantasmas, no governo de Cláudio Castro. ⚖️"
   - _tela:_ **fluxograma**: folha de pagamento paralela → saque em dinheiro → funcionário fantasma, com uma pasta carimbada "investigação".
4. **financia-fiscaliza**
   - "Numa obra federal, cada órgão tem um papel. O BNDES e a Caixa financiam, emprestando dinheiro. O Tribunal de Contas da União, o TCU, fiscaliza como o dinheiro público é gasto. E a CGU faz o controle interno do governo."
   - _tela:_ **tabela comparativa**: órgão × papel (financia ou fiscaliza), com um cofre para BNDES e Caixa e uma lupa para TCU e CGU.
5. **infraestrutura**
   - "Entre as grandes obras de logística estão ferrovias para levar grãos aos portos, como a Transnordestina e a Ferrogrão, e a ampliação de portos e rodovias. ⚖️"
   - _tela:_ **mapa animado** do Brasil com trilhos sendo desenhados do interior até o litoral.
6. **escala-6x1**
   - "No trabalho, cresceu o debate sobre a escala 6 por 1: seis dias de trabalho para um de folga. Uma proposta de emenda à Constituição, a PEC da escala 6x1, propõe reduzir a jornada e acabar com essa escala. ⚖️"
   - "Não confunda com a PEC das Domésticas, de 2013, que deu direitos trabalhistas às empregadas domésticas, nem com a PEC do Teto de Gastos, de 2016."
   - _tela:_ **calendário** de uma semana com seis dias cinza e um verde; depois a proposta muda a proporção. Fala 2: **linha do tempo** com as outras PECs e seus anos.

**Resumo:** "Paraná: Ratinho Jr. e Darci Piana" · "BNDES financia, TCU fiscaliza" · "6x1: seis dias por um de folga".

> Questões-alvo: 2d3289ab-92c9-5576-8a60-f069c9f5799c, bac96547-745e-5eb7-9c83-66a431c2652c, 0aa433b5-407e-5120-9f3e-3147058de3dc, 150a839b-b29a-5904-9461-442bf818ebb0, 45dbdfe5-fabc-50d2-90b5-e36936eac668, 54ae72d1-8bb8-5ad5-9d83-7446fbbe330e, cd4f1db5-77b0-5283-8783-ea7575363776
> Fonte: TSE (resultado de 2022); Constituição Federal, arts. 70 e 71 (TCU); EC 72/2013 e EC 95/2016 (planalto.gov.br); Câmara dos Deputados (camara.leg.br, tramitação da PEC sobre a escala 6x1). ⚖️ Situação atual da PEC 6x1, das ferrovias citadas e do caso Ceperj antes de gravar.

---

## VA-2536 · Pontos que mais caem: tropeirismo, datas cívicas e festas
`pontos-realidade-municipal-1` · Realidade municipal · 7 questões · lote 0
<!-- fila n=337 -->

0. **abertura**
   - "Muita cidade do Paraná nasceu de um pouso de tropeiros. Três pontos que servem para a história de qualquer município."
   - _tela:_ **mapa animado** do Paraná com uma tropa de mulas atravessando de sul a norte.
1. **tropeirismo**
   - "Tropeirismo foi o ciclo em que tropeiros levavam gado e mulas do Rio Grande do Sul até a feira de Sorocaba, em São Paulo, nos séculos 18 e 19. O caminho principal era o Caminho de Viamão, que cortava os Campos Gerais."
   - "Onde as tropas paravam para descansar, os pousos, surgiram vilas que viraram cidades, como Castro, Lapa, Palmeira e Ponta Grossa."
   - _tela:_ **mapa animado** com a linha do Caminho de Viamão do RS a Sorocaba. Fala 2: pontos de pouso viram pequenas casas e depois cidades ao longo da linha.
2. **bandeirantes-x-tropeiros**
   - "Não confunda com os bandeirantes. Bandeirantes, como Fernão Dias, Raposo Tavares e Borba Gato, saíam de São Paulo nos séculos 17 e 18 para caçar indígenas e procurar ouro. Tropeiros eram comerciantes de animais."
   - _tela:_ **tabela comparativa** A × B: bandeirante (século 17, ouro e captura, sertão) × tropeiro (séculos 18 e 19, gado e mulas, caminho para Sorocaba).
3. **datas-civicas**
   - "Muitas ruas têm nome de data cívica. 7 de Setembro: Independência, 1822. 15 de Novembro: Proclamação da República, 1889. 21 de Abril: Tiradentes. 22 de Abril: chegada dos portugueses, 1500."
   - _tela:_ **linha do tempo** com placas de rua: "Av. 7 de Setembro", "Rua 15 de Novembro", cada uma ligada ao evento.
4. **festas**
   - "Para separar festa religiosa de evento cultural: romaria, procissão e festa de padroeiro são religiosas e homenageiam um santo. Festival de música, feira agropecuária e caminhada na natureza são eventos culturais ou econômicos."
   - "Muitas cidades do interior fazem a Festa do Colono e do Motorista, em julho, que homenageia quem trabalha no campo e nas estradas. O Dia do Colono e o Dia do Motorista são 25 de julho."
   - _tela:_ **classificação em caixas**: "religiosa" (romaria, procissão, padroeiro) × "cultural ou econômica" (festival, feira, caminhada). Fala 2: **cartão** "25 de julho" com um trator e um caminhão.

**Resumo:** "Pouso de tropeiro virou cidade" · "Bandeirante buscava ouro; tropeiro levava mulas" · "Romaria é religiosa".

> Questões-alvo (conceito): ba68a8bc-bab6-548b-988b-e6df84453c54, 0fd1d39c-179d-5631-8892-c4289b272ae1. As demais são fatos de um município e estão em [Fora de vídeo](#fora-de-vídeo).
> Fonte: Museu Paranaense e SEED-PR (Dia a Dia Educação: tropeirismo e Caminho de Viamão); Lei 662/1949 e Lei 10.607/2002 (feriados nacionais); Lei 5.496/1968 ⚖️ (Dia do Colono, 25 de julho).

---

## VA-2537 · Pontos que mais caem: relevo, rodovias, terras indígenas e unidades de conservação do Paraná
`pontos-realidade-municipal-3` · Realidade municipal · 7 questões · lote 0
<!-- fila n=338 -->

0. **abertura**
   - "Quatro pontos do Paraná que aparecem em provas de cidades do Centro-Sul."
   - _tela:_ **mapa animado** do Paraná com o Centro-Sul destacado.
1. **degraus-e-serras**
   - "O Paraná sobe em degraus de leste a oeste. Entre o segundo e o terceiro planalto há uma escarpa, a Serra Geral, que no centro-sul do estado se chama Serra da Esperança. ⚖️"
   - "Para eliminar alternativas: Mantiqueira e Caparaó ficam no Sudeste, o Espinhaço em Minas e na Bahia, e o Rio do Rastro em Santa Catarina."
   - _tela:_ **corte de relevo** em degraus com a escarpa entre o 2º e o 3º planalto acendendo e o nome "Serra da Esperança". Fala 2: **mapa animado** do Brasil com as outras serras em seus estados.
2. **tipos-de-unidade**
   - "Nas unidades de proteção integral, a natureza fica protegida e só se permite uso indireto, como turismo e pesquisa. São cinco tipos: estação ecológica, reserva biológica, parque, monumento natural e refúgio de vida silvestre."
   - "O monumento natural protege um lugar raro ou de grande beleza, como uma cachoeira ou uma formação de pedra."
   - _tela:_ **classificação em caixas** com as cinco caixas da proteção integral; uma cachoeira cai na caixa "monumento natural".
3. **terras-indigenas**
   - "A maior terra indígena do Paraná é a de Rio das Cobras, no centro-oeste, com aldeias Kaingang e Guarani. Uma terra indígena pode ocupar parte de mais de um município. ⚖️"
   - _tela:_ **mapa animado** do Paraná com a área de Rio das Cobras e linhas de divisa municipal cortando-a.
4. **concessoes**
   - "As rodovias do Paraná passaram por novas concessões a partir de 2023, divididas em lotes, cada um com uma concessionária e novas praças de pedágio. ⚖️"
   - _tela:_ **mapa animado** com as rodovias pintadas por lote e ícones de praça de pedágio.

**Resumo:** "Serra da Esperança: entre o 2º e o 3º planalto" · "Monumento natural é proteção integral" · "Rio das Cobras: maior TI do Paraná".

> Questões-alvo (conceito): be7749e6-9b53-5eaa-ad10-e493a73bca1f, e47caf57-cc83-53c6-aef6-cacf9412b399. As demais estão em [Fora de vídeo](#fora-de-vídeo).
> Fonte: Lei 9.985/2000 (SNUC), art. 8º; MINEROPAR/ITCG (relevo do Paraná); FUNAI (gov.br/funai, Terra Indígena Rio das Cobras); ANTT (gov.br/antt, novas concessões do Paraná). ⚖️ Lotes, concessionárias atuais e a TI como "a maior do estado".

---

## VA-2538 · Pontos que mais caem: direitos e deveres do servidor no estatuto
`pontos-realidade-municipal-8` · Realidade municipal · 7 questões · lote 0
<!-- fila n=339 -->

0. **abertura**
   - "Todo município tem um estatuto do servidor. Os números mudam de cidade para cidade, mas a lógica é a mesma. Seis pontos, com a regra federal como referência."
   - _tela:_ **cartão** "Estatuto do servidor" e um selo: "confira os números do seu município".
1. **provimento-vacancia**
   - "Provimento é como alguém entra ou volta ao cargo: nomeação, reintegração, reversão, aproveitamento, recondução, readaptação. Vacância é como o cargo fica vago: exoneração, demissão, aposentadoria, falecimento, promoção."
   - "E o recém-nomeado passa pelo estágio probatório: três anos de avaliação antes da estabilidade."
   - _tela:_ **tabela comparativa** A × B: "entra no cargo" × "cargo fica vago", com setas de entrada e saída. Fala 2: **linha do tempo** de 3 anos com "estágio probatório → estável".
2. **abandono**
   - "Faltar mais de 30 dias seguidos, sem justificativa, é abandono de cargo. A pena é a demissão, depois de processo administrativo."
   - _tela:_ **calendário** com 30 dias riscados em vermelho e o carimbo "abandono de cargo · demissão".
3. **licenca-gestante**
   - "A Constituição garante à gestante licença de 120 dias, sem prejuízo do salário. Muitos entes ampliam para 180 dias."
   - _tela:_ **contador** 120 dias com uma extensão tracejada até 180, marcada "pode ampliar".
4. **luto-nojo**
   - "Na morte de parente próximo, o servidor tem a licença por luto, chamada de 'nojo'. Na lei federal são 8 dias; os estatutos municipais fixam o próprio prazo. ⚖️"
   - _tela:_ **cartão** com "nojo = luto" e um calendário com o número em branco preenchido pelo estatuto.
5. **licenca-premio**
   - "Licença-prêmio é um afastamento remunerado, geralmente de três meses, concedido a cada período de anos de serviço, como cinco anos. Ela foi extinta na lei federal, mas continua em muitos estatutos municipais."
   - _tela:_ **linha do tempo** com blocos de cinco anos e um prêmio de 3 meses ao fim de cada bloco.
6. **adicionais**
   - "Adicional de insalubridade paga o trabalho que expõe a saúde a agentes nocivos, como ruído, produto químico ou material biológico. Periculosidade é risco de vida, como inflamáveis e eletricidade. E o adicional noturno é para quem trabalha à noite."
   - _tela:_ **classificação em caixas**: insalubridade (saúde: frasco químico, vírus), periculosidade (vida: chama, raio), noturno (lua).

**Resumo:** "Provimento entra, vacância sai" · "30 dias de falta: abandono" · "Insalubridade é risco à saúde".

> Questões-alvo: 1a1dc53d-4a72-504c-a8ee-271f14c0651b, 1d80c7dc-6db2-5227-8a67-46244b796152, 2d1bb35a-4788-5758-94d6-56c498180013, 223a83a1-d5f7-5e93-a1df-1cbaaec8d641, 04799d2d-c5c7-594e-82ff-ce73fb3016cc, c34c5b1c-18d6-5dec-a2b0-8318bd7e19f8, d5704640-5739-5f1b-b1e4-f5110e40fed4
> Fonte: Constituição Federal, arts. 7º, XVIII, 39, § 3º e 41 (planalto.gov.br); Lei 8.112/1990, arts. 8º, 33, 97, 132, II, 138 e 207 (planalto.gov.br). Os prazos municipais das questões vêm das leis de cada cidade (ver [Fora de vídeo](#fora-de-vídeo)).

---

## VA-2539 · Pontos que mais caem: estágio probatório, campo, culinária e desastres
`pontos-realidade-municipal-9` · Realidade municipal · 7 questões · lote 0
<!-- fila n=340 -->

0. **abertura**
   - "Cinco pontos que misturam o estatuto do servidor com a vida no interior do Paraná."
   - _tela:_ **cartões** com os cinco tópicos.
1. **estagio-probatorio**
   - "O estágio probatório dura três anos e avalia assiduidade, disciplina, iniciativa, produtividade e responsabilidade. Ele fica suspenso, ou seja, o relógio para, em alguns afastamentos, como licença para cuidar de pessoa doente da família ou para atividade política, e volta a contar no retorno."
   - _tela:_ **linha do tempo** de três anos com um cronômetro que pausa durante um bloco cinza "afastamento" e retoma depois. ⚖️ "confira a lista do seu estatuto".
2. **criacoes**
   - "Cada criação tem um nome terminado em 'cultura'. Peixes: piscicultura. Abelhas: apicultura. Aves: avicultura. Porcos: suinocultura. Bois: bovinocultura. No oeste e no sudoeste do Paraná, a piscicultura de tilápia cresceu muito."
   - _tela:_ **tabela** animal × nome, com o ícone de cada bicho; a linha da tilápia acende sobre o mapa do oeste do Paraná.
3. **arvores-mata-atlantica**
   - "Na Mata Atlântica, algumas árvores ficam gigantes e centenárias: figueiras, perobas, jequitibás e a araucária, símbolo do Paraná. Uma árvore assim vira patrimônio porque sobreviveu ao desmatamento."
   - _tela:_ **classificação em caixas**: "árvores nativas gigantes" (figueira, peroba, jequitibá, araucária) × "frutíferas de quintal" (laranjeira, goiabeira, pitangueira).
4. **pratos-tipicos**
   - "Para ligar prato e lugar, pense na região e nos imigrantes. Barreado: litoral do Paraná. Acarajé: Bahia. Pato no tucupi: Pará. Bolo de rolo: Pernambuco. Pratos poloneses e ucranianos, como o pierogi, são comuns no Centro-Sul do Paraná; os italianos, como a polenta e as massas, no oeste e no sudoeste."
   - _tela:_ **mapa animado** do Brasil com pratos pousando em cada estado; depois um zoom no Paraná com bandeiras de imigração por região.
5. **desastres**
   - "No Brasil, os desastres naturais mais comuns são enchentes, deslizamentos, estiagens e vendavais, que destelham casas e derrubam árvores, além de granizo no Sul. Terremotos fortes, tsunamis e tufões não fazem parte da nossa realidade."
   - _tela:_ **classificação em caixas**: "acontece no Brasil" (enchente, deslizamento, seca, vendaval, granizo) × "não é da nossa realidade" (tsunami, terremoto forte, tufão).

**Resumo:** "Probatório: 3 anos, pausa em afastamentos" · "Peixe = piscicultura" · "Prato típico segue região e imigração".

> Questões-alvo (conceito): 269f91e4-6132-56d7-8b22-45ad7c8e1685, 0b890409-3754-59a8-aa33-ea101458c143. As demais estão em [Fora de vídeo](#fora-de-vídeo).
> Fonte: Lei 8.112/1990, art. 20, §§ 1º e 5º (planalto.gov.br); Atlas Brasileiro de Desastres Naturais (gov.br/mdr, Defesa Civil); IDR-Paraná (piscicultura no oeste e sudoeste).

---

## VA-2540 · Pontos que mais caem: Sintaxe 1 (sujeito, predicado e período)
`pontos-sintaxe-1` · Sintaxe · 7 questões · lote 0
<!-- fila n=341 -->

0. **abertura**
   - "Sintaxe é a função de cada palavra na frase. Quatro pontos que resolvem a maioria das questões."
   - _tela:_ **cartão** com uma frase desmontada em blocos coloridos.
1. **sujeito-e-predicado**
   - "Para achar o sujeito, pergunte ao verbo: quem? 'As crianças da vila brincaram no parque.' Quem brincou? As crianças da vila: sujeito simples, um só núcleo, 'crianças'. Todo o resto é o predicado."
   - "Se o verbo indica ação, o predicado é verbal. Se liga o sujeito a uma qualidade, com 'ser', 'estar', 'parecer', é nominal: 'as crianças estavam felizes'."
   - _tela:_ **classificação em caixas**: sujeito (azul) × predicado (verde), com a frase-exemplo se dividindo. Fala 2: **tabela comparativa** verbal × nominal, com o verbo de ligação piscando.
2. **objeto**
   - "Objeto completa o verbo. Sem preposição, é direto: 'comprei pão'. Com preposição exigida pelo verbo, é indireto: 'gosto de pão'. E um verbo no infinitivo pode ser sujeito: 'Correr faz bem'. O que faz bem? Correr."
   - _tela:_ **fluxograma**: verbo → precisa de complemento? → com preposição (indireto) ou sem (direto). Fala 2: "Correr" ganha a etiqueta "sujeito".
3. **aposto-e-adjetiva**
   - "Aposto explica um nome e vem entre vírgulas: 'Curitiba, capital do Paraná, é fria'. Oração adjetiva começa com 'que' e se refere a um nome antes: 'o livro que comprei'. O 'que' retoma a palavra anterior."
   - _tela:_ **cartões**: o aposto se encaixa entre duas vírgulas; depois uma seta sai do "que" e aponta para "livro".
4. **conectivos-e-adverbios**
   - "Cada conectivo tem um sentido. 'Embora' é concessão: uma ideia contrária que não impede a outra. 'Pois' e 'porque', explicação ou causa. 'Não só… mas também', adição. E palavras como 'aqui', 'aí' e 'lá' são advérbios de lugar."
   - _tela:_ **tabela comparativa** conectivo × sentido × exemplo inventado, montada linha a linha; ao fim, um mapa com "aqui, aí, lá".

**Resumo:** "Sujeito: pergunte quem ao verbo" · "Embora = concessão" · "Aposto entre vírgulas explica o nome".

> Questões-alvo: 0075c138-fac1-55d0-8ad6-729941d2dfcf, 0c67c726-2043-5bde-8299-481434ed9ddb, 2baf7ee3-97d1-5413-8743-9d5bb142d494, 6b8cef9f-67b1-58a4-ac38-74faf9efa2f9, 742124d3-1af2-5b54-b733-22250e8dba33, c310c716-7f42-57f8-be0e-1eca1106d718, 48c9c0e4-7931-527e-a1e2-3031bb09c9d7
> Fonte: BECHARA, *Moderna Gramática Portuguesa*; CUNHA e CINTRA, *Nova Gramática do Português Contemporâneo*; Nomenclatura Gramatical Brasileira (Portaria MEC 36/1959).

---

## VA-2541 · Pontos que mais caem: Atualidades 14 (Três Poderes, STF e chefes de Estado)
`pontos-atualidades-14` · Atualidades · 6 questões · lote 0
<!-- fila n=342 -->

0. **abertura**
   - "Ataques em Brasília, ministros do Supremo e chefes de Estado: seis pontos de Atualidades."
   - _tela:_ **cartões** com os seis tópicos.
1. **oito-de-janeiro**
   - "Em 8 de janeiro de 2023, uma semana depois da posse do novo governo, pessoas invadiram e depredaram as sedes dos Três Poderes em Brasília: o Palácio do Planalto, o Congresso Nacional e o Supremo Tribunal Federal."
   - _tela:_ **mapa** da Praça dos Três Poderes com os três prédios acendendo e a data "08/01/2023".
2. **explosoes-2024**
   - "Em novembro de 2024, um homem detonou explosivos na Praça dos Três Poderes, perto do STF, e morreu no local. Era Francisco Wanderley Luiz, que tinha sido candidato a vereador em Santa Catarina."
   - _tela:_ **linha do tempo** "13/11/2024" com o prédio do STF e um ponto de explosão estilizado, sem imagens reais.
3. **stf-indicacoes**
   - "No terceiro mandato, Lula indicou ao STF, em 2023, Cristiano Zanin, que tinha sido advogado dele nos processos da Lava Jato, e Flávio Dino, ex-governador do Maranhão e então ministro da Justiça."
   - _tela:_ **cartões** com dois perfis e o carimbo "aprovado pelo Senado" em cada um.
4. **monarquias**
   - "Em maio de 2023, Charles III foi coroado rei do Reino Unido, depois da morte da mãe, Elizabeth II, em 2022. Outras monarquias da Europa: Espanha, Noruega, Suécia, Dinamarca, Países Baixos e Bélgica. Estados Unidos e Rússia são repúblicas."
   - _tela:_ **mapa animado** da Europa com coroas nas monarquias; **linha do tempo** 2022 → 2023 com a coroa passando.
5. **chefes-de-estado-europa**
   - "Ligue o nome ao país. Ucrânia: Volodymyr Zelensky, que adiou a eleição por causa da guerra. França: Emmanuel Macron. Itália: o presidente é Sergio Mattarella. Portugal: Marcelo Rebelo de Sousa até 2026. ⚖️"
   - _tela:_ **tabela comparativa** país × chefe de Estado, com as bandeiras.
6. **divisas**
   - "Em 2023, um assalto do tipo 'domínio de cidades' em Confresa, no nordeste do Mato Grosso, terminou numa perseguição de vários dias. A região fica perto das divisas com o Tocantins e o Pará."
   - _tela:_ **mapa animado** do Brasil central com Mato Grosso, Tocantins e Pará e o pino perto do encontro das divisas.

**Resumo:** "8/1/2023: Planalto, Congresso e STF" · "Zanin e Dino no STF" · "Charles III, coroado em 2023".

> Questões-alvo: 30c3d627-48b6-5b8f-a0a6-0c447de1a0ae, 38846fab-574d-5282-8e48-eabffb246040, 3f47d26c-9987-5286-8b79-04c05efbf75c, 4e804263-5854-5c2b-b5d5-b994c50a44d0, 867d9eec-68bf-5a2f-b1ee-b3e300e3a2db, 94afbaa4-257d-5335-85b0-11d32fc9518a
> Fonte: Agência Brasil (atos de 08/01/2023; explosões de 13/11/2024; posse de Zanin, ago. 2023, e de Dino, fev. 2024); STF (portal.stf.jus.br, composição). ⚖️ Chefe de Estado de Portugal depois da eleição de 2026.

---

## VA-2542 · Pontos que mais caem: Atualidades 15 (crime organizado e mandatos)
`pontos-atualidades-15` · Atualidades · 6 questões · lote 0
<!-- fila n=343 -->

0. **abertura**
   - "Segurança pública e política local: seis pontos, só com o que foi noticiado."
   - _tela:_ **cartões** com os seis tópicos.
1. **dominio-de-cidades**
   - "'Domínio de cidades', também chamado de novo cangaço, é o assalto em que um grupo armado toma uma cidade pequena: bloqueia as saídas, cerca o quartel da polícia e ataca bancos. Um caso marcante foi em Confresa, no Mato Grosso, em 2023."
   - _tela:_ **fluxograma**: bloqueio das saídas → cerco à polícia → ataque ao banco → fuga, sobre um mapa de cidade pequena.
2. **faccoes-regionais**
   - "Em março de 2023, o Rio Grande do Norte sofreu centenas de ataques em dezenas de cidades, inclusive Natal e Mossoró. A motivação apontada foi a reação da facção 'Sindicato do Crime' às condições nos presídios."
   - _tela:_ **mapa animado** do Rio Grande do Norte com pontos de ataque acendendo e o **contador** passando de 250.
3. **capitais-nordeste**
   - "Para não errar nas cidades: Natal é a capital do Rio Grande do Norte, e Mossoró é a segunda maior cidade do estado. João Pessoa é da Paraíba, e Fortaleza, do Ceará."
   - _tela:_ **mapa animado** do Nordeste com as capitais marcadas.
4. **milicias**
   - "Milícia é um grupo armado, muitas vezes formado por policiais e ex-policiais, que controla territórios cobrando 'taxas' de moradores e comerciantes. No Rio de Janeiro, a 'Liga da Justiça' foi uma das milícias mais conhecidas; seu fundador, o ex-vereador Jerominho, foi morto em 2022."
   - _tela:_ **classificação em caixas**: "milícia" (agentes e ex-agentes, cobrança de taxas) × "facção" (tráfico, presídios), com o mapa do Rio ao fundo.
5. **cassacao-vereador**
   - "Vereador pode ter o mandato cassado pela própria Câmara Municipal por quebra de decoro. Em 2022, a Câmara do Rio de Janeiro cassou o vereador Gabriel Monteiro, acusado de assédio e de forjar vídeos."
   - _tela:_ **fluxograma**: denúncia → Conselho de Ética → votação em plenário → cassação.
6. **monarquia-britanica**
   - "No Reino Unido, depois de Elizabeth II, veio Charles III, coroado em 2023. O número depois do nome indica quantos reis tiveram aquele nome. Luís XIV e Luís XVI foram reis da França."
   - _tela:_ **linha do tempo** dos monarcas britânicos recentes e, ao lado, um **cartão** "III = terceiro com esse nome".

**Resumo:** "Novo cangaço: tomar a cidade para roubar banco" · "RN, 2023: Sindicato do Crime" · "Vereador é cassado pela Câmara".

> Questões-alvo: 01380086-e66f-5b21-904d-73243be397e8, b3869611-8da8-5100-a11b-b4409393f3c5, 57f7a91a-aa98-55ef-a075-f3772bb3254d, 9425c82b-031b-529d-8b7b-911f43994d3e, a2c2663d-6ff9-58dd-86ec-586983d319b9, c0f4fdf4-cd0e-5cba-8035-2e78868609c8
> Fonte: Agência Brasil (ataques no RN, março de 2023; assalto em Confresa, abril de 2023; cassação de Gabriel Monteiro, agosto de 2022); Fórum Brasileiro de Segurança Pública (conceito de domínio de cidades).

---

## VA-2543 · Pontos que mais caem: Atualidades 16 (direitos humanos e cultura)
`pontos-atualidades-16` · Atualidades · 6 questões · lote 0
<!-- fila n=344 -->

0. **abertura**
   - "Direitos humanos, cultura e tecnologia: seis pontos que caem junto com notícias recentes."
   - _tela:_ **cartões** com os seis tópicos.
1. **trabalho-escravo**
   - "Manter alguém em trabalho forçado, jornada exaustiva, condição degradante ou preso por dívida é crime: redução a condição análoga à de escravo, do artigo 149 do Código Penal. Fiscais do trabalho fazem operações e resgatam vítimas, inclusive em casas de família."
   - _tela:_ **cartão de lei** "Código Penal, art. 149" com as quatro situações acendendo em ícones: corrente, relógio, casa precária, caderno de dívidas.
2. **maria-da-penha**
   - "A Lei Maria da Penha, de 2006, protege a mulher contra a violência doméstica e familiar. Ela prevê cinco formas de violência: física, psicológica, sexual, patrimonial e moral. E permite medidas protetivas, como afastar o agressor do lar."
   - _tela:_ **classificação em caixas** com as cinco formas e um ícone em cada; depois um escudo "medida protetiva".
3. **maria-bethania**
   - "Maria Bethânia, baiana de Santo Amaro e irmã de Caetano Veloso, completou 60 anos de carreira em 2025. Ela estreou em 1965, no show 'Opinião', cantando 'Carcará'."
   - _tela:_ **linha do tempo** 1965 → 2025 com um microfone e o mapa da Bahia.
4. **israel-palestina**
   - "Para entender o conflito: o Hamas é um grupo armado que controlava Gaza, mas não representa todos os palestinos. A Autoridade Palestina governa partes da Cisjordânia. O Brasil defende a solução de dois Estados, Israel e Palestina, convivendo em paz."
   - _tela:_ **mapa animado** com Gaza e Cisjordânia em cores diferentes e etiquetas "Hamas" e "Autoridade Palestina"; ao fim, duas bandeiras lado a lado.
5. **artistas-politica**
   - "A cultura também entra no debate político. A Lei Rouanet permite que empresas e pessoas destinem parte do imposto de renda a projetos culturais aprovados pelo governo. O Ministério da Cultura foi extinto em 2019 e recriado em 2023."
   - _tela:_ **fluxograma**: imposto devido → parte vai para projeto aprovado → projeto cultural. Fala 2: **linha do tempo** do Ministério: 2019 extinto, 2023 recriado.
6. **ia-artistas**
   - "A inteligência artificial já consegue recriar voz e rosto de artistas que morreram, como num comercial de 2023 com a cantora Elis Regina. Isso levanta um debate: quem autoriza? A família, os herdeiros dos direitos, e o público precisa saber que é IA."
   - _tela:_ **cartão** com um rosto desenhado em linhas digitais e três perguntas surgindo: "quem autoriza?", "quem lucra?", "o público sabe?".

**Resumo:** "Art. 149: trabalho análogo à escravidão" · "Maria da Penha: cinco formas de violência" · "IA com artista falecido exige autorização".

> Questões-alvo: c46574f8-4fd8-52f4-b258-370ff1ba3088, 7952e329-6744-5546-a357-1959a55e8ba1, 9d218463-db2a-5ede-9a51-75b5e83050a6, 02651f7d-8084-50b3-8dc2-615f16b753f6, 3f7bbc89-3780-5e77-a47f-e75e817c80e2, 966c7464-e4f8-5325-af8c-3290fbc69c6d
> Fonte: Código Penal, art. 149; Lei 11.340/2006, art. 7º; Lei 8.313/1991 (Rouanet) (planalto.gov.br); gov.br/mre (posição brasileira sobre Israel e Palestina); gov.br/trabalho (resgates de trabalho escravo). ⚖️ A questão 7952e329 trata de um caso específico de IA com um seriado; conferir o caso antes de gravar e, se for o caso, citar só o conceito.

---

## VA-2544 · Pontos que mais caem: Atualidades 17 (turismo, tragédias e esporte)
`pontos-atualidades-17` · Atualidades · 6 questões · lote 0
<!-- fila n=345 -->

0. **abertura**
   - "Turismo, naufrágios e casos que envolveram atletas e atores: seis pontos."
   - _tela:_ **cartões** com os seis tópicos.
1. **turismo-de-natureza**
   - "Os cânions do sul do Brasil, na divisa do Rio Grande do Sul com Santa Catarina, como Itaimbezinho e Fortaleza, têm paredões de centenas de metros e neblina frequente. Segurança ali é: trilha sinalizada, guia, distância da borda e atenção ao tempo."
   - _tela:_ **corte de relevo** de um cânion com a neblina subindo e quatro cartões de segurança entrando.
2. **turismo-de-massa**
   - "Turismo de massa é quando visitantes demais pressionam uma cidade. Em abril de 2024, Veneza, na Itália, passou a cobrar uma taxa de quem visita só durante o dia e não dorme lá."
   - _tela:_ **mapa animado** da Itália com Veneza e um **contador** de turistas subindo; uma catraca com "taxa de acesso" aparece.
3. **naufragios**
   - "Em junho de 2023, o submarino turístico Titan implodiu no Atlântico Norte, perto do Canadá, durante uma expedição aos destroços do Titanic, que afundou em 1912. Os cinco ocupantes morreram."
   - _tela:_ **linha do tempo** 1912 (Titanic) → 2023 (Titan), com o corte do oceano e o casco no fundo.
4. **racismo-no-futebol**
   - "Em março de 2025, um jogador brasileiro do sub-20 do Palmeiras, Luighi, foi alvo de racismo de torcedores paraguaios numa partida da Libertadores sub-20, no Paraguai. A Conmebol puniu o clube adversário, e o caso gerou protestos. ⚖️ No Brasil, injúria racial é crime equiparado ao racismo desde 2023."
   - _tela:_ **cartão** "racismo é crime" com o **cartão de lei** "Lei 14.532/2023" e o mapa do Paraguai.
5. **friends**
   - "Em outubro de 2023 morreu o ator Matthew Perry, o Chandler de 'Friends', em casa, em Los Angeles."
   - _tela:_ **linha do tempo** 1994–2004 (série) → 2023, com um sofá estilizado.
6. **atletas-e-crimes**
   - "Daniel Alves, ex-lateral da seleção, foi condenado na Espanha, em 2024, por estupro. Em 2025, um tribunal de recurso o absolveu. ⚖️"
   - _tela:_ **linha do tempo** 2023 (prisão) → 2024 (condenação) → 2025 (absolvição em recurso), sem imagens de pessoas.

**Resumo:** "Veneza cobra taxa do turista de um dia" · "Titan: expedição ao Titanic, 2023" · "Injúria racial é racismo desde 2023".

> Questões-alvo: 5d2dddb7-2459-50d3-a000-5d81cd32ea89, 63fdc6fb-d820-56a4-92ce-945d3d724534, f6ab2ad4-ffe2-5632-a8df-9069aff87ce4, 26bcaab9-2ad5-576c-8163-64c0dc9b4858, 67bfde32-1946-5942-a665-882ce59f43a3, 82b5c982-f9a1-55db-b22a-001f63b299dd
> Fonte: Agência Brasil (caso Luighi, março de 2025; Titan, junho de 2023; Daniel Alves, 2024 e 2025); Lei 14.532/2023 (planalto.gov.br); ICMBio (Parques Nacionais Aparados da Serra e Serra Geral). ⚖️ Detalhes da punição da Conmebol e da absolvição de Daniel Alves.

---

## VA-2545 · Pontos que mais caem: Atualidades 21 (Amazônia, G20 e segurança)
`pontos-atualidades-21` · Atualidades · 6 questões · lote 0
<!-- fila n=346 -->

0. **abertura**
   - "Meio ambiente, eventos internacionais, empresas e segurança pública: seis pontos."
   - _tela:_ **cartões** com os seis tópicos.
1. **fundo-amazonia**
   - "O Fundo Amazônia recebe doações, principalmente da Noruega e da Alemanha, para combater o desmatamento. Os repasses foram suspensos em 2019 e retomados em 2023."
   - "Em 2020, numa reunião ministerial, o então ministro do Meio Ambiente, Ricardo Salles, falou em aproveitar a pandemia para 'passar a boiada', mudando regras ambientais. A frase virou símbolo do debate."
   - _tela:_ **linha do tempo** 2008 (criação) → 2019 (suspensão) → 2023 (retomada), com moedas das bandeiras caindo num cofre. Fala 2: **cartão** com a frase entre aspas e um carimbo "2020".
2. **g20-rio**
   - "O G20 surgiu no fim dos anos 1990, depois de crises financeiras, para reunir as maiores economias. O Brasil presidiu o grupo em 2024, e a cúpula de líderes foi no Rio de Janeiro, em novembro."
   - _tela:_ **mapa animado** do Brasil com o pino no Rio e a **linha do tempo** 1999 → 2024.
3. **cervejarias**
   - "No mercado de cerveja, três grupos dominam: a Ambev, dona de Brahma, Skol e Budweiser; a Heineken; e o Grupo Petrópolis, dono da Itaipava, que pediu recuperação judicial em 2023."
   - _tela:_ **classificação em caixas** com três grupos e as marcas caindo em cada um.
4. **humor-e-justica**
   - "Liberdade de expressão é um direito, mas não é absoluto. A Constituição também protege a honra e proíbe a discriminação. Por isso, piadas que ofendem grupos podem levar a processo e condenação, como no caso de um comediante condenado em 2025. ⚖️"
   - _tela:_ **balança** com "liberdade de expressão" de um lado e "honra e igualdade" do outro, oscilando até equilibrar.
5. **ameripol**
   - "A Ameripol é a comunidade das polícias das Américas, para cooperação contra o crime organizado. Em novembro de 2023, o Tratado de Brasília deu a ela personalidade jurídica de organismo internacional."
   - _tela:_ **mapa animado** das Américas com distintivos ligados por linhas e "Tratado de Brasília · 2023".
6. **anuario**
   - "O Anuário Brasileiro de Segurança Pública, do Fórum Brasileiro de Segurança Pública, reúne os números de crimes de todo o país a cada ano. As edições recentes mostraram alta em crimes como estupro, violência doméstica e golpes pela internet."
   - _tela:_ **contador** em barras com setas para cima nos três tipos de crime, com o selo "Anuário".

**Resumo:** "Fundo Amazônia: Noruega e Alemanha" · "G20 no Rio, 2024" · "Liberdade de expressão tem limites".

> Questões-alvo: 1673b9d8-0f29-5d0e-916c-25c643ef1cb4, 22c8510b-74fb-52bf-a02b-423e4c6d68aa, 64c0e1b9-837a-519e-ba5e-a51239617bb1, 6e4b6be3-3848-5f85-b272-5afaedb4b5fe, 807aa9e5-df9a-58ed-8e5c-a8c2473ef3b0, fa439408-5d99-5a41-8a7f-228bcd963dd0
> Fonte: fundoamazonia.gov.br; gov.br/mre (presidência brasileira do G20, cúpula do Rio em 18 e 19/11/2024); gov.br/mj (Ameripol); Fórum Brasileiro de Segurança Pública (forumseguranca.org.br, Anuário). ⚖️ Caso do comediante condenado em 2025 e os indicadores exatos do Anuário citados na questão.

---

## VA-2546 · Pontos que mais caem: Atualidades 22 (números, mares e música)
`pontos-atualidades-22` · Atualidades · 6 questões · lote 0
<!-- fila n=347 -->

0. **abertura**
   - "Como ler um número da violência, onde ficam canais e oceanos, e dois casos da música e da política."
   - _tela:_ **cartões** com os seis tópicos.
1. **taxa-x-absoluto**
   - "Há dois jeitos de comparar estados. O número absoluto é o total de casos. A taxa por 100 mil habitantes divide pelo tamanho da população. Um estado grande pode ter mais casos no total e uma taxa menor."
   - "Exemplo inventado: o estado A tem 3.000 casos e 15 milhões de habitantes, taxa de 20 por 100 mil. O estado B tem 500 casos e 1 milhão de habitantes, taxa de 50. B tem menos casos, mas taxa maior."
   - _tela:_ **tabela comparativa** A × B com as colunas casos, população e taxa; a coluna "casos" favorece A e a coluna "taxa" favorece B.
2. **canais-e-estreitos**
   - "Canal é uma passagem construída pelo homem; estreito é natural. O Canal do Panamá, na América Central, liga o Atlântico ao Pacífico. O Canal de Suez, no Egito, liga o Mediterrâneo ao Mar Vermelho. O Estreito de Magalhães fica no sul do Chile."
   - _tela:_ **mapa animado** do mundo com os três pontos e setas de navio cortando caminho.
3. **oceanos**
   - "São cinco oceanos: Pacífico, o maior; Atlântico, que banha o Brasil; Índico; Glacial Ártico e Glacial Antártico. Em 2023, a Marinha afundou no Atlântico o antigo porta-aviões São Paulo, que estava fora de serviço."
   - _tela:_ **mapa animado** com os cinco oceanos nomeados e um navio afundando no Atlântico ao largo do Brasil.
4. **sertanejo-mortes**
   - "No sertanejo, João Carreiro, da dupla com Capataz, morreu em janeiro de 2024, depois de uma cirurgia no coração. Antes dele, Cristiano Araújo, em 2015, e Gabriel Diniz, em 2019, morreram em acidentes."
   - _tela:_ **linha do tempo** 2015 → 2019 → 2024 com um violão.
5. **sertanejo-origens**
   - "E o paranaense Michel Teló, de Medianeira, ficou famoso no mundo com 'Ai Se Eu Te Pego'. Luan Santana é de Mato Grosso do Sul, e Gusttavo Lima, de Minas Gerais."
   - _tela:_ **mapa animado** com pinos dos estados de origem de cada cantor.
6. **cadeirada**
   - "Na eleição de 2024 para prefeito de São Paulo, durante um debate na TV, o candidato José Luiz Datena atingiu Pablo Marçal com uma cadeira. Ricardo Nunes foi reeleito."
   - _tela:_ **cartão** com dois púlpitos e uma cadeira estilizada, sem imagem real, e o resultado "Nunes reeleito".

**Resumo:** "Taxa divide pela população" · "Canal é construído, estreito é natural" · "Cinco oceanos; o Brasil é Atlântico".

> Questões-alvo: 511e40e8-5328-5326-a71d-9ec0dccf306e, 3d2c625a-c5a7-56db-8910-a78df845f64a, 5d9e2e44-682c-583c-b4f2-2489124e1e1a, 5ee0ebf9-f2e8-5a17-8960-5c19eb785ff4, 6d229bdb-b9a5-56a3-af93-aa3900ca2622, d9cb0509-1635-5963-a78f-fbfe469edd0d
> Fonte: Fórum Brasileiro de Segurança Pública (Anuário, metodologia de taxa por 100 mil); Agência Brasil (afundamento do porta-aviões São Paulo, fev. 2023; debate de 15/09/2024; morte de João Carreiro, jan. 2024); TSE (resultado de 2024). Exemplo numérico autoral, conferido (3.000 ÷ 15.000.000 × 100.000 = 20; 500 ÷ 1.000.000 × 100.000 = 50).

---

## VA-2547 · Pontos que mais caem: Atualidades 23 (fronteira, gênero e desastres)
`pontos-atualidades-23` · Atualidades · 6 questões · lote 0
<!-- fila n=348 -->

0. **abertura**
   - "Fronteira do Paraná, direitos das mulheres e desastres no mundo: seis pontos."
   - _tela:_ **cartões** com os seis tópicos.
1. **contrabando**
   - "Na fronteira do Paraná com o Paraguai, o produto mais contrabandeado é o cigarro, que entra sem imposto e é vendido bem mais barato. Também há contrabando de eletrônicos, agrotóxicos e tráfico de drogas e armas."
   - _tela:_ **mapa animado** da fronteira oeste com setas cruzando o rio e ícones: maço de cigarro grande, celular, galão, pacote.
2. **rios-de-fronteira**
   - "O rio Paraná faz a divisa entre o Brasil e o Paraguai, e por isso é rota de tráfico. Em 2025, a Força Nacional atuou ali com as polícias para combater o crime. O rio Iguaçu é a divisa com a Argentina."
   - _tela:_ **mapa animado** com os dois rios nomeados e as bandeiras de cada lado.
3. **jornalismo-pr**
   - "No jornalismo do Paraná, Dulcineia Novaes, nascida em São Paulo e criada no Paraná, é uma das repórteres mais conhecidas da RPC, afiliada da Globo no estado. ⚖️"
   - _tela:_ **cartão** com microfone e o logo genérico de emissora sobre o mapa do Paraná.
4. **desigualdade-de-genero**
   - "A desigualdade de gênero no Brasil aparece em vários números: mulheres ganham em média menos que homens na mesma função, fazem mais trabalho doméstico não pago e são as principais vítimas de violência doméstica e de feminicídio. Desde 2023, a lei exige salário igual para trabalho igual."
   - _tela:_ **contador** em barras comparando renda e horas de trabalho doméstico; depois **cartão de lei** "Lei 14.611/2023 · igualdade salarial".
5. **caso-pelicot**
   - "Na França, em 2024, foi julgado o caso de Gisèle Pelicot, dopada pelo próprio marido e estuprada por dezenas de homens durante anos. Ela pediu que o julgamento fosse público, e o caso virou símbolo da luta contra a violência sexual."
   - _tela:_ **mapa animado** da França e a frase "a vergonha deve mudar de lado" num cartão, sem imagem da vítima.
6. **terremoto-tsunami**
   - "No primeiro dia de 2024, um terremoto forte atingiu a península de Noto, no Japão, e gerou alerta de tsunami. Tsunami é a onda gigante provocada por terremoto no fundo do mar; tufão e furacão são tempestades."
   - _tela:_ **classificação em caixas**: "vem da terra" (terremoto, tsunami, vulcão) × "vem do ar" (tufão, furacão, tornado), com o mapa do Japão ao fundo.

**Resumo:** "Cigarro: o campeão do contrabando" · "Rio Paraná: divisa com o Paraguai" · "Tsunami nasce de terremoto".

> Questões-alvo: 1f9e46e8-abeb-524b-9e46-1b5bd26d4590, 92881413-1510-57a4-baf3-69d648326758, 943bb233-3f37-5c3e-a941-7a7bd590f4e8, 97a9f976-5694-5cda-a8d6-1ff764002e3d, c0d910bb-2822-5a31-8171-0d78a565ac44, e68ae3ca-ef1e-5636-aef0-98432ad3490b
> Fonte: Receita Federal (gov.br/receitafederal, apreensões na fronteira); Lei 14.611/2023 (planalto.gov.br); IBGE, Estatísticas de Gênero; Agência Brasil (terremoto no Japão, 01/01/2024; julgamento Pelicot, 2024). ⚖️ Carreira de Dulcineia Novaes.

---

## VA-2548 · Pontos que mais caem: Atualidades 24 (terremotos e Oriente Médio)
`pontos-atualidades-24` · Atualidades · 6 questões · lote 0
<!-- fila n=349 -->

0. **abertura**
   - "Terremotos pelo mundo e no Brasil, e quem é quem no Oriente Médio: seis pontos."
   - _tela:_ **mapa animado** do globo com pontos tremendo.
1. **turquia-siria**
   - "Em 6 de fevereiro de 2023, terremotos fortíssimos atingiram a Turquia e a Síria, na fronteira entre os dois países. Morreram mais de 50 mil pessoas."
   - _tela:_ **mapa animado** com a fronteira Turquia–Síria e ondas de choque saindo do epicentro; **contador** passando de 50 mil.
2. **marrocos-continentes**
   - "Em setembro de 2023, um terremoto atingiu o Marrocos, perto de Marrakech. O Marrocos fica no norte da África, não no Oriente Médio, apesar de ser um país árabe."
   - _tela:_ **mapa animado** da África com o Marrocos aceso e a palavra "África" grande.
3. **terremotos-no-brasil**
   - "O Brasil fica no meio de uma placa tectônica, longe das bordas, por isso quase não tem terremotos fortes. Mas há tremores fracos, às vezes no litoral, como os registrados no litoral paulista em 2023, de magnitude perto de 4."
   - _tela:_ **mapa animado** das placas tectônicas com o Brasil no centro da placa Sul-Americana e um tremor pequeno no litoral.
4. **jerusalem**
   - "Jerusalém é a cidade mais disputada entre israelenses e palestinos: é sagrada para judeus, cristãos e muçulmanos. Israel a considera capital; os palestinos querem a parte oriental como capital do seu Estado."
   - _tela:_ **mapa animado** de Jerusalém dividida em oeste e leste, com três símbolos religiosos.
5. **ira-hamas-hezbollah**
   - "O Irã é o principal apoiador do Hamas, em Gaza, e do Hezbollah, no Líbano, com dinheiro e armas. Os três são inimigos de Israel."
   - _tela:_ **fluxograma**: Irã no centro, com setas para Hamas e Hezbollah, e os dois apontando para Israel.
6. **zulus**
   - "Os zulus são o maior grupo étnico da África do Sul. Eles têm um rei, hoje Misuzulu Zulu, que não governa o país, mas tem papel cultural e tradicional."
   - _tela:_ **mapa animado** do sul da África com a África do Sul acesa e uma coroa estilizada.

**Resumo:** "Turquia e Síria: fevereiro de 2023" · "Marrocos é África" · "Irã apoia Hamas e Hezbollah".

> Questões-alvo: 0345fce2-2e2a-52c4-af8e-203b630e7c10, 0a555bb7-67c9-5b6b-a25b-224bb8c7fa9c, 0b29c977-71fa-572d-96e6-3d674cb952f6, 1a2616d4-c82d-5638-8247-199e46bfa636, 8f358bc2-7300-5d49-ace6-e263b7fa6f23, a2019df4-1052-558d-be68-2b3ef2efdd31
> Fonte: Agência Brasil (terremotos na Turquia e Síria, 06/02/2023; Marrocos, 08/09/2023); Centro de Sismologia da USP (moho.iag.usp.br, tremores no litoral paulista em 2023 ⚖️); IBGE (placas tectônicas).

---

## VA-2549 · Pontos que mais caem: Atualidades 28 (apostas, escândalos e mulheres de referência)
`pontos-atualidades-28` · Atualidades · 6 questões · lote 0
<!-- fila n=350 -->

0. **abertura**
   - "Apostas online, escândalos no esporte e duas mulheres de referência: cinco pontos."
   - _tela:_ **cartões** com os cinco tópicos.
1. **penalidade-maxima**
   - "Em 2023, a Operação Penalidade Máxima, do Ministério Público de Goiás, revelou que jogadores de futebol recebiam dinheiro de apostadores para levar cartão amarelo, cometer pênalti ou forçar escanteio. Atletas de clubes da Série A foram denunciados e punidos."
   - _tela:_ **fluxograma**: apostador paga → jogador força o lance (cartão, pênalti) → aposta premiada, com uma bola e um cartão amarelo.
2. **bets**
   - "As casas de apostas online, as 'bets', cresceram muito e passaram a ser reguladas por lei em 2023: precisam de autorização do governo, pagam impostos e devem proteger o apostador e combater a manipulação de resultados."
   - _tela:_ **cartão de lei** "Lei 14.790/2023" com três ícones: licença, imposto, escudo.
3. **pistas-para-eliminar**
   - "Nas questões de escândalo no esporte, use a modalidade como pista. Se o caso é do vôlei, elimine os nomes que você conhece do futebol, como Robinho, Cuca ou Marcelinho Paraíba."
   - _tela:_ **classificação em caixas** por modalidade, com nomes de futebol saindo da caixa do vôlei.
4. **marina-silva**
   - "Marina Silva nasceu num seringal no Acre, foi alfabetizada já adulta, lutou ao lado de Chico Mendes e virou referência mundial em meio ambiente. Foi senadora e é ministra do Meio Ambiente."
   - _tela:_ **mapa animado** do Acre com uma seringueira e a **linha do tempo** seringal → Senado → ministério.
5. **feminismo**
   - "Entre as intelectuais do feminismo no Brasil: Heloisa Teixeira, ex-Heloisa Buarque de Hollanda, que adotou o sobrenome da mãe; Lélia Gonzalez e Sueli Carneiro, do feminismo negro; e Djamila Ribeiro, autora de 'O que é lugar de fala?'."
   - _tela:_ **tabela comparativa** autora × tema, com um livro em cada linha.

**Resumo:** "Penalidade Máxima: futebol, 2023" · "Bets reguladas em 2023" · "Marina Silva: seringal do Acre".

> Questões-alvo: 1ade18b4-2f4f-52c3-8648-20edea81fb39, 4e53fb45-2949-54d9-ae29-c2f90f57939c, 8d885e61-9b75-5917-a89c-09fae6e9039d, b0a539d0-3bb4-5536-ae24-fba7b953ce42, e3a4a377-4b58-5b2a-8b4f-2b7b8b6253e2, e638da65-ee8c-5a2f-b351-73d47d2b08c9
> Fonte: MPGO (mpgo.mp.br, Operação Penalidade Máxima, 2023); Lei 14.790/2023 (planalto.gov.br); gov.br/mma (biografia da ministra). ⚖️ Nome do árbitro de vôlei citado na questão e638da65 não entra no vídeo.

---

## VA-2550 · Pontos que mais caem: Atualidades 4 (música e grandes shows)
`pontos-atualidades-4` · Atualidades · 6 questões · lote 0
<!-- fila n=351 -->

0. **abertura**
   - "Música brasileira, estrelas do pop e shows gigantes de graça: seis pontos."
   - _tela:_ **cartões** com os seis tópicos e uma onda sonora.
1. **fernanda-montenegro**
   - "Em 2024, aos 95 anos, Fernanda Montenegro leu trechos de Simone de Beauvoir para mais de 10 mil pessoas no Parque Ibirapuera, em São Paulo, e bateu o recorde de maior público numa leitura filosófica."
   - _tela:_ **contador** subindo até 10 mil sobre o desenho de um parque, com um livro aberto.
2. **classicos-mpb**
   - "'Vida de Viajante' é de Luiz Gonzaga, o Rei do Baião. E 'Águas de Março', de Tom Jobim, ficou eternizada na gravação de 1974 com Elis Regina, apelidada de 'Pimentinha'."
   - _tela:_ **tabela** música × artista, com uma sanfona e um piano.
3. **beatles**
   - "Paul McCartney, dos Beatles, fez 80 anos em 2022 e continuou em turnê, inclusive com shows no Brasil. John Lennon e George Harrison, também dos Beatles, já morreram."
   - _tela:_ **cartões** dos quatro Beatles em silhueta; dois ficam acesos (Paul e Ringo).
4. **grammy**
   - "Beyoncé é a artista com mais indicações na história do Grammy: chegou a 99 em 2025, ano em que ganhou o prêmio de álbum do ano com 'Cowboy Carter'."
   - _tela:_ **contador** até 99 com um gramofone dourado.
5. **mega-shows**
   - "A praia de Copacabana, no Rio, virou palco de mega shows gratuitos: Madonna em 2024 e Lady Gaga em maio de 2025, com mais de 2 milhões de pessoas."
   - _tela:_ **linha do tempo** 2024 → 2025 sobre a orla de Copacabana e um **contador** de público.

**Resumo:** "Fernanda Montenegro: recorde aos 95" · "Elis, a Pimentinha" · "Copacabana: Madonna e Lady Gaga".

> Questões-alvo: 4181442b-5cd5-5c9b-9e60-c9053eda9868, 2c1c38be-3228-56db-ba6f-95ba553d0fa7, 4571f035-a07c-5a84-ab60-a6fbc6c2a93c, d0018d8c-0dec-5f1f-89f4-72fb7f2773b2, e1de6924-cbf7-5474-9aec-18b0d0982b65, e253f8a5-6903-537c-b056-4d1a49a091e9
> Fonte: Agência Brasil (show de Lady Gaga em Copacabana, 03/05/2025; Madonna, 04/05/2024; leitura de Fernanda Montenegro, agosto de 2024); Recording Academy (grammy.com, 67ª edição). ⚖️ Público oficial dos shows.

---

## VA-2551 · Pontos que mais caem: Atualidades 5 (Itaipu, Amazônia e petróleo)
`pontos-atualidades-5` · Atualidades · 6 questões · lote 0
<!-- fila n=352 -->

0. **abertura**
   - "Da usina na fronteira até o petróleo na foz do Amazonas: seis pontos."
   - _tela:_ **mapa animado** do Brasil com dois focos: oeste do Paraná e litoral norte.
1. **itaipu-paraguai**
   - "Itaipu é binacional: metade do Brasil, metade do Paraguai, criada pelo Tratado de Itaipu, de 1973. A relação entre os dois países carrega a memória da Guerra do Paraguai, no século 19."
   - "Em 2025, veio a público que um órgão de inteligência brasileiro tinha invadido sistemas do governo paraguaio durante a negociação das tarifas de Itaipu, o que gerou crise diplomática. ⚖️"
   - _tela:_ **mapa animado** da barragem dividida em duas cores, com "Tratado de 1973" e, ao fundo, uma **linha do tempo** 1864–1870 (guerra). Fala 2: um cadeado digital se abrindo entre as duas bandeiras.
2. **ava-guarani**
   - "A construção de Itaipu alagou terras onde viviam os Avá-Guarani, que foram retirados sem reparação. Nos últimos anos, Itaipu reconheceu essa dívida e firmou acordos para comprar terras para essas comunidades. ⚖️"
   - _tela:_ **linha do tempo** 1982 (formação do lago) → acordos recentes, com o lago cobrindo aldeias no mapa.
3. **yanomami-fronteira**
   - "A Terra Indígena Yanomami fica em Roraima e no Amazonas, na fronteira com a Venezuela. Do outro lado da fronteira também vivem Yanomami."
   - _tela:_ **mapa animado** do extremo norte com a área Yanomami atravessando a fronteira e os dois estados nomeados.
4. **fronteiras-amazonia**
   - "Na Amazônia, o Brasil faz fronteira com Venezuela, Guiana, Suriname, Guiana Francesa, Colômbia, Peru e Bolívia. Equador e Chile não fazem fronteira com o Brasil."
   - _tela:_ **mapa animado** da América do Sul com os vizinhos do norte acendendo e Equador e Chile em cinza.
5. **margem-equatorial**
   - "A Margem Equatorial é a nova fronteira do petróleo no Brasil: uma faixa do mar que vai do Amapá ao Rio Grande do Norte, incluindo a bacia da Foz do Amazonas. A exploração divide opiniões por causa do risco ambiental."
   - _tela:_ **mapa animado** do litoral norte com a faixa da Margem Equatorial destacada e uma plataforma.
6. **raoni**
   - "Em 2025, o cacique Raoni Metuktire, líder Kayapó e símbolo da defesa da Amazônia, pediu ao presidente Lula que não explorasse petróleo na foz do rio Amazonas."
   - _tela:_ **cartão** com um cocar estilizado e o mapa da foz do Amazonas.

**Resumo:** "Itaipu: Brasil e Paraguai, 1973" · "Yanomami: Roraima e Amazonas" · "Margem Equatorial: Amapá ao RN".

> Questões-alvo: 47e64e37-124d-5ceb-bd19-a539af2baaed, 532a78dc-a5a6-50f0-a1e0-0bd19e1e7e75, 7cf119fd-4fb9-59ed-bf42-354f28e191f8, 7dccc5fd-4a8b-5334-a014-62d3d8166d5b, 8b5b9626-ed1e-5f6e-aab9-8ece77382f3b, d2d5fcb3-d4bf-553f-aae8-076038b81a10
> Fonte: itaipu.gov.br (tratado e relação com os Avá-Guarani); ANP (gov.br/anp, bacias da Margem Equatorial); FUNAI (TI Yanomami); Agência Brasil (encontro de Raoni com Lula, 2025; caso da Abin e Paraguai, março de 2025). ⚖️ Termos atuais do acordo Itaipu–Avá-Guarani e do caso da inteligência.

---

## VA-2552 · Pontos que mais caem: Atualidades 8 (tornado, Nobel e política sul-americana)
`pontos-atualidades-8` · Atualidades · 6 questões · lote 0
<!-- fila n=353 -->

0. **abertura**
   - "Clima extremo no Paraná, Nobel da Paz, presidentes e artilheiros: seis pontos."
   - _tela:_ **cartões** com os seis tópicos.
1. **tornado-2025**
   - "Em 7 de novembro de 2025, um tornado com ventos acima de 250 quilômetros por hora atingiu o centro-sul do Paraná e destruiu quase toda a área urbana de Rio Bonito do Iguaçu. Houve mortes e centenas de feridos, e o governo decretou calamidade pública."
   - "Calamidade pública é o nível mais grave: quando a cidade não consegue responder sozinha. Situação de emergência é um nível abaixo."
   - _tela:_ **mapa animado** do Paraná com um funil girando sobre o centro-sul e um **contador** de vento. Fala 2: **pirâmide e níveis**: situação de emergência embaixo, calamidade pública no topo.
2. **nobel-da-paz**
   - "O Nobel da Paz de 2025 foi para María Corina Machado, engenheira e líder da oposição na Venezuela, pela luta por eleições livres no país."
   - _tela:_ **cartão** com medalha e o mapa da Venezuela, "outubro de 2025 · Oslo".
3. **presidentes-america-do-sul**
   - "Em julho de 2024, depois da eleição na Venezuela, houve crise diplomática entre o argentino Javier Milei e o venezuelano Nicolás Maduro, e o Brasil passou a cuidar da embaixada argentina em Caracas."
   - _tela:_ **mapa animado** com Argentina e Venezuela ligadas por um raio, e o Brasil no meio com um escudo.
4. **odebrecht-america-latina**
   - "O escândalo da Odebrecht, que pagou propinas a políticos em vários países, atingiu fortemente o Peru. Em 2025, a ex-primeira-dama peruana Nadine Heredia, condenada no caso, recebeu asilo no Brasil e veio num avião da FAB."
   - _tela:_ **mapa animado** com o Peru aceso e uma rota de avião até Brasília.
5. **presidentes-militares**
   - "Os presidentes do regime militar, de 1964 a 1985, foram Castelo Branco, Costa e Silva, Médici, Geisel e Figueiredo. Em dezembro de 1968, no governo Costa e Silva, veio o AI-5, o ato mais duro do regime. Deodoro e Floriano foram militares, mas no começo da República."
   - _tela:_ **linha do tempo** 1964 → 1985 com os cinco nomes e o "AI-5 · 13/12/1968" em vermelho; Deodoro e Floriano aparecem em 1889, fora da faixa.
6. **artilheiros-copa**
   - "Os maiores artilheiros do Brasil em Copas são Ronaldo, com 15 gols, Pelé, com 12, e, empatados com 9, Ademir, Vavá e Jairzinho. ⚖️"
   - _tela:_ **contador** em barras com bolas: 15, 12 e 9.

**Resumo:** "Tornado de 2025: calamidade no centro-sul do PR" · "Nobel da Paz 2025: María Corina Machado" · "AI-5: Costa e Silva, 1968".

> Questões-alvo: 2868dd4e-9504-5913-a0a8-d4bd7082ab8d, 7d4e56d2-6cc2-5225-9696-c3134f193098, 95d69025-daf4-5e69-92b5-913243329ae8, 1cb7bfae-8794-56a2-a9c8-8fcb67677a35, 725a3581-8fc2-51c7-851f-fb3ef973d225, f649c983-117e-5533-a7f8-841c6444aac1
> Fonte: Agência Brasil (tornado em 07/11/2025: 6 mortos, ventos acima de 250 km/h); gov.br/mdr (relatório da operação, 13/11/2025); nobelprize.org (Paz 2025); gov.br/mre (custódia da embaixada argentina, agosto de 2024; asilo de Nadine Heredia, abril de 2025). ⚖️ Gols em Copas atualizados depois do Mundial de 2026.

---

## VA-2553 · Pontos que mais caem: Atualidades 9 (energia, papas e história política)
`pontos-atualidades-9` · Atualidades · 6 questões · lote 0
<!-- fila n=354 -->

0. **abertura**
   - "Energia nuclear, obras do governo, papas e ideias políticas do século 20: seis pontos."
   - _tela:_ **cartões** com os seis tópicos.
1. **energia-nuclear**
   - "As usinas nucleares do Brasil ficam em Angra dos Reis, no Rio de Janeiro: Angra 1 e Angra 2 funcionam, e Angra 3 está em obras há décadas, com debate sobre terminar ou não."
   - _tela:_ **mapa animado** do litoral do Rio com três prédios de reator; o terceiro aparece em andaime.
2. **novo-pac**
   - "O Novo PAC, lançado em 2023, é o programa federal de investimento em infraestrutura. É dividido em eixos, como transporte, energia, saúde e educação, e soma dinheiro público e privado."
   - _tela:_ **classificação em caixas** com os eixos e duas fontes de dinheiro, "público" e "privado", enchendo as caixas.
3. **papas**
   - "Jorge Mario Bergoglio, argentino, foi eleito em 2013 e se tornou o Papa Francisco, o primeiro das Américas. Ele morreu em abril de 2025, e em maio foi eleito Leão XIV, Robert Prevost, nascido nos Estados Unidos e com longa missão no Peru."
   - _tela:_ **linha do tempo** 2013 → 2025, com o nome de batismo virando nome papal em cada ponto e os mapas da Argentina, dos EUA e do Peru.
4. **papas-recentes**
   - "Antes de Francisco veio Bento XVI, o alemão Joseph Ratzinger, papa de 2005 a 2013. Ele foi o primeiro em séculos a renunciar e morreu em 2022. Antes dele, João Paulo II, polonês, de 1978 a 2005."
   - _tela:_ **linha do tempo** 1978 → 2005 → 2013 → 2025, com as bandeiras da Polônia, Alemanha e Argentina.
5. **totalitarismos**
   - "Os regimes totalitários do século 20 controlavam tudo: o Estado, a imprensa e a vida das pessoas. O nazismo, na Alemanha de Hitler, tinha como saudação o braço direito estendido. Hoje, fazer apologia do nazismo é crime no Brasil."
   - _tela:_ **tabela comparativa** regime × país × líder (nazismo, fascismo, stalinismo); ao fim, **cartão de lei** "Lei 7.716/1989, art. 20".
6. **doutrina-monroe**
   - "A Doutrina Monroe, de 1823, resumida em 'a América para os americanos', era contra a interferência europeia no continente. Ela voltou ao debate com a política externa de Donald Trump para a América Latina. ⚖️"
   - _tela:_ **linha do tempo** 1823 → hoje, com o mapa das Américas e um escudo afastando navios europeus.

**Resumo:** "Angra 3 em obras" · "Francisco 2013–2025; Leão XIV" · "Monroe: a América para os americanos".

> Questões-alvo: 5a0420e9-a2b3-5cc9-a321-587379d525f7, d4eb8dbb-a000-5484-9d58-a68237c781d2, 134ed5f1-f1d0-5823-9b6a-d7c85dfdf7d1, 28dc5091-d7c7-5544-820b-456833f97458, 83b50ffd-a137-5d31-84e6-fdf26539e4f0, ed5c4e7c-51da-5007-b0da-4631f7639b20
> Fonte: Eletronuclear (eletronuclear.gov.br); Decreto 11.632/2023 (Novo PAC, planalto.gov.br); vatican.va (pontífices); Lei 7.716/1989 (planalto.gov.br); Agência Brasil (morte do Papa Francisco, 21/04/2025; eleição de Leão XIV, 08/05/2025).

---

## VA-2554 · Pontos que mais caem: Coesão e coerência 1 (conectivos e retomadas)
`pontos-coesao-coerencia-1` · Coesão e coerência · 6 questões · lote 0
<!-- fila n=355 -->

0. **abertura**
   - "Coesão é a costura do texto: palavras que ligam ideias e retomam o que já foi dito. Cinco pontos."
   - _tela:_ **cartão** com frases soltas sendo costuradas por uma linha.
1. **conclusao**
   - "'Por isso', 'portanto', 'logo' e 'assim' trazem conclusão: o que vem depois é consequência do que veio antes. 'Choveu a semana inteira; por isso, o rio subiu.'"
   - "Teste: troque por 'portanto'. Se o sentido continua, é conclusão."
   - _tela:_ **fluxograma**: causa → "por isso" → consequência. Fala 2: o conectivo é trocado por "portanto" e a frase continua acesa.
2. **adicao**
   - "'Além disso', 'também' e 'não só… mas também' somam uma informação nova na mesma direção."
   - _tela:_ **cartões** empilhando: ideia 1 + "além disso" + ideia 2.
3. **condicao-e-oposicao**
   - "'Se' e 'caso' indicam condição: uma coisa depende da outra. 'Mas', 'porém', 'contudo' e 'no entanto' indicam oposição: a segunda ideia vai contra a expectativa da primeira."
   - _tela:_ **tabela comparativa**: condição × oposição, com os conectivos de cada coluna e uma seta que se dobra na coluna da oposição.
4. **retomada**
   - "Pronomes retomam palavras para não repetir. 'A cidade cresceu, e ela precisa de mais escolas': 'ela' retoma 'a cidade'. Para achar a quem o pronome se refere, procure a palavra anterior que combina em gênero e número e faz sentido."
   - _tela:_ **fluxograma** com uma seta saindo de "ela" e voltando até "cidade"; palavras candidatas erradas ficam cinzas.
5. **verbos-e-pronomes**
   - "Leia também os verbos. Particípios como 'analisada' e 'revisada' concordam com a palavra que recebem a ação. Se o texto diz 'a informação precisa ser analisada', quem é analisada é a informação."
   - _tela:_ **cartão** com "analisada" e uma linha ligando à palavra "informação", ambas no feminino singular.

**Resumo:** "Por isso e portanto: conclusão" · "Mas e no entanto: oposição" · "Pronome retoma a palavra que combina".

> Questões-alvo: 615f47df-85ed-5ea0-8559-18660bf4c70b, 618993ca-5964-5573-8243-97c97515dd95, 7ec309c5-1bd6-57a3-932b-9b73c98aae1c, ccf1b7b2-d6d7-56ba-a0e5-c56022b6d188, dbd149be-e1a2-5fd6-bae4-afababdcca22, dd1f4282-99e7-5dad-8db2-9b04b95f6f7a
> Fonte: KOCH, Ingedore. *A coesão textual*. Contexto; BECHARA, *Moderna Gramática Portuguesa* (conjunções coordenativas e subordinativas).

---

## VA-2555 · Pontos que mais caem: Cultura brasileira 1 (novelas e cinema)
`pontos-cultura-brasileira-1` · Cultura brasileira · 6 questões · lote 0
<!-- fila n=356 -->

0. **abertura**
   - "Autores de novela, cinema premiado e grandes nomes da dramaturgia: seis pontos."
   - _tela:_ **cartões** com os seis tópicos e uma claquete.
1. **benedito-ruy-barbosa**
   - "Benedito Ruy Barbosa, autor das sagas do campo, como 'Pantanal', 'Renascer', 'O Rei do Gado' e 'Terra Nostra', morreu em julho de 2026, aos 95 anos."
   - _tela:_ **linha do tempo** das novelas (1990, 1993, 1996, 1999) sobre uma paisagem de fazenda, terminando em "07/07/2026".
2. **manoel-carlos**
   - "Manoel Carlos, o autor das 'Helenas', protagonistas com esse nome em várias de suas novelas, como 'Laços de Família' e 'Mulheres Apaixonadas', morreu em janeiro de 2026, aos 92 anos. ⚖️"
   - _tela:_ **cartões** em sequência, cada um com "Helena" e o nome de uma novela.
3. **cazuza**
   - "Cazuza, cantor carioca do Barão Vermelho e da carreira solo, autor de 'Exagerado', 'Ideologia' e 'O Tempo Não Para', morreu em 1990. Em 2026, foi o homenageado do Prêmio da Música Brasileira."
   - _tela:_ **linha do tempo** 1982 (Barão Vermelho) → 1985 (solo) → 1990, com títulos de músicas surgindo.
4. **cinema-recente**
   - "No cinema, 'O Agente Secreto', de Kleber Mendonça Filho, com Wagner Moura, foi premiado em Cannes em 2025 e foi destaque no Grande Otelo, o prêmio da Academia Brasileira de Cinema, em 2026. ⚖️"
   - _tela:_ **cartão** com troféu e "Cannes 2025 · Grande Otelo 2026".
5. **fernanda-montenegro-oscar**
   - "Fernanda Montenegro foi a primeira brasileira indicada ao Oscar de melhor atriz, em 1999, por 'Central do Brasil'. A filha dela, Fernanda Torres, foi a segunda, em 2025."
   - _tela:_ **linha do tempo** 1999 → 2025 com duas estatuetas em contorno e o laço de mãe e filha.
6. **lea-garcia**
   - "Léa Garcia, grande atriz negra, nascida em 1933, morreu em 2023. Ela atuou em 'Orfeu Negro', filme de 1959 que ganhou o Oscar de filme estrangeiro pela França e a Palma de Ouro em Cannes."
   - _tela:_ **cartão** com rolo de filme, "Orfeu Negro · 1959" e o selo do Oscar.

**Resumo:** "Benedito: novelas do campo" · "Manoel Carlos: as Helenas" · "Fernanda Montenegro: primeira indicada ao Oscar".

> Questões-alvo: 4b43ba76-6cc4-5911-9dc5-c4adf60cf3bd, badb31c6-809b-505d-8325-d126d4a64e29, 970b61e6-2057-5b37-8397-992913ebc29f, f0a8bbc5-1d85-546a-9a5f-97cc94cf6dbe, 0ac6d854-40c1-58ec-8bc0-f717bd18932c, 7db6b6a1-13d8-5edc-9694-326867791ef2
> Fonte: Agência Brasil, "Morre aos 95 anos o dramaturgo Benedito Ruy Barbosa" (07/07/2026); Academia Brasileira de Cinema (academiabrasileiradecinema.com.br, Grande Otelo 2026); Prêmio da Música Brasileira (2026). ⚖️ Data da morte de Manoel Carlos e o resultado de "O Agente Secreto" no Grande Otelo.

---

## VA-2556 · Pontos que mais caem: História do Brasil 1 (regiões, presidentes e cientistas)
`pontos-historia-brasil-1` · História do Brasil · 6 questões · lote 0
<!-- fila n=357 -->

0. **abertura**
   - "Muitas questões começam com o ano de criação de uma cidade e perguntam o que acontecia no Brasil ou no mundo. Cinco pontos para responder com segurança."
   - _tela:_ **linha do tempo** longa do século 20 com cinco marcadores.
1. **regioes**
   - "O Brasil tem cinco regiões. Norte: Acre, Amapá, Amazonas, Pará, Rondônia, Roraima e Tocantins. Centro-Oeste: Goiás, Mato Grosso, Mato Grosso do Sul e Distrito Federal. Sudeste: SP, RJ, MG e ES. Sul: PR, SC e RS. E o Nordeste, com nove estados."
   - _tela:_ **mapa animado** do Brasil com as regiões pintando uma a uma e as siglas dos estados.
2. **grandes-eventos**
   - "Ligue o período ao evento mundial. Primeira Guerra: 1914 a 1918, no governo de Venceslau Brás. Segunda Guerra: 1939 a 1945, com Getúlio Vargas. Revolução Francesa: 1789. Revolução Chinesa: 1949."
   - _tela:_ **linha do tempo** com os eventos mundiais em cima e os presidentes brasileiros embaixo, alinhados pelo ano.
3. **impeachment**
   - "Dois presidentes sofreram impeachment: Fernando Collor, em 1992, que renunciou antes do julgamento final, e Dilma Rousseff, em 2016. No impeachment, a Câmara autoriza e o Senado julga."
   - _tela:_ **fluxograma**: denúncia → Câmara autoriza (2/3) → Senado julga (2/3) → afastamento; dois marcadores, 1992 e 2016.
4. **decadas**
   - "Para os anos 1990: Plano Real em 1994, Fernando Henrique presidente a partir de 1995, privatizações e a reeleição aprovada em 1997."
   - _tela:_ **linha do tempo** da década com ícones de moeda, faixa presidencial e urna.
5. **presidentes-e-cientistas**
   - "Presidentes da República Velha, como Afonso Pena, e da era Vargas aparecem com frequência. E na ciência: Oswaldo Cruz, que combateu a febre amarela; Carlos Chagas, que descobriu a doença de Chagas; Bertha Lutz, cientista e líder do voto feminino; e Vital Brazil, do soro contra veneno de cobra."
   - _tela:_ **tabela comparativa** cientista × contribuição, com um ícone por linha: mosquito, barbeiro, urna, cobra.

**Resumo:** "Cinco regiões, 26 estados e o DF" · "1ª Guerra com Venceslau Brás" · "Impeachment: Collor 1992 e Dilma 2016".

> Questões-alvo: 67356b54-c409-5f3a-84db-b2cffc219046, 559a05ee-5c8f-5163-9d5c-b120e53b683c, c0fe2a48-5b79-5b84-8cd6-657975ba72fb, d2507205-6c22-5310-83d8-13881fb259d7, fd9db05b-12d0-5cd0-9ed6-74a1ad20f33b, 0c7db730-54ef-55e3-af51-57e27fc38c44
> Fonte: IBGE (regiões); Biblioteca da Presidência (biblioteca.presidencia.gov.br, galeria dos presidentes); Constituição Federal, arts. 51, I, 52, I e 86; Fiocruz (fiocruz.br, Oswaldo Cruz e Carlos Chagas).

---

## VA-2557 · Pontos que mais caem: Paraná 1 (imigração, Campos Gerais e estradas)
`pontos-historia-geografia-parana-1` · História e geografia do Paraná · 6 questões · lote 0
<!-- fila n=358 -->

0. **abertura**
   - "Quem colonizou o Paraná, onde ficam os parques mais famosos e como ler o nome de uma rodovia: cinco pontos."
   - _tela:_ **mapa animado** do Paraná com bandeiras de imigração e ícones de parque.
1. **imigracao-ucraniana-polonesa**
   - "A partir do fim do século 19, ucranianos e poloneses vieram para o Centro-Sul do Paraná. Prudentópolis é conhecida como a cidade com a maior comunidade de descendentes de ucranianos do Brasil, com igrejas de cúpula e a tradição das pêssankas, os ovos pintados."
   - _tela:_ **mapa animado** do Centro-Sul com a bandeira da Ucrânia e uma igreja de cúpula dourada; ao lado, um ovo decorado.
2. **imigracao-italiana-gaucha**
   - "Já o oeste e o sudoeste foram ocupados, a partir dos anos 1940 e 1950, por famílias vindas do Rio Grande do Sul e de Santa Catarina, muitas descendentes de italianos e alemães."
   - _tela:_ **mapa animado** com setas saindo do RS e de SC para o oeste do Paraná, e as bandeiras da Itália e da Alemanha.
3. **campos-gerais-parques**
   - "Nos Campos Gerais ficam dois parques famosos: Vila Velha, em Ponta Grossa, com as formações de arenito, e o Guartelá, em Tibagi, com o cânion do rio Iapó, um dos maiores do país."
   - _tela:_ **mapa animado** dos Campos Gerais com dois pinos; fotos estilizadas de arenito e cânion.
4. **outros-parques**
   - "Fora dos Campos Gerais: Parque Nacional do Iguaçu, no oeste; Superagui e Ilha do Mel, no litoral; Ilha Grande, no rio Paraná, no noroeste."
   - _tela:_ **classificação em caixas** por região: Campos Gerais, oeste, litoral, noroeste, com os parques caindo.
5. **rodovias**
   - "Nas siglas de rodovia, BR é federal e PR é estadual. Quando aparece PRC, é uma rodovia estadual que coincide com o traçado planejado de uma BR. O DER-PR cuida das estaduais, como as obras de duplicação que ligam o Centro-Sul ao Centro do estado."
   - _tela:_ **cartões** de placa: "BR · federal", "PR · estadual", "PRC · estadual coincidente"; depois uma estrada sendo duplicada.

**Resumo:** "Ucranianos no Centro-Sul" · "Vila Velha e Guartelá: Campos Gerais" · "BR federal, PR estadual".

> Questões-alvo: ac6212a7-0a34-5ad5-bb96-52093993852e, 57d757ec-831e-57c0-9140-4210d53bce7b, 927c2196-da04-56d5-b11e-e1294f195b4b, 62e32b51-0f71-5ed1-be06-4fb2246272b9, 76506f00-d899-5523-ae2a-9f5b2a355d65, 8be046e8-6f44-5d4e-ac4c-efe14f4d134b
> Fonte: Instituto Água e Terra (iat.pr.gov.br, parques estaduais); DER-PR (der.pr.gov.br, nomenclatura e obras); SEED-PR, Dia a Dia Educação (imigração no Paraná). ⚖️ Nome atual do cânion do Guartelá (rio Iapó) e a rodovia citada na questão 927c2196.

---

## VA-2558 · Pontos que mais caem: Paraná 2 (litoral e ocupação do Sudoeste)
`pontos-historia-geografia-parana-2` · História e geografia do Paraná · 6 questões · lote 0
<!-- fila n=359 -->

0. **abertura**
   - "Do litoral ao Sudoeste: como o Paraná foi ocupado. Cinco pontos."
   - _tela:_ **mapa animado** do Paraná com o litoral e o Sudoeste acesos.
1. **ilha-do-mel**
   - "A Ilha do Mel, no litoral, pertence a Paranaguá. Não entra carro, tem o Farol das Conchas e a Fortaleza de Nossa Senhora dos Prazeres, do século 18. Marajó é no Pará, e Itamaracá em Pernambuco."
   - _tela:_ **mapa animado** da baía de Paranaguá com a ilha, um farol e uma fortaleza; as outras ilhas aparecem riscadas no mapa do Brasil.
2. **marcha-para-o-oeste**
   - "Nos anos 1930 e 1940, o governo Getúlio Vargas lançou a 'Marcha para o Oeste', política para povoar o interior do país. No Paraná, ela chegou ao Sudoeste."
   - _tela:_ **linha do tempo** 1937–1945 (Estado Novo) com setas avançando no mapa do Brasil para o oeste.
3. **cango**
   - "Em 1943, o governo criou a Colônia Agrícola Nacional General Osório, a CANGO, que distribuía lotes a colonos no Sudoeste. Muitos vinham do Rio Grande do Sul e de Santa Catarina."
   - "Em 1957, conflitos de terra com companhias colonizadoras levaram à Revolta dos Posseiros, que terminou com a regularização das terras."
   - _tela:_ **fluxograma**: CANGO → lotes → colonos gaúchos e catarinenses. Fala 2: **linha do tempo** 1943 → 1957 (revolta) → titulação das terras.
4. **sudoeste-hoje**
   - "Hoje o Sudoeste é marcado pela agricultura familiar, com criação de aves, porcos e gado de leite, e pela produção de grãos. Francisco Beltrão e Pato Branco são as cidades-polo."
   - _tela:_ **mapa animado** do Sudoeste com ícones de frango, porco, vaca e grão, e pinos nas duas cidades-polo.
5. **estimar-distancias**
   - "Para estimar distâncias no Paraná, lembre: o estado tem uns 650 quilômetros de leste a oeste. De Curitiba até o Sudoeste são mais ou menos 400 a 500 quilômetros de estrada; até Foz do Iguaçu, cerca de 640. ⚖️"
   - _tela:_ **mapa animado** com uma régua de Curitiba até o oeste e marcações de quilômetros.

**Resumo:** "Ilha do Mel é de Paranaguá" · "Marcha para o Oeste: Vargas" · "CANGO, 1943, povoou o Sudoeste".

> Questões-alvo: a4230bb0-4477-512d-af45-e1601348b8cf, f762794c-3a08-56f2-9e36-210b5a16fc03, 932fe190-36e4-5de5-a6f9-c5d67d40ab3f, b0a4679f-28dd-5f70-b63b-322ed86773f0, b22ce85c-1055-5bf7-97e4-68cfd69a5007, e1131f9c-6634-562c-9bbc-e0ed84a3ab42
> Fonte: SEED-PR, Dia a Dia Educação (CANGO e Revolta dos Posseiros); IAT (Ilha do Mel); DER-PR (mapa rodoviário, distâncias). ⚖️ Distâncias rodoviárias a conferir no mapa oficial.

---

## VA-2559 · Pontos que mais caem: Paraná 3 (sesmarias, tropeiros e revoltas)
`pontos-historia-geografia-parana-3` · História e geografia do Paraná · 6 questões · lote 0
<!-- fila n=360 -->

0. **abertura**
   - "Como a terra foi distribuída, por onde passavam as tropas e onde aconteceu cada revolta: quatro pontos."
   - _tela:_ **mapa animado** do Paraná antigo, em tom de papel envelhecido.
1. **sesmarias**
   - "No Brasil colonial, o rei de Portugal doava grandes lotes de terra, as sesmarias, para quem se comprometesse a ocupar e produzir. Nos Campos Gerais, as sesmarias viraram grandes fazendas de gado."
   - _tela:_ **mapa animado** com grandes retângulos de terra sendo carimbados com a coroa portuguesa e bois surgindo dentro deles.
2. **caminho-de-viamao**
   - "O principal caminho das tropas era o Caminho de Viamão, que ia do Rio Grande do Sul até Sorocaba, em São Paulo, onde havia a grande feira de muares. Ele cortava os Campos Gerais."
   - "Outros caminhos, como o dos Diamantes e o Caminho Novo, ficavam em Minas e no Rio, ligados ao ouro."
   - _tela:_ **mapa animado** do Sul e Sudeste com a linha do Viamão acendendo do RS a Sorocaba; Fala 2: os outros caminhos aparecem em cinza em Minas e no Rio.
3. **pousos-viram-cidades**
   - "Os tropeiros paravam em pousos para descansar e engordar os animais. Muitos pousos viraram vilas e depois cidades nos Campos Gerais, como Ponta Grossa, Castro, Palmeira e Lapa."
   - _tela:_ **linha do tempo** de um pouso: acampamento → capela → vila → cidade.
4. **revoltas-por-regiao**
   - "Cada revolta tem seu lugar. No Sudoeste do Paraná: a Revolta dos Posseiros, de 1957, por terra. No Rio Grande do Sul: a Farroupilha. Na Bahia: Sabinada, Malês e Canudos. No Maranhão: a Balaiada. No Rio de Janeiro: a Revolta da Chibata, dos marinheiros."
   - _tela:_ **mapa animado** do Brasil com um pino por revolta e o ano; o Paraná acende por último com "1957".

**Resumo:** "Sesmaria: terra doada pelo rei" · "Viamão: do RS a Sorocaba" · "Posseiros: Sudoeste do Paraná, 1957".

> Questões-alvo: 34de9ed8-75ca-5be4-9441-f2fbe6fcadf9, 5a8e8226-c900-54c9-8051-54b92ad25e86, 5b7220c2-4c61-53b6-b620-9e5aca478055, a0aaea40-ad86-511d-bab4-20bf9b319913, c5826efd-135c-501e-9e47-b48dfa6a9994, fbab06ad-43ff-5946-87ba-68b1057ccae7
> Fonte: SEED-PR, Dia a Dia Educação (tropeirismo, sesmarias e Revolta dos Posseiros); Museu Paranaense (museuparanaense.pr.gov.br).

---

## VA-2560 · Pontos que mais caem: Paraná 4 (litoral, polícias e história)
`pontos-historia-geografia-parana-4` · História e geografia do Paraná · 6 questões · lote 0
<!-- fila n=361 -->

0. **abertura**
   - "Ponte nova no litoral, polícias, esporte escolar e como datar a história: cinco pontos."
   - _tela:_ **cartões** com os cinco tópicos.
1. **ponte-de-guaratuba**
   - "No litoral do Paraná, a travessia da baía de Guaratuba, entre Guaratuba e Matinhos, era feita pelo ferry boat. A ponte, esperada há mais de 30 anos, foi construída para ligar as duas cidades por terra. ⚖️"
   - _tela:_ **mapa animado** da baía com um ferry cruzando e, em seguida, a ponte se desenhando por cima.
2. **policias**
   - "Cada polícia tem sua função. A Militar faz o policiamento nas ruas. A Civil investiga crimes. A Científica faz perícia. E a Polícia Penal, criada pela Constituição em 2019, cuida dos presídios, tarefa que antes era de agentes penitenciários."
   - _tela:_ **tabela comparativa** polícia × função, com um ícone em cada linha; a Polícia Penal entra por último com "2019".
3. **jogos-escolares**
   - "Os Jogos Escolares do Paraná, os JEPs, são a competição do governo do estado para estudantes de 12 a 17 anos, com fases municipais, regionais e estadual. Os Jogos Abertos são para atletas adultos."
   - _tela:_ **pirâmide e níveis**: municipal → regional → estadual, com uma medalha no topo.
4. **periodos-e-municipios**
   - "A maioria dos municípios do oeste e do Sudoeste do Paraná foi criada já na República, entre as décadas de 1950 e 1990, depois que essas regiões foram ocupadas. Cidades do litoral e dos Campos Gerais são bem mais antigas, da época colonial."
   - _tela:_ **linha do tempo** dupla: litoral e Campos Gerais nos séculos 17 e 18; oeste e Sudoeste nos anos 1950 a 1990.
5. **energia-na-historia**
   - "No século 19, os barcos a remo deram lugar aos barcos a vapor, movidos a lenha, nos rios do Paraná. A energia elétrica só se espalhou no século 20, e a eólica e a solar são bem mais recentes."
   - _tela:_ **linha do tempo** de fontes de energia: remo → vapor → eletricidade → eólica e solar.

**Resumo:** "Ponte de Guaratuba substitui o ferry" · "Polícia Penal: presídios" · "Oeste e Sudoeste: municípios da República".

> Questões-alvo: 9e93e297-f44d-5e6b-8613-69bcdae6e3be, 4729ce1a-7540-5ee2-aeec-0b35895c86ac, 568327ee-e5f0-509d-ab9a-df8e77765f81, 9ba18764-0020-5540-901f-c5328a499907, bcb5c7c8-2648-5842-a19d-a1543688aa77, ebf3cb6d-9854-5101-aaff-5281d74f6798
> Fonte: Constituição Federal, art. 144, VI (EC 104/2019, Polícia Penal); aen.pr.gov.br (Ponte de Guaratuba; Jogos Escolares do Paraná); IBGE Cidades (datas de criação de municípios). ⚖️ Situação atual da Ponte de Guaratuba (data de inauguração).

---

## VA-2561 · Pontos que mais caem: Paraná 6 (regiões do IBGE, aquíferos e produtos com selo)
`pontos-historia-geografia-parana-6` · História e geografia do Paraná · 6 questões · lote 0
<!-- fila n=362 -->

0. **abertura**
   - "Como o IBGE divide o estado, o que tem debaixo do chão e o que o Paraná exporta: cinco pontos."
   - _tela:_ **mapa animado** do Paraná com camadas: regiões, subsolo e produtos.
1. **regioes-ibge**
   - "Desde 2017, o IBGE divide os estados em regiões geográficas imediatas e intermediárias. A imediata é a área em que as pessoas resolvem o dia a dia: emprego, compras, médico. A intermediária reúne várias imediatas em torno de uma cidade maior."
   - "Para descobrir a cidade principal, pense na cidade grande mais próxima. No Sudoeste do Paraná, as imediatas giram em torno de Francisco Beltrão e Pato Branco, e a intermediária em torno de Cascavel. ⚖️"
   - _tela:_ **pirâmide e níveis**: município → região imediata → região intermediária → estado. Fala 2: **mapa animado** com o Sudoeste ligado por setas a Cascavel.
2. **biomas**
   - "O Paraná está quase todo na Mata Atlântica, que inclui a floresta com araucárias do Centro-Sul e os campos naturais. Pantanal, Caatinga e Amazônia ficam longe do estado."
   - _tela:_ **mapa animado** do Brasil com a Mata Atlântica acesa sobre o Paraná.
3. **aquiferos**
   - "Debaixo do terceiro planalto há dois grandes aquíferos: o Serra Geral, nas rochas de basalto, mais perto da superfície, e, mais fundo, o Guarani, um dos maiores do mundo, que passa por Brasil, Paraguai, Argentina e Uruguai. Alter do Chão e Solimões são da Amazônia."
   - _tela:_ **corte de relevo** mostrando o basalto com o Serra Geral e, abaixo, a camada do Guarani; os aquíferos amazônicos aparecem no mapa do Norte.
4. **indicacao-geografica**
   - "Indicação Geográfica é um selo do INPI que garante que um produto tem qualidade ligada ao lugar de origem. O Paraná tem várias, como o café do Norte Pioneiro, o mel de Ortigueira e a erva-mate de São Mateus do Sul. ⚖️"
   - _tela:_ **mapa animado** do Paraná com selos sobre cada região e o ícone do produto.
5. **cooperativas**
   - "O oeste do Paraná é um dos maiores polos do agronegócio do país graças às cooperativas agroindustriais. Elas compram a produção dos associados, industrializam e exportam, principalmente carne de frango, farelo e óleo de soja, para dezenas de países."
   - _tela:_ **fluxograma**: produtor associado → cooperativa → indústria → porto → mundo, com um globo no fim.

**Resumo:** "Imediata: dia a dia; intermediária: cidade maior" · "Serra Geral e Guarani sob o 3º planalto" · "IG: produto ligado à origem".

> Questões-alvo: 0b6a27ef-36c1-5591-9e27-780bbf011afb, 11958ed4-ab36-57da-ba9c-938ef6f9efe1, 4d422b98-7032-55d5-a839-86901487b0d7, 7197ee99-ca94-5b81-8477-98823ec8d1fa, da1db7d6-0700-53eb-bd5a-f8d34b38c96b, e069c8e6-fee0-5407-8824-9dce3a17ea64
> Fonte: IBGE, Divisão Regional do Brasil em Regiões Geográficas Imediatas e Intermediárias (2017); INPI (gov.br/inpi, indicações geográficas); Instituto Água e Terra (aquíferos); Ocepar (paranacooperativo.coop.br). ⚖️ Conferir no IBGE a intermediária do Sudoeste e na lista do INPI as IGs citadas.

---

## VA-2562 · Pontos que mais caem: Paraná 7 (cidades-polo, transporte e Vale do Ivaí)
`pontos-historia-geografia-parana-7` · História e geografia do Paraná · 6 questões · lote 0
<!-- fila n=363 -->

0. **abertura**
   - "Quem manda na rede de cidades, como a safra chega ao porto e o que é o Vale do Ivaí: cinco pontos."
   - _tela:_ **mapa animado** do Paraná com cidades ligadas por linhas.
1. **regioes-imediatas**
   - "Quem mora numa cidade pequena do interior viaja para a cidade-polo da sua região para consulta médica, compras e serviços. No norte, os polos são Londrina e Maringá; no oeste, Cascavel; no centro-sul, Guarapuava."
   - _tela:_ **mapa animado** com setas saindo de cidades pequenas para os polos.
2. **hierarquia-urbana**
   - "O IBGE classifica as cidades pela força de atração. Curitiba é metrópole. Londrina, Maringá e Cascavel são capitais regionais, que atendem dezenas de municípios. Depois vêm os centros sub-regionais e os centros de zona. ⚖️"
   - _tela:_ **pirâmide e níveis**: metrópole no topo, capitais regionais, centros sub-regionais, centros de zona na base.
3. **porto-de-paranagua**
   - "O porto de Paranaguá é o principal do Paraná e um dos maiores exportadores de grãos do Brasil. Itaguaí fica no Rio, Santarém e Barcarena no Pará, Suape em Pernambuco."
   - _tela:_ **mapa animado** do litoral brasileiro com cada porto ligado ao seu estado.
4. **modais**
   - "Modal é o tipo de transporte: rodoviário, ferroviário, hidroviário, aéreo e dutoviário. No Brasil e no Paraná, a maior parte da safra vai de caminhão, pelo modal rodoviário, embora o trem e o rio sejam mais baratos para cargas grandes."
   - _tela:_ **classificação em caixas** com os cinco modais e um **contador** em barras mostrando o rodoviário bem maior.
5. **vale-do-ivai**
   - "O Vale do Ivaí, no centro-norte do Paraná, leva o nome do rio Ivaí. Os municípios das regiões do Paraná se unem em associações regionais, como a do Vale do Ivaí, para planejar saúde e infraestrutura juntos."
   - _tela:_ **mapa animado** com o rio Ivaí atravessando o estado e as cidades do vale se ligando num círculo de associação.

**Resumo:** "Curitiba é metrópole" · "A safra vai de caminhão" · "Vale do Ivaí, nome do rio Ivaí".

> Questões-alvo: 6c7d7e03-bd6a-5eac-8b81-f3048cf7da48, 939669ee-9ad7-5a7a-ab47-d683e0d967f7, e89aaac5-5eb8-5b6d-8968-19eb6914f5c3, 0034a389-d0fa-5a81-a72c-b4c71a0443fc, 0b553db7-3afb-56da-96da-baa4c1457328, 548f4421-ec8d-5b96-b12b-d032db94391c
> Fonte: IBGE, REGIC 2018 (Regiões de Influência das Cidades); Portos do Paraná (portosdoparana.pr.gov.br); CNT (modais de transporte). ⚖️ Classe exata de cada cidade no REGIC 2018.

---

## VA-2563 · Pontos que mais caem: Meio ambiente 2 (clima extremo e mineração)
`pontos-meio-ambiente-2` · Meio ambiente · 6 questões · lote 0
<!-- fila n=364 -->

0. **abertura**
   - "Enchentes, ciclones, garimpo e petróleo: seis pontos de meio ambiente que viraram notícia."
   - _tela:_ **cartões** com os seis tópicos.
1. **mares-aquecidos**
   - "Mar mais quente evapora mais água e alimenta chuvas mais fortes. Em outubro de 2024, chuvas extremas causaram enchentes mortais na região de Valência, na Espanha, com o Mediterrâneo muito aquecido."
   - _tela:_ **fluxograma**: mar quente → mais evaporação → nuvens carregadas → enchente, com o mapa da Espanha e Valência destacada.
2. **ciclone-furacao-tufao**
   - "Ciclone, furacão e tufão são o mesmo fenômeno: uma tempestade giratória que nasce em mar quente. Muda só o nome pelo lugar. No Atlântico Norte, furacão; no Pacífico Noroeste, tufão; no Índico, ciclone, como o Mocha, que atingiu Mianmar e Bangladesh em 2023."
   - _tela:_ **mapa animado** do mundo com três redemoinhos, cada um com o nome regional.
3. **garimpo-mercurio**
   - "No garimpo de ouro, o mercúrio é usado para separar o metal. Ele vai para os rios, contamina os peixes e chega a quem come, como aconteceu na Terra Yanomami."
   - _tela:_ **fluxograma**: garimpo → mercúrio no rio → peixe → pessoa, com uma gota prateada percorrendo o caminho.
4. **mariana-brumadinho**
   - "Os dois maiores desastres de mineração do Brasil foram em Minas Gerais. Em Mariana, em 2015, rompeu a barragem da Samarco, empresa da Vale e da anglo-australiana BHP. Em Brumadinho, em 2019, rompeu uma barragem da Vale, com 272 mortos."
   - _tela:_ **linha do tempo** 2015 → 2019 com o mapa de Minas e duas barragens se rompendo; **tabela** desastre × empresa.
5. **margem-equatorial**
   - "A Margem Equatorial, nova área de petróleo no mar, fica em frente a estados da Amazônia Legal, como Amapá e Pará, perto da foz do rio Amazonas. Por isso o debate entre explorar petróleo e proteger a Amazônia."
   - _tela:_ **mapa animado** do litoral norte com a faixa no mar e os estados da Amazônia Legal acesos.
6. **cidades-do-sul**
   - "Para se localizar no Sul: em Santa Catarina, Joinville é a maior cidade, no norte do estado, perto da Serra Dona Francisca; Florianópolis é a capital; Chapecó, no oeste; Criciúma, no sul. No Rio Grande do Sul: Porto Alegre, Caxias do Sul, Passo Fundo e Erechim."
   - _tela:_ **mapa animado** de SC e RS com pinos nas cidades.

**Resumo:** "Furacão, tufão e ciclone: mesmo fenômeno" · "Garimpo usa mercúrio" · "Mariana 2015, Brumadinho 2019".

> Questões-alvo: 3547c50d-d4a7-5c1f-aa25-c93cc104f419, 3b6c5321-4b04-5c25-824a-50dbbd8d1718, 6f8092d7-4ba9-5cfe-bc50-9fdd34576966, bbc870ad-ac75-53c0-87ce-e87afae4619f, d1642c33-e22b-5f47-b3ea-f4bbbd7cb797, e20b5632-6d93-5bd6-995d-9552c911d801
> Fonte: INMET e INPE/CPTEC (ciclones tropicais); Agência Brasil (Brumadinho, 25/01/2019; Mariana, 05/11/2015; enchentes de Valência, 29/10/2024); ANP (Margem Equatorial); Ministério da Saúde (mercúrio e Yanomami).

---

## VA-2564 · Pontos que mais caem: Operações e problemas 1 (total, partes, tempo e saldo)
`pontos-operacoes-problemas-1` · Operações e problemas · 6 questões · lote 0
<!-- fila n=365 -->

0. **abertura**
   - "Seis problemas curtos com pegadinhas de leitura. Números inventados, só para ver o caminho."
   - _tela:_ **cartões** com os seis tópicos.
1. **contar-o-total**
   - "Uma parede usa 30 tijolos, e ainda serão feitas mais 5 iguais. Quantos tijolos no total? Cuidado: são 5 mais a primeira, 6 paredes. 6 vezes 30, 180."
   - _tela:_ seis paredes surgindo, a primeira com um destaque "não esqueça esta", e o **contador** 6 × 30 = 180.
2. **metade-e-partes**
   - "De 60 balas, metade é de morango. O resto é dividido igualmente em 3 sabores. Metade de 60 é 30. 30 dividido por 3, 10 de cada sabor."
   - _tela:_ **barra** de 60: metade vermelha; a outra metade se parte em três blocos de 10.
3. **triplo-e-metade**
   - "Em janeiro, 100 vendas. Fevereiro, o triplo: 300. Março, metade de fevereiro: 150. O total dos três meses é 100 mais 300 mais 150, 550."
   - "Leia sempre: 'metade de quê?' Aqui é de fevereiro, não de janeiro."
   - _tela:_ **contador** em barras mês a mês, com setas "× 3" e "÷ 2" entre elas; a seta de março aponta para fevereiro.
4. **meia-vida**
   - "Meia-vida é o tempo para a quantidade cair pela metade. Um remédio de 80 miligramas com meia-vida de 6 horas: depois de 6 horas, 40; de 12, 20; de 18, 10. Conte quantas metades cabem no tempo."
   - _tela:_ **linha do tempo** com marcas a cada 6 h e um frasco esvaziando pela metade em cada marca.
5. **passar-da-meia-noite**
   - "Saiu às 22h40 e chegou às 5h10 do dia seguinte. Quebre na meia-noite: até as 24h são 1h20. Depois, mais 5h10. Total: 6h30. Se parou 20 minutos, viajou 6h10 em movimento."
   - _tela:_ relógio dividido em dois arcos, antes e depois da meia-noite, somando 1h20 + 5h10; um bloco de 20 min sai no fim.
6. **saldo**
   - "Saldo: comece com o que tinha, some as entradas e tire as saídas. Tinha 50, recebeu 1.200, pagou 400 e 330. 50 mais 1.200 é 1.250. Menos 400, 850. Menos 330, 520."
   - _tela:_ **extrato** que se preenche linha a linha com verde para entrada e vermelho para saída, e o saldo final em destaque.

**Resumo:** "Conte a primeira também" · "Metade de quê?" · "Passou da meia-noite? Quebre em duas partes".

> Questões-alvo: 819d9216-5982-50a7-81d8-b85687b7613e, 86aefae2-5420-5578-8a31-476c9083d65e, 29909cd5-12d6-5fe7-abfc-e23b338e2d17, 31c55b40-cf83-51ff-a3f0-0ea79ec068a0, 33ca3579-1769-5720-aafa-e181d459339b, cea7ef39-d313-582b-a821-d93dcd4f6049
> Fonte: exemplos autorais, números conferidos (6 × 30 = 180; 30 ÷ 3 = 10; 100 + 300 + 150 = 550; 80 → 40 → 20 → 10; 1h20 + 5h10 = 6h30 e 6h30 − 20 min = 6h10; 50 + 1.200 − 400 − 330 = 520).

---

## VA-2565 · Pontos que mais caem: Operações e problemas 2 (datas, parcelas e metro quadrado)
`pontos-operacoes-problemas-2` · Operações e problemas · 6 questões · lote 0
<!-- fila n=366 -->

0. **abertura**
   - "Calendário, compras parceladas e preço por metro quadrado: seis contas com números de exemplo."
   - _tela:_ **cartões** com os seis tópicos.
1. **dia-do-ano**
   - "Qual é o 100º dia do ano? Some os meses: janeiro 31, fevereiro 28, dá 59; março 31, dá 90. Faltam 10 dias: 10 de abril. Em ano bissexto, fevereiro tem 29, e cai em 9 de abril. Nos dois casos, abril."
   - _tela:_ **calendário** com os meses enchendo uma barra até 90 e mais 10 dias acendendo em abril.
2. **ano-de-fundacao**
   - "Uma escola completa 40 anos em 2030. Foi fundada em 2030 menos 40, 1990."
   - _tela:_ **linha do tempo** com uma seta voltando 40 anos de 2030 a 1990.
3. **multiplicar-decimais**
   - "Seis prestações de 45 reais e 50 centavos: 45,50 vezes 6. 45 vezes 6 é 270, e 0,50 vezes 6 é 3. Total: 273 reais."
   - _tela:_ **contador** em duas partes, 270 + 3 = 273, com as moedas de 50 centavos somando 3 reais.
4. **somar-e-parcelar**
   - "Compras de 52,30, 47,90 e 19,80. Somando: 120 reais. Em 3 parcelas iguais sem juros: 40 cada."
   - _tela:_ **tabela** de compras com a soma no rodapé e a divisão em três parcelas.
5. **entrada-parcelas-chaves**
   - "Imóvel na planta: entrada de 20 mil, 24 parcelas de 1.500 e 50 mil na entrega das chaves. As parcelas somam 24 vezes 1.500, 36 mil. Total: 20 mais 36 mais 50, 106 mil reais."
   - _tela:_ **fluxograma** em três blocos (entrada, parcelas, chaves) somando no fim, com uma chave dourada no último bloco.
6. **preco-por-metro**
   - "Preço por metro quadrado é o valor dividido pela área. Um imóvel com cômodos de 12, 9 e 4 metros quadrados tem 25 no total. Se o aluguel é 750 reais, o metro quadrado sai a 30 reais."
   - _tela:_ planta baixa com os três cômodos somando 25 m² e o **contador** 750 ÷ 25 = 30.

**Resumo:** "Some os dias dos meses" · "Ano de fundação: ano atual menos a idade" · "Preço por m² = valor ÷ área".

> Questões-alvo: 8d252769-57bc-511c-97be-3d6a88c91a02, 03ed1817-b752-545c-b76f-606abff637c6, 15cf8d6a-aa23-53bd-95ec-c0fab040a8ce, 21b17236-9468-50e1-8c70-081b4ed8db51, fe83f144-0e59-521c-b2d1-7c92f1773031, 5af80f7b-1dda-524c-9767-9e1e14f0af74
> Fonte: exemplos autorais, números conferidos (31 + 28 + 31 = 90 e 100 − 90 = 10; 2030 − 40 = 1990; 45,50 × 6 = 273; 52,30 + 47,90 + 19,80 = 120 e 120 ÷ 3 = 40; 20.000 + 36.000 + 50.000 = 106.000; 750 ÷ 25 = 30).

---

## VA-2566 · Pontos que mais caem: Operações e problemas 3 (unidades, peso e grupos)
`pontos-operacoes-problemas-3` · Operações e problemas · 6 questões · lote 0
<!-- fila n=367 -->

0. **abertura**
   - "Conversão de unidades é onde mais se erra. Seis situações, com números de exemplo."
   - _tela:_ **cartões** com os seis tópicos e uma balança.
1. **converter-idades**
   - "Para comparar idades em unidades diferentes, passe tudo para anos. Um ano tem 2 semestres, 4 trimestres, 6 bimestres e 12 meses. 96 trimestres: 96 dividido por 4, 24 anos. 54 semestres: 54 dividido por 2, 27 anos."
   - _tela:_ **tabela** unidade × quantas cabem em um ano; depois as duas idades convertidas lado a lado.
2. **kg-em-gramas**
   - "Um quilo tem mil gramas. Para comprar 6 quilos em pacotes de 250 gramas: 6 mil dividido por 250, 24 pacotes."
   - _tela:_ **contador** 6 kg → 6.000 g → ÷ 250 = 24, com pacotes empilhando.
3. **somar-gramas-e-quilos**
   - "Antes de somar, deixe tudo na mesma unidade. 1,2 quilo, 750 gramas e 550 gramas: 1,2 mais 0,75 mais 0,55, 2,5 quilos. A 8 reais o quilo, 20 reais."
   - _tela:_ **balança** recebendo três sacolas, cada etiqueta virando quilo antes de somar.
4. **custo-por-ciclo**
   - "A máquina lava até 10 quilos por ciclo, a 12 reais. Para 25 quilos, são 3 ciclos, porque 2 ciclos levam só 20. Custo: 3 vezes 12, 36 reais."
   - _tela:_ três máquinas: duas cheias e uma com 5 kg, com o aviso "sobrou roupa? mais um ciclo".
5. **bruto-e-tara**
   - "Peso bruto é tudo junto; tara é o peso do recipiente; peso líquido é só a carga. Um caminhão carregado pesa 20 toneladas, e a tara é 5 mil quilos, ou 5 toneladas. A carga é 15. Se descarregar um terço da carga, sobram 10 de carga, e a balança marca 10 mais 5, 15 toneladas."
   - _tela:_ **fluxograma**: bruto 20 t − tara 5 t = líquido 15 t → descarrega 1/3 → 10 t + 5 t = 15 t.
6. **montar-grupos**
   - "24 pessoas em grupos de 5 e de 4, com um só grupo de 4. Tire esse grupo: sobram 20. 20 dividido por 5, 4 grupos de 5."
   - _tela:_ **pessoas em grade**: 4 bonecos se separam num grupo e os outros 20 se organizam em 4 filas de 5.

**Resumo:** "Mesma unidade antes de somar" · "Bruto = carga + tara" · "Sobrou um pouco? Mais um ciclo".

> Questões-alvo: 87b89c2b-32c6-52db-867a-8fc0edb2a7ad, 060843f7-0922-5613-8992-7ffd9b04a239, 17a5750d-1044-5fc2-85c3-c00469122aee, eb23bb1d-0b67-597e-8229-1cb7ddc39431, 3f2c549b-7a97-5594-a630-c4078f9dd535, e963a955-1e69-5199-814e-d961cc26da0d
> Fonte: exemplos autorais, números conferidos (96 ÷ 4 = 24; 54 ÷ 2 = 27; 6.000 ÷ 250 = 24; 1,2 + 0,75 + 0,55 = 2,5 e 2,5 × 8 = 20; 25 kg → 3 ciclos × 12 = 36; 20 − 5 = 15, 15 × 2/3 = 10, 10 + 5 = 15; 24 − 4 = 20 e 20 ÷ 5 = 4).

---

## VA-2567 · Pontos que mais caem: Operações e problemas 4 (tempo, filas e médias)
`pontos-operacoes-problemas-4` · Operações e problemas · 6 questões · lote 0
<!-- fila n=368 -->

0. **abertura**
   - "Problemas com tempo, filas e capacidade. Seis jeitos de montar a conta, com números de exemplo."
   - _tela:_ **cartões** com os seis tópicos e um relógio.
1. **em-etapas**
   - "Faça em partes. Uma escola tem 8 salas com 15 famílias cada, mais um ginásio para 40. Salas: 8 vezes 15, 120. Mais 40: 160 famílias."
   - _tela:_ **fluxograma**: 8 × 15 = 120 → + 40 → 160, com salas e o ginásio enchendo.
2. **sobra-em-segundos**
   - "2 mil cópias a 30 por minuto: 2.000 dividido por 30 dá 66 e sobra 20 cópias. 66 minutos são 1 hora e 6 minutos. As 20 cópias que sobram levam 20 de 30 de um minuto, dois terços: 40 segundos. Total: 1h06min40s."
   - _tela:_ **contador** dividindo 2.000 por 30, com o resto 20 virando um relógio de 40 segundos.
3. **varios-guiches**
   - "Com vários guichês, divida as pessoas entre eles. 120 pessoas, 4 guichês, 6 minutos por atendimento: cada guichê atende 30. 30 vezes 6, 180 minutos, 3 horas."
   - _tela:_ quatro filas de 30 bonecos andando em paralelo e um relógio marcando 3 h.
4. **atendimentos-por-periodo**
   - "Quantos atendimentos cabem num período? 3 bombas, 20 minutos por carro, 10 horas abertas. Cada bomba faz 3 carros por hora, 30 em 10 horas. Três bombas: 90 carros."
   - _tela:_ **tabela** bomba × carros por hora × horas, com o total no rodapé.
5. **media-por-dia**
   - "Média por dia é o total do ano dividido por 365. 73 mil casos por ano: 73.000 dividido por 365, 200 por dia."
   - _tela:_ **calendário** anual se condensando num único dia com "200".
6. **dobro**
   - "Compra normal de 300 quilos a 4 reais: 1.200. Se precisar do dobro, são 600 quilos: 2.400 reais. Dobrar a quantidade dobra o valor, se o preço por quilo não muda."
   - _tela:_ dois sacos virando quatro e o valor saltando de 1.200 para 2.400.

**Resumo:** "Divida a fila entre os guichês" · "Resto da divisão vira segundos" · "Média diária: ano ÷ 365".

> Questões-alvo: 069c2c84-01fb-5e8a-af6d-39fd8d6a9c88, 09d5b24c-00c4-5fd0-a576-aef150bb69a2, 147f0805-fca6-5285-b8ee-315b20bd68d1, 1d8dc122-91f0-5595-8d11-c90fb585fc96, 7509e665-e7df-57dc-9c37-ee55940b95d3, f33ec4fb-e6d7-57db-bc9b-279a0af93e83
> Fonte: exemplos autorais, números conferidos (8 × 15 + 40 = 160; 2.000 = 66 × 30 + 20, 20/30 min = 40 s; 120 ÷ 4 × 6 = 180 min; 3 × 10 × 3 = 90; 73.000 ÷ 365 = 200; 600 × 4 = 2.400).

---

## VA-2568 · Pontos que mais caem: Política e economia 5 (Banco Master, tribunais e mandatos)
`pontos-politica-economia-5` · Política e economia · 6 questões · lote 0
<!-- fila n=369 -->

0. **abertura**
   - "Um escândalo bancário, quem garante o seu dinheiro, os tribunais superiores e a cassação de mandatos: seis pontos."
   - _tela:_ **cartões** com os seis tópicos.
1. **banco-master**
   - "Entre 2025 e 2026, o caso do Banco Master, do banqueiro Daniel Vorcaro, mobilizou a Polícia Federal e o Congresso. O Banco Central decretou a liquidação do banco em novembro de 2025."
   - _tela:_ **linha do tempo** 2025 → 2026 com um prédio de banco ganhando o carimbo "liquidação".
2. **fgc**
   - "Quando um banco é liquidado, o Fundo Garantidor de Créditos, o FGC, devolve aos clientes até 250 mil reais por pessoa em cada instituição, em aplicações como poupança e CDB."
   - _tela:_ **cartão** com um guarda-chuva sobre moedas e o limite "R$ 250 mil por CPF, por instituição".
3. **tribunais-superiores**
   - "Cada tribunal superior tem sua área. STF: guarda a Constituição. STJ: leis federais comuns. TSE: eleições. TST: trabalho. STM: crimes militares."
   - _tela:_ **tabela comparativa** tribunal × área, com um ícone em cada linha (constituição, livro, urna, capacete, martelo militar).
4. **lava-jato-dallagnol**
   - "Deltan Dallagnol ficou conhecido como procurador da República na Operação Lava Jato. Foi eleito deputado federal pelo Paraná em 2022, mas em 2023 o TSE anulou o registro da candidatura, e ele perdeu o mandato."
   - _tela:_ **linha do tempo**: Lava Jato → eleição 2022 → decisão do TSE em 2023.
5. **deputados-parana**
   - "O Paraná elege 30 deputados federais. Em 2022, entre os eleitos estavam nomes como Gleisi Hoffmann e Beto Preto. ⚖️ O número de deputados de cada estado depende da população."
   - _tela:_ **contador** "30 cadeiras" sobre o mapa do Paraná, com cadeiras se enchendo.
6. **conselho-de-etica**
   - "O Conselho de Ética da Câmara analisa quebra de decoro e pode recomendar a cassação, que depois vai a voto no plenário. Em abril de 2025, o deputado Glauber Braga fez greve de fome depois de um parecer pela cassação dele. ⚖️"
   - _tela:_ **fluxograma**: representação → Conselho de Ética → parecer → plenário decide.

**Resumo:** "FGC: até R$ 250 mil" · "TSE cuida de eleições" · "Cassação passa pelo Conselho de Ética e pelo plenário".

> Questões-alvo: 4ff47cb9-bbef-5d5d-8281-20a91a0eb860, 0118cb02-494c-5d86-bcd4-049612f4017d, 6cd1229b-df6e-510f-9e49-df8d9bbe4b99, 7bc7b615-4c18-5671-a2aa-dfc23ec2d097, a75178aa-eabb-56f8-a356-fb39445243a4, e8c655fa-4159-5778-8d45-639722dfc99d
> Fonte: Banco Central (liquidação do Banco Master, novembro de 2025); FGC (fgc.org.br, limite de garantia); Constituição Federal, arts. 92, 102, 105, 111, 118 e 122; TSE (caso Dallagnol, 16/05/2023); Câmara dos Deputados (Conselho de Ética). ⚖️ Lista de eleitos do PR em 2022 e o desfecho do caso Glauber Braga.

---

## VA-2569 · Pontos que mais caem: Política e economia 7 (Congresso, partidos e mineração)
`pontos-politica-economia-7` · Política e economia · 6 questões · lote 0
<!-- fila n=370 -->

0. **abertura**
   - "Quem preside o Congresso, os partidos e seus símbolos, e o que o Brasil tem de sobra no subsolo: seis pontos."
   - _tela:_ **cartões** com os seis tópicos sobre a cúpula do Congresso.
1. **presidencias**
   - "Desde fevereiro de 2025, Hugo Motta, do Republicanos da Paraíba, preside a Câmara dos Deputados, e Davi Alcolumbre, do União Brasil do Amapá, preside o Senado. Antes, eram Arthur Lira e Rodrigo Pacheco."
   - _tela:_ **tabela comparativa** Casa × antes × desde 2025, com os estados no mapa.
2. **conferir-item-a-item**
   - "Em questão de verdadeiro ou falso sobre a trajetória de um político, confira cada detalhe: estado, partido, cargo e ano. Um detalhe errado já torna o item falso."
   - _tela:_ **fluxograma** de checagem: estado ✓ → partido ✓ → cargo ✗ → item falso.
3. **simbolos-de-campanha**
   - "Jânio Quadros fez campanha com uma vassoura, para 'varrer a corrupção', e foi eleito presidente em 1960. Renunciou em 1961, com menos de sete meses de governo. O tucano é o símbolo do PSDB."
   - _tela:_ **cartão** com uma vassoura e a **linha do tempo** 1960 (eleição) → 1961 (renúncia).
4. **partidos-e-bancadas**
   - "Depois da redemocratização, muitas eleições presidenciais foram PT contra PSDB. Na última década, o cenário mudou, e o PL, Partido Liberal, elegeu a maior bancada da Câmara em 2022."
   - _tela:_ **contador** em barras das maiores bancadas de 2022, com o PL na frente.
5. **mineracao**
   - "O Brasil tem as maiores reservas de nióbio do mundo, metal usado em ligas de aço, e é um dos maiores produtores de minério de ferro. Minas Gerais e Pará concentram a mineração."
   - _tela:_ **mapa animado** com Minas e Pará acesos e ícones de minério; um **cartão** "nióbio: maior reserva do mundo".
6. **escandalos-corporativos**
   - "Escândalo corporativo costuma envolver fraude contábil: a empresa mostra resultados melhores do que os reais. No Brasil, o caso Americanas, de 2023, é o exemplo mais recente. Governança e auditoria servem para evitar isso."
   - _tela:_ **fluxograma**: balanço maquiado → descoberta → queda das ações → recuperação judicial, com uma lupa de auditoria.

**Resumo:** "Motta na Câmara, Alcolumbre no Senado" · "Jânio: a vassoura" · "Nióbio: maior reserva do mundo".

> Questões-alvo: 075b29ea-6bb0-5e0d-a47d-f8bd8b841859, 7603ed41-dce7-57d2-aef5-546e3781a24d, 8d78c976-d414-51d5-911a-94e6ba6e8500, bd48b56d-bf93-5e00-9178-a3aff1a085a4, d0d46e8d-5d35-5975-961e-68aed519fc5d, dc52bac5-65da-5ec8-9fe2-c4d5f4c9ef73
> Fonte: Câmara dos Deputados e Senado Federal (eleições das Mesas, 01/02/2025); TSE (bancadas eleitas em 2022); Agência Nacional de Mineração (gov.br/anm, Anuário Mineral); Biblioteca da Presidência (Jânio Quadros).

---

## VA-2570 · Pontos que mais caem: Política e economia 9 (comércio, eleições e petróleo)
`pontos-politica-economia-9` · Política e economia · 6 questões · lote 0
<!-- fila n=371 -->

0. **abertura**
   - "Imposto de compra internacional, sistema eleitoral, agronegócio e petróleo: seis pontos de 2025 e 2026."
   - _tela:_ **cartões** com os seis tópicos.
1. **taxa-das-blusinhas**
   - "A chamada 'taxa das blusinhas' é o imposto de importação de 20% sobre compras internacionais online de até 50 dólares, criado por lei em 2024 e cobrado desde agosto daquele ano. Antes, essas compras eram isentas no programa Remessa Conforme."
   - _tela:_ **linha do tempo** isenção → lei de 2024 → cobrança de 20%, com um pacote passando pela alfândega e o preço subindo.
2. **sistemas-eleitorais**
   - "No Brasil há dois sistemas. Majoritário: ganha quem tem mais votos; vale para presidente, governador, senador e prefeito. Proporcional: as cadeiras se dividem pelos votos de cada partido; vale para deputado e vereador."
   - "Em 2026, cada estado elege dois senadores."
   - _tela:_ **tabela comparativa** sistema × cargos, com uma urna em cada coluna. Fala 2: duas cadeiras do Senado acendendo sobre cada estado.
3. **agronegocio**
   - "O Brasil é o maior exportador mundial de soja, café, açúcar, suco de laranja e carne bovina e de frango. Em 2026, as exportações do agro bateram recorde no primeiro semestre. ⚖️"
   - _tela:_ **mapa animado** com navios saindo do Brasil e ícones de cada produto com o selo "nº 1".
4. **brasil-eua**
   - "Em 2025, os Estados Unidos de Donald Trump impuseram tarifas altas a produtos brasileiros, e as relações entre os dois governos ficaram tensas, com negociações ao longo de 2026. ⚖️"
   - _tela:_ **mapa animado** com uma linha entre Brasil e EUA ganhando uma barreira "tarifa".
5. **protecionismo**
   - "Protecionismo é proteger a produção nacional com tarifas e barreiras contra importados. A disputa entre Estados Unidos e China em 2025 afetou o comércio de grãos, e cooperativas do Paraná passaram a vender mais para a China. ⚖️"
   - _tela:_ **fluxograma**: tarifa EUA ↔ China → China compra menos dos EUA → compra mais do Brasil, com sacos de soja mudando de rota.
6. **petroleo**
   - "A maior parte do petróleo brasileiro vem do pré-sal, no mar, nas bacias de Santos e Campos, com destaque para o Rio de Janeiro, maior produtor. A nova fronteira é a Margem Equatorial, em frente ao Amapá e ao Pará."
   - _tela:_ **mapa animado** do litoral com o pré-sal no Sudeste e a Margem Equatorial no Norte, e plataformas em cada um.

**Resumo:** "Blusinhas: 20% até 50 dólares" · "Deputado é proporcional; senador é majoritário" · "Pré-sal: Rio de Janeiro".

> Questões-alvo: 434fd9d1-63b2-5eb2-9319-8f28ea3a71b3, 636250e0-188a-5f95-8b1d-6ee71bd6e83c, c3b1654e-e979-5f17-a98f-725418ee8e0d, 6e836635-5359-5669-9373-a7b6f5ed1c07, 88f7306c-0d6d-58ce-9b53-dc5ac08f6809, 4a7f7850-d2bc-5ba6-a5bf-85bf83da33e1
> Fonte: Lei 14.902/2024 (planalto.gov.br); Código Eleitoral e Constituição Federal, arts. 45 e 46; TSE (eleições de 04/10/2026); MAPA (gov.br/agricultura, balança do agro); ANP (produção por estado). ⚖️ Situação das tarifas EUA–Brasil e o recorde do agro de 2026.

---

## VA-2571 · Pontos que mais caem: Porcentagem 2 (prazo, valorização e variação)
`pontos-porcentagem-2` · Porcentagem · 6 questões · lote 0
<!-- fila n=372 -->

0. **abertura**
   - "Cinco armadilhas de porcentagem, com números de exemplo. A pergunta-chave é sempre: por cento de quê?"
   - _tela:_ **cartão** "% de quê?" e cinco etiquetas.
1. **prazo-restante**
   - "Um prazo de 600 dias, e já passaram 40%. Quanto falta? 100 menos 40, 60%. 60% de 600 é 360 dias."
   - _tela:_ **barra** de 600 dias com 40% pintado e os 60% restantes acendendo com "360".
2. **valorizacao-sobre-o-pago**
   - "Comprou por 160 mil, hoje vale 200 mil. A valorização se calcula sobre o que foi pago: ganhou 40 mil, e 40 dividido por 160 dá 0,25. 25%."
   - "Se você dividir por 200, dá 20%, e está errado: a base é o valor de partida."
   - _tela:_ **fluxograma**: 200 − 160 = 40 → 40 ÷ 160 = 25%. Fala 2: a divisão por 200 aparece riscada.
3. **variacao-percentual**
   - "Variação percentual é a diferença dividida pelo valor inicial. De 2.500 para 2.200: caiu 300. 300 dividido por 2.500, 0,12. Queda de 12%."
   - _tela:_ **contador** descendo de 2.500 a 2.200 e a fórmula (final − inicial) ÷ inicial.
4. **porcentagem-e-divisao**
   - "Um prêmio de 500 mil: o ganhador fica com 40% e divide o resto entre 4 pessoas. O resto é 60%, 300 mil. Dividido por 4, 75 mil para cada."
   - _tela:_ **pizza** de 500 mil com 40% de um lado e 60% partido em quatro fatias de 75 mil.
5. **juntar-dois-grupos**
   - "Dois grupos de tamanhos diferentes não se juntam pela média das porcentagens. 400 homens, metade sim: 200. 600 mulheres, 70% sim: 420. Total: 620 de 1.000, 62%. A média de 50 e 70 daria 60%, e está errada."
   - _tela:_ **tabela** grupo × total × porcentagem × quantidade; a soma 620/1.000 = 62% acende, e o "60%" aparece riscado ao lado.

**Resumo:** "Valorização: divide pelo que pagou" · "Variação = diferença ÷ inicial" · "Grupos diferentes: some as quantidades".

> Questões-alvo: a9c5c938-ff90-50a5-9885-5325d18f319c, ad50dc23-3d89-5b88-b136-4ea03c74e566, d80a0138-a4d7-5a0e-ae11-f6d151ab4bc4, 3dbcd3cb-6381-5125-860f-160c70f91dd8, 4abe90d1-57c0-501a-86e1-68fcafc4b431, 9460cbbd-ef0b-510f-b3a0-67d85afe21c1
> Fonte: exemplos autorais, números conferidos (0,6 × 600 = 360; 40 ÷ 160 = 0,25; 300 ÷ 2.500 = 0,12; 0,6 × 500.000 ÷ 4 = 75.000; 200 + 420 = 620 de 1.000 = 62%).

---

## VA-2572 · Pontos que mais caem: escola municipal, feriados religiosos e folclore
`pontos-realidade-municipal-10` · Realidade municipal · 6 questões · lote 0
<!-- fila n=373 -->

0. **abertura**
   - "Três assuntos que toda cidade tem: a escola do município, os feriados religiosos e os grupos de tradição."
   - _tela:_ **cartões** com uma escola, um calendário e uma roupa típica.
1. **rede-municipal**
   - "Cada nível de governo cuida de uma parte da educação. O município cuida da educação infantil, a creche e a pré-escola, e prioriza o ensino fundamental. O estado cuida do ensino médio. Por isso, escola municipal é, em geral, de crianças pequenas e do fundamental."
   - _tela:_ **tabela comparativa** município × estado × União, com as etapas de ensino em cada coluna.
2. **feriados-religiosos**
   - "Além dos feriados nacionais, como 12 de outubro, dia de Nossa Senhora Aparecida, e o Natal, cada município pode ter até quatro feriados religiosos por lei municipal, contando a Sexta-feira Santa. Em geral, um deles é o dia do padroeiro ou da padroeira da cidade."
   - _tela:_ **calendário** com os feriados nacionais em verde e quatro espaços em branco marcados "feriados do seu município", um deles com o ícone de padroeiro.
3. **padroeiros**
   - "Algumas devoções aparecem muito no Paraná: Nossa Senhora do Rocio é a padroeira do estado, com santuário em Paranaguá. Imaculada Conceição, Sagrado Coração de Jesus, São Sebastião e Santo Antônio são padroeiros de muitas cidades."
   - _tela:_ **mapa animado** do Paraná com o santuário em Paranaguá e ícones de devoção espalhados.
4. **grupos-folcloricos**
   - "Os grupos folclóricos mantêm a tradição dos imigrantes. No Centro-Sul, grupos de dança ucraniana e polonesa, com nomes na língua de origem. No oeste e no sudoeste, os CTGs, Centros de Tradições Gaúchas. E no litoral, o fandango caiçara, com tamancos."
   - _tela:_ **mapa animado** do Paraná com três figurinos: ucraniano no Centro-Sul, gaúcho no oeste, caiçara no litoral.

**Resumo:** "Município: creche, pré-escola e fundamental" · "Até 4 feriados religiosos municipais" · "Folclore segue a imigração da região".

> Questões-alvo (conceito): 66bbc204-95ff-5fa8-bb6f-7d34a66be1a5, 0ffb3672-4564-5e6b-9d64-7f339652f0be, 9f470778-7e0c-51ca-8b51-e049bf3e230c. Os nomes próprios de cada cidade estão em [Fora de vídeo](#fora-de-vídeo).
> Fonte: Constituição Federal, art. 211, § 2º; LDB (Lei 9.394/1996), art. 11, V; Lei 9.093/1995, art. 2º (feriados religiosos); Lei estadual sobre a padroeira do Paraná ⚖️; IPHAN (fandango caiçara, Registro do Patrimônio Imaterial).

---
