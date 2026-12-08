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
