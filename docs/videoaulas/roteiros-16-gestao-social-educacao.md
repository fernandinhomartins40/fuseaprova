# Roteiros · Gestão pública, Social e Educação (fábrica, VA-2101 em diante)

Itens 301+ da [fila-videos.json](../plano-conteudo/fila-videos.json) das áreas "Gestão pública", "Social" e "Educação" que estavam `sem-roteiro`: temas novos, pacotes "pontos que mais caem" e lacunas do edital, na ordem de `n`. Formato: ver [PLANO.md](PLANO.md#formato-do-roteiro) e [roteiros-11-gestao-publica.md](roteiros-11-gestao-publica.md).

- **Lote 0** no cabeçalho quer dizer "a definir na produção". Troque pelo lote real ao montar `roteiros/cenas/lote-NN.json`.
- A linha `<!-- fila n=… -->` logo abaixo do slug liga o roteiro ao item da fila.
- Cada `_tela:_` começa pelo **recurso visual** da lista da [FABRICA-VIDEOS.md](../plano-conteudo/FABRICA-VIDEOS.md#visual-igual-na-qualidade-diferente-no-jeito). Acentos: azul na gestão pública (documentos, carimbos, fluxos), rosa no social (pessoas e rede de proteção), roxo na educação (lousa, caderno, criança).
- **Pacote** ("Pontos que mais caem"): abertura curta, um bloco de 15 a 30 s por tópico (cena com o nome do tópico) e o resumo no fim; até 150 s.
- **Lacuna do edital**: conteúdo do Anexo II sem questão no app ([03-lacunas-edital-por-cargo.md](../plano-conteudo/03-lacunas-edital-por-cargo.md)); não há questão-alvo.
- **Questões-alvo** são ids reais da produção (`questoes.id`), lidos só com SELECT em 08/12/2026, ou ids `autoral:` de `dados/autorais/`. O roteiro ensina o conceito e não entrega o gabarito delas.
- ⚖️ marca a norma a conferir de novo antes de gravar.
- Os vídeos servem a qualquer concurso e não citam município, salvo os itens marcados `"concurso": "palmital-2026"`.

---

## VA-2101 · Pontos que mais caem: isenção, anistia e crimes tributários
`pontos-direito-tributario-5` · Direito tributário · 13 questões · lote 0
<!-- fila n=423 -->

1. **abertura**
   - "Seis pontos de direito tributário que voltam sempre na prova. Vamos direto a eles."
   - _tela:_ **classificação em caixas**: seis caixas azuis fechadas com os títulos dos tópicos; cada uma acende quando o bloco começa.
2. **vinculacao**
   - "Regra da Constituição: a receita de impostos não pode ser amarrada a um órgão ou a uma despesa. É o artigo cento e sessenta e sete, inciso quatro."
   - "As exceções estão na própria Constituição: repartição com outros entes, saúde, ensino, administração tributária, garantia de empréstimos e, para os municípios, garantia e pagamento de débitos com a União."
   - _tela:_ **cartão de lei** com o art. 167, IV. Fala 2: cadeado sobre a palavra "impostos" e seis chaves saindo dele, uma por exceção; o que não está na lista fica de fora com um X cinza.
3. **limitacoes**
   - "Limitações ao poder de tributar são os freios da Constituição. Não confiscar vale para todos os tributos, não só impostos."
   - "Já a imunidade de templos, partidos, sindicatos, entidades de educação e assistência só alcança impostos, e só o patrimônio, a renda e os serviços ligados às finalidades essenciais."
   - _tela:_ **tabela comparativa** que se monta: "vale para todo tributo" × "só para impostos". Fala 2: um escudo com "finalidade essencial" cobre só uma parte do prédio da entidade.
4. **crimes**
   - "A Lei oito mil cento e trinta e sete, de noventa, separa dois grupos. Crimes do artigo primeiro, como fraudar a fiscalização ou falsificar nota, têm reclusão de dois a cinco anos e multa."
   - "Os do artigo segundo, como deixar de recolher tributo descontado de alguém, têm detenção de seis meses a dois anos. E o funcionário público que extravia livro fiscal ou pede vantagem responde pelo artigo terceiro."
   - _tela:_ **classificação em caixas**: três caixas (art. 1º, art. 2º, art. 3º · servidor) e uma régua de pena embaixo de cada uma, que cresce até o máximo. ⚖️
5. **isencao**
   - "Isenção é exclusão do crédito: o fato acontece, mas a lei dispensa o pagamento. Ela sempre depende de lei, mesmo quando aparece num contrato."
   - "Pode ser geral ou só para quem pede, pode valer para uma região e pode ter prazo. Mas, salvo previsão expressa, não alcança taxas, contribuição de melhoria nem tributos criados depois."
   - _tela:_ **fluxograma**: fato gerador → obrigação → crédito, e uma barreira "exclusão" antes do pagamento. Fala 2: três etiquetas cinza (taxas, melhoria, tributo novo) batem na barreira e voltam.
6. **anistia**
   - "Anistia também exclui o crédito, mas perdoa a multa da infração, não o tributo. E só vale para infrações anteriores à lei que a concede."
   - "Não alcança crime, dolo, fraude, simulação nem, em regra, conluio. E o despacho que concede isenção ou anistia a pedido não gera direito adquirido."
   - _tela:_ **linha do tempo**: a lei da anistia é um marco; as infrações antes dele ganham borracha, as depois ficam. Fala 2: carimbo vermelho "dolo, fraude, simulação = fora".
7. **certidoes**
   - "Certidão negativa é expedida a pedido do interessado. Se há débito não vencido, em execução com penhora ou com exigibilidade suspensa, sai a certidão positiva com efeito de negativa."
   - "Quem expede certidão errada de propósito, com dolo ou fraude, responde pessoalmente pelo crédito."
   - _tela:_ três **cartões** lado a lado: negativa (verde), positiva (vermelho) e positiva com efeito de negativa (amarelo). Fala 2: carimbo "responsabilidade pessoal" sobre a mão do servidor.

**Resumo:** "Imposto não se vincula, salvo as exceções da CF" · "Isenção e anistia excluem o crédito" · "Positiva com efeito de negativa: débito suspenso ou não vencido".

> Questões-alvo: 95750917-2d77-59a0-b96f-d78fd649eb1a, 164f80f4-28f2-5e5d-a5ea-775e26f81e7e, e0b83e0e-4453-551d-a1f2-3fc18bf16f97, 8b3d1d28-7677-57a3-852e-54d1d1af5eec, b15a71c5-eaf8-5101-b65b-79b7b58e99ac, ce1d1d75-b0f0-519a-8b51-fffcd78033b4, e92724ae-4dfa-5f44-a27f-886dd6de75de, 6e074675-1859-5a56-bf18-9cfb70f91fa4, 22b42326-db92-59e5-ba95-63d961d4c8b2, 880c4999-80e2-5fee-95a6-f8c93173ac17, 68731dd5-9a75-556b-93c2-a730e5c9e8e1, a7215921-6aeb-5c51-b259-1fb1ef5f0c6f, fae6d8a2-eafc-5753-b696-07abd46fae6c
> Fonte: CF/1988, arts. 150, IV e VI, §4º, e 167, IV e §4º (planalto.gov.br/ccivil_03/constituicao/constituicao.htm); CTN, arts. 175 a 182 e 205 a 208 (planalto.gov.br/ccivil_03/leis/l5172compilado.htm); Lei 8.137/1990, arts. 1º a 3º e 12 (planalto.gov.br/ccivil_03/leis/l8137.htm). ⚖️ Conferir penas da Lei 8.137 e o art. 167 depois da EC 132/2023.

---

## VA-2102 · ECA Digital: a lei que protege crianças na internet
`eca-digital-lei-15-211-2025` · ECA Digital (Lei 15.211/2025) · 10 questões · lote 0
<!-- fila n=426 -->

1. **o-que-e**
   - "Em setembro de dois mil e vinte e cinco saiu a Lei quinze mil duzentos e onze, o Estatuto Digital da Criança e do Adolescente. O apelido é ECA Digital."
   - "Ela vale para todo app, rede social, jogo ou loja de aplicativos feito para crianças, ou que elas provavelmente vão usar. Não importa onde a empresa esteja."
   - _tela:_ **linha do tempo**: ECA de 1990 → LGPD 2018 → ECA Digital 17/09/2025 → vigência em 17/03/2026. Fala 2: um globo com ícones de apps e o selo "vale para qualquer empresa". ⚖️
2. **junto-com-eca**
   - "O ECA Digital não substitui o ECA de mil novecentos e noventa. Usa os mesmos conceitos: criança até doze anos incompletos, adolescente de doze a dezoito."
   - _tela:_ **tabela comparativa**: duas colunas, ECA 1990 e ECA Digital, ligadas por um sinal de "+" no meio, e a régua de idades 0–12–18 embaixo.
3. **por-padrao**
   - "Desde a criação do produto, a configuração tem que vir no modo mais protetor de privacidade. Diminuir a proteção só por escolha informada."
   - "Para conteúdo proibido para menores, a verificação de idade tem que ser confiável e a cada acesso. Só clicar em 'tenho dezoito anos' não vale."
   - _tela:_ **cartões**: um botão de configuração que já nasce no "máximo" com cadeado. Fala 2: a caixinha "tenho 18 anos" é riscada e no lugar entra um ícone de verificação.
4. **redes-e-jogos**
   - "Nas redes sociais, a conta de quem tem até dezesseis anos fica ligada à conta de um responsável."
   - "Nos jogos, as caixas de recompensa, as famosas loot boxes, são proibidas. E é proibido usar perfilamento ou análise de emoção para mirar propaganda em criança."
   - _tela:_ **classificação em caixas**: "obrigatório" (conta vinculada até 16) e "proibido" (loot box, perfilamento, análise emocional). Os ícones caem um a um.
5. **retirada-e-sancoes**
   - "Conteúdo que viola direitos da criança sai do ar sem ordem judicial, quando a vítima, a família, o Ministério Público ou entidade de defesa avisam. Denúncia anônima não serve para isso."
   - "Advertência e multa quem aplica é a autoridade administrativa. Suspender ou proibir a atividade, só o Judiciário."
   - _tela:_ **fluxograma**: aviso → plataforma → retirada. Fala 2: **pirâmide e níveis** das sanções, com as duas de baixo no prédio da autoridade e as duas de cima no martelo do juiz.

**Resumo:** "ECA Digital soma, não substitui o ECA" · "Proteção máxima por padrão" · "Loot box e publicidade por perfil: proibidas".

> Questões-alvo: autoral:educacao/edu-eca-digital#1 a #10 (rascunho).
> Fonte: Lei 15.211/2025, arts. 1º, 2º, 4º, 7º, 9º, 20 a 24, 29 e 35 (planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15211.htm); ECA, art. 2º. ⚖️ Conferir a vigência (17/03/2026) e eventual regulamento novo da ANPD.

---

## VA-2103 · Pontos que mais caem: currículo, gestão democrática e as diferenças
`pontos-fundamentos-educacao-1` · Fundamentos da educação · 11 questões · lote 0
<!-- fila n=428 -->

1. **abertura**
   - "Seis ideias de fundamentos da educação que a banca adora. Quase sempre, a certa é a mais democrática e a que olha o aluno inteiro."
   - _tela:_ **cartão** de lousa roxa com os seis títulos escritos a giz, um por linha.
2. **niveis-curriculo**
   - "Gimeno Sacristán mostra que o currículo tem níveis. O prescrito é o oficial, que vem de fora: diretrizes, programas, planos de estudo."
   - "Depois vem o apresentado aos professores, como o livro didático, o moldado pelo professor, o currículo em ação na sala e o avaliado."
   - _tela:_ **pirâmide e níveis** invertida, do prescrito no topo largo até o avaliado embaixo. Fala 2: cada degrau ganha um ícone (documento, livro, professor, sala, prova).
3. **o-que-e-curriculo**
   - "Currículo não é só lista de conteúdos. É a organização do conhecimento, construída socialmente pela comunidade escolar."
   - "E a escola tem cultura própria: saberes e jeitos de agir que nascem lá dentro e deixam marca."
   - _tela:_ **tabela comparativa**: "visão estreita" (só conteúdo) riscada × "visão ampla" (conhecimento, valores, práticas, cultura escolar).
4. **gestao-democratica**
   - "Gestão democrática é decidir junto. Descentraliza o poder e chama professores, funcionários, famílias e alunos para participar."
   - "Ela aparece no conselho escolar e na construção coletiva do projeto político-pedagógico."
   - _tela:_ **fluxograma** em roda: diretor no centro perde o destaque e setas ligam professores, pais, alunos e funcionários ao conselho escolar.
5. **diferencas**
   - "As diferenças de gênero, etnia, cultura e condição de cada aluno precisam ser vistas e respeitadas pela escola. Fingir que não existem não é neutralidade, é omissão."
   - _tela:_ **classificação em caixas**: quatro caixas coloridas (gênero, etnia, cultura, condição pessoal) sob o guarda-chuva "respeito".
6. **cuidar-educar**
   - "Cuidar e educar não se separam. A escola cuida enquanto educa, e educa enquanto cuida. A educação é formação integral, ligada à família, à cultura e à sociedade."
   - _tela:_ **cartão**: duas mãos se encaixando, uma com "cuidar" e outra com "educar", formando um coração.
7. **adorno**
   - "Para Adorno, a primeira tarefa da educação é impedir que Auschwitz se repita. Educar é emancipar: formar gente que pensa e resiste, não gente que só se adapta."
   - _tela:_ **tabela comparativa**: "adaptação" em cinza × "emancipação e pensamento crítico" em roxo, com o nome de Adorno no topo.

**Resumo:** "Currículo tem níveis; o prescrito é o oficial" · "Gestão democrática é decidir junto" · "Cuidar e educar andam juntos".

> Questões-alvo: 75ad554a-b10a-5192-8236-27ffc57e0422, ccc12bcc-665f-5ed8-9b55-8bfbfbaa13b4, d7c77cae-4496-5711-a233-c89f10e64eb3, 9facd74f-324e-5cba-956d-a959d6a3f98f, 1ac3a44c-0527-5f60-93e5-62888870534c, 613d9c02-8e8f-5c3b-a571-9b6bbf7e7235, 3cddc405-76a9-5c12-b4da-7b987c8cbf77, bca1c421-f504-5985-b048-0148e3e1c12a, 34ab5d96-ed3a-55c9-b2dc-6093df5d8082, 9b9533f8-0ef7-5471-be15-696cf103053b, 1f2b25dc-c653-5a84-b12f-5c611b82a27f
> Fonte: Gimeno Sacristán, O currículo: uma reflexão sobre a prática; Adorno, Educação e emancipação; LDB, arts. 3º, VIII, e 14 (planalto.gov.br/ccivil_03/leis/l9394.htm); DCN Gerais da Educação Básica, art. 6º.

---

## VA-2104 · Diretrizes Curriculares Nacionais da Educação Básica
`diretrizes-curriculares-nacionais-educacao-basica-2013` · DCN da Educação Básica (2013) · 10 questões · lote 0
<!-- fila n=432 -->

1. **o-que-sao**
   - "As Diretrizes Curriculares Nacionais Gerais da Educação Básica estão na Resolução quatro, de dois mil e dez, do Conselho Nacional de Educação. Em dois mil e treze, o MEC juntou tudo num livro só."
   - "Elas dizem como a escola organiza currículo, avaliação e gestão, da creche ao ensino médio."
   - _tela:_ **linha do tempo**: Res. CNE/CEB 4/2010 → publicação do MEC 2013 → BNCC 2017–2018, que se apoia nelas. ⚖️
2. **cuidar-curriculo**
   - "Primeira ideia: educar e cuidar são inseparáveis, e o centro é o aluno."
   - "Segunda: a base nacional comum e a parte diversificada não são dois blocos. Elas se planejam juntas, e a parte diversificada traz o regional e o local."
   - _tela:_ **cartões** de quebra-cabeça: a peça "base comum" se encaixa na peça "parte diversificada" e forma um bloco só, com um mapa regional pintado na segunda.
3. **transversal**
   - "Transversalidade e interdisciplinaridade não são a mesma coisa, mas se completam. A transversal é o jeito didático de trabalhar temas. A interdisciplinar é o jeito de olhar o conhecimento juntando áreas."
   - _tela:_ **tabela comparativa**: "transversalidade · didática" × "interdisciplinaridade · conhecimento", com um sinal de encaixe no meio.
4. **etapas-modalidades**
   - "O fundamental tem nove anos: cinco iniciais e quatro finais, com matrícula a partir dos seis anos."
   - "A educação especial é modalidade transversal, presente em todas as etapas, dentro da escola comum. E a educação do campo pode ajustar o calendário ao ciclo agrícola e usar a pedagogia da alternância."
   - _tela:_ **pirâmide e níveis**: infantil, fundamental (5 + 4) e médio empilhados. Fala 2: uma faixa vertical "educação especial" atravessa todos os degraus, e um trator entra com um calendário ao lado.
5. **avaliacao**
   - "A avaliação tem três dimensões: da aprendizagem, institucional interna e externa, e de redes."
   - "Na educação infantil, é acompanhamento e registro, sem reprovar nem para entrar no fundamental. E progressão continuada não é promoção automática."
   - _tela:_ **classificação em caixas**: três caixas da avaliação. Fala 2: um caderno de registros com o selo "sem promoção" e um carimbo "progressão ≠ automática".

**Resumo:** "Educar e cuidar são inseparáveis" · "Base comum e parte diversificada, um bloco só" · "Infantil: registrar, não reprovar".

> Questões-alvo: autoral:educacao/edu-dcn-2013#1 a #10 (rascunho).
> Fonte: Resolução CNE/CEB 4/2010, arts. 6º, 13 a 15, 21, 23, 29, 35, 36, 42, 46, 47 e 51 (portal.mec.gov.br, Diretrizes Curriculares Nacionais da Educação Básica, MEC 2013). ⚖️ Conferir se o CNE atualizou a resolução depois do Novo Ensino Médio (Lei 14.945/2024).

---

## VA-2105 · Pontos que mais caem: tendências, Ausubel, Vygotsky e formação docente
`pontos-fundamentos-educacao-6` · Fundamentos da educação · 10 questões · lote 0
<!-- fila n=433 -->

1. **abertura**
   - "Seis nomes e ideias que a prova de fundamentos cobra sem dó. Um bloco para cada."
   - _tela:_ **linha do tempo** vertical em lousa roxa com Locke, tradicional, tecnicista, Vygotsky e Ausubel como marcos ainda apagados.
2. **tecnicista**
   - "A pedagogia tecnicista chegou ao Brasil com os avanços tecnológicos dos anos sessenta e se firmou no regime militar. A meta era formar mão de obra eficiente."
   - "Nela o centro não é o aluno nem o professor: é a técnica, o plano, a instrução programada."
   - _tela:_ **linha do tempo** com o marco "anos 1960 · tecnologia e indústria" acendendo. Fala 2: uma engrenagem toma o centro da sala, com professor e aluno nas bordas.
3. **concepcoes**
   - "Reconhecer a tendência pela pista: se o aluno só recebe e o professor é dono do saber, sem ouvir a turma, é a pedagogia tradicional."
   - "Se o centro é o interesse do aluno e o aprender fazendo, é a Escola Nova."
   - _tela:_ **tabela comparativa** que se monta: tradicional × Escola Nova × tecnicista, com quem está no centro em cada coluna.
4. **ausubel**
   - "Para Ausubel, a aprendizagem é significativa quando o conteúdo novo se ancora, de modo não arbitrário, no que o aluno já sabe. Esse conhecimento prévio que serve de âncora ele chama de subsunçor."
   - "O oposto é a aprendizagem mecânica: decorar sem ligar a nada."
   - _tela:_ **fluxograma**: uma peça nova encaixando num gancho "conhecimento prévio". Fala 2: a peça solta cai, com a etiqueta "mecânica".
5. **vygotsky**
   - "Vygotsky separa o desenvolvimento real, o que a criança faz sozinha, do potencial, o que faz com ajuda. A distância entre os dois é a zona de desenvolvimento proximal."
   - "Por isso, a aprendizagem bem organizada puxa o desenvolvimento para frente. Não precisa esperar a maturação."
   - _tela:_ **pirâmide e níveis**: dois degraus, "real" e "potencial", e a faixa do meio piscando como ZDP. Fala 2: uma mão adulta puxa a criança para o degrau de cima.
6. **formacao**
   - "Formação inicial é a da graduação, que prepara para entrar na profissão. A continuada vem depois e não acaba nunca."
   - "O professor é visto como intelectual reflexivo: pensa a própria prática, junta teoria, pesquisa e ação, e trabalha em coletivo."
   - _tela:_ **linha do tempo** da carreira: graduação → ingresso → formação continuada em ciclos. Fala 2: um balão de pensamento sobre o professor com teoria, pesquisa e prática.
7. **locke**
   - "John Locke é pai do liberalismo clássico. Os princípios: indivíduo em primeiro lugar, direito à propriedade e Estado com poder limitado."
   - _tela:_ **classificação em caixas**: três caixas (indivíduo, propriedade, Estado menor) sob o retrato estilizado de Locke.

**Resumo:** "Tradicional: aluno só recebe" · "Ausubel: o novo se ancora no que já sei" · "ZDP: entre o real e o potencial".

> Questões-alvo: 838f4902-601c-51d7-8c0e-545976cfe7c9, 8acbaaec-5851-5a60-a846-c07be7f5c43d, 82989208-fc91-5c2c-869f-47f783118d38, b081d852-8192-5f0a-94f7-cde33e700e9d, c13c8fd5-8708-5c4e-b4bc-e28a9980d10d, dd8b2e02-d7fb-5836-af62-294c5d1890e3, b0cb3c63-9a7d-5fd7-8d0c-49216fcb4153, 5f5ea89a-5d7c-54e8-881b-3251722aa94f, 38067aa5-4d5d-5f99-95af-fbc1c5f26e37, 57551a5a-d304-5d0b-8ebf-3ea6bf10ec73
> Fonte: Fusari e Ferraz, Metodologia do ensino de arte (1992); Libâneo, Democratização da escola pública; Ausubel, Psicologia educacional; Vygotsky, A formação social da mente; Nóvoa e Schön sobre o professor reflexivo; Locke, Segundo tratado sobre o governo. Conteúdo doutrinário, sem norma legal.

---

## VA-2106 · Pontos que mais caem: auditoria, improbidade e excelência no serviço público
`pontos-auditoria-1` · Auditoria · 10 questões · lote 0
<!-- fila n=437 -->

1. **abertura**
   - "Cinco pontos que caem em auditoria e controle. O de opinião do auditor despenca na prova, então guarde a tabela."
   - _tela:_ **cartão**: uma lupa azul sobre um balanço, com cinco abas numeradas na borda.
2. **indisponibilidade**
   - "Na ação de improbidade, o juiz pode tornar os bens do réu indisponíveis para garantir a devolução ao erário. O pedido pode vir antes da ação ou no meio dela."
   - "Pode ser decidido sem ouvir o réu, quando ouvir antes estragaria a medida. Mas fica protegido até quarenta salários mínimos em poupança ou conta, e o bem de família, em regra."
   - _tela:_ **cartão de lei** com o art. 16 da Lei 8.429. Fala 2: um cadeado fecha a casa e o cofre, e duas exceções (40 SM, bem de família) saem com um escudo verde. ⚖️
3. **excelencia**
   - "Excelência no serviço público é buscar o melhor serviço possível, com melhoria contínua. Não são as leis ou as técnicas que fazem a excelência, são os valores da gestão."
   - "E os servidores são peça central nisso. Quem diz que o servidor importa pouco está errado."
   - _tela:_ **pirâmide e níveis**: base "valores", meio "pessoas", topo "resultado ao cidadão". Fala 2: o servidor no meio da pirâmide ganha destaque.
4. **auditoria-interna**
   - "A auditoria interna avalia processos, controles e riscos para ajudar a gestão. Dois termos que a banca troca: erro é falha sem intenção. Fraude é ato intencional."
   - "Entre os procedimentos está a investigação e confirmação: pedir informações a quem conhece as operações, dentro ou fora do órgão. As provas colhidas se chamam evidências."
   - _tela:_ **tabela comparativa**: "erro · sem querer" (borracha) × "fraude · de propósito" (máscara). Fala 2: **fluxograma** pergunta → resposta → confirmação, com uma pasta "evidências" no fim.
5. **opiniao**
   - "Quando o auditor modifica a opinião? Distorção relevante, mas localizada: opinião com ressalva."
   - "Distorção relevante e espalhada por tudo: opinião adversa. Sem provas suficientes e com efeito que pode ser generalizado: abstenção de opinião."
   - _tela:_ **tabela comparativa** 2×2 que se monta: linhas "tem evidência" e "não tem evidência"; colunas "relevante" e "relevante e generalizada". As quatro células ganham os nomes ao longo das falas.
6. **probabilidade**
   - "E um ponto de matemática que veio na mesma prova: probabilidade é casos favoráveis divididos por casos possíveis."
   - "Se você tira dez peças de um lote de cinquenta e só uma é defeituosa, a chance de levar a defeituosa é dez em cinquenta: vinte por cento."
   - _tela:_ **contador e percentuais**: uma fração gigante "favoráveis ÷ possíveis"; na fala 2 os números entram e o contador gira até 20%.

**Resumo:** "Ressalva: relevante, mas não generalizada" · "Adversa: relevante e generalizada" · "Erro é sem querer, fraude é de propósito".

> Questões-alvo: 86319b5e-1770-556c-bd25-b4a0834220b9, cfd2e82c-7ef8-5314-8cca-8f46e3c234aa, a90d6a6f-de39-533d-b7d4-e28a582928f6, 07334489-d07a-5d9b-b4d4-e70678ab351e, f020216f-f153-5a60-a221-087a9c24fa52, c8347cee-2127-503e-94bb-22b9f129c75a, 7d50b65d-b306-557f-912c-5a3c705b7ddc, 835151b9-e1be-5a24-85d7-e1030cd27b08, a9ddbede-d07b-5cb6-974b-ad2cfb4c9467, 0e7af36f-626e-5972-9d5e-5889971c2f2c
> Fonte: Lei 8.429/1992 com a Lei 14.230/2021, art. 16 (planalto.gov.br/ccivil_03/leis/l8429.htm); NBC TA 705 (CFC), opinião modificada; IN SFC 1/2001 (conceitos de erro, fraude e procedimentos de auditoria interna); Programa GesPública (Decreto 5.378/2005, revogado em 2017; o conceito de excelência segue na doutrina). ⚖️ Conferir o art. 16, §§ 13 e 14.

---

## VA-2107 · Pontos que mais caem: proteção integral, liberdade e escola no ECA
`pontos-estatuto-crianca-adolescente-eca-1` · Estatuto da Criança e do Adolescente · 9 questões · lote 0
<!-- fila n=438 -->

1. **abertura**
   - "Cinco pontos do ECA que a prova de professor cobra, inclusive em inglês e espanhol. O conteúdo é o mesmo."
   - _tela:_ **cartão** com a capa do ECA e três bandeirinhas (português, inglês, espanhol) piscando.
2. **protecao-integral**
   - "O ECA trocou a doutrina da situação irregular pela proteção integral. Antes, a lei só olhava a criança em problema. Agora toda criança é sujeito de direitos."
   - "E a responsabilidade é de todos: família, sociedade e Estado, juntos. A escola faz parte disso e deve identificar riscos e acionar a rede."
   - _tela:_ **linha do tempo**: Código de Menores (situação irregular) → CF 1988 art. 227 → ECA 1990 (proteção integral). Fala 2: **fluxograma** em triângulo família–sociedade–Estado com a criança no centro e a escola ligada à rede.
3. **eca-digital**
   - "A proteção vale também na internet. O ECA Digital, de dois mil e vinte e cinco, amplia a prevenção da violência on-line."
   - "Proteger no digital junta prevenção, educação e responsabilização, com família, escola, sociedade e Estado. A escola ensina cidadania digital."
   - _tela:_ **classificação em caixas**: três caixas (prevenir, educar, responsabilizar) sobre um celular, com os quatro atores em volta.
4. **liberdade**
   - "O artigo dezesseis lista o direito à liberdade: ir, vir e estar em lugares públicos, com as restrições da lei; opinião e expressão; crença e culto; brincar, praticar esportes e se divertir."
   - "Também participar da vida familiar, comunitária e política, e buscar refúgio, auxílio e orientação."
   - _tela:_ **cartão de lei** do art. 16 com os sete incisos entrando como ícones (pegadas, balão de fala, templo, bola, casa, urna, mão estendida).
5. **educacao**
   - "No artigo cinquenta e quatro, o dever do Estado começa pelo ensino fundamental obrigatório e gratuito, inclusive para quem não estudou na idade certa."
   - _tela:_ **cartão de lei** do art. 54, I, com a expressão "inclusive para os que não tiveram acesso na idade própria" grifada em roxo.
6. **faltas**
   - "Faltas sem justificativa que se repetem e evasão escolar: a escola primeiro esgota os próprios recursos. Se não resolver, o diretor comunica ao Conselho Tutelar."
   - _tela:_ **fluxograma**: faltas → escola tenta (contato com a família, busca ativa) → Conselho Tutelar. Um caderno de chamada com faltas em vermelho abre a cena.

**Resumo:** "Proteção integral: toda criança é sujeito de direitos" · "Família, sociedade e Estado, juntos" · "Faltas repetidas: Conselho Tutelar".

> Questões-alvo: 1eff5dda-fe35-5e0c-b84b-0af389c9d14f, 2fa8a72f-c35f-5d63-a401-caae6f80b358, 3e3addf9-a808-541c-a019-53c771ffaa0f, 7091b2f5-5aa1-5d9c-9784-2b8fe0c9d967, 892e4f2f-a815-5e27-ac9b-228f022c58fa, 31d9e43c-304f-53a9-aefc-9e53e25b57cf, 3d6a6d87-01ba-5066-8436-66dd12afd368, f252a1ba-1a00-5828-967a-f4d08279b292, 7edccf1e-36a4-5d8c-b249-f0814a69e1b4
> Fonte: CF/1988, art. 227; ECA (Lei 8.069/1990), arts. 1º, 4º, 16, 54 e 56 (planalto.gov.br/ccivil_03/leis/l8069.htm); Lei 15.211/2025 (ECA Digital). ⚖️ Conferir a redação atual do art. 56 (Lei 13.803/2019).

---

## VA-2108 · Pontos que mais caem: contratos na nova lei de licitações
`pontos-licitacoes-lei-14-133-1` · Licitações (Lei 14.133/2021) · 9 questões · lote 0
<!-- fila n=443 -->

1. **abertura**
   - "Seis pontos da Lei catorze mil cento e trinta e três, quase todos sobre o contrato depois da licitação. Números na ponta da língua."
   - _tela:_ **contador e percentuais**: os números 5%, 10%, 25%, 50%, 2 meses e 10 anos flutuam e vão se encaixando em pastas azuis.
2. **edital-garantia**
   - "O processo de licitação ganha vida pública com o edital. É ele que abre a disputa e traz as regras."
   - "A garantia do contrato pode ser exigida no edital: em regra até cinco por cento do valor inicial, e até dez por cento quando o objeto for complexo. Quem escolhe a forma da garantia é o contratado: caução, seguro-garantia ou fiança bancária."
   - _tela:_ **cartão de lei**: a capa de um edital com o carimbo "abertura". Fala 2: dois **contadores** sobem até 5% e 10%, e três cartões (dinheiro, seguro, fiança) aparecem nas mãos do contratado. ⚖️
3. **acrescimos**
   - "A Administração pode aumentar ou diminuir o contrato sozinha até vinte e cinco por cento do valor inicial atualizado."
   - "Na reforma de edifício ou de equipamento, o acréscimo vai até cinquenta por cento. A conta é sempre sobre o valor inicial atualizado, não sobre o original."
   - _tela:_ **contador e percentuais**: uma barra de contrato cresce e encolhe até a marca de 25%. Fala 2: um prédio em reforma estica a barra até 50%, e a etiqueta "valor inicial atualizado" pisca na base.
4. **duracao**
   - "Serviço e fornecimento contínuos podem ter contrato de até cinco anos, com prorrogações até chegar a dez."
   - "Se faltar dinheiro no orçamento, a Administração pode encerrar o contrato contínuo sem pagar multa. E contrato por prazo indeterminado só existe num caso: quando ela é usuária de serviço público em monopólio, como água e luz."
   - _tela:_ **linha do tempo** de 0 a 10 anos com o bloco "até 5" e as extensões em tracejado. Fala 2: uma tomada e uma torneira com o selo "prazo indeterminado".
5. **equilibrio**
   - "O equilíbrio econômico-financeiro protege o preço. Reajuste usa índice, inclusive setorial. Repactuação é para contrato com mão de obra exclusiva e segue a variação real dos custos, com intervalo mínimo de um ano."
   - "Reajuste e repactuação podem ser registrados por simples apostila, sem termo aditivo."
   - _tela:_ **tabela comparativa**: reajuste (índice) × repactuação (planilha de custos, mão de obra). Fala 2: um post-it "apostila" cola no contrato no lugar de um aditivo grosso.
6. **modos-disputa**
   - "Os modos de disputa são dois. No aberto, os licitantes dão lances públicos e sucessivos. No fechado, as propostas ficam em sigilo até a hora marcada. Os dois podem ser combinados."
   - _tela:_ **classificação em caixas**: "aberto" com lances subindo num placar; "fechado" com envelopes lacrados.
7. **atraso**
   - "E se a Administração atrasar o pagamento? Atraso acima de dois meses, contado da nota fiscal, dá ao contratado o direito de pedir a extinção do contrato."
   - _tela:_ **linha do tempo** de pagamento: nota fiscal → mês 1 → mês 2 → alerta vermelho "pode extinguir".

**Resumo:** "Garantia até 5%, ou 10% no complexo" · "Acréscimo de 25%, reforma 50%" · "Contínuo: 5 anos, até 10".

> Questões-alvo: 4711af54-a102-5885-a8b5-8aadc65ef6e6, 66efcdc7-3497-5b8f-b26b-4750f82e50e1, f6330879-d679-5717-ab30-ad12c2a965b1, e6cf00bc-9bec-5597-aeaf-3d00d2f4698d, b11ae10f-4a46-5e47-a6a7-79fa890fb278, ba7c7d2d-ec76-5b7f-bb3b-8d71dedb1882, febbc318-2033-56f6-9785-a7b094b239e5, 239f162c-1431-555d-b90c-fe47c7336e87, eadecb10-4cca-500a-b385-48dbb96bdefa
> Fonte: Lei 14.133/2021, arts. 25, 56, 96 a 98, 105 a 109, 124, 125, 134 a 136 e 137, §2º, IV (planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm). ⚖️ Conferir percentuais da garantia (art. 98) e o art. 137.

---

## VA-2109 · O que mudou na obrigatoriedade escolar
`mudou-obrigatoriedade-escolar` · LDB (Lei 9.394/1996) · 8 questões · lote 0
<!-- fila n=444 -->

1. **antes-depois**
   - "Até dois mil e nove, só o ensino fundamental era obrigatório. A Emenda Constitucional cinquenta e nove mudou isso, e a Lei doze mil setecentos e noventa e seis, de dois mil e treze, levou a mudança para dentro da LDB."
   - "A LDB é a Lei de Diretrizes e Bases da Educação Nacional, a nove mil trezentos e noventa e quatro, de noventa e seis. A doze mil setecentos e noventa e seis não é lei nova solta: ela altera a LDB."
   - _tela:_ **linha do tempo**: LDB 1996 → EC 59/2009 → Lei 12.796/2013. Fala 2: a Lei 12.796 vira um adesivo que cola dentro do livro da LDB.
2. **quatro-a-dezessete**
   - "Hoje a educação básica é obrigatória e gratuita dos quatro aos dezessete anos. Ela se organiza em pré-escola, ensino fundamental e ensino médio."
   - "E os pais ou responsáveis têm o dever de matricular a criança na educação básica a partir dos quatro anos."
   - _tela:_ **pirâmide e níveis** deitada como régua de idades: 4–5 pré-escola, 6–14 fundamental, 15–17 médio, tudo pintado de roxo. Fala 2: uma mochila com o número 4 entra no portão da escola.
3. **infantil**
   - "Atenção à pegadinha: creche, de zero a três, é direito da criança e dever do Estado oferecer, mas não é matrícula obrigatória para a família. A educação infantil gratuita vai até os cinco anos."
   - _tela:_ **tabela comparativa**: "creche 0–3 · direito, não obrigatória" × "pré-escola 4–5 · obrigatória". O número 10 aparece riscado sobre a educação infantil.
4. **especial**
   - "A mesma lei garante atendimento educacional especializado gratuito para alunos com deficiência, transtornos globais do desenvolvimento e altas habilidades, em todos os níveis, de preferência na rede regular."
   - _tela:_ **classificação em caixas**: três caixas de público e uma faixa transversal "todos os níveis · preferencialmente na rede regular".
5. **relampago**
   - "Pergunta-relâmpago: um menino de dezesseis anos largou a escola. A matrícula dele ainda é obrigatória? Sim. A obrigatoriedade vai até os dezessete."
   - _tela:_ **pergunta-relâmpago** com a régua de idades e o contador de três segundos.

**Resumo:** "Obrigatória dos 4 aos 17" · "Pré-escola, fundamental e médio" · "Lei 12.796 altera a LDB".

> Questões-alvo: 68e374f6-dd45-51dc-b1ad-df254bdce8eb, f20dce89-0075-586e-ab45-279d68de6804, dbc5c956-015f-52b3-8b35-6301640864e5, 9873b06f-1798-5fa9-9e1d-e86241156855, a9017f1f-4425-52ad-9d9e-d08204406fda, 390631dc-89e5-5d8d-8f5c-a660a0439814, 70dbdc9c-8c97-58c5-94b3-d2fa5291f1df, 24607658-b4dd-561a-b514-5b7bf51b9e4d
> Fonte: CF/1988, art. 208, I e IV (EC 59/2009); LDB, arts. 4º, I a III, e 6º, com a Lei 12.796/2013 (planalto.gov.br/ccivil_03/leis/l9394.htm).

---

## VA-2110 · Pontos que mais caem: educação inclusiva
`pontos-educacao-especial-inclusiva-1` · Educação especial inclusiva · 8 questões · lote 0
<!-- fila n=445 -->

1. **abertura**
   - "Seis ideias de educação inclusiva. Dica geral: a alternativa que separa, exige laudo ou empurra a responsabilidade para outro costuma estar errada."
   - _tela:_ **cartão**: uma porta de escola larga, aberta, com seis crianças diferentes entrando; o título "inclusão" aparece no batente.
2. **o-que-e**
   - "Educação inclusiva é garantir que todos tenham acesso, participem e aprendam, com o apoio que precisarem. Não depende de laudo e não é favor: é direito."
   - "É parte de um movimento social maior, que mexe na escola e fora dela."
   - _tela:_ **classificação em caixas**: três caixas encadeadas, acesso → participação → aprendizagem. Fala 2: a escola fica pequena dentro de um mapa da comunidade.
3. **integracao-inclusao**
   - "Integração e inclusão não são a mesma coisa. Na integração, o aluno é que tem que se adaptar à escola. Na inclusão, a escola muda para receber todos."
   - _tela:_ **tabela comparativa** que se monta: integração (seta do aluno para a escola) × inclusão (seta da escola para o aluno).
4. **escola-inclusiva**
   - "A escola inclusiva reorganiza três coisas: práticas pedagógicas, políticas da instituição e cultura escolar. Turma homogênea e segregação são o contrário disso."
   - "E a família participa em parceria, acompanhando e decidindo junto."
   - _tela:_ **pirâmide e níveis** com cultura na base, políticas no meio e práticas no topo. Fala 2: um aperto de mãos escola–família.
5. **formacao**
   - "Formação do professor para incluir não termina na graduação. A continuada deve levar à reflexão crítica sobre a prática, e não só a saber diagnósticos clínicos."
   - _tela:_ **linha do tempo** da formação com ciclos de estudo; um estetoscópio aparece e sai de cena, e no lugar entra um caderno de planejamento.
6. **bncc**
   - "A BNCC reafirma a equidade: reconhecer que os alunos aprendem de jeitos diferentes e planejar práticas para a diversidade da turma."
   - _tela:_ **cartão de lei** com o trecho da BNCC sobre equidade, e a balança com pesos diferentes que se equilibram.
7. **flexibilizacao**
   - "Flexibilizar o currículo é reorganizar objetivos, métodos e formas de avaliar para que todos cheguem ao conhecimento. Não é cortar conteúdo nem criar um currículo à parte."
   - _tela:_ **fluxograma**: currículo comum → ajustes (objetivo, método, avaliação) → todos aprendem. Uma tesoura cortando o livro aparece riscada.

**Resumo:** "Inclusão: a escola se adapta" · "Integração: o aluno se adapta" · "Flexibilizar não é cortar conteúdo".

> Questões-alvo: 83f6be20-09b5-5281-a7ad-b803d1746db8, 15512f41-1764-5d7b-ba43-0b0e1710e251, 7f17550f-6712-5c36-80e9-247e57587244, 8f8eeaed-cd51-591c-8e04-5f2af48139a6, 432a27fc-3a78-5c9f-ad53-613cf7028d46, 1119170d-41b7-5b0e-a9cb-4023b5ae0fce, 05a6fbca-0dfb-520a-bef7-a78405d2829a, afe7c8a3-8812-5d38-959c-0790d0022110
> Fonte: LDB, arts. 58 e 59 (planalto.gov.br/ccivil_03/leis/l9394.htm); Lei 13.146/2015 (LBI), arts. 27 e 28; Política Nacional de Educação Especial na Perspectiva da Educação Inclusiva (MEC, 2008); BNCC, Introdução (equidade). Mantoan, Inclusão escolar.

---

## VA-2111 · Pontos que mais caem: teóricos da dança e do corpo em cena
`pontos-ensino-arte-danca-1` · Ensino de arte e dança · 8 questões · lote 0
<!-- fila n=446 -->

1. **abertura**
   - "Cinco pontos de dança que caem na prova de arte. São nomes e ideias: associe cada um à sua marca."
   - _tela:_ **linha do tempo** horizontal roxa do século dezenove aos anos cinquenta, com os nomes ainda apagados.
2. **precursores**
   - "Antes da dança moderna, François Delsarte estudou as leis da expressão do corpo. Para ele, cada parte do corpo expressa algo, e o tronco é fonte de emoção."
   - "Rudolf Laban veio depois e organizou o estudo do movimento: os fatores peso, espaço, tempo e fluxo, a cinesfera com o icosaedro e um sistema de notação para escrever a dança."
   - _tela:_ **linha do tempo**: Delsarte acende primeiro, com um boneco cujo tronco brilha. Fala 2: Laban acende e um icosaedro gira em volta de um dançarino; os quatro fatores entram como ícones.
3. **corpo-cena**
   - "O corpo em cena não é o corpo do dia a dia. Eugenio Barba, da antropologia teatral, fala do corpo extracotidiano: um corpo trabalhado por técnica para ter presença no palco."
   - _tela:_ **tabela comparativa**: "corpo cotidiano" (pessoa andando na rua) × "corpo cênico" (o mesmo corpo com tensão e energia desenhadas em linhas).
4. **historia-corpo**
   - "Ao longo da história, a dança muda junto com o jeito de ver o corpo: do ritual coletivo ao balé de corte, depois à expressão pessoal da dança moderna e à pesquisa do corpo na contemporânea."
   - _tela:_ **linha do tempo** com quatro silhuetas: ritual, balé de corte, dança moderna, dança contemporânea.
5. **nova-danca**
   - "Por volta dos anos cinquenta surge a nova dança, que recusa os meios e os fins da dança moderna. Merce Cunningham usa movimentos do cotidiano e o acaso, e separa dança e música."
   - "Alwin Nikolais trata a dança como puro movimento, com luz e figurino. Maurice Béjart mistura o balé clássico com a dança moderna."
   - _tela:_ **classificação em caixas**: três caixas com os nomes e um símbolo cada (dado do acaso, refletor de luz, sapatilha encontrando pé descalço).
6. **autoria**
   - "Debate atual: quem é o autor de uma dança? A ideia do coreógrafo gênio individual, e da notação como registro de obra, também separou o que se chamava de arte do que era tratado como cultura popular."
   - "Por isso, chamar só um tipo de dança de contemporânea é uma escolha com história, não algo neutro."
   - _tela:_ **cartão**: uma partitura de notação com uma coroa sobre o nome do coreógrafo; na fala 2, a coroa cai e várias danças aparecem lado a lado.

**Resumo:** "Delsarte: leis da expressão" · "Laban: fatores do movimento e notação" · "Anos 50: Cunningham e o acaso".

> Questões-alvo: 055d63c2-0454-57b2-a8b0-377325596ad4, 2b88727d-6855-51c5-8e15-e640047ed0c9, a9f1c469-240e-5ffc-ab35-ed49f17a788e, 95c66ed9-0d7f-541a-9508-a709a830eba4, ec87d26f-09e7-5292-80f1-dd5b4a067e8a, 3c1abceb-e00b-5c76-9843-f0439e482ebd, 4ffe8b6e-082f-5104-b14a-3dfb274fa80c, a28635a9-5a03-50b1-a4b6-5df997891f2c
> Fonte: Laban, Domínio do movimento; Barba e Savarese, A arte secreta do ator; Garaudy, Dançar a vida (nova dança, Cunningham, Nikolais, Béjart); Järvinen, Revista Brasileira de Estudos em Dança (2025). Conteúdo doutrinário, sem norma legal.

---

## VA-2112 · Pontos que mais caem: teclado, mouse, vírus e boas práticas na rede
`pontos-nocoes-informatica-2` · Noções de informática · 8 questões · lote 0
<!-- fila n=453 -->

1. **abertura**
   - "Cinco pontos básicos de informática que derrubam muita gente pela pressa. Vamos com calma."
   - _tela:_ **cartão**: um teclado e um mouse azuis em vista de cima, com um escudo de antivírus ao lado.
2. **teclas**
   - "Enter quebra a linha e confirma. Backspace apaga à esquerda do cursor. Delete apaga à direita. Esc sai de uma tela ou menu."
   - "Caps Lock liga e desliga as maiúsculas. Shift ativa a maiúscula só enquanto está pressionada e dá acesso aos símbolos de cima. Tab avança o texto ou pula para o próximo campo."
   - _tela:_ **classificação em caixas** em cima do teclado: cada tecla acende quando é falada, com uma seta mostrando o efeito no texto ao lado. A banca costuma trocar Caps Lock, Shift e Tab: as três piscam juntas no fim.
3. **mouse**
   - "O mouse move o cursor. Um clique seleciona, o duplo clique abre, o botão direito mostra o menu de opções e a rodinha rola a tela."
   - _tela:_ **fluxograma** com o desenho do mouse e quatro setas para os resultados: selecionar, abrir, menu, rolar.
4. **virus**
   - "Para não pegar vírus: antivírus instalado e atualizado, cópia de segurança dos arquivos e nada de programa pirata."
   - _tela:_ **tabela comparativa**: verde "faça" (atualizar, backup, desconfiar de anexo) × vermelho "não faça" (pirata, anexo desconhecido).
5. **ferramentas**
   - "Cada ferramenta tem sua função. Antivírus detecta e remove programas maliciosos. Firewall controla o tráfego da rede. Backup guarda cópias. Gerenciador de senhas guarda senhas."
   - _tela:_ **classificação em caixas**: quatro caixas com ícone e função; a palavra "antivírus" ganha o destaque "detecta e remove".
6. **netiqueta**
   - "Na internet, a boa convivência vale igual. Antes de repassar um link, confira a origem, a fonte e se é verdade."
   - "Não espalhe boato, não interrompa os outros no chat e revise o que escreveu antes de enviar."
   - _tela:_ **fluxograma**: recebi link → conferi a fonte? → sim: posso compartilhar; não: pare. Fala 2: três etiquetas de má conduta caem numa lixeira.

**Resumo:** "Caps Lock fixa, Shift é momentâneo" · "Antivírus detecta e remove" · "Confira a fonte antes de repassar".

> Questões-alvo: 19ba7b4d-93aa-5e41-9bf0-e195e62cb400, f7f4ef62-829d-5845-83fc-9dcd2a65232c, b34f156e-bc7a-531a-98e1-6bf6c3cf1787, d18d618d-1b17-56f6-b56f-7d5d1d72cc45, 4f1b90a5-181c-5db4-8a78-c7892ad89eb8, aae57310-41d5-5e67-9b27-ec98c07749d3, 5d2fa2d9-197f-55fb-b0b6-bd587eb4ffc5, 39b18990-dc80-5480-b213-b7e64b897076
> Fonte: conteúdo conceitual de informática; Cartilha de Segurança para Internet (cartilha.cert.br). Sem norma legal.

---

## VA-2113 · Pontos que mais caem: relações humanas e conduta no trabalho
`pontos-relacoes-humanas-comunicacao-trabalho-1` · Relações humanas e comunicação no trabalho · 8 questões · lote 0
<!-- fila n=454 -->

1. **abertura**
   - "Seis situações de convivência no trabalho que a prova transforma em pergunta. O bom senso resolve, mas a banca gosta de pegadinha."
   - _tela:_ **cartão**: um corredor de repartição com seis portas numeradas; cada porta abre quando o bloco começa.
2. **atribuicoes**
   - "Todo cargo tem atribuições definidas. Pergunte sempre: essa tarefa é do cargo, ou é de outro profissional?"
   - "Num cemitério, por exemplo, o coveiro abre e fecha sepulturas, cuida das ferramentas e avisa a administração das irregularidades. Conferir a validade do atestado de óbito ou celebrar o culto não é tarefa dele."
   - _tela:_ **classificação em caixas**: "é do cargo" × "é de outro", com ícones (pá, ferramentas, aviso) caindo à esquerda e (carimbo de cartório, livro religioso) à direita.
3. **competencia-interpessoal**
   - "Competência interpessoal é saber se relacionar. As qualidades mais citadas: empatia, autoconhecimento, bom senso e boa comunicação."
   - "Ser inflexível é o contrário disso."
   - _tela:_ **pirâmide e níveis** com autoconhecimento na base, empatia e comunicação no meio e bom senso no topo. Fala 2: um bloco rígido "inflexibilidade" é empurrado para fora.
4. **convivencia**
   - "Conduta ideal: chamar o colega pelo nome, sem apelido; evitar gíria; cuidar do patrimônio público; e cooperar com a equipe sempre, não só quando você é o líder."
   - "Equipe funciona com confiança, respeito e retorno sincero, o feedback. Feedback não se evita: ele melhora o grupo."
   - _tela:_ **tabela comparativa** verde × vermelho. Fala 2: um círculo de pessoas com setas de feedback indo e voltando.
5. **risco**
   - "Se você vê um aluno tentando pular o muro da escola, ou outra situação de risco fora da sua função, não use força nem grite. Chame quem tem a autoridade: o diretor ou o professor."
   - _tela:_ **fluxograma**: situação de risco → não agir com força → acionar o responsável.
6. **emprego-anterior**
   - "Ao entrar no serviço público, fale do emprego anterior com discrição. Nada de criticar o antigo chefe ou revelar segredos de lá."
   - _tela:_ **cartão**: um cadeado sobre um balão de fala com a palavra "ex-emprego".
7. **conflitos**
   - "Conflito é normal: surge quando interesses ou expectativas se frustram. Bem administrado, pode até trazer mudança positiva. O caminho é diálogo, negociação e foco no problema, não na pessoa."
   - _tela:_ **linha do tempo** do conflito: frustração → tensão → diálogo → acordo, com a curva subindo e descendo.

**Resumo:** "Cada cargo, suas atribuições" · "Empatia e comunicação" · "Conflito se resolve com diálogo".

> Questões-alvo: b8211af3-5461-50e7-ae1b-a74dbc92b13b, 38c53e85-5aff-5e6a-bdb8-02eb17c62335, 89e28bdd-5f71-5ef9-80ea-1c540bf3bc5c, 49f40cc4-5d70-5ad8-b351-b5b6d08a00b5, 77f32e4a-140b-5194-acc5-b0764dc0d541, ed7371a2-4b5f-56c2-b5ee-69e4d1aa9051, 972a8310-f72e-528d-af7f-1d1b7900b3d7, 703f03f1-173a-506d-99eb-f1dc9cc1067f
> Fonte: Decreto 1.171/1994 (Código de Ética do servidor federal, como referência geral de conduta, planalto.gov.br/ccivil_03/decreto/d1171.htm); Chiavenato, Gestão de pessoas (conflito e equipe); Moscovici, Desenvolvimento interpessoal.

---

## VA-2114 · Como é o Referencial Curricular do Paraná
`estrutura-referencial-curricular-parana` · BNCC e Referencial Curricular do Paraná · 7 questões · lote 0
<!-- fila n=460 -->

1. **o-que-e**
   - "O Referencial Curricular do Paraná traz a BNCC para a realidade do estado. Foi instituído em dois mil e dezoito pelo Conselho Estadual de Educação, depois de consulta pública."
   - "Vale para todo o sistema estadual: rede estadual, redes municipais e escolas particulares. E cada rede revisa o próprio currículo a partir dele."
   - _tela:_ **mapa animado** do Paraná em roxo. Fala 1: um livro "BNCC" entra no mapa e vira o "Referencial". Fala 2: três ícones (escola estadual, municipal e particular) acendem dentro do mapa. ⚖️
2. **base-legal**
   - "Ele se alinha à Constituição, às Diretrizes Curriculares Nacionais, ao Plano Nacional de Educação e à BNCC. Não é cópia da BNCC: junta as aprendizagens essenciais com a história, a cultura e a economia do estado."
   - _tela:_ **pirâmide e níveis**: CF no topo, DCN e PNE, BNCC e, na base, o Referencial com um recorte do mapa do Paraná.
3. **estrutura**
   - "A estrutura tem três partes: um texto introdutório, a etapa da educação infantil e a etapa do ensino fundamental. O ensino médio tem documento próprio, de dois mil e vinte e um."
   - _tela:_ **classificação em caixas**: três caixas empilhadas (texto introdutório, educação infantil, ensino fundamental) e uma quarta, "ensino médio", ao lado, com a etiqueta "outro documento".
4. **principios**
   - "São nove princípios: educação como direito, prática ligada à realidade dos alunos, igualdade e equidade, formação integral, diversidade, educação inclusiva, transição entre etapas, novos tempos e espaços e avaliação formativa."
   - "Repare no que não está na lista: nada de avaliação classificatória como eixo, nem de currículo sem contexto."
   - _tela:_ **classificação em caixas**: nove cartões roxos entram em grade 3×3 conforme são falados. Fala 2: dois cartões cinza tentam entrar e são barrados.
5. **aluno-ativo**
   - "Na visão do Referencial, o aluno é sujeito ativo, e o currículo integra o saber da comunidade ao saber da escola. O professor planeja e media, não só transmite."
   - _tela:_ **fluxograma** circular: saber local ↔ saber escolar, com o aluno no centro e o professor como ponte.

**Resumo:** "A BNCC com a cara do Paraná" · "Introdução, infantil e fundamental" · "Nove princípios, avaliação formativa".

> Questões-alvo: 242f109e-cac5-5b7f-ab62-126daf961d4a, c7d33a1a-0f58-570c-b23c-388a771b4a1a, bc96b5ff-a8b9-5c70-bda5-d8e6e4de3a16, be4cd9de-679d-5cec-a859-547e17ed5f47, f431e3b4-e690-5f63-8e67-2c0022427f10, 613790f0-ac89-56a8-9abf-bf63b53f41a0, d09d8fbc-971f-5aad-b1ba-90499ca85063
> Fonte: Referencial Curricular do Paraná: princípios, direitos e orientações (SEED/CEE/Undime, 2018; Deliberação CEE/PR 03/2018), página oficial professor.escoladigital.pr.gov.br/referencial_curricular_parana; resumo em dados/autorais/educacao/resumos/referencial-curricular-parana.md. Fala do Paraná, sem citar município. ⚖️ Conferir se a SEED publicou versão revisada.

---

## VA-2115 · Pontos que mais caem: plano de ensino e práticas pedagógicas
`pontos-didatica-avaliacao-2` · Didática e avaliação · 7 questões · lote 0
<!-- fila n=461 -->

1. **abertura**
   - "Seis pontos de didática. Quase toda questão aqui pergunta a mesma coisa: o ensino tem intenção, plano e olha para o aluno?"
   - _tela:_ **cartão**: um plano de aula numa prancheta roxa, com seis linhas que vão ficando marcadas.
2. **materiais**
   - "Na matemática, materiais manipuláveis como o material dourado e o ábaco ajudam a criança que ainda pensa no concreto, como diz Piaget. Eles são apoio para chegar à ideia, não o fim da aula."
   - _tela:_ **fluxograma**: material na mão → ação → ideia abstrata. Cubinhos do material dourado se juntam e viram o número 10.
3. **aluno-individual**
   - "Cada criança está numa fase do desenvolvimento. Ensinar exige observar, entender o jeito de cada uma e ligar o conteúdo à vida dela."
   - _tela:_ **classificação em caixas**: três crianças em degraus diferentes, cada uma com um balão de pensamento próprio.
4. **caracteristicas**
   - "Prática de ensino é intencional, planejada, flexível ao contexto e se apoia em teoria. E educar é também um ato político."
   - "Prática que dispensa estudo e planejamento não é prática de ensino: é improviso."
   - _tela:_ **tabela comparativa**: quatro selos verdes (intencional, planejada, flexível, teórica) × um carimbo vermelho "improviso".
5. **plano**
   - "O plano de ensino tem quatro elementos que não podem faltar: objetivos, conteúdos, métodos com recursos e avaliação."
   - _tela:_ **pirâmide e níveis** com os quatro andares; cada um acende ao ser falado, e uma seta liga avaliação de volta aos objetivos.
6. **ensino-critico**
   - "Na linha de Paulo Freire, ensinar exige diálogo e partir da realidade do educando, estimulando a consciência crítica. Transmitir de mão única é o modelo que ele criticava."
   - _tela:_ **tabela comparativa**: educação bancária (seta de mão única) × educação dialógica (setas de ida e volta).
7. **gasparin**
   - "Gasparin transformou a Pedagogia Histórico-Crítica em didática com cinco passos: prática social inicial, problematização, instrumentalização, catarse e prática social final."
   - "Parte da prática, vai à teoria e volta à prática transformada."
   - _tela:_ **linha do tempo** em arco com os cinco passos; a instrumentalização brilha como o momento do conteúdo sistematizado.

**Resumo:** "Plano: objetivo, conteúdo, método, avaliação" · "Ensino crítico parte da realidade" · "Gasparin: cinco passos, da prática à prática".

> Questões-alvo: f7fbf8f2-7d35-5c93-b799-0a935993380b, 6e0d1eca-cbd5-52fc-a20d-d86910e18d55, 8d73d966-1170-5e44-b92e-252301bd3e12, 7a07724e-6b60-5d0d-8878-d83a4a72b59b, a010fe82-97f2-5c59-a56f-abc263ab2dd7, 8fc4d242-0dd9-5b26-8316-1a8396f25034, 89a3e067-328a-5473-8ec5-2d03889e0d0c
> Fonte: Libâneo, Didática; Gasparin, Uma didática para a Pedagogia Histórico-Crítica (2005); Freire, Pedagogia da autonomia; Piaget (estágio operatório concreto). Conteúdo doutrinário.

---

## VA-2116 · Pontos que mais caem: o brincar e o desenvolvimento na educação infantil
`pontos-educacao-infantil-1` · Educação infantil · 7 questões · lote 0
<!-- fila n=462 -->

1. **abertura**
   - "Seis pontos da educação infantil. Guarde a regra de ouro: na creche e na pré-escola, brincar é coisa séria."
   - _tela:_ **cartão**: blocos de montar coloridos formando a palavra "brincar", com fundo de lousa roxa.
2. **brincar-desenvolve**
   - "Brincando, a criança explora o mundo, resolve problemas, cria, convive e expressa sentimentos. A personalidade se forma a partir dessas vivências."
   - "Por isso a brincadeira faz parte da rotina todo dia. Ela não é tirada aos poucos, e interações e brincadeira são os eixos da BNCC para essa etapa."
   - _tela:_ **classificação em caixas**: cinco ícones (lupa, quebra-cabeça, lápis de cor, mãos dadas, coração) saindo de uma caixa de brinquedos. Fala 2: **cartão de lei** "BNCC · eixos: interações e brincadeira".
3. **papeis-sociais**
   - "No faz de conta, a criança brinca de mãe, de médico, de motorista. Assumir papéis diferentes ajuda a entender as relações sociais e a conviver."
   - _tela:_ **cartão**: a mesma criança trocando de chapéu (jaleco, quepe, avental) em três quadros.
4. **monitor**
   - "O monitor da educação infantil não é mero vigia. Ele acompanha o atendimento integral das crianças, da chegada à saída, e pode propor jogos e brincadeiras que ajudam a aprender."
   - _tela:_ **linha do tempo** do dia na instituição: chegada → lanche → brincadeira → descanso → saída, com o monitor presente em todos os pontos.
5. **integral**
   - "O ECA e a LDB dizem que a finalidade da educação infantil é o desenvolvimento integral da criança até cinco anos: físico, psicológico, intelectual e social."
   - "Não é preparar para o fundamental com provas, nem antecipar a alfabetização com teste padronizado."
   - _tela:_ **cartão de lei** do art. 29 da LDB com "desenvolvimento integral" grifado. Fala 2: uma prova com X vermelho sai de cena.
6. **piaget**
   - "Nos estágios de Piaget, o bebê de zero a dois anos está no sensório-motor. Dos dois aos sete, no pré-operatório. Então a criança da educação infantil passa por esses dois."
   - "Operatório concreto vem depois, por volta dos sete anos, e o formal, perto dos doze."
   - _tela:_ **pirâmide e níveis** em escada de quatro degraus com as idades; os dois primeiros brilham em roxo.

**Resumo:** "Brincar todo dia" · "Desenvolvimento integral, sem prova" · "Infantil: sensório-motor e pré-operatório".

> Questões-alvo: 68c84f0b-5690-5419-8226-0e2d062b433b, 111ce442-64a9-537a-92ab-835fbd6ea385, 875d282c-6701-5bee-a378-67e75d84f947, 6e82d81a-4b14-588e-bd91-0513d0885e14, d9ab901d-e582-53ab-acf2-ffa98122c830, 6710d60c-73f5-5af1-aeee-f2f76ed6e583, 70681714-a4df-5836-9f76-5b3139c7001d
> Fonte: LDB, art. 29 (planalto.gov.br/ccivil_03/leis/l9394.htm); BNCC, Educação Infantil (eixos estruturantes); DCNEI (Res. CNE/CEB 5/2009); Piaget, A formação do símbolo na criança; Vygotsky sobre o faz de conta.

---

## VA-2117 · Pontos que mais caem: infância, famílias e a rotina da creche
`pontos-educacao-infantil-4` · Educação infantil · 7 questões · lote 0
<!-- fila n=463 -->

1. **abertura**
   - "Seis pontos da creche e da pré-escola, do jeito que a banca pergunta para professor e monitor."
   - _tela:_ **cartão**: fachada de uma creche desenhada em giz, com seis janelas que acendem uma a uma.
2. **concepcao-infancia**
   - "A ideia de infância mudou no Brasil. No começo do século vinte, o atendimento era assistencialista e higienista, para controlar as crianças pobres."
   - "Com a Constituição de oitenta e oito, o ECA e a LDB, a criança virou sujeito de direitos, e a creche passou a ser parte da educação."
   - _tela:_ **linha do tempo**: asilos e higienismo (1900) → assistência (meados do século) → CF 1988 → ECA 1990 → LDB 1996, educação infantil como primeira etapa da educação básica.
3. **formacao-continuada**
   - "A formação continuada atualiza práticas e conhecimentos do professor. Ela não substitui a inicial, não dispensa planejamento e não dá aumento automático."
   - _tela:_ **tabela comparativa**: verde "atualiza, reflete, melhora a prática" × vermelho três mitos riscados.
4. **siglas**
   - "Siglas que caem: CMEI é Centro Municipal de Educação Infantil. CNE é o Conselho Nacional de Educação e CEE, o Conselho Estadual."
   - "E quem certifica a segurança dos brinquedos no país é o Inmetro: procure o selo dele na embalagem."
   - _tela:_ **classificação em caixas**: siglas em cartões que viram e mostram o nome completo. Fala 2: o selo do Inmetro carimba uma caixa de brinquedo.
5. **entrada-saida**
   - "A entrada e a saída são momentos de vínculo. É a hora de conversar com a família, conhecer a criança e trocar informações do dia."
   - _tela:_ **fluxograma** do portão: família → conversa → criança acolhida, com balões de diálogo nos dois sentidos.
6. **familias**
   - "A creche é serviço público que atende direitos da família e da criança. Tem gestão democrática, critérios de vaga transparentes e sem discriminação, e respeita a cultura da comunidade."
   - "As famílias participam, e quem trabalha na creche é reconhecido como profissional."
   - _tela:_ **pirâmide e níveis**: base "direito da criança e da família", meio "gestão democrática e vagas transparentes", topo "profissionais valorizados".

**Resumo:** "Criança é sujeito de direitos" · "Entrada e saída criam vínculo" · "Família participa da creche".

> Questões-alvo: 823c21b5-4b22-5430-8ef4-779826d499d0, d97d7c72-f750-5c68-9870-f1644153347c, 58776212-867a-584d-a08b-2627f5dd2660, 6f09d785-3811-53f0-97da-c0ce8b535a5d, 40f0d6c5-4e89-5c40-8198-88f8da8f7bbf, 791e86fd-5191-5d62-80e7-19e0c2da387a, b9a17490-46ab-523a-846c-26637eadf115
> Fonte: CF/1988, art. 208, IV; LDB, arts. 29 e 30; MEC, Critérios para um atendimento em creches que respeite os direitos fundamentais das crianças (Campos e Rosemberg, 2009); Kuhlmann Jr., Infância e educação infantil; Portaria Inmetro de brinquedos (certificação compulsória). ⚖️ Conferir a portaria vigente do Inmetro.

---

## VA-2118 · Pontos que mais caem: história da educação e sociologia da educação
`pontos-fundamentos-educacao-4` · Fundamentos da educação · 7 questões · lote 0
<!-- fila n=464 -->

1. **abertura**
   - "Seis pontos de história e sociologia da educação. Datas e nomes: vamos colocar cada um no lugar."
   - _tela:_ **linha do tempo** roxa de 1549 até hoje, com marcos apagados que vão acender durante o vídeo.
2. **ratio-studiorum**
   - "A Ratio Studiorum era o manual pedagógico dos jesuítas. Ela guiou a educação no Brasil colônia, desde a chegada dos padres em mil quinhentos e quarenta e nove."
   - _tela:_ **cartão**: um livro antigo com o título Ratio Studiorum e um selo "1599 · jesuítas", ao lado da caravela de 1549.
3. **colonia-imperio**
   - "Em mil quinhentos e quarenta e nove chegam os jesuítas, com Manuel da Nóbrega. Em mil setecentos e cinquenta e nove, o Marquês de Pombal os expulsa e cria as aulas régias."
   - "No Império, a lei de mil oitocentos e vinte e sete manda criar escolas de primeiras letras, e o Ato Adicional de mil oitocentos e trinta e quatro passa o ensino primário para as províncias."
   - _tela:_ **linha do tempo** que acende quatro marcos: 1549, 1759, 1827 e 1834, cada um com um ícone (cruz, coroa, cartilha, mapa das províncias). ⚖️
4. **historia-infancia**
   - "Estudar a história da infância serve para entender a criança de hoje. Cada infância é marcada pelo tempo, pela cultura e pela condição social em que ela vive."
   - _tela:_ **tabela comparativa** com três crianças de épocas diferentes (colônia, século vinte, hoje), cada uma com seu cenário.
5. **desafios**
   - "Os debates atuais sobre inclusão e tecnologia continuam a história das ideias de cidadania e de direito à educação. O acesso digital não acabou com a desigualdade, e a escola tem função social além do conteúdo."
   - _tela:_ **fluxograma**: cidadania → direito à educação → inclusão e tecnologia, com um tablet que não apaga a escada da desigualdade.
6. **sociologia**
   - "Durkheim sistematizou a sociologia da educação: para ele, educar é socializar as novas gerações nas regras da sociedade."
   - "Os reprodutivistas, como Althusser, Bourdieu e Baudelot e Establet, mostram que a escola tende a reproduzir as desigualdades sociais."
   - _tela:_ **classificação em caixas**: "funcionalista · Durkheim" e "reprodutivista · Althusser, Bourdieu, Baudelot e Establet"; uma escada social se repete dentro da escola na segunda caixa.
7. **familias**
   - "Na orientação às famílias, o pedagogo dialoga sempre, observa mudanças de comportamento e, quando preciso, aciona a rede de proteção, como manda o ECA. Cada caso é único."
   - _tela:_ **fluxograma**: escola ↔ família, com uma seta para "rede de proteção" quando surge um sinal de alerta.

**Resumo:** "1549 jesuítas, 1759 Pombal" · "Durkheim: educar é socializar" · "Reprodutivistas: a escola reproduz desigualdade".

> Questões-alvo: 8ce0b4e7-2625-500b-80dd-6ed7e22a87cd, 42029323-0353-5222-a536-7436c2d5df48, e8067dc2-594e-56ae-884c-6f8df7fca8d1, 4cc8be56-db52-5812-a0b3-baf6f7ac5297, 99ff5ddf-5365-53fb-96d1-cd486f9e9a2b, 654fa401-1cce-5e7c-b639-b8c3828eb7b5, 2cc1eae6-c4ee-5f87-b461-5bb344d1f3d4
> Fonte: Saviani, História das ideias pedagógicas no Brasil; Ribeiro, História da educação brasileira; Lei de 15/10/1827 e Ato Adicional (Lei 16/1834); Durkheim, Educação e sociologia; Bourdieu e Passeron, A reprodução; Althusser, Aparelhos ideológicos de Estado. ⚖️ Conferir as datas citadas.

---

## VA-2119 · Pontos que mais caem: gestão escolar e projeto pedagógico
`pontos-gestao-escolar-ppp-1` · Gestão escolar e PPP · 7 questões · lote 0
<!-- fila n=465 -->

1. **abertura**
   - "Seis pontos de gestão escolar. Em todos, a palavra que resolve é: coletivo."
   - _tela:_ **cartão**: a palavra "coletivo" escrita a giz no meio da lousa, com seis setas saindo dela.
2. **qualidade-social**
   - "A qualidade da educação depende de muitos fatores: escola, Estado, comunidade e família. A família importa, mas não é a única responsável, e a gestão democrática não tira a obrigação do Estado."
   - _tela:_ **classificação em caixas**: quatro peças (escola, Estado, comunidade, família) formando um quebra-cabeça "qualidade social".
3. **freire**
   - "Paulo Freire defendia abrir a escola: chamar merendeiras, vigias, pais, vizinhos e alunos para participar. Isso é gestão democrática na prática."
   - _tela:_ **fluxograma** em roda: a escola no centro e setas trazendo cada grupo citado, um ícone por pessoa.
4. **proposta-curricular**
   - "A proposta pedagógica curricular se constrói em conjunto, com todos os professores. Não chega pronta e não é cópia da BNCC."
   - _tela:_ **tabela comparativa**: "pronta, só aplicar" (riscado) × "construída em conjunto" (mãos escrevendo no mesmo papel).
5. **coordenacao**
   - "O coordenador pedagógico articula estudo, planejamento e reflexão coletiva dos professores. É formação continuada dentro da escola, e não controle burocrático."
   - _tela:_ **pirâmide e níveis**: estudo na base, planejamento no meio, reflexão sobre a prática no topo, com o coordenador ao lado como ponte.
6. **avaliacao-institucional**
   - "A avaliação institucional serve para diagnosticar a escola e ajudar a planejar e decidir. Ela não pune, não classifica escolas e não substitui a avaliação da aprendizagem."
   - _tela:_ **classificação em caixas**: "diagnosticar" e "planejar" em verde; "punir", "ranquear" e "substituir" em vermelho, que somem.
7. **carreira**
   - "O plano de carreira docente precisa ter base legal, ser discutido com os profissionais e valorizar a categoria. Não é assunto só dos órgãos de gestão."
   - _tela:_ **linha do tempo** de uma carreira com degraus de progressão e o selo "construído com os professores".

**Resumo:** "Qualidade é responsabilidade de muitos" · "Proposta construída em conjunto" · "Avaliação institucional diagnostica, não pune".

> Questões-alvo: de88347f-45ec-5590-b45a-726a381b15f5, b3d50d80-23a0-5c3b-8129-1f37abdf620c, c1771388-de04-57ec-8eae-b562b6e03f9d, b1339e4a-fcb2-5881-aedd-5429a308c5e4, 1f90afa7-8edf-5f9d-bf7f-e708d1ba00f6, b72b6ace-10b8-5ad7-b199-31cc49f7e9fd, 6697a6ab-1f4e-5ee9-8f4c-82f54d274f1e
> Fonte: LDB, arts. 12 a 14 e 67 (planalto.gov.br/ccivil_03/leis/l9394.htm); CF/1988, art. 206, V e VI; Freire, A educação na cidade; Libâneo, Organização e gestão da escola; Veiga, Projeto político-pedagógico da escola.

---

## VA-2120 · Pontos que mais caem: estoque, ARO, imobilizado e resultado orçamentário
`pontos-contabilidade-publica-2` · Contabilidade pública · 9 questões · lote 0
<!-- fila n=466 -->

1. **abertura**
   - "Seis pontos de contabilidade pública em que a banca dá números. A chave é sempre perguntar: isso é orçamentário ou patrimonial?"
   - _tela:_ **tabela comparativa** de duas colunas fixas que acompanha o vídeo inteiro: "orçamentário" (empenho) e "patrimonial" (ativo, passivo, VPD).
2. **estoque**
   - "Comprar material para estoque é despesa orçamentária quando é empenhada. Mas no patrimônio é só troca: sai dinheiro, entra estoque no ativo."
   - "A variação patrimonial diminutiva só aparece quando o material é consumido."
   - _tela:_ **fluxograma**: empenho (coluna orçamentária acende) → almoxarifado (ativo sobe) → consumo (VPD aparece). Caixas de material andam numa esteira azul.
3. **resultado**
   - "O resultado orçamentário compara receita arrecadada com despesa empenhada. Pertence ao exercício a despesa nele empenhada."
   - "Entra tudo que é orçamentário: despesa corrente, de capital, juros, inversões e até a reserva de contingência na dotação. Já caução e depósito de terceiros são extraorçamentários e ficam fora."
   - _tela:_ **contador e percentuais**: balança com "arrecadada" de um lado e "empenhada" do outro; o ponteiro marca superávit ou déficit. Fala 2: uma caixa "caução" é barrada na porta.
4. **saldo-dotacao**
   - "Saldo da dotação é quanto ainda dá para empenhar. A conta: dotação inicial, mais créditos adicionais, menos anulações, menos o que já foi empenhado."
   - "A previsão da receita não entra nessa conta. Ela é do outro lado do balanço."
   - _tela:_ **fluxograma** de soma: dotação inicial + créditos − anulações = dotação atualizada − empenhado = saldo, com os números se montando em fichas.
5. **fluxo-caixa**
   - "No fluxo de caixa projetado, o tesoureiro lança entradas e saídas dia a dia. Assim ele vê em que dias o saldo fica negativo, mesmo que o mês feche positivo."
   - _tela:_ **linha do tempo** de um mês com uma linha de saldo que desce abaixo do zero por alguns dias e depois sobe; a faixa negativa fica vermelha.
6. **aro**
   - "A antecipação de receita orçamentária, a ARO, cobre falta de caixa durante o ano. O dinheiro que entra é extraorçamentário, e devolver o principal também."
   - "Já os juros e encargos são despesa orçamentária, empenhada a cada período. A ARO tem que ser quitada até dez de dezembro, e não pode no último ano de mandato."
   - _tela:_ **tabela comparativa**: principal (extraorçamentário, cinza) × juros (orçamentário, azul). Fala 2: **linha do tempo** com o marco "10/12" e um calendário do último ano de mandato bloqueado. ⚖️
7. **imobilizado**
   - "Comprou um equipamento parcelado? A despesa orçamentária é o valor total, empenhado na compra. Pagar as parcelas depois não é despesa nova."
   - "E a depreciação mensal é variação patrimonial, não despesa orçamentária."
   - _tela:_ **cartão**: um equipamento com etiqueta "empenho total no mês da compra"; as parcelas seguintes passam com o selo "só pagamento". Fala 2: o equipamento perde brilho aos poucos com a etiqueta "depreciação · VPD".

**Resumo:** "Resultado: arrecadada menos empenhada" · "ARO: principal fora, juros dentro do orçamento" · "Depreciação não é despesa orçamentária".

> Questões-alvo: e5db090e-4f39-5dec-b1c9-d015248f5e6d, d14ed751-3965-529c-bfc9-99a4d2c69654, 1e01f96f-47e1-5ef7-86fc-240b6613fe59, a2c4e9e1-57a2-515e-b709-0473def0b644, c6736940-3378-5ee9-8d30-9ce3a38b23ed, eb1661f8-bd07-59d6-b26c-0414cb20798f, 1bbfcf7c-5f1c-51d6-805f-d4f76e375de0, d7c64088-9c03-51b5-b1cd-d45250b84130, 98ccd2ef-d725-51b1-8b90-72d833cf01aa
> Fonte: Lei 4.320/1964, arts. 3º, 35, 102 e 103 (planalto.gov.br/ccivil_03/leis/l4320.htm); LRF, art. 38 (planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm); MCASP, 11ª ed. (Tesouro Nacional), Partes I e V. ⚖️ Conferir a edição vigente do MCASP.

---

## VA-2121 · Pontos que mais caem: ataques, sites seguros e equipamentos de rede
`pontos-nocoes-informatica-3` · Noções de informática · 7 questões · lote 0
<!-- fila n=467 -->

1. **abertura**
   - "Cinco pontos de internet e segurança. Os nomes em inglês assustam, mas a ideia é simples."
   - _tela:_ **cartão**: um globo azul de rede com um cadeado e um anzol orbitando.
2. **ataques**
   - "Programa malicioso, o malware, é o nome geral. Vírus, cavalo de Troia e spyware são tipos dele."
   - "O cavalo de Troia parece um programa útil, mas abre a porta para o invasor. E negação de serviço é sobrecarregar um site até ele cair."
   - _tela:_ **classificação em caixas**: caixa grande "malware" com caixas menores dentro (vírus, cavalo de Troia, spyware). Fala 2: um cavalo de madeira abrindo uma porta e um servidor recebendo uma avalanche de pedidos.
3. **spoofing**
   - "Spoofing vem do inglês spoof, fingir. É o ataque em que alguém falsifica a identidade: um endereço de e-mail, um número de rede ou um site, para se passar por quem não é."
   - _tela:_ **tabela comparativa**: remetente verdadeiro × remetente falso, quase idênticos, com uma lupa mostrando a letra trocada.
4. **sites**
   - "Site é um conjunto de páginas num endereço da internet. Serve para informar, vender, prestar serviço público, ensinar."
   - "Para saber se a conexão é segura, olhe o cadeado e o https no começo do endereço. O s é de seguro: os dados vão criptografados."
   - _tela:_ **cartão**: barra de endereços gigante; o "https" e o cadeado pulsam. Fala 2: a letra "s" se destaca com a palavra "seguro".
5. **rede**
   - "Equipamentos de rede: o roteador escolhe o melhor caminho para o pacote chegar a outra rede. O hub só repete o sinal para todos."
   - "Protocolo é o conjunto de regras que permite a comunicação. E o proxy é um servidor intermediário entre a rede interna e a externa."
   - _tela:_ **fluxograma** de rede: computador → hub (sinal para todos) → roteador (seta escolhendo um caminho) → proxy (porteiro) → internet. Fala 2: um livro de regras "protocolo" sobre as setas.

**Resumo:** "Malware é o nome geral" · "Spoofing é falsificar identidade" · "Roteador escolhe o caminho".

> Questões-alvo: 30c04d69-4b03-5525-80e7-b9d8332db745, ec34fcf7-1e5a-5577-a51b-7689d52eccda, 8cc60926-741f-5245-97e1-d88316976e39, 38572d71-4f2c-5882-b38d-eb0cab894bb9, 508f1f00-ebc1-5f62-ba70-8bef9c540ddf, 67f11bef-0fc5-5499-bc0b-691eae963c33, aa6f6e87-d564-5a10-b2e6-af548ca2aff5
> Fonte: Cartilha de Segurança para Internet (cartilha.cert.br); Tanenbaum, Redes de computadores. Sem norma legal.

---

## VA-2122 · Pontos que mais caem: estoque, inventário e classificação de materiais
`pontos-administracao-materiais-1` · Administração de materiais · 7 questões · lote 0
<!-- fila n=475 -->

1. **abertura**
   - "Cinco pontos de administração de materiais. Um deles cai três vezes seguidas: o que é inventário."
   - _tela:_ **cartão**: prateleiras de almoxarifado em azul, com etiquetas e uma prancheta de contagem.
2. **layout**
   - "Arranjo físico, ou layout, é onde ficam pessoas, máquinas e materiais. É a primeira coisa que se nota ao entrar num local de trabalho, e define o fluxo e o custo da operação."
   - _tela:_ **fluxograma** visto de cima: a mesma sala em dois arranjos; no ruim, as setas de percurso se cruzam; no bom, seguem em linha.
3. **inventario**
   - "Inventário físico é a contagem física dos itens em estoque. Serve para conferir se o que existe na prateleira bate com o que está no registro."
   - "Quanto mais bate, maior a acurácia do estoque. Acurácia é o resultado; inventário é a contagem."
   - _tela:_ **tabela comparativa**: "prateleira" × "sistema", com números que se conferem item a item; um contador de acurácia sobe até 100%.
4. **por-que-estoque**
   - "Por que manter estoque? Para atender bem o usuário, ganhar na compra em lote, se proteger de variação de preço e de demanda e não parar por atraso de fornecedor."
   - _tela:_ **classificação em caixas**: cinco caixas com ícones (pessoa atendida, caminhão cheio, gráfico de preço, relógio, fábrica funcionando).
5. **classificacao**
   - "Classificar é juntar materiais por características parecidas. A boa classificação é abrangente, flexível e prática."
   - "Tipos comuns: material de estoque, que se repõe sempre, e material não de estoque, comprado só quando precisa; e a curva ABC, que separa pelo valor."
   - _tela:_ **pirâmide e níveis** da curva ABC: A no topo, poucos itens e muito valor; C na base, muitos itens e pouco valor. Fala 1: caixas se agrupando por cor.

**Resumo:** "Inventário é contagem física" · "Acurácia: físico igual ao registro" · "Classificar é agrupar por semelhança".

> Questões-alvo: 17d09fa1-573a-51a3-9383-18702cd056e2, 60d9f9e9-df18-5e0f-8731-db36003734ea, a4047b0e-b8a1-56fe-ad9d-b02ff59be9dd, 1c3999cc-e145-55a3-bf33-6cb95fcfb95a, 511b1cae-9864-54e0-8fb2-d4e6b9623da3, afbb6634-1b26-54b1-af62-d9df811951c3, feaa29ae-87f3-5c4e-858b-200498b0d932
> Fonte: Viana, Administração de materiais; Dias, Administração de materiais; Slack, Administração da produção (arranjo físico); Ballou, Logística empresarial. Sem norma legal.

---

## VA-2123 · Pontos que mais caem: competência, depreciação, DFC e conciliação
`pontos-contabilidade-geral-1` · Contabilidade geral · 7 questões · lote 0
<!-- fila n=477 -->

1. **abertura**
   - "Seis pontos de contabilidade geral com conta para fazer. Nos exemplos, os números são nossos, não os da prova."
   - _tela:_ **contador e percentuais**: uma calculadora azul com seis teclas de atalho, cada uma com o nome de um tópico.
2. **competencia-caixa**
   - "No regime de competência, receita e despesa entram no mês em que acontecem, recebidas ou não. No regime de caixa, só conta o que entrou ou saiu de dinheiro."
   - "Então, receber hoje um serviço prestado no mês passado mexe no caixa, mas não no resultado por competência de hoje."
   - _tela:_ **tabela comparativa** que se monta: cada operação entra numa linha e ganha um sinal em "competência" e outro em "caixa". Fala 2: uma seta do mês anterior traz dinheiro só para a coluna caixa.
3. **dfc**
   - "A Demonstração dos Fluxos de Caixa separa três atividades. Operacionais: o dia a dia. De investimento: comprar ou vender imobilizado e participações. De financiamento: empréstimos e capital dos sócios."
   - _tela:_ **classificação em caixas**: três caixas e itens caindo nelas; "venda de um veículo da empresa" cai em investimento.
4. **afac**
   - "Adiantamento para futuro aumento de capital, o AFAC, é dinheiro que o dono manda antes de aumentar o capital. Se não há chance de devolução, fica no patrimônio líquido. Se puder ser devolvido, é passivo."
   - _tela:_ **fluxograma** de decisão: AFAC → pode ser devolvido? → sim: passivo; não: patrimônio líquido. ⚖️
5. **depreciacao**
   - "Depreciação linear: valor do bem menos o valor residual, dividido pela vida útil. Um bem de cem mil, com residual de vinte mil e vida útil de quatro anos, deprecia vinte mil por ano."
   - "O valor contábil é o custo menos a depreciação acumulada até a data pedida."
   - _tela:_ **contador e percentuais**: barra do bem encolhendo ano a ano, com a fração (100 − 20) ÷ 4 = 20 se resolvendo na tela.
6. **erros**
   - "Achar o erro de registro é comparar o que foi lançado com o que deveria. Se passivo e despesa estão a mais, procure um lançamento que criou despesa e dívida onde não havia."
   - _tela:_ **tabela comparativa** "lançado" × "correto", com as contas em excesso piscando em vermelho.
7. **conciliacao**
   - "Na conciliação bancária, o saldo da contabilidade e o do extrato podem divergir. Se a contabilidade mostra mais dinheiro que o banco, falta registrar alguma saída: um pagamento, uma tarifa, um débito automático."
   - _tela:_ **tabela comparativa**: razão contábil × extrato, com a diferença no meio e setas mostrando as saídas não lançadas.

**Resumo:** "Competência: quando acontece; caixa: quando paga" · "Venda de imobilizado é investimento" · "Depreciação: custo menos residual, dividido pela vida útil".

> Questões-alvo: 17980a72-47aa-5fc0-8790-75a014a05738, 7393f4ab-c701-5725-9da5-904c395371b2, c22e52bb-62d4-58b7-ab20-43f47b7237fc, 1bc6a635-be3d-5876-addf-2b7f5eeee094, 495ba648-5648-5a8d-b9c7-dddf76415b45, db44f15c-78a4-57f4-8d29-c14bf50eecc8, 932a649e-9422-51a8-9522-6725d840995e
> Fonte: NBC TG 03 / CPC 03 (Demonstração dos Fluxos de Caixa); NBC TG 27 / CPC 27 (imobilizado e depreciação); NBC TG Estrutura Conceitual (regime de competência); Lei 6.404/1976, art. 178 e 182. ⚖️ Conferir o tratamento do AFAC (ICPC 08 e orientação da CVM).

---

## VA-2124 · Pontos que mais caem: BNCC e os documentos da educação
`pontos-bncc-base-nacional-comum-1` · BNCC · 6 questões · lote 0
<!-- fila n=486 -->

1. **abertura**
   - "Cinco pontos sobre a BNCC e os documentos da educação. Muita questão aqui é reconhecer o documento pelo nome ou pela data."
   - _tela:_ **cartão**: pilha de documentos roxos (LDB, PNE, DCN, BNCC, Referencial) com as siglas nas lombadas.
2. **sigla**
   - "BNCC é Base Nacional Comum Curricular. Cuidado com as trocas: não é Base Nacional Curricular Comum nem Base Nacional de Conteúdos."
   - _tela:_ **classificação em caixas**: a sigla se abre em quatro palavras na ordem certa; versões trocadas aparecem e caem com um X.
3. **resolucoes**
   - "A BNCC da educação infantil e do fundamental foi instituída pela Resolução CNE/CP número dois, de vinte e dois de dezembro de dois mil e dezessete. A do ensino médio veio na Resolução número quatro, de dois mil e dezoito."
   - _tela:_ **linha do tempo**: 06/04/2017 entrega do MEC ao CNE → 20/12/2017 homologação → 22/12/2017 Res. CNE/CP 2 → 2018 Res. CNE/CP 4 (ensino médio). ⚖️
4. **pistas**
   - "Pistas para reconhecer a BNCC num texto: entregue pelo MEC ao Conselho Nacional de Educação em abril de dois mil e dezessete, com base na Lei nove mil cento e trinta e um, que dá ao CNE o papel de órgão normativo."
   - "E ela é o documento que define o currículo nacional: as aprendizagens essenciais. A LDB dá as bases; o PNE traz metas; a BNCC diz o que todos devem aprender."
   - _tela:_ **tabela comparativa** com três colunas: LDB (regras gerais), PNE (metas de dez anos), BNCC (aprendizagens essenciais). Uma lupa passa pelas pistas do texto.
5. **pensamento-critico**
   - "Tanto a BNCC quanto o Referencial do Paraná querem pensamento crítico: analisar a informação com cuidado, comparar pontos de vista e defender conclusões com argumentos."
   - "Decorar e repetir sem questionar é o oposto."
   - _tela:_ **fluxograma**: informação → analisar → comparar → concluir com argumento. Um papagaio repetindo frase é riscado.

**Resumo:** "Base Nacional Comum Curricular" · "Res. CNE/CP 2/2017" · "Pensar criticamente é comparar e argumentar".

> Questões-alvo: 63955622-8d63-591c-bd81-72153185ad51, c63c1838-9d4d-5641-b768-a651ff8508ce, b1781438-9f25-5678-8a22-31201820bd4a, e9ebceab-e843-52c6-94da-b3fb55676914, 5655fda6-3496-5881-b1e0-eeb35e85b83b, abfc2c68-aab6-5d68-ac95-6ba7bb4ceba2
> Fonte: Resolução CNE/CP 2/2017 e CNE/CP 4/2018 (basenacionalcomum.mec.gov.br); Lei 9.131/1995 (planalto.gov.br/ccivil_03/leis/l9131.htm); BNCC, competência geral 2; Referencial Curricular do Paraná (2018).

---

## VA-2125 · Pontos que mais caem: papel do professor, Bloom e Arco de Maguerez
`pontos-didatica-avaliacao-1` · Didática e avaliação · 6 questões · lote 0
<!-- fila n=487 -->

1. **abertura**
   - "Seis pontos de didática, com dois autores muito cobrados: Libâneo e Bloom."
   - _tela:_ **cartão**: lousa roxa com os nomes Libâneo, Bloom e Maguerez escritos a giz.
2. **verbos**
   - "Para Libâneo, o papel do professor no ensino tem quatro verbos: dirigir, organizar, orientar e estimular a aprendizagem dos alunos."
   - _tela:_ **classificação em caixas**: quatro cartões com os verbos virando um a um, em volta de um aluno no centro.
3. **maguerez**
   - "O Arco de Maguerez é a base da metodologia da problematização. São cinco etapas: observar a realidade, levantar os pontos-chave, teorizar, criar hipóteses de solução e aplicar na realidade."
   - _tela:_ **linha do tempo** em arco: começa e termina na mesma linha da "realidade", com as cinco etapas no alto do arco.
4. **bloom**
   - "A Taxonomia de Bloom, na versão revisada, tem seis níveis de pensamento, do mais simples ao mais complexo: lembrar, entender, aplicar, analisar, avaliar e criar."
   - "Na versão original de mil novecentos e cinquenta e seis, o topo era a avaliação. Na revisada, o topo é criar."
   - _tela:_ **pirâmide e níveis** com os seis degraus acendendo de baixo para cima. Fala 2: os dois degraus de cima trocam de lugar com uma animação de giro.
5. **conteudos**
   - "Os conteúdos de ensino, para Libâneo, são mais que matéria: são conhecimentos sistematizados, habilidades e hábitos, atitudes e convicções."
   - "E para escolher o que ensinar, o professor olha os objetivos, a relevância social, o rigor científico e se o conteúdo está ao alcance da turma. Não dá para ensinar tudo."
   - _tela:_ **classificação em caixas**: três caixas do conteúdo. Fala 2: um funil filtra uma pilha enorme de livros e deixa passar poucos.
6. **vinculo**
   - "A relação entre professor e aluno interfere, e muito, na aprendizagem. Vínculo de respeito e diálogo faz parte do ensinar."
   - _tela:_ **cartão**: professor e aluno ligados por uma linha que acende, e ao lado um gráfico de aprendizagem subindo.

**Resumo:** "Dirigir, organizar, orientar e estimular" · "Bloom revisado: criar no topo" · "Maguerez: da realidade à realidade".

> Questões-alvo: b9a9b159-05e9-5054-832b-cbda7f08bc85, 9924b139-5b93-5939-99f2-9df09eccd339, d96ee8b5-0789-5e52-9c14-9356c10356fd, 9621eb51-eb18-5323-8588-2003306e2fc4, d188e940-0615-512f-a204-0e0b98e63026, 48fba499-d965-5256-ba4b-cf37a46a77bd
> Fonte: Libâneo, Didática (1991), caps. 4 e 6; Anderson e Krathwohl, taxonomia revisada (2001); Bloom (1956); Berbel, Metodologia da problematização (Arco de Maguerez). Conteúdo doutrinário.

---

## VA-2126 · Pontos que mais caem: práxis, metodologias ativas e documentos curriculares
`pontos-didatica-avaliacao-4` · Didática e avaliação · 6 questões · lote 0
<!-- fila n=488 -->

1. **abertura**
   - "Cinco conceitos que a prova de didática cobra pela definição. Vamos montar um glossário."
   - _tela:_ **cartão**: um caderno de glossário roxo abrindo, com cinco abas.
2. **proposta-curricular**
   - "Proposta curricular é a organização didática e pedagógica das disciplinas e conteúdos, ligada à prática da escola. Não é só lista de conteúdo, não se copia de outra escola e não é o mesmo que a BNCC."
   - _tela:_ **tabela comparativa**: "proposta da escola" (feita sob medida) × "BNCC" (referência nacional), com uma régua ligando as duas.
3. **praxis**
   - "Práxis é a união de teoria e prática. A teoria ilumina a prática, e a prática, refletida, volta a mexer na teoria, sempre olhando as relações sociais."
   - _tela:_ **fluxograma** circular: teoria → prática → reflexão → teoria, girando sem parar.
4. **dcn**
   - "As Diretrizes Curriculares Nacionais são normas obrigatórias do Conselho Nacional de Educação. Organizam a educação por etapas e modalidades e orientam currículo e planejamento."
   - _tela:_ **cartão de lei** com o selo do CNE e etiquetas de etapas (infantil, fundamental, médio) e modalidades (especial, campo, EJA, indígena).
5. **metodologias-ativas**
   - "Metodologias ativas colocam o aluno como protagonista, num ciclo de ação, reflexão e ação. Exemplos: aprendizagem baseada em problemas e projetos."
   - "Mas não tiram o professor da sala nem dependem de tecnologia. O professor continua planejando e mediando, e o conteúdo científico continua importante."
   - _tela:_ **classificação em caixas**: verde "é" (protagonismo, ação-reflexão, problemas, projetos) × vermelho "não é" (professor dispensável, só tecnologia, sem conteúdo).
6. **articulacao**
   - "BNCC, DCN, projeto político-pedagógico e plano de aula precisam conversar. Coerência entre a lei, o currículo, os objetivos da escola e a prática."
   - _tela:_ **pirâmide e níveis**: DCN e BNCC no topo, PPP no meio, plano de aula na base, com uma linha de coerência passando por todos.

**Resumo:** "Práxis: teoria e prática juntas" · "Metodologia ativa não dispensa o professor" · "Documentos em coerência".

> Questões-alvo: f1cdaf26-39b4-5af5-967e-5b3bb1134ff5, 3113e0e5-b63f-5fa0-ad99-a91e613218d5, 943a1d1a-6d27-51df-bd72-4ad414d4c58f, 1eb3489e-75ff-57fc-b10d-393015493ac7, dac98851-4599-5f96-8829-9316ccf69170, 4f1663a5-cf3e-5611-a265-3440437e27c2
> Fonte: Vázquez, Filosofia da práxis; Freire, Pedagogia do oprimido; Moran e Bacich, Metodologias ativas para uma educação inovadora; Resolução CNE/CEB 4/2010 (DCN Gerais); LDB, art. 9º, IV.

---

## VA-2127 · Pontos que mais caem: letramento, MOBRAL, capital cultural e avaliação mediadora
`pontos-didatica-avaliacao-5` · Didática e avaliação · 6 questões · lote 0
<!-- fila n=489 -->

1. **abertura**
   - "Cinco pontos que misturam alfabetização, história e sociologia. Cada um tem uma palavra-chave."
   - _tela:_ **cartão**: cinco cartões roxos virados para baixo, cada um com um ponto de interrogação.
2. **alfabetizacao-letramento**
   - "Alfabetização é aprender o sistema de escrita: letras, sons, a relação entre eles. Letramento é usar a leitura e a escrita nas práticas sociais: ler um bilhete, um rótulo, uma notícia."
   - "Não são a mesma coisa, mas andam juntas. Magda Soares fala em alfabetizar letrando."
   - _tela:_ **tabela comparativa**: alfabetização (o código: A, B, C) × letramento (o uso: lista de compras, jornal, receita). Fala 2: as duas colunas se encaixam numa só.
3. **mobral**
   - "O MOBRAL, Movimento Brasileiro de Alfabetização, foi criado em mil novecentos e sessenta e sete, no regime militar, para alfabetizar jovens e adultos fora da escola."
   - "Funcionou até mil novecentos e oitenta e cinco, quando foi substituído pela Fundação Educar."
   - _tela:_ **linha do tempo**: 1967 Lei 5.379 cria o MOBRAL → 1970 começa a campanha → 1985 Fundação Educar. Ícones de adultos com caderno.
4. **capital-cultural**
   - "Para Pierre Bourdieu, capital cultural é o conjunto de saberes, gostos, jeito de falar e diplomas que a família passa aos filhos. Não é dinheiro e não é genético."
   - "A escola valoriza esse capital como se fosse mérito, e assim tende a reproduzir a desigualdade."
   - _tela:_ **classificação em caixas**: três formas do capital cultural (incorporado, objetivado, institucionalizado) com ícones de fala, livros e diploma. Fala 2: uma escada social se repete dentro da escola.
5. **hoffmann**
   - "Jussara Hoffmann propõe a avaliação mediadora. Na educação infantil, avaliar é acompanhar o processo de cada criança, de forma contínua, com observação e registro. Sem nota, sem prova, sem classificar."
   - _tela:_ **fluxograma** circular: observar → registrar → refletir → replanejar, ao lado de um caderno de registros com desenhos de criança.
6. **brincar-autores**
   - "O brincar em vários autores: Vygotsky vê no faz de conta uma zona de desenvolvimento proximal. Piaget estuda o jogo simbólico. Para Wallon, o brincar é a própria atividade da criança."
   - _tela:_ **tabela comparativa** com três colunas de autores e um ícone de brinquedo em cada.

**Resumo:** "Alfabetizar é o código; letrar é o uso" · "Capital cultural: herança que a escola premia" · "Avaliação mediadora: acompanhar, não classificar".

> Questões-alvo: 7cfad47c-afee-579a-a459-3bb9680d1303, a74c08ba-63df-5432-8356-43467bda2176, 8d474fbd-ca25-53bd-be5d-582b32243d5a, d842cca0-fe7b-5d0e-a8ba-cfa1f8a072d2, 8d7b96ce-36b7-5211-9ce8-2a86af1a052d, 71ad994e-17d8-5041-ab87-9164f4ad6fd2
> Fonte: Magda Soares, Letramento: um tema em três gêneros; Lei 5.379/1967 (planalto.gov.br/ccivil_03/leis/1950-1969/l5379.htm); Bourdieu, Escritos de educação; Hoffmann, Avaliação mediadora; Vygotsky, A formação social da mente; Piaget, A formação do símbolo na criança.

---

## VA-2128 · Pontos que mais caem: barreiras, TEA e deficiência intelectual na escola
`pontos-educacao-especial-inclusiva-2` · Educação especial inclusiva · 6 questões · lote 0
<!-- fila n=490 -->

1. **abertura**
   - "Seis pontos de inclusão na prática da sala de aula. Repare que a resposta errada costuma segregar ou culpar o aluno."
   - _tela:_ **cartão**: uma sala de aula vista de cima, com carteiras em roda e uma criança em cadeira de rodas no grupo.
2. **barreiras**
   - "Barreira à aprendizagem e à participação não está só no aluno. Ela pode estar na prática pedagógica, na organização da escola, na atitude das pessoas e na falta de acessibilidade."
   - _tela:_ **classificação em caixas**: quatro muros (prática, organização, atitude, acessibilidade) caindo um a um em volta do aluno.
3. **acompanhar**
   - "Para acompanhar a criança com dificuldade, o professor observa como ela aprende e onde trava, e ajusta o ensino. Não se espera que todos aprendam do mesmo jeito e ao mesmo tempo."
   - _tela:_ **linha do tempo** de três crianças com ritmos diferentes chegando ao mesmo objetivo por caminhos diferentes.
4. **praticas**
   - "Práticas inclusivas: avaliação individualizada, ensino colaborativo, flexibilização do currículo e encaminhamento para a rede de atendimento."
   - "Separar a turma por nível para deixar claro quem está atrasado é prática excludente."
   - _tela:_ **tabela comparativa** verde × vermelho; o cartão "separar por nível" cai na coluna vermelha com um X.
5. **tea**
   - "Para estudantes com transtorno do espectro autista, ajudam rotina previsível, recursos visuais e estratégias estruturadas, na escola comum."
   - _tela:_ **cartão**: um quadro de rotina com pictogramas (chegada, leitura, lanche, parque) e a sequência acendendo.
6. **deficiencia-intelectual**
   - "Com deficiência intelectual, funcionam atividades concretas, mediação constante do professor e conteúdo ligado à vida real. Ele continua tendo direito ao currículo e à avaliação."
   - _tela:_ **fluxograma**: material concreto → mediação → contexto real → aprendizagem, com o selo "currículo e avaliação para todos".
7. **estigma**
   - "Preconceito e estigma são construídos pela sociedade e alimentam a exclusão, inclusive dentro da escola. As políticas de inclusão também servem para superá-los."
   - _tela:_ **cartão**: uma etiqueta "estigma" colada numa pessoa é descolada por várias mãos.

**Resumo:** "Barreira também está na escola" · "TEA: rotina previsível e recursos visuais" · "Separar por nível exclui".

> Questões-alvo: a7f51af1-d016-529f-809e-a7316c6450c7, 3657304d-d8f7-5123-862d-f790c2f6dca2, 1d2bb76d-efc6-5f7c-9ccf-29d39168cbb9, 0609cac1-e21a-5151-a31e-f0b9629d52de, 3f30d33a-b21d-55cd-9f3c-6c4988f34f3e, e3b0fe66-0eed-51a0-902a-97af87da0c55
> Fonte: Lei 13.146/2015 (LBI), arts. 2º, 3º, IV, e 28 (planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm); Lei 12.764/2012 (TEA); Booth e Ainscow, Index para a inclusão; Goffman, Estigma.

---

## VA-2129 · Pontos que mais caem: Escola Nova, educação não formal e regime militar
`pontos-fundamentos-educacao-2` · Fundamentos da educação · 6 questões · lote 0
<!-- fila n=491 -->

1. **abertura**
   - "Seis pontos de fundamentos: autores da Escola Nova, tipos de educação e a escola no regime militar."
   - _tela:_ **linha do tempo** roxa do fim do século dezenove até 1985.
2. **crise-educacao**
   - "Hannah Arendt fala da crise na educação e da responsabilidade dos adultos: apresentar o mundo aos novos e cuidar dele. Autores diferentes concordam que a educação tem papel estratégico na formação humana."
   - _tela:_ **cartão**: um adulto entregando um globo a uma criança, com o nome de Arendt.
3. **emancipacao**
   - "Para os autores críticos, a escola pública é espaço de cultura, convivência e emancipação, que ajuda a superar desigualdades. Não é neutra, não é só controle e não é só preparo para o mercado."
   - _tela:_ **tabela comparativa**: "emancipação" em roxo × "neutra", "controle" e "mercado" em cinza.
4. **escola-nova-nomes**
   - "John Dewey é o grande nome da Escola Nova: educação pela ação, contra a memorização. Maria Montessori criou a Casa das Crianças, em Roma, com material próprio para a autonomia."
   - "No Brasil, a Escola Nova ganhou força com o Manifesto dos Pioneiros, de mil novecentos e trinta e dois, com Anísio Teixeira e Fernando de Azevedo."
   - _tela:_ **linha do tempo** com Dewey (EUA), Montessori (Casa das Crianças, 1907) e Manifesto dos Pioneiros (1932).
5. **aprender-fazendo**
   - "O lema da Escola Nova é aprender fazendo. O aluno fica no centro, com interesse, experiência e atividade."
   - _tela:_ **fluxograma**: experiência → reflexão → aprendizagem, com mãos montando um projeto.
6. **formal-nao-formal**
   - "Educação formal é a escolar, sistematizada, com certificado. A não formal tem intenção e organização, mas fora da escola, como em ONGs e projetos sociais. A informal acontece na vida, na família e na rua, sem planejamento."
   - _tela:_ **classificação em caixas**: três caixas com ícones (escola, centro comunitário, casa).
7. **regime-militar**
   - "No regime militar veio a reforma universitária de mil novecentos e sessenta e oito e a Lei cinco mil seiscentos e noventa e dois, de setenta e um, que criou o primeiro e o segundo graus e tornou o segundo grau profissionalizante."
   - "Foi a época da pedagogia tecnicista, dos acordos MEC-USAID e da Educação Moral e Cívica."
   - _tela:_ **linha do tempo** 1964–1985 com os marcos 1968 (Lei 5.540), 1971 (Lei 5.692) e 1985 (fim do regime). ⚖️

**Resumo:** "Dewey: aprender fazendo" · "Formal, não formal e informal" · "Lei 5.692/71: 1º e 2º graus".

> Questões-alvo: 7a405021-5994-59fd-b831-62633b9792fd, e3fc3c09-e94f-5aa0-be74-0bd3b46ebf88, dcb91d68-c15b-55e3-bd71-7ea5e7d9f944, 7dc6295c-f33d-528a-ae04-98f5b7bc7250, 1449c2ce-dca4-57b2-9bd9-181f254ea161, 43d7b16a-c6b5-59cc-ae89-90c60065219a
> Fonte: Arendt, Entre o passado e o futuro ("A crise na educação"); Dewey, Democracia e educação; Montessori, O método Montessori; Gohn, Educação não formal; Lei 5.540/1968 e Lei 5.692/1971 (planalto.gov.br); Saviani, História das ideias pedagógicas no Brasil.

---

## VA-2130 · Pontos que mais caem: quem é quem no pensamento educacional
`pontos-fundamentos-educacao-3` · Fundamentos da educação · 6 questões · lote 0
<!-- fila n=492 -->

1. **abertura**
   - "Seis blocos de quem é quem na educação. É a questão do tipo ligue o nome à ideia."
   - _tela:_ **tabela comparativa** vazia com duas colunas, "autor" e "ideia", que vai se preenchendo ao longo do vídeo.
2. **classicos**
   - "Comênio escreveu a Didática Magna: ensinar tudo a todos. Rousseau, no Emílio, defende a educação de acordo com a natureza da criança."
   - "Pestalozzi valoriza a intuição e o afeto. Herbart cria os passos formais da aula e a ideia de instrução educativa."
   - _tela:_ **linha do tempo** com quatro retratos estilizados: Comênio (1657), Rousseau (1762), Pestalozzi (1800), Herbart (1806), cada um com sua palavra-chave.
3. **metodo-mutuo**
   - "No método mútuo, o professor ensina os alunos mais adiantados, os monitores, e eles ensinam os pequenos grupos. Foi usado no Brasil do século dezenove."
   - _tela:_ **pirâmide e níveis**: professor no topo, monitores no meio, grupos de alunos na base, com setas descendo.
4. **freire**
   - "Paulo Freire criticava a educação bancária, em que o professor deposita conteúdo e o aluno só guarda. A proposta dele é a educação dialógica e libertadora."
   - _tela:_ **cartão**: um cofrinho com moedas de conteúdo sendo riscado e substituído por dois balões de diálogo.
5. **correntes**
   - "Auguste Comte é o pai do positivismo: a ciência como única fonte de conhecimento verdadeiro. Não confundir com Marx, do materialismo histórico."
   - _tela:_ **classificação em caixas**: "positivismo · Comte" e "materialismo histórico · Marx", com ícones de tubo de ensaio e engrenagem social.
6. **saviani**
   - "Dermeval Saviani, em Escola e Democracia, divide as teorias em não críticas: tradicional, nova e tecnicista; e crítico-reprodutivistas, que só denunciam a reprodução."
   - "E propõe a sua: a Pedagogia Histórico-Crítica, que valoriza o saber sistematizado para transformar a sociedade."
   - _tela:_ **classificação em caixas** em três colunas: não críticas, crítico-reprodutivistas e histórico-crítica, que acende por último em roxo.

**Resumo:** "Comênio: ensinar tudo a todos" · "Freire contra a educação bancária" · "Saviani: Pedagogia Histórico-Crítica".

> Questões-alvo: 428697a9-c8b5-5a8c-a7af-fe526af190d8, 182b90a7-5e0c-50bd-b112-7fcea9793191, 2f597e09-f875-50b1-9378-52831314f15c, 896c3881-1fcb-5a84-a651-3a566a8f6ee3, 6bca9cc0-af6e-553c-bdc7-7ae0e60b572e, 97c6649c-e712-5425-ab01-8b901afd3807
> Fonte: Saviani, Escola e democracia (1983); Freire, Pedagogia do oprimido; Gadotti, História das ideias pedagógicas; Cambi, História da pedagogia. Conteúdo doutrinário.

---

## VA-2131 · Pontos que mais caem: sistemas de ensino, Delors e a educação depois de 1988
`pontos-fundamentos-educacao-5` · Fundamentos da educação · 6 questões · lote 0
<!-- fila n=493 -->

1. **abertura**
   - "Seis pontos de fundamentos, da colonização à Constituição de oitenta e oito."
   - _tela:_ **linha do tempo** roxa de 1500 a 1996 com os marcos ainda apagados.
2. **sistematica**
   - "Libâneo separa a educação assistemática, que não é intencional e acontece na convivência, da sistemática, que é intencional e organizada, como na escola."
   - _tela:_ **tabela comparativa**: "assistemática · sem intenção" (família na mesa) × "sistemática · com intenção" (sala de aula com plano).
3. **colonizacao**
   - "A colonização do Brasil não foi povoar terra vazia. Foi a chegada, invasão, ocupação e exploração de um território onde já viviam povos indígenas."
   - _tela:_ **mapa animado** do Brasil com aldeias já presentes antes da chegada das caravelas.
4. **primeiro-sistema**
   - "O primeiro sistema de ensino no Brasil foi o dos jesuítas, guiado pela Ratio Studiorum."
   - _tela:_ **cartão**: o livro Ratio Studiorum ao lado de um colégio jesuíta.
5. **pos-1988**
   - "A Constituição de oitenta e oito fez da educação direito de todos e dever do Estado e da família, com gestão democrática no ensino público. Depois vieram o ECA, em noventa, e a LDB, em noventa e seis."
   - _tela:_ **linha do tempo**: CF 1988 → ECA 1990 → LDB 1996, com o art. 205 em destaque no primeiro marco.
6. **delors**
   - "O Relatório Delors, para a UNESCO, traz os quatro pilares da educação: aprender a conhecer, aprender a fazer, aprender a viver juntos e aprender a ser."
   - _tela:_ **pirâmide e níveis** como templo de quatro colunas, cada uma com um pilar; trocas comuns (aprender a trabalhar, a estar) aparecem e são descartadas.
7. **dcn**
   - "As Diretrizes Curriculares Nacionais, reunidas pelo MEC em dois mil e treze, cobrem toda a educação básica, com diretrizes gerais e específicas para cada etapa e modalidade."
   - _tela:_ **classificação em caixas**: uma caixa geral e, dentro dela, caixas de etapas e de modalidades.

**Resumo:** "Sistemática é intencional" · "Primeiro sistema: jesuítas" · "Quatro pilares: conhecer, fazer, conviver, ser".

> Questões-alvo: b2e242cc-a2ec-52ba-be6e-08f9d8b8c794, 107131aa-4f94-5425-9e8c-a55dbacba11e, e0af370a-e0ad-59f8-b2f6-c3adc61181d5, 223d0554-89cb-5e5a-8780-abea6f022557, 5cfa11b3-5e0b-5d8f-9fe5-d95a77e22051, 8492be89-f1cb-53bb-8cda-96b698ed061d
> Fonte: Libâneo, Didática (1991); Delors (org.), Educação: um tesouro a descobrir (UNESCO, 1996); CF/1988, arts. 205 e 206 (planalto.gov.br/ccivil_03/constituicao/constituicao.htm); MEC, Diretrizes Curriculares Nacionais da Educação Básica (2013).

---

## VA-2132 · Pontos que mais caem: disciplinas escolares, Manifesto de 1932 e ética do educador
`pontos-fundamentos-educacao-7` · Fundamentos da educação · 6 questões · lote 0
<!-- fila n=494 -->

1. **abertura**
   - "Cinco pontos de fundamentos com conceitos menos conhecidos, que pegam quem não leu."
   - _tela:_ **cartão**: cinco gavetas de arquivo roxas, cada uma com um rótulo.
2. **codigo-disciplinar**
   - "Código disciplinar é o que organiza uma disciplina escolar e passa de geração em geração. Ele tem três partes: um corpo de conteúdos, um discurso sobre o valor educativo dela e as práticas de ensino."
   - _tela:_ **classificação em caixas**: três caixas encaixadas formando o bloco "disciplina": conteúdos, discurso, práticas.
3. **disciplinas-poder**
   - "As disciplinas escolares são vivas e são campos de poder. Grupos de profissionais disputam espaço no currículo, e a disciplina também serve para reconhecer e controlar saberes."
   - _tela:_ **cartão**: um gráfico de pizza do currículo com fatias empurrando umas às outras.
4. **manifesto-1932**
   - "O Manifesto dos Pioneiros da Educação Nova, de mil novecentos e trinta e dois, defendia escola pública laica, gratuita, obrigatória e com coeducação, meninos e meninas juntos."
   - _tela:_ **cartão de lei** estilizado do Manifesto com quatro carimbos: laica, gratuita, obrigatória, coeducação.
5. **letramento**
   - "Alfabetização e letramento são processos diferentes, mas que não se separam na escola. Um ensina o código, o outro ensina o uso social da escrita."
   - _tela:_ **tabela comparativa** com as duas palavras unidas por um elo de corrente.
6. **etica-sigilo**
   - "Ética do educador inclui sigilo. O que se sabe sobre alunos e famílias no trabalho é tratado com cuidado e não se espalha, nem para pessoas de confiança fora da equipe."
   - _tela:_ **cartão**: uma pasta de aluno com um cadeado e o selo "sigilo profissional".

**Resumo:** "Código disciplinar: conteúdo, discurso e prática" · "1932: laica, gratuita, obrigatória" · "Sigilo é ética".

> Questões-alvo: d19c297e-c059-5412-9e39-0e62ede47cc8, 918214b6-0e75-5962-9254-5df4242ec2c5, 7710f3c4-ecbf-5438-bacb-b1fcea29b24a, 99d3630c-c84a-5298-adae-9d084c4611e0, 6f9a04eb-4078-50fb-ade1-bd111484f33a, c467e528-aadc-5a52-83dd-7242528230e1
> Fonte: Cuesta Fernández, Sociogénesis de una disciplina escolar (código disciplinar); Goodson, Currículo: teoria e história; Manifesto dos Pioneiros da Educação Nova (1932); Soares, Alfabetização e letramento.

---

## VA-2133 · Pontos que mais caem: PEPS e os cuidados na armazenagem
`pontos-administracao-materiais-2` · Administração de materiais · 6 questões · lote 0
<!-- fila n=505 -->

1. **abertura**
   - "Quatro pontos de almoxarifado: como sai o material, como se guarda e que papel acompanha a compra."
   - _tela:_ **cartão**: porta de almoxarifado azul abrindo, com prateleiras e um carrinho de carga.
2. **peps**
   - "PEPS quer dizer primeiro que entra, primeiro que sai. O material mais antigo, mais perto do vencimento, é usado antes."
   - "O contrário é o UEPS, último que entra, primeiro que sai. E há o custo médio, que mistura os preços."
   - _tela:_ **fluxograma** de esteira: caixas entram pela esquerda com datas e a mais antiga sai primeiro pela direita. Fala 2: a esteira inverte para mostrar o UEPS.
3. **cuidados**
   - "Armazenar bem é usar o espaço nas três dimensões, permitir movimentação rápida e conservar o material. Para isso, é preciso conhecer o comportamento de cada material: o que estraga com calor, umidade ou peso."
   - "E controlar o custo da armazenagem também importa."
   - _tela:_ **classificação em caixas**: prateleira em 3D com setas de altura, largura e profundidade. Fala 2: ícones de termômetro, gota e peso sobre caixas diferentes.
4. **beneficios**
   - "Uma boa armazenagem deixa cada item fácil de identificar, mantém as informações do estoque em dia, preserva a qualidade e ajuda o sistema PEPS a funcionar."
   - _tela:_ **tabela comparativa**: almoxarifado bagunçado × organizado, com etiquetas e código em cada caixa.
5. **compra-publica**
   - "Numa compra pública, o caminho é: licitação, contrato, entrega e recebimento. Na entrega, o documento que acompanha os bens e transfere a posse é a nota fiscal."
   - _tela:_ **linha do tempo** da compra: edital → julgamento → homologação → contrato → entrega com nota fiscal, que pisca no último passo.

**Resumo:** "PEPS: o mais antigo sai primeiro" · "Use as três dimensões" · "Na entrega, nota fiscal".

> Questões-alvo: f8c8684e-e482-5fbc-8051-4c48da64dd43, 01554d9b-4bc2-5482-b240-9bed7b0b25f1, 07aa1a49-f9d9-5b60-a1f6-0f6edc98eb20, d2015670-ae58-564f-87ea-80e1b0442c32, b3cca48b-5953-5427-b544-3c9cb43db031, 3f2c9a84-46bb-5b57-a8be-7f628da94e44
> Fonte: Viana, Administração de materiais; Dias, Administração de materiais; Lei 14.133/2021, art. 140 (recebimento do objeto). Sem norma específica para armazenagem.

---

## VA-2134 · Pontos que mais caem: compras, tombamento e modais de transporte
`pontos-administracao-materiais-3` · Administração de materiais · 6 questões · lote 0
<!-- fila n=506 -->

1. **abertura**
   - "Quatro pontos de materiais e patrimônio: do pedido de compra ao transporte."
   - _tela:_ **cartão**: uma etiqueta de patrimônio azul com código de barras girando na tela.
2. **compras**
   - "A função compras adquire bens e serviços com a qualidade certa, no prazo certo e ao menor custo possível. O objetivo é minimizar o custo, nunca maximizar."
   - "As etapas: receber a necessidade, pesquisar fornecedores, cotar, negociar, emitir o pedido e acompanhar até a entrega."
   - _tela:_ **fluxograma** de seis passos com um relógio, um selo de qualidade e um cifrão descendo ao longo da linha.
3. **nota-fiscal**
   - "Quando o material comprado chega, o documento que obrigatoriamente o acompanha é a nota fiscal. Edital, contrato e homologação ficam no processo, não na caixa."
   - _tela:_ **cartão**: um caminhão descarregando caixas com a nota fiscal presa na primeira; edital e contrato ficam numa pasta ao fundo.
4. **tombamento**
   - "Tombamento de bens é dar entrada de um bem permanente no controle patrimonial. O bem recebe um número e uma plaqueta, e passa a ser acompanhado até a baixa."
   - "Não confundir com o tombamento do patrimônio cultural, que protege prédios históricos."
   - _tela:_ **linha do tempo** da vida do bem: chegada → número de tombo e plaqueta → uso e inventário → baixa. Fala 2: um prédio histórico aparece com o rótulo "outro tombamento".
5. **modais**
   - "Os modais de transporte são cinco: rodoviário, ferroviário, aquaviário, aéreo e dutoviário. O rodoviário é o mais usado no país e faz porta a porta, com custo fixo baixo."
   - "Mas para longas distâncias e grandes volumes, trem e navio são mais competitivos."
   - _tela:_ **mapa animado** do Brasil com caminhão, trem, navio, avião e duto, cada um traçando sua rota. Fala 2: uma régua de distância mostra o caminhão perdendo para o trem e o navio.

**Resumo:** "Comprar: qualidade, prazo e menor custo" · "Tombar é registrar o bem permanente" · "Rodoviário: porta a porta, não longa distância".

> Questões-alvo: 10f30110-99ec-5a03-ad31-bd5bfb18aaf6, bf101e53-bc2a-5621-98b4-ba9578d9697d, 467620af-7ce3-5e2a-a524-07dd7c980c58, 585d5f2d-9160-5d1f-963a-a383c742417f, 2ce712d5-ee34-5b07-bc92-1b0983ea395d, 8aa59bd0-82df-51e3-ae68-a353dcd60174
> Fonte: Dias, Administração de materiais; Ballou, Logística empresarial; MCASP (controle patrimonial de bens móveis). Sem norma específica.

---

## VA-2135 · Pontos que mais caem: comunicação e atendimento na secretaria
`pontos-atendimento-publico-1` · Atendimento ao público · 6 questões · lote 0
<!-- fila n=507 -->

1. **abertura**
   - "Seis pontos de atendimento e comunicação, muito cobrados para quem trabalha em secretaria."
   - _tela:_ **cartão**: um balcão de secretaria azul com um pai e um aluno chegando.
2. **netiqueta**
   - "Netiqueta são as boas maneiras na internet. Escrever tudo em maiúsculas parece grito, e repassar boato sem conferir é falta grave."
   - _tela:_ **tabela comparativa**: mensagem em CAIXA ALTA (com ondas de som) × mensagem normal; um selo "confira a fonte" sobre um link.
3. **secretaria**
   - "A secretaria é o primeiro contato da família com a escola. Boas práticas: ouvir, se colocar no lugar do outro, informar com clareza e educação, e agir com ética."
   - "Ficar irritado com o público é exatamente o que não se faz."
   - _tela:_ **classificação em caixas**: quatro caixas verdes (ouvir, empatia, clareza, ética) e uma vermelha (irritação) que se apaga.
4. **o-que-proporciona**
   - "Quem se sente ouvido e respeitado leva uma boa imagem e espalha isso. O bom atendimento valoriza a pessoa e a instituição."
   - _tela:_ **fluxograma**: atendimento bom → pessoa satisfeita → imagem positiva da escola, com estrelas surgindo.
5. **qualidades**
   - "Qualidades da comunicação eficiente: presteza, clareza, empatia e polidez. Desatenção é o oposto."
   - _tela:_ **pirâmide e níveis**: as quatro qualidades empilhadas; "desatenção" tenta entrar e cai.
6. **nao-verbal**
   - "Comunicação verbal usa palavras, faladas ou escritas. A não verbal fala pelo corpo: expressões do rosto, gestos e postura. E ela muda a impressão de quem é atendido."
   - _tela:_ **tabela comparativa**: verbal (balão de fala e papel) × não verbal (rosto, mãos, postura).
7. **tipos**
   - "Comunicação interpessoal acontece entre pessoas. A organizacional é a da instituição com seus públicos, por canais oficiais."
   - _tela:_ **classificação em caixas**: duas pessoas conversando × prédio emitindo comunicados.

**Resumo:** "Ouvir, empatia, clareza e ética" · "Não verbal: rosto, gesto e postura" · "Interpessoal é entre pessoas".

> Questões-alvo: 40556d48-32df-5e43-a56b-1f86f495d395, 0be9d43f-65d3-549c-8da6-1fd87f757cf3, 86b36b75-badc-5651-bc2b-9fd8f520cbb6, 4eb26847-8fe1-5045-9f52-561749acc36d, af910200-677b-59e8-83b9-a1e73a0c38d1, 1aa7f215-988b-5f72-8d8e-bd54973c1365
> Fonte: Lei 13.460/2017, art. 5º (diretrizes do atendimento ao usuário, planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13460.htm); Kunsch, Comunicação organizacional. Conteúdo conceitual.

---

## VA-2136 · Pontos que mais caem: folha de pagamento, juros e código Q
`pontos-departamento-pessoal-folha-pagamento-1` · Departamento pessoal e folha de pagamento · 6 questões · lote 0
<!-- fila n=508 -->

1. **abertura**
   - "Cinco pontos que vieram juntos na prova do administrativo: folha de pagamento, um pouco de matemática e o código usado no rádio."
   - _tela:_ **cartão**: um holerite azul, uma calculadora e um rádio comunicador lado a lado.
2. **folha-obrigacoes**
   - "A empresa é obrigada a fazer a folha de pagamento de todos os segurados que trabalham para ela, mês a mês, e guardar os registros. Hoje essas informações vão para o eSocial."
   - _tela:_ **cartão de lei**: "Lei 8.212/1991, art. 32" com um calendário mensal e o logotipo genérico de envio digital. ⚖️
3. **folha-como-funciona**
   - "A folha soma os proventos, como salário, horas extras e adicionais, e tira os descontos, como a contribuição ao INSS, o imposto de renda na fonte, faltas e a parte do vale-transporte."
   - "O FGTS é depositado pelo empregador e não sai do salário do empregado."
   - _tela:_ **tabela comparativa** em forma de holerite: coluna verde "proventos" e vermelha "descontos", com o líquido no rodapé. Fala 2: um cofrinho "FGTS" sai do lado da empresa.
4. **juros**
   - "Nos juros simples, a taxa incide sempre sobre o capital inicial. Mil reais a dois por cento ao mês rendem vinte reais todo mês."
   - "Nos compostos, a taxa incide sobre o capital mais os juros já acumulados: é juros sobre juros."
   - _tela:_ **contador e percentuais**: duas escadas, uma com degraus iguais (simples) e outra com degraus crescendo (compostos).
5. **probabilidade**
   - "Probabilidade numa escolha aleatória: um caso favorável sobre o total de opções. Se há quatro caminhos e só um é o certo, a chance de acertar no chute é um em quatro, vinte e cinco por cento."
   - _tela:_ **classificação em caixas**: quatro portas, uma com estrela; a fração 1/4 vira 25% no contador.
6. **codigo-q**
   - "O código Q é usado no rádio por polícias, socorro e segurança. Alguns que caem: QAP é 'na escuta', QSL é 'entendido', QTH é 'local', QRL é 'estou ocupado'."
   - _tela:_ **classificação em caixas**: cartões com o código de um lado e o significado do outro, virando em sequência. ⚖️

**Resumo:** "Folha: proventos menos descontos" · "Simples sobre o capital; composto sobre juros" · "QSL é entendido".

> Questões-alvo: a417b7f5-f6d4-5b84-b69d-af96266c07cf, 0c0d5510-e182-5f1d-b8d2-2f17e37c8b56, b8c6c453-8d16-582d-8557-74ee495125f0, 7170b9bb-de6c-55fd-8349-ff5ff1e4efa3, 25d1ddfa-1f6c-5f0c-9ea0-e6409fb1d5c9, 40cb2517-9100-5076-9b26-b047c68bc47d
> Fonte: Lei 8.212/1991, art. 32, I (planalto.gov.br/ccivil_03/leis/l8212cons.htm); Decreto 3.048/1999, art. 225; Lei 8.036/1990, art. 15 (FGTS); código Q da UIT (uso operacional). ⚖️ O código Q não tem norma nacional única: conferir a tabela usada pela banca.

---

## VA-2137 · Pontos que mais caem: responsabilidade do Estado, tombamento e LINDB
`pontos-direito-administrativo-2` · Direito administrativo · 6 questões · lote 0
<!-- fila n=509 -->

1. **abertura**
   - "Cinco pontos de direito administrativo. Comece pelo que mais cai: a responsabilidade civil do Estado."
   - _tela:_ **cartão**: martelo de juiz sobre um prédio público azul.
2. **responsabilidade**
   - "Pela Constituição, o Estado responde de forma objetiva pelos danos que seus agentes causarem nessa qualidade. A vítima não precisa provar culpa: basta o fato, o dano e a ligação entre eles."
   - "Mas há excludentes, como culpa exclusiva da vítima e força maior. Se o agente agiu como particular, fora da função, o Estado não responde. E contra o agente que agiu com dolo ou culpa cabe ação de regresso."
   - _tela:_ **fluxograma**: fato do agente → dano → nexo → indenização. Fala 2: três barreiras "culpa da vítima", "força maior", "fora da função" interrompem a seta; uma seta de volta "regresso" vai do Estado ao agente. ⚖️
3. **tombamento-servidao**
   - "Tombamento e servidão administrativa são intervenções que restringem a propriedade, sem tirar o dono. O tombamento protege o patrimônio histórico e cultural, como uma fachada antiga."
   - "A servidão permite usar um imóvel para um serviço público, como passar uma linha de energia."
   - _tela:_ **tabela comparativa**: casarão com selo "tombado" × terreno cortado por torres de energia com selo "servidão". As chaves da casa continuam com o dono nas duas.
4. **perfeicao-validade-eficacia**
   - "Ato perfeito é o que completou o ciclo de formação. Válido é o que está de acordo com a lei. Eficaz é o que já pode produzir efeitos."
   - _tela:_ **classificação em caixas**: três selos sobre o mesmo documento: "ciclo completo", "conforme a lei", "pronto para efeitos".
5. **contratos**
   - "Contrato administrativo é o acordo da Administração para atender ao interesse público, com cláusulas exorbitantes: ela pode alterar e extinguir sozinha, fiscalizar e aplicar sanções."
   - _tela:_ **pirâmide e níveis**: Administração acima do contratado, com quatro poderes saindo como setas.
6. **lindb**
   - "A Lei treze mil seiscentos e cinquenta e cinco, de dois mil e dezoito, mudou a LINDB. Quem decide não pode se apoiar só em valores abstratos: tem que considerar as consequências práticas."
   - "Deve levar em conta as dificuldades reais do gestor, prever transição quando muda entendimento, e o agente só responde pessoalmente por dolo ou erro grosseiro."
   - _tela:_ **cartão de lei** com os arts. 20, 22, 23 e 28 da LINDB, cada um acendendo com um ícone (balança, gestor com pilha de papel, ponte, carimbo "erro grosseiro").

**Resumo:** "Estado responde objetivamente" · "Perfeito, válido, eficaz" · "LINDB: consequências práticas".

> Questões-alvo: cd6bf574-613f-5cd3-8f87-eb3a12012a2c, b5fc4362-9e29-59e1-a035-b413a4625d73, 4eb181ae-4b4d-5a9f-8bcd-7e37d5f68d3a, 22c041b8-d0c8-5000-b717-88cb4c77ab9e, df0d13b7-13fa-5fde-93c1-847b4d5fc8fc, 3869c2a3-4fd0-594e-9efb-682d88ab1d25
> Fonte: CF/1988, art. 37, §6º; Decreto-Lei 25/1937 (tombamento); Lei 14.133/2021, art. 104; Decreto-Lei 4.657/1942 (LINDB) com a Lei 13.655/2018, arts. 20 a 30 (planalto.gov.br/ccivil_03/decreto-lei/del4657.htm); Di Pietro, Direito Administrativo. ⚖️ Conferir o entendimento atual do STF sobre omissão do Estado.

---

## VA-2138 · Pontos que mais caem: clima organizacional, recrutamento e admissão
`pontos-gestao-pessoas-1` · Gestão de pessoas · 6 questões · lote 0
<!-- fila n=510 -->

1. **abertura**
   - "Quatro pontos de gestão de pessoas, do clima da equipe à chegada do novo servidor."
   - _tela:_ **cartão**: um termômetro azul sobre um escritório com pessoas trabalhando.
2. **clima**
   - "Clima organizacional é a atmosfera que as pessoas percebem no trabalho. Ele afeta motivação, desempenho e satisfação."
   - "É favorável quando atende às necessidades das pessoas, e desfavorável quando as frustra. Salário, chefia, desenvolvimento e relações entre colegas pesam no clima."
   - _tela:_ **contador e percentuais**: o termômetro sobe quando entram ícones de reconhecimento e desce quando entram ícones de frustração. Fala 2: quatro fatores orbitam o termômetro.
3. **recrutamento**
   - "Recrutar é atrair candidatos. Pode ser interno, com quem já está na organização, ou externo. Fontes comuns: a própria empresa, outras empresas, escolas, universidades e agências."
   - "Índice de absenteísmo não é fonte de recrutamento: é medida de faltas."
   - _tela:_ **classificação em caixas**: "interno" e "externo", com as fontes caindo nas caixas; um gráfico de faltas é barrado.
4. **admissao-integracao**
   - "Depois da seleção vem a admissão: comunicar o resultado, conferir documentos, exame médico e registro. Em seguida, a integração apresenta a organização, as regras e a equipe ao novato."
   - _tela:_ **linha do tempo** do novato: aprovado → documentos → exame → registro → integração com crachá.
5. **servico-publico**
   - "No serviço público, a regra é o concurso, pela Constituição. A admissão no cargo passa por três atos: nomeação, posse e entrada em exercício. Os prazos de cada um estão no estatuto de cada ente."
   - _tela:_ **fluxograma** de três passos com ícones: diário oficial (nomeação), assinatura (posse), mesa de trabalho (exercício). ⚖️

**Resumo:** "Clima: como as pessoas percebem o trabalho" · "Recrutamento interno e externo" · "Nomeação, posse e exercício".

> Questões-alvo: 86e6849d-5425-5275-9b2d-b3d864def978, cedcba07-aa63-5401-b139-2be50ef3d9e1, 833634a5-1497-5e7a-9cf1-d78f99469fa1, c15a11e9-d3e2-5916-8fcc-7e11e4a92c70, 7b286242-a121-579a-a0e3-c7bcce71249e, af481c0d-b06e-5fcf-91bf-5c9a457dff8f
> Fonte: Chiavenato, Gestão de pessoas e Recursos humanos; CF/1988, art. 37, II. Ensinado pela regra geral, sem estatuto de ente específico.

---

## VA-2139 · Pontos que mais caem: planejamento da licitação, preço estimado e garantia
`pontos-licitacoes-lei-14-133-2` · Licitações (Lei 14.133/2021) · 6 questões · lote 0
<!-- fila n=511 -->

1. **abertura**
   - "Seis pontos da fase de planejamento da Lei catorze mil cento e trinta e três, a parte que vem antes da disputa."
   - _tela:_ **fluxograma** horizontal: fase preparatória (acesa) → divulgação do edital → propostas → julgamento → habilitação → recursos → homologação.
2. **edital**
   - "O ato que torna pública a disputa e dá início à fase externa é o edital. Circular, portaria e ata não fazem esse papel."
   - _tela:_ **cartão** do edital sendo carimbado "publicado", com circular, portaria e ata esmaecidas atrás.
3. **planejamento**
   - "A fase preparatória é planejamento. Ela se alinha ao plano de contratações anual e às leis do orçamento, e pensa em tudo que pode interferir na contratação."
   - _tela:_ **pirâmide e níveis**: orçamento na base, plano de contratações anual no meio, processo de compra no topo.
4. **documentos**
   - "Os documentos dessa fase: o estudo técnico preliminar, que mostra o problema e a melhor solução; o termo de referência, que descreve o objeto e traz os critérios de medição e de pagamento; e, nas obras, o anteprojeto ou os projetos básico e executivo, além da matriz de riscos."
   - _tela:_ **classificação em caixas**: quatro pastas azuis (ETP, termo de referência, projetos, matriz de riscos); a régua e o cifrão "medição e pagamento" entram na pasta do termo de referência.
5. **preco**
   - "Para estimar o preço, a lei dá parâmetros: painéis oficiais de preços, contratações parecidas do poder público no último ano, mídia especializada e sites de referência, pesquisa direta com pelo menos três fornecedores e a base nacional de notas fiscais."
   - _tela:_ **classificação em caixas**: cinco fontes de preço com ícones; uma sexta, fora da lista, tenta entrar e é barrada. ⚖️
6. **mao-de-obra**
   - "Em serviço contínuo com mão de obra exclusiva, como limpeza, o edital segue as regras gerais do artigo vinte e cinco. E a habilitação pode vir antes das propostas, desde que a decisão seja motivada e mostre o benefício."
   - _tela:_ **fluxograma**: julgamento e habilitação trocam de lugar com um carimbo "ato motivado".
7. **garantia**
   - "A garantia: quem escolhe a modalidade é o contratado. Em regra vai até cinco por cento, até dez nas contratações complexas, e até trinta nas obras de grande vulto."
   - "Em contrato contínuo com mais de um ano, a conta é sobre o valor anual. E a garantia é devolvida, atualizada, depois da execução fiel do contrato."
   - _tela:_ **contador e percentuais** com três barras (5%, 10%, 30%). Fala 2: um cofre devolve a garantia com uma setinha de correção.

**Resumo:** "Edital abre a fase externa" · "Termo de referência traz medição e pagamento" · "Garantia: 5%, 10% ou 30%".

> Questões-alvo: 9f9a3053-cf61-50f0-9e37-b4d8aa5fc829, 4c6da796-b7ec-510e-899f-e8bbfe7b8ee0, 5989fec3-e31b-52ec-b132-068385ec4bb7, bd4d0169-f154-5031-b2ed-51e4f621f632, e6e95798-d878-57e2-8926-0cd9149aa6b2, 56c31f70-b498-56d0-be32-15a5208076c2
> Fonte: Lei 14.133/2021, arts. 6º, XX a XXV, 17, §1º, 18, 23, §1º, 25, 96 a 101 (planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm); IN SEGES/ME 65/2021 (pesquisa de preços). ⚖️ Conferir os parâmetros do art. 23 e eventual atualização da IN.

---

## VA-2140 · Pontos que mais caem: eleição do prefeito e código de posturas
`pontos-lei-organica-municipal-1` · Lei Orgânica Municipal · 5 questões · lote 0
<!-- fila n=513 -->

1. **abertura**
   - "Quatro pontos de lei orgânica e de posturas municipais. Cada município tem a sua, mas as regras de base vêm da Constituição e se repetem."
   - _tela:_ **cartão**: um livro "Lei Orgânica" genérico com a Constituição atrás, como a base de onde ele sai. Nenhum município citado.
2. **eleicao**
   - "Prefeito e vice são eleitos juntos, na mesma chapa, no primeiro domingo de outubro do ano anterior ao fim do mandato."
   - "Segundo turno só existe em municípios com mais de duzentos mil eleitores, no último domingo de outubro."
   - _tela:_ **linha do tempo** de outubro com o primeiro domingo destacado e um calendário opcional do último domingo marcado "mais de 200 mil eleitores". Fala 1: uma chapa com dois rostos vira um só bloco.
3. **prefeito**
   - "Pelas leis orgânicas, ao prefeito cabe propor projetos de lei, sancionar, promulgar e vetar as leis aprovadas pela Câmara Municipal, e regulamentar as leis por decreto."
   - _tela:_ **classificação em caixas**: quatro carimbos do prefeito (propor, sancionar, vetar, regulamentar) sobre um projeto que vem da Câmara.
4. **sancoes**
   - "Sanção administrativa é a que a própria prefeitura aplica: multa, apreensão de bens, interdição e suspensão do alvará."
   - "Detenção é pena criminal. Só o juiz aplica, por lei penal. O código de posturas não prende ninguém."
   - _tela:_ **tabela comparativa**: "administrativa" (carimbo da prefeitura, quatro ícones) × "penal" (grade e martelo do juiz).
5. **propaganda**
   - "Publicidade nas vias públicas depende de licença do município, que pode cobrar taxa. E os códigos de posturas costumam proibir propaganda sonora perto de locais que precisam de sossego, como hospitais, escolas e asilos."
   - _tela:_ **mapa animado** de um bairro genérico com círculos de silêncio em volta de hospital, escola e asilo; um carro de som para na borda do círculo.

**Resumo:** "Eleição: 1º domingo de outubro" · "2º turno: mais de 200 mil eleitores" · "Posturas multam, não prendem".

> Questões-alvo: 1f53c26d-9774-5442-871e-aa1fbd3f76ad, 650f0bf8-9714-5660-8454-28650093400d, d5d6bf2a-174b-5feb-a706-8ec42511d066, 484b1334-3917-54c4-86ff-d205e5b0be0a, b491559d-c1c0-5eee-9025-d05655ab01fb
> Fonte: CF/1988, arts. 29, I e II, 30 e 77; Lei 9.504/1997, arts. 1º e 3º (planalto.gov.br/ccivil_03/leis/l9504.htm); CF, art. 5º, XXXIX e LIV (só lei penal e juiz impõem pena). As questões citam a lei orgânica e o código de posturas de outra cidade: o vídeo ensina a regra geral e diz que distâncias e prazos variam em cada município.

---

## VA-2141 · Pontos que mais caem: comunicação organizacional e pública
`pontos-comunicacao-organizacional-1` · Comunicação organizacional · 7 questões · lote 0
<!-- fila n=518 -->

1. **abertura**
   - "Cinco pontos de comunicação nas organizações, públicas e privadas."
   - _tela:_ **cartão**: prédio azul emitindo ondas de comunicação para pessoas dentro e fora dele.
2. **comunicacao-publica**
   - "Comunicação pública segue legalidade, impessoalidade e transparência. A Lei de Acesso à Informação manda divulgar dados de interesse público mesmo sem pedido."
   - "E a Política Nacional de Linguagem Simples, de dois mil e vinte e cinco, manda o poder público escrever de um jeito que o cidadão entenda. Vocabulário simples, objetivo e educado; nada rebuscado."
   - _tela:_ **cartão de lei** com a LAI (Lei 12.527/2011) e a lei da linguagem simples; uma frase cheia de juridiquês se transforma numa frase curta. ⚖️
3. **redes-sociais**
   - "As redes sociais viraram canal oficial das organizações: são rápidas, têm alcance e permitem conversa com o público. Por isso precisam de planejamento e de resposta."
   - _tela:_ **fluxograma**: postagem → alcance → comentários → resposta da organização, num celular.
4. **elementos**
   - "Todo processo de comunicação tem emissor, mensagem, canal, receptor, código e retorno, o feedback. E começa com um propósito."
   - "Numa campanha, o primeiro passo é o diagnóstico: conhecer o público e a situação. Só depois vêm as peças, a divulgação e a avaliação."
   - _tela:_ **linha do tempo** da campanha: diagnóstico (aceso) → planejamento → peças → veiculação → avaliação. Os elementos aparecem como peças num diagrama.
5. **ruido-receptor**
   - "O ruído também vem de quem recebe: desatenção, preconceito, cansaço, falta de conhecimento do assunto, ouvir só o que quer."
   - _tela:_ **classificação em caixas**: cinco nuvens cinza em volta da cabeça do receptor, cada uma com um tipo de ruído.
6. **interna**
   - "Comunicação interna organizada evita boato, a famosa rádio-peão. A saída é um plano integrado, com canais de escuta e fluxo de informação nos dois sentidos."
   - _tela:_ **tabela comparativa**: organograma com setas só descendo (riscado) × setas subindo e descendo com balões de escuta.

**Resumo:** "Comunicação pública: transparente e simples" · "Campanha começa pelo diagnóstico" · "Comunicação interna é de mão dupla".

> Questões-alvo: 269998a9-f61d-5d0b-9ba5-82fb9bea51f9, a7cf9956-d227-51dd-9b41-9645c52e0e1d, 13b28401-9921-5c79-8692-a58bcef18e52, bedc7878-1502-5774-a344-acabc578e35f, f4ee5a1e-e0f2-5902-9a95-d0ecc191927b, c5fcd158-d967-5172-ab13-8c78fc6b16b9, 57d52b4c-cad3-5efb-b7ad-daedef909fab
> Fonte: CF/1988, art. 37, caput e §1º; Lei 12.527/2011, arts. 3º e 8º (planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm); Lei 15.263/2025 (Política Nacional de Linguagem Simples); Kunsch, Planejamento de relações públicas na comunicação integrada. ⚖️ Conferir número e texto da lei da linguagem simples no planalto.gov.br.

---

## VA-2142 · Pontos que mais caem: juros, dívida ativa, contas de compensação e extraorçamentário
`pontos-contabilidade-publica-5` · Contabilidade pública · 7 questões · lote 0
<!-- fila n=519 -->

1. **abertura**
   - "Cinco pontos de contabilidade pública. Em cada um, pergunte duas coisas: mexe no orçamento? Mexe no patrimônio?"
   - _tela:_ **tabela comparativa** fixa de duas colunas, "orçamentário" e "patrimonial", com uma luz que acende em cada coluna conforme a fala.
2. **juros**
   - "Pagar uma fatura atrasada com juros de mora: os juros são despesa orçamentária, porque precisam de empenho, e também variação patrimonial diminutiva, porque o patrimônio diminui."
   - "Já a amortização de uma dívida é despesa orçamentária, mas no patrimônio é só troca: sai dinheiro e sai a dívida."
   - _tela:_ **tabela comparativa**: linha "juros" acende as duas colunas; linha "amortização" acende só a orçamentária, com um sinal de "troca" na patrimonial.
3. **enfoque-patrimonial**
   - "No enfoque patrimonial vale a competência: a variação patrimonial aumentativa ou diminutiva entra quando o fato acontece. No orçamentário, a despesa é a empenhada no exercício."
   - "Por isso o mesmo gasto pode aparecer em meses diferentes nos dois enfoques."
   - _tela:_ **linha do tempo** de dois meses com dois marcadores diferentes para o mesmo gasto: "empenho" num mês e "VPD" no outro.
4. **compensacao**
   - "Atos potenciais, que ainda podem afetar o patrimônio, como contratos e convênios a executar, garantias dadas e bens de terceiros sob guarda, ficam nas contas de compensação."
   - _tela:_ **cartão**: o balanço patrimonial com uma faixa extra embaixo, "contas de compensação", onde caem um contrato, um selo de garantia e uma caixa de terceiros.
5. **divida-ativa**
   - "Receber dívida ativa: o principal é receita orçamentária, mas no patrimônio é só troca, porque o crédito já estava registrado no ativo. Os juros e a multa cobrados junto são receita orçamentária e também aumentam o patrimônio."
   - _tela:_ **fluxograma**: crédito inscrito no ativo → recebimento → caixa. Fala 1: seta de troca no principal. Fala 2: os encargos entram com um "+" verde na coluna patrimonial.
6. **extraorcamentario**
   - "Ingresso extraorçamentário é dinheiro que entra só de passagem: cauções, depósitos de terceiros, retenções e a ARO. Ele não está no orçamento e vai ser devolvido."
   - "Na ARO, o ingresso e a devolução do principal são extraorçamentários; os juros, orçamentários."
   - _tela:_ **classificação em caixas**: uma caixa "de passagem" com caução, depósito, retenção e ARO; uma seta de saída na mesma caixa. Fala 2: só os juros pulam para a caixa "orçamentário".

**Resumo:** "Juros: orçamentário e patrimonial" · "Atos potenciais: contas de compensação" · "ARO: principal extra, juros dentro".

> Questões-alvo: 5bec63d1-b098-522f-a7fb-091d0eb31a01, 66b9849a-cfb1-50f9-aed6-d03ba8e60e69, 75eb49ba-b82e-510d-8cdc-c879211e25dc, 590076f9-248f-5a6d-9901-28f4a09a9ae7, 7ab1f1b3-751a-503c-bd99-40cc746153da, 3845f7cc-f824-5199-bf62-110d1b214c94, 3d8c3f6b-15f7-58fc-915d-06f00fc27826
> Fonte: Lei 4.320/1964, arts. 3º, 35, 39 e 105, §5º (planalto.gov.br/ccivil_03/leis/l4320.htm); MCASP, 11ª ed. (Tesouro Nacional), Partes I, III e V. ⚖️ Conferir a edição vigente do MCASP.

---

## VA-2143 · Pedagogia histórico-crítica e prática pedagógica
`pedagogia-historico-critica-pratica-pedagogica` · Fundamentos da educação · 5 questões · lote 0
<!-- fila n=522 -->

1. **saviani**
   - "A Pedagogia Histórico-Crítica foi criada por Dermeval Saviani. A ideia central: a escola existe para socializar o conhecimento sistematizado, a ciência, a arte, a filosofia, com quem mais precisa dele."
   - "Esse saber é ferramenta de emancipação. Por isso a escola não é neutra e o professor não pode deixar a aprendizagem acontecer sozinha."
   - _tela:_ **cartão**: um baú aberto com ciência, arte e filosofia passando para as mãos de alunos. Fala 2: os carimbos "neutralidade" e "espontaneísmo" são riscados.
2. **pratica-mediacao**
   - "Nessa visão, a prática pedagógica é mediação intencional entre o conhecimento sistematizado e a formação humana. Não é técnica neutra nem foco só em nota."
   - _tela:_ **fluxograma**: conhecimento sistematizado → professor (mediador) → formação humana, com a palavra "intencional" sobre a seta.
3. **curriculo-poder**
   - "O currículo não é lista técnica. Analisar o currículo é perguntar quais conhecimentos são valorizados, legitimados ou deixados de fora, e por quê. Cultura, identidade e poder entram nessa conversa."
   - _tela:_ **classificação em caixas**: três pilhas de livros, uma "valorizado", outra "legitimado", e uma no chão "excluído", com uma lupa de pergunta.
4. **interdisciplinaridade**
   - "Interdisciplinaridade é integrar os saberes sem apagar o que cada disciplina tem de próprio. Não elimina as disciplinas e não é só pôr conteúdos lado a lado."
   - _tela:_ **tabela comparativa**: justaposição (blocos encostados) × integração (blocos encaixados, cada um com sua cor).
5. **freire**
   - "E Paulo Freire, Patrono da Educação Brasileira, é a grande referência da pedagogia crítica, com a educação dialógica e libertadora. Saviani e Freire são autores diferentes, mas ambos críticos."
   - _tela:_ **tabela comparativa** com Saviani e Freire lado a lado: "saber sistematizado" × "diálogo e conscientização", e um elo "pedagogia crítica" entre eles.

**Resumo:** "Saviani: socializar o saber sistematizado" · "Prática é mediação intencional" · "Freire, Patrono da Educação".

> Questões-alvo: b186c5c7-4d3b-5350-afe4-3d7be3611e88, bbba6997-180b-5a8f-a3cc-2ed037e8cd19, cd2d1c89-2f6f-574d-8714-4e8a93222719, 4a703f7c-9e0b-548d-a386-0ca5936a5531, 5111003a-538b-5890-a09d-5625d09f8114
> Fonte: Saviani, Pedagogia histórico-crítica: primeiras aproximações; Lei 12.612/2012 (Freire Patrono da Educação Brasileira, planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12612.htm); Silva, Documentos de identidade (currículo); Fazenda, Interdisciplinaridade.

---

## VA-2144 · Pontos que mais caem: família, violência, Dewey, Behrens e livro didático
`pontos-didatica-avaliacao-3` · Didática e avaliação · 5 questões · lote 0
<!-- fila n=523 -->

1. **abertura**
   - "Cinco pontos de didática e convivência escolar. Aqui, o certo é quase sempre o coletivo e o crítico."
   - _tela:_ **cartão**: pátio de escola desenhado a giz com cinco bandeirinhas.
2. **violencia**
   - "Violência na escola é demanda real e é responsabilidade de todos: equipe, famílias e rede de proteção. Evitar o assunto ou empurrar só para a família não resolve."
   - _tela:_ **fluxograma** em roda: escola, família, rede de proteção e comunidade de mãos dadas em volta de um aluno.
3. **familia-escola**
   - "A formação integral depende da parceria entre família, escola e comunidade. A família não é visita só de reunião: participa do processo."
   - _tela:_ **cartão**: duas casas (lar e escola) ligadas por uma ponte com pessoas indo e vindo.
4. **dewey**
   - "Para Dewey, a escola é laboratório de democracia. Aprende-se pela experiência e em coletivo, por exemplo com projetos interdisciplinares."
   - _tela:_ **classificação em caixas**: quatro alunos em volta de uma maquete de projeto, com a palavra "democracia" sobre a mesa.
5. **behrens**
   - "Marilda Behrens compara dois paradigmas. O conservador, que vem da ciência de Newton e Descartes, fragmenta o saber e reúne as pedagogias tradicional, escolanovista e tecnicista."
   - "O emergente é sistêmico e defende produção de conhecimento com autonomia, crítica e pesquisa, juntando a visão holística, a progressista e o ensino com pesquisa."
   - _tela:_ **tabela comparativa** que se monta: conservador (peças separadas) × emergente (rede interligada), com os nomes das abordagens entrando em cada lado.
6. **livro-didatico**
   - "O livro didático é instrumento de consulta e de estudo, um apoio ao planejamento. Não é o único recurso da aula e não substitui o professor."
   - _tela:_ **cartão**: um livro aberto numa mesa junto com mapa, jogo e computador, todos como apoio.

**Resumo:** "Violência: responsabilidade coletiva" · "Dewey: escola como laboratório de democracia" · "Behrens: do conservador ao emergente".

> Questões-alvo: 50f8394e-eece-54fa-a180-f02789507781, 4b2fb264-4545-5a6b-abd5-d5fe9aa47cb6, bab8f899-2adf-5c17-9a11-f155ee54dd80, 7a1dcd70-3bfd-56c8-8889-7b07cc8a0bd4, bda44b6f-5fdd-543c-8e5d-45bb891dfe78
> Fonte: Behrens, O paradigma emergente e a prática pedagógica (2013); Dewey, Democracia e educação; LDB, art. 12, IX e X (promoção da cultura de paz e combate à intimidação sistemática); Lei 13.185/2015 (bullying). ⚖️ Conferir incisos do art. 12 da LDB após a Lei 14.643/2023.

---

## VA-2145 · Pontos que mais caem: anti-ginástica, Balé Stagium e dança no Oriente
`pontos-ensino-arte-danca-3` · Ensino de arte e dança · 5 questões · lote 0
<!-- fila n=524 -->

1. **abertura**
   - "Quatro pontos de dança que aparecem na prova de arte e de instrutor de dança."
   - _tela:_ **cartão**: silhueta de bailarina em roxo girando sobre um palco vazio.
2. **consciencia-corporal**
   - "Técnicas de consciência corporal buscam mudar hábitos do corpo. A anti-ginástica, de Thérèse Bertherat, trabalha a musculatura posterior e a percepção do próprio corpo, sem movimentos mecânicos."
   - "Não confundir com a eutonia, de Gerda Alexander, que trabalha o tônus muscular."
   - _tela:_ **tabela comparativa**: anti-ginástica (corpo alongando as costas) × eutonia (corpo com ondas de tônus).
3. **stagium**
   - "O Balé Stagium, criado em mil novecentos e setenta e um por Marika Gidali e Décio Otero, manteve a técnica do balé clássico, mas aplicada a temas brasileiros."
   - "No regime militar, levou a dança a lugares variados, como praças, presídios e aldeias, com linguagem acessível, e driblou a censura."
   - _tela:_ **linha do tempo**: 1971 fundação → anos 1970 turnês pelo país. Fala 2: **mapa animado** do Brasil com pontos de apresentação acendendo em lugares inesperados.
4. **oriente**
   - "Na China antiga, a dança estava nas cortes imperiais, nas colheitas e nos rituais, ligada à ordem e à harmonia. No Japão, nasce de um mito: a dança diante da caverna que trouxe de volta a deusa do Sol."
   - _tela:_ **mapa animado** do Extremo Oriente com dois cartões: China (corte e colheita) e Japão (caverna e sol saindo).
5. **instrutor**
   - "O instrutor ou professor de dança forma, orienta e ensina técnicas; organiza mostras; capacita monitores; coordena oficinas; e promove a iniciação profissional de quem se destaca."
   - _tela:_ **classificação em caixas**: cinco atribuições com ícones; uma caixa "abster-se de promover iniciação" é barrada.

**Resumo:** "Anti-ginástica: Bertherat" · "Stagium: balé com tema brasileiro" · "Instrutor também forma para a profissão".

> Questões-alvo: f4111878-92b1-5529-b86c-539c9dbdbd6b, 47fde9d8-cf8d-5e5e-869e-9dcbd80322a3, 4d79c73d-4d99-5328-93d7-23ed92341925, f02f2f9d-f2bb-5134-a847-a29d18704040, bc5b2325-3027-5699-b181-83de66aa3d9e
> Fonte: Bertherat, O corpo tem suas razões; Portinari, História da dança (1989); Gidali e Otero, Balé Stagium. Atribuições do cargo seguem o edital de origem. Conteúdo doutrinário.

---

## VA-2146 · Pontos que mais caem: leis da educação e regime de colaboração
`pontos-legislacao-educacional-1` · Legislação educacional · 5 questões · lote 0
<!-- fila n=525 -->

1. **abertura**
   - "Cinco pontos de legislação educacional. Comece pelo mapa das leis."
   - _tela:_ **pirâmide e níveis**: CF no topo, LDB e PNE no meio, DCN e BNCC abaixo, planos estaduais e municipais na base.
2. **leis**
   - "A LDB é a Lei nove mil trezentos e noventa e quatro, de noventa e seis. O Plano Nacional de Educação é plano de dez anos. O de dois mil e quatorze foi a Lei treze mil e cinco."
   - "Orientam o currículo: BNCC, PNE, LDB, diretrizes nacionais e estaduais, e os planos estadual e municipal de educação."
   - _tela:_ **classificação em caixas**: cartões com número e apelido de cada lei; a palavra "decenal" sobre o PNE. ⚖️
3. **colaboracao**
   - "Na Constituição, União, estados e municípios organizam seus sistemas em regime de colaboração. Na prática, no Paraná, os anos iniciais do fundamental são quase todos das redes municipais, e os anos finais, da rede estadual."
   - _tela:_ **mapa animado** do Paraná com duas camadas: anos iniciais (municipais) e anos finais (estaduais), unidas por um aperto de mãos.
4. **afro-indigena**
   - "O artigo vinte e seis A da LDB torna obrigatório ensinar história e cultura afro-brasileira e indígena. O objetivo é ampliar as referências culturais e ajudar a construir identidades, valorizando a diversidade."
   - _tela:_ **cartão de lei** do art. 26-A com a linha do tempo: Lei 10.639/2003 (afro-brasileira) → Lei 11.645/2008 (inclui indígena).
5. **art-3**
   - "A Lei doze mil setecentos e noventa e seis acrescentou ao artigo terceiro da LDB um princípio novo: a consideração com a diversidade étnico-racial."
   - _tela:_ **cartão de lei** do art. 3º com o inciso XII entrando no fim da lista.

**Resumo:** "PNE é decenal" · "Colaboração entre redes" · "Art. 26-A: afro-brasileira e indígena".

> Questões-alvo: ec0a5497-b130-5665-a661-1a627abed937, 9ce3eb08-4f28-5970-a020-110861bae7f5, 027ad24a-4d58-5fb3-ab0b-ab3762d527e3, 5b8a6dd0-c99a-5bea-a340-962e16817797, feb9f2c8-19f8-5a24-b9d7-d192781bc3d4
> Fonte: CF/1988, arts. 211 e 214; LDB, arts. 3º, XII, 8º e 26-A (planalto.gov.br/ccivil_03/leis/l9394.htm); Lei 13.005/2014 (PNE); Referencial Curricular do Paraná (municipalização dos anos iniciais). ⚖️ O PNE 2014–2024 foi prorrogado e há novo PNE (Lei 15.388/2026, ver dados/autorais/educacao/resumos/novo-pne-lei-15388-2026.md): dizer qual está vigente na data da gravação.

---

## VA-2147 · Anulação e revogação: quem pode e por quê
`anulacao-revogacao-quem-pode` · Atos administrativos · 6 questões · lote 0
<!-- fila n=528 -->

1. **diferenca**
   - "Dois jeitos de desfazer um ato administrativo. Anulação é para o ato ilegal, com defeito. Revogação é para o ato legal que deixou de ser conveniente ou oportuno."
   - _tela:_ **tabela comparativa** que se monta: anulação (ícone de defeito, "ilegalidade") × revogação (ícone de relógio, "conveniência e oportunidade").
2. **quem-pode**
   - "Anular: a própria Administração deve, e o Judiciário também pode, quando provocado. Revogar: só a Administração, porque é juízo de mérito. O juiz não revoga ato de outro poder."
   - "É o que diz a Súmula quatrocentos e setenta e três do Supremo e a Lei nove mil setecentos e oitenta e quatro."
   - _tela:_ **classificação em caixas**: na coluna anulação, dois prédios (Administração e Judiciário); na coluna revogação, só o prédio da Administração. Fala 2: **cartão de lei** da Súmula 473 e do art. 53.
3. **efeitos**
   - "A anulação volta no tempo: desfaz os efeitos desde a origem. A revogação vale daqui para frente e respeita os direitos adquiridos."
   - _tela:_ **linha do tempo**: uma seta voltando ao início para a anulação; uma seta seguindo para frente a partir de hoje para a revogação.
4. **limites**
   - "A anulação de ato que beneficia alguém de boa-fé tem prazo: cinco anos. Se o ato atinge interesse de alguém, a pessoa tem direito de se defender antes."
   - "E o servidor que recebeu de boa-fé, por erro da Administração, em regra não precisa devolver o que já recebeu."
   - _tela:_ **contador e percentuais**: um cronômetro de 5 anos rodando ao lado do ato. Fala 2: um escudo "boa-fé" protege um envelope de pagamento. ⚖️
5. **relampago**
   - "Pergunta-relâmpago: o Judiciário pode revogar um ato da prefeitura porque achou a decisão ruim? Não. Pode anular se for ilegal, mas mérito é da Administração."
   - _tela:_ **pergunta-relâmpago**: martelo do juiz parado no ar, contador de três segundos, selo "só anula".

**Resumo:** "Ilegal: anula, efeito para trás" · "Inconveniente: revoga, efeito para frente" · "Juiz anula, não revoga".

> Questões-alvo: 00db2b93-45c0-5812-a5e4-20a457a05497, 628ad89e-3046-5968-956e-b347624fa56b, e287ab3c-95fd-5aca-8ced-7a49d3b553a9, 15c83f4d-0824-5254-a5d6-cba6af46e1e8, 1d54c7c2-4665-54f6-81ea-574401bcf0d6, 0cb561aa-9c92-582c-8f3b-79839752cfad
> Fonte: Súmula 473 do STF; Lei 9.784/1999, arts. 53 a 55 (planalto.gov.br/ccivil_03/leis/l9784.htm); STJ, Tema 531 (valores recebidos de boa-fé por erro de interpretação da Administração) e Tema 1009. ⚖️ Conferir a tese atual do STJ sobre devolução por erro operacional.

---

## VA-2148 · Pontos que mais caem: conceito e atributos do ato administrativo
`pontos-atos-administrativos-1` · Atos administrativos · 5 questões · lote 0
<!-- fila n=552 -->

1. **abertura**
   - "Quatro pontos de atos administrativos, com dois atributos que caem quase com as mesmas palavras."
   - _tela:_ **cartão**: carimbo azul "ato administrativo" batendo num papel em câmera lenta.
2. **definicao**
   - "A definição clássica, de Hely Lopes Meirelles: ato administrativo é a manifestação unilateral de vontade da Administração que adquire, resguarda, transfere, modifica, extingue e declara direitos ou impõe obrigações, para atender ao interesse público."
   - "Alvará, edital e ofício são documentos que podem conter atos, mas o conceito geral é o de ato administrativo."
   - _tela:_ **cartão de lei** com a definição; os sete verbos se acendem um a um. Fala 2: alvará, edital e ofício entram como exemplos menores dentro de uma caixa "ato administrativo".
3. **imperatividade**
   - "Imperatividade é o poder de impor obrigações ao cidadão, mesmo sem a concordância dele. Exemplo: a notificação para limpar um terreno."
   - _tela:_ **classificação em caixas**: P·A·T·I, com o I de imperatividade acendendo e uma seta de cima para baixo sobre um cidadão.
4. **presuncao**
   - "Presunção de legitimidade: o ato se presume conforme o direito até que se prove o contrário. Quem quer derrubar o ato é que tem de provar o defeito."
   - "Autoexecutoriedade é outra coisa: executar sem ordem do juiz. E tipicidade é o ato corresponder a uma figura prevista em lei."
   - _tela:_ **tabela comparativa** dos quatro atributos com uma frase-chave cada; o P recebe um selo "até prova em contrário".
5. **anular-convalidar**
   - "Se o ato tem ilegalidade que não tem conserto, o caminho é anular. Defeito sanável, que não prejudica ninguém, pode ser convalidado. Revogar é só para ato legal que deixou de ser conveniente."
   - _tela:_ **fluxograma** de decisão: ato com defeito? → sanável e sem prejuízo: convalidar; insanável: anular; sem defeito, mas inconveniente: revogar.

**Resumo:** "Manifestação unilateral de vontade" · "Imperatividade impõe; presunção vale até prova" · "Insanável se anula".

> Questões-alvo: 37e9d039-8139-5cb6-8562-e4003c7856b0, ef1f1df9-f6e6-5698-9126-ef99614567cd, 212a0376-7267-5b52-ab9f-b428addf91a2, 9d85c5f7-ae62-5b75-961c-64091077a421, f2b691e3-af42-5eaa-9c0b-0fbed1629f91
> Fonte: Hely Lopes Meirelles, Direito Administrativo Brasileiro; Di Pietro, Direito Administrativo; Lei 9.784/1999, arts. 53 e 55 (planalto.gov.br/ccivil_03/leis/l9784.htm); Lei 14.133/2021, art. 71 (anulação e revogação da licitação).

---

## VA-2149 · Pontos que mais caem: variações do patrimônio e situação líquida
`pontos-contabilidade-publica-1` · Contabilidade pública · 6 questões · lote 0
<!-- fila n=553 -->

1. **abertura**
   - "Seis pontos sobre como cada fato mexe na equação patrimonial: ativo igual a passivo mais patrimônio líquido."
   - _tela:_ **contador e percentuais**: a equação A = P + PL gigante no centro, com três ponteiros que se mexem durante o vídeo.
2. **fatos**
   - "Fato permutativo só troca elementos e não muda o patrimônio líquido, como comprar um bem à vista. Fato modificativo muda o patrimônio líquido, como uma receita ou uma despesa. Fato misto faz as duas coisas."
   - _tela:_ **classificação em caixas**: três caixas com exemplos e o ponteiro do PL parado, subindo ou descendo.
3. **ativo-passivo**
   - "Pagar uma dívida diminui o ativo e o passivo pelo mesmo valor. Resgatar uma aplicação para a conta-corrente não muda o total do ativo: só troca de lugar."
   - "Para comparar quanto o ativo caiu a mais que o passivo, some só os fatos que mexem no PL."
   - _tela:_ **tabela comparativa** com colunas ativo, passivo e PL; cada operação entra como linha com setas para cima, para baixo ou de troca.
4. **patrimonio-liquido**
   - "O patrimônio líquido cai com prejuízo e sobe com resultado positivo. Mudanças dentro do próprio PL, como transformar reserva em capital, não alteram o total."
   - _tela:_ **pirâmide e níveis** do PL com os blocos "capital" e "reservas" trocando de tamanho sem mudar a altura total.
5. **situacao-liquida**
   - "O que aumenta a situação líquida? Ganhos. Por exemplo, pagar um fornecedor antes do prazo com desconto: você quita a dívida inteira gastando menos, e o desconto é ganho."
   - "Comprar a prazo, aplicar o caixa ou pegar empréstimo não aumentam: são só trocas."
   - _tela:_ **fluxograma**: dívida de 100 → pagamento de 95 → ganho de 5 entra no PL com um "+" verde. Fala 2: três operações de troca passam com o ponteiro parado.
6. **receitas**
   - "No setor público, a receita orçamentária pertence ao exercício em que é arrecadada. Já no enfoque patrimonial, a variação aumentativa é registrada quando o fato acontece, pela competência."
   - _tela:_ **linha do tempo**: fato gerador num mês (VPA) e arrecadação no outro (receita orçamentária), com duas cores.

**Resumo:** "Permutativo troca; modificativo muda o PL" · "Desconto obtido aumenta o PL" · "Receita orçamentária: arrecadada no exercício".

> Questões-alvo: 89e08099-626d-55af-99f0-cfa1286d9af2, b9235ff1-58a7-520f-83e4-d7554a706e98, 1eda7e9d-8971-5ad7-8249-27df6beaddd8, a71c2d46-6a4f-52df-98f1-5d0babf17ad1, 3a24ff00-92d0-516c-90f0-e4aa566d6a0d, d67aa98b-4fbf-58d7-8b11-78192b1332ec
> Fonte: Lei 4.320/1964, arts. 35 e 104 (planalto.gov.br/ccivil_03/leis/l4320.htm); MCASP, 11ª ed., Parte II (procedimentos patrimoniais); NBC TSP Estrutura Conceitual.

---

## VA-2150 · Pontos que mais caem: reavaliação, suprimento de fundos, custo médio e custos
`pontos-contabilidade-publica-3` · Contabilidade pública · 6 questões · lote 0
<!-- fila n=554 -->

1. **abertura**
   - "Seis pontos de contabilidade pública aplicada, todos com um lançamento por trás."
   - _tela:_ **cartão**: um razonete em T azul que vai receber os lançamentos de cada bloco.
2. **reavaliacao**
   - "Quando o bem vale mais no mercado do que no balanço, um laudo pode reavaliá-lo para cima. A diferença não vai para o resultado: vai para o patrimônio líquido, em ajuste de avaliação patrimonial."
   - "Isso vale para o imobilizado cujo valor justo pode ser medido com confiança."
   - _tela:_ **fluxograma**: imóvel no balanço → laudo → ativo sobe; a diferença desce para a caixa "ajuste de avaliação patrimonial · PL", e não para "resultado".
3. **erro-bancario**
   - "Erro de lançamento: um pagamento registrado como recebimento deixa a contabilidade com saldo maior que o banco pelo dobro do valor. Some o que não saiu e o que entrou sem existir."
   - _tela:_ **contador e percentuais**: um pagamento de 50 lançado como entrada; o contador mostra 50 a menos que não saiu mais 50 que não entrou: diferença de 100.
4. **suprimento**
   - "Suprimento de fundos é o adiantamento a um servidor para pequenas despesas. A despesa orçamentária acontece na concessão, com empenho, liquidação e pagamento."
   - "A variação patrimonial diminutiva só vem quando o servidor presta contas e comprova o gasto. O que sobrar é devolvido."
   - _tela:_ **linha do tempo**: concessão (despesa orçamentária) → uso → prestação de contas (VPD do valor comprovado) → devolução do saldo.
5. **custo-medio**
   - "Pelo custo médio ponderado, cada compra recalcula o preço médio do estoque: valor total dividido pela quantidade total. As saídas saem por esse preço médio."
   - _tela:_ **contador e percentuais**: duas pilhas de caixas com preços diferentes se fundem numa só, com o preço médio aparecendo no topo.
6. **custo-servicos**
   - "O custo dos serviços prestados soma o que é usado para fazer o serviço: pessoal da obra, terceirizados, seguro dos veículos, energia do local de produção."
   - "Gasto com o pessoal administrativo não é custo do serviço: é despesa de administração."
   - _tela:_ **classificação em caixas**: "custo do serviço" (capacete, caminhão, energia) × "despesa administrativa" (escritório).

**Resumo:** "Reavaliação para cima vai ao PL" · "Suprimento: despesa na concessão, VPD na prestação de contas" · "Administrativo não é custo".

> Questões-alvo: e4c63f05-27f0-5259-bf82-1d08c0bfb084, 8b359d3f-1b04-50bb-ac69-b63801122a3d, af876d5e-dc44-5fae-9339-1084c30a1921, da384472-f21c-5d98-bb24-049280b036e9, bb54a8ac-bcbd-5567-8393-dbdeb250a0d3, cc24a647-705e-526b-ae0b-42f60f9c2fce
> Fonte: Lei 4.320/1964, arts. 68 e 69 (suprimento de fundos); NBC TSP 07 (ativo imobilizado, reavaliação); MCASP, 11ª ed., Parte II; NBC TSP 34 / NBC T 16.11 (custos no setor público). ⚖️ Conferir a NBC TSP de custos vigente.

---

## VA-2151 · Pontos que mais caem: princípios, organização e serviço público
`pontos-direito-administrativo-1` · Direito administrativo · 6 questões · lote 0
<!-- fila n=555 -->

1. **abertura**
   - "Cinco pontos de base do direito administrativo. Se você errar estes, erra o resto."
   - _tela:_ **cartão**: a sigla LIMPE em blocos azuis sobre a fachada de um prédio público.
2. **principios-expressos**
   - "O artigo trinta e sete da Constituição lista os princípios expressos: legalidade, impessoalidade, moralidade, publicidade e eficiência. Macete: LIMPE."
   - "A eficiência entrou em mil novecentos e noventa e oito, pela Emenda dezenove. Isonomia é importante, mas não está nessa lista."
   - _tela:_ **cartão de lei** do art. 37, caput, com as cinco palavras grifadas. Fala 2: um selo "EC 19/1998" cola na palavra eficiência; "isonomia" tenta entrar e fica do lado de fora.
3. **principios-implicitos**
   - "Outros princípios não estão escritos no artigo trinta e sete, mas valem: supremacia do interesse público, razoabilidade, proteção da confiança. A segurança jurídica, por exemplo, aparece na Lei nove mil setecentos e oitenta e quatro."
   - _tela:_ **classificação em caixas**: "expressos na CF" × "implícitos ou em outras leis", com cartões caindo em cada lado.
4. **conceitos**
   - "Serviço público é a prestação direta de utilidades à população, pelo Estado ou por quem recebeu a delegação, como água, transporte, coleta de lixo."
   - "Poder de polícia é outra coisa: limitar a liberdade do particular em nome do interesse público, como fiscalizar uma obra."
   - _tela:_ **tabela comparativa**: serviço público (torneira, ônibus) × poder de polícia (fiscal com prancheta).
5. **direta-indireta**
   - "Administração direta são os entes e seus órgãos, como ministérios e secretarias. Indireta são as entidades criadas por eles: autarquias, fundações públicas, empresas públicas e sociedades de economia mista."
   - "Na empresa pública, o capital é todo público. Na sociedade de economia mista, o Estado tem a maioria das ações com direito a voto."
   - _tela:_ **pirâmide e níveis**: o ente no topo, os órgãos dentro dele e, ao lado, quatro entidades ligadas por uma linha "vinculação".
6. **responsabilidade**
   - "A responsabilidade objetiva do artigo trinta e sete alcança as pessoas de direito público e as privadas que prestam serviço público."
   - "Ficam fora as empresas estatais que exploram atividade econômica: elas respondem como qualquer empresa privada."
   - _tela:_ **classificação em caixas**: "objetiva" (prefeitura, autarquia, concessionária de ônibus) × "regime privado" (estatal que vende produto no mercado).

**Resumo:** "LIMPE" · "Indireta: autarquia, fundação, EP e SEM" · "Estatal econômica fica fora do art. 37, §6º".

> Questões-alvo: 44384c4d-4bec-5c9b-ae59-933a66635913, ed646667-ac08-5e11-9d1f-0094ab291343, a33f6972-1291-5545-b831-7a169debd6ca, 699d22e8-059f-5f2e-b75d-b5ae56383a47, c29aad5d-29d2-570b-ba93-eafa21dd77d4, 47da0532-6b4d-5c8a-b08a-f58439c83eff
> Fonte: CF/1988, arts. 37, caput e §6º, e 173, §1º (planalto.gov.br/ccivil_03/constituicao/constituicao.htm); Decreto-Lei 200/1967, art. 4º e 5º; Lei 13.303/2016, arts. 3º e 4º; Lei 9.784/1999, art. 2º.

---

## VA-2152 · Pontos que mais caem: deveres, proibições e penalidades do servidor
`pontos-servidores-publicos-1` · Servidores públicos · 6 questões · lote 0
<!-- fila n=556 -->

1. **abertura**
   - "Seis pontos sobre o servidor público. Cada ente tem o seu estatuto, mas a estrutura se repete. Aqui vai a regra geral; os números exatos você confere no estatuto do seu concurso."
   - _tela:_ **cartão**: vários livros de estatuto genéricos, sem nome de cidade, empilhados sobre a Constituição.
2. **ingresso**
   - "Requisitos básicos para entrar: nacionalidade brasileira, direitos políticos em dia, quitação com as obrigações militares e eleitorais, escolaridade exigida, idade mínima e aptidão física e mental."
   - "Estágio probatório não é requisito para entrar: ele acontece depois, já no cargo."
   - _tela:_ **classificação em caixas**: seis cartões de requisito numa pasta de posse; o cartão "estágio probatório" vai para uma linha do tempo posterior.
3. **proibicoes**
   - "Proibições comuns: manter parente sob chefia direta em cargo de confiança, que é nepotismo, atuar como procurador junto a repartições, salvo para parentes próximos, e resistir sem justificativa ao andamento de processos."
   - _tela:_ **cartão de lei** da Súmula Vinculante 13 (nepotismo) ao lado de três ícones de proibição.
4. **penalidades**
   - "A escala das penalidades: advertência para faltas leves, suspensão na reincidência ou em faltas mais graves, e demissão nos casos mais sérios."
   - "Muitos estatutos permitem converter a suspensão em multa, quando for conveniente para o serviço, e o servidor continua trabalhando."
   - _tela:_ **pirâmide e níveis**: advertência na base, suspensão no meio, demissão no topo. Fala 2: o bloco "suspensão" vira "multa" com uma seta de conversão.
5. **gradacao**
   - "Na hora de punir, pesam a natureza e a gravidade da falta, o dano, os antecedentes e as circunstâncias. Agravam: premeditação, combinação com outros, reincidência. Atenua, por exemplo, ter sido provocado injustamente pelo chefe."
   - _tela:_ **contador e percentuais**: uma balança com pesos "agravantes" de um lado e "atenuantes" do outro.
6. **jornada**
   - "A Constituição limita a jornada a oito horas diárias e quarenta e quatro semanais, e permite compensação de horários. Serviço extraordinário só em situação excepcional e temporária, com adicional."
   - _tela:_ **linha do tempo** de um dia de trabalho com as oito horas marcadas e um bloco extra tracejado "só excepcional".

**Resumo:** "Estágio probatório vem depois da posse" · "Advertência, suspensão, demissão" · "Agravantes e atenuantes pesam na pena".

> Questões-alvo: 2b456907-2b7a-5298-ba44-2e0e923521e7, 3fdc3657-ef91-55a0-a1ee-62444cae2c13, 7ca44f55-78a1-5784-8aa1-b6fb292eb030, 5f460ced-b101-5c07-9620-8311e03db787, 8d392659-5471-5685-9de1-463882849807, bfe5107c-1c7d-51af-a219-7214d0a1dd4d
> Fonte: CF/1988, arts. 7º, XIII e XVI, 37, I e II, 39, §3º, e 41; Súmula Vinculante 13 do STF. As questões citam estatutos de outros municípios: o vídeo ensina a estrutura geral e não cita esses estatutos nem seus prazos. ⚖️ Para um concurso específico, conferir o estatuto do ente.

---

## VA-2153 · Pontos que mais caem: redes, internet e intranet, extensões e binário
`pontos-nocoes-informatica-4` · Noções de informática · 5 questões · lote 0
<!-- fila n=579 -->

1. **abertura**
   - "Cinco pontos curtos de informática que valem ponto fácil."
   - _tela:_ **cartão**: um cabo de rede azul formando o número 5.
2. **lan-man-wan**
   - "LAN é a rede local, de uma casa ou de um prédio. MAN cobre uma cidade. WAN cobre longas distâncias, ligando várias redes locais, e leva dados, voz e vídeo pelo país ou pelo mundo."
   - _tela:_ **mapa animado**: um prédio (LAN), uma cidade (MAN) e o país inteiro (WAN), em círculos que crescem.
3. **internet-intranet**
   - "A internet é a rede mundial e pública. A intranet usa a mesma tecnologia, mas é de uso restrito, só para quem é da organização."
   - _tela:_ **tabela comparativa**: globo aberto × prédio com cadeado na porta, ambos com o mesmo navegador.
4. **o-que-e-internet**
   - "A internet é formada por milhões de redes públicas e privadas, que se comunicam usando protocolos comuns, como o TCP/IP."
   - _tela:_ **fluxograma** de várias redes pequenas ligadas por linhas, com a etiqueta "TCP/IP" sobre as conexões.
5. **extensoes**
   - "A extensão diz o tipo do arquivo. PDF é documento, DOC é texto, XLS é planilha, GIF e JPG são imagem. ZIP e RAR são arquivos compactados, que juntam e diminuem outros arquivos."
   - _tela:_ **classificação em caixas**: ícones de arquivo caindo nas caixas texto, planilha, imagem e compactado.
6. **binario**
   - "O computador guarda e processa tudo com zero e um: é o sistema binário. Cada zero ou um é um bit; oito bits formam um byte."
   - _tela:_ **contador e percentuais**: uma fileira de oito lâmpadas acendendo e apagando, com "1 byte = 8 bits".

**Resumo:** "LAN, MAN, WAN: do prédio ao mundo" · "Intranet é restrita" · "ZIP e RAR compactam".

> Questões-alvo: 71987946-608e-5670-9f5f-f04ac499f74d, c021ab3d-73b7-53a9-9704-e6b3b1ae1577, 4aeb8298-41ec-5163-ae8a-3e921ec8412c, c5959196-82d5-54cc-9ecb-991eebe5a4a8, 310d0dba-17fa-51e0-b868-033a30779760
> Fonte: Tanenbaum, Redes de computadores. Conteúdo conceitual, sem norma legal.

---

## VA-2154 · Pontos que mais caem: bullying, indisciplina e espanhol na prova de professor
`pontos-convivencia-escolar-1` · Convivência escolar e língua espanhola · 4 questões · lote 0
<!-- fila n=583 -->

1. **abertura**
   - "Quatro pontos que vieram juntos: dois de convivência na escola e dois de espanhol."
   - _tela:_ **cartão**: metade da tela um pátio escolar, metade um dicionário de espanhol aberto.
2. **bullying**
   - "Bullying é violência física ou psicológica, intencional e repetida, contra alguém, sem motivo evidente, num desequilíbrio de poder. Não é brincadeira nem traço genético."
   - "A Lei treze mil cento e oitenta e cinco, de dois mil e quinze, criou o programa de combate à intimidação sistemática, e desde dois mil e vinte e quatro ela também é crime no Código Penal."
   - _tela:_ **classificação em caixas**: quatro marcas do bullying (intencional, repetido, desequilíbrio de poder, sem motivação evidente). Fala 2: **linha do tempo** 2015 → 2024 (art. 146-A do Código Penal). ⚖️
3. **indisciplina**
   - "Indisciplina é toda ação que ultrapassa os limites do respeito às pessoas e às regras combinadas. Falar alto ou questionar não é indisciplina; participar muito, muito menos."
   - _tela:_ **tabela comparativa**: "indisciplina" (desrespeito) × "não é" (aluno animado, aluno que pergunta).
4. **derivacao-composicao**
   - "Em espanhol, como em português, derivar é juntar prefixo ou sufixo a um radical: in-útil, camin-ante. Compor é juntar duas palavras: pasatiempo, telaraña."
   - _tela:_ **fluxograma** com peças de palavra: radical + sufixo (derivação) e palavra + palavra (composição).
5. **ralentizar**
   - "Vocabulário: ralentizar quer dizer tornar mais lento, desacelerar. Vem de lento."
   - _tela:_ **cartão**: a palavra "ralentizar" com uma tartaruga e o sinônimo "desacelerar" entrando embaixo.

**Resumo:** "Bullying: intencional e repetido" · "Indisciplina é desrespeito, não pergunta" · "Ralentizar é desacelerar".

> Questões-alvo: 03b23122-c4be-5bb1-90c5-8d746f3a24be, aa2ed22a-cf40-54f1-9b3a-e5f8b1548965, ed0aaa99-558d-567f-a5ff-534d416247c2, bd1a8c32-2f57-5060-8972-4e204d79d280
> Fonte: Lei 13.185/2015, art. 1º, §1º (planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13185.htm); Código Penal, art. 146-A, incluído pela Lei 14.811/2024; Hernando Cuadrado, La formación de palabras en español (1996); Diccionario de la RAE (ralentizar). ⚖️ Conferir o art. 146-A.

---

## VA-2155 · Pontos que mais caem: Skinner, Piaget e as correntes da aprendizagem
`pontos-desenvolvimento-aprendizagem-1` · Desenvolvimento e aprendizagem · 4 questões · lote 0
<!-- fila n=584 -->

1. **abertura**
   - "Quatro pontos de psicologia da educação: ligar cada autor à sua corrente."
   - _tela:_ **tabela comparativa** com três colunas vazias: inatismo, empirismo, interacionismo.
2. **skinner**
   - "Skinner é o nome do behaviorismo, a psicologia do comportamento. Para ele, o que fazemos depende das consequências do que fizemos antes: o reforço aumenta um comportamento."
   - _tela:_ **fluxograma**: comportamento → consequência (reforço) → comportamento se repete, com um pombo apertando um botão.
3. **correntes**
   - "Como nasce o conhecimento? Para o racionalismo, da razão. Para o empirismo, da experiência que vem de fora. Para o construtivismo, da interação do sujeito com o meio social e cultural."
   - _tela:_ **classificação em caixas**: uma cabeça com luz (racionalismo), uma esponja (empirismo) e duas setas de ida e volta entre criança e mundo (construtivismo).
4. **assimilacao**
   - "Assimilação e acomodação são conceitos de Piaget. Assimilar é encaixar o novo no que a criança já sabe. Acomodar é mudar o que já sabe para dar conta do novo."
   - _tela:_ **fluxograma**: uma peça nova entrando num esquema (assimilação) e o esquema mudando de forma para receber outra peça (acomodação), até o equilíbrio.
5. **epistemologia-genetica**
   - "Piaget criou a epistemologia genética: o conhecimento resulta da interação entre o sujeito e o ambiente. Vygotsky soma o peso da cultura e da linguagem; Wallon, da afetividade."
   - _tela:_ **classificação em caixas** com três retratos estilizados e as palavras-chave: interação, cultura, afetividade.

**Resumo:** "Skinner: behaviorismo e reforço" · "Construtivismo: interação com o meio" · "Assimilar e acomodar: Piaget".

> Questões-alvo: 6dc7ccc7-84aa-528e-88d0-39b0b64dc72b, 869e49f2-62f9-5256-b165-3beb31557d7e, 5da4e215-145a-59be-bcf7-41041f783a64, c42ad337-dcb6-5197-8492-fc45a607f7ec
> Fonte: Mizukami, Ensino: as abordagens do processo; Piaget, A epistemologia genética; Skinner, Ciência e comportamento humano. Conteúdo doutrinário.

---

## VA-2156 · Pontos que mais caem: aprendizagem significativa e mediação
`pontos-desenvolvimento-aprendizagem-2` · Desenvolvimento e aprendizagem · 4 questões · lote 0
<!-- fila n=585 -->

1. **abertura**
   - "Quatro ideias de aprendizagem, para resolver questões de bom senso pedagógico."
   - _tela:_ **cartão**: uma ponte roxa entre "o que sei" e "o que vou aprender".
2. **significativa**
   - "Aprendizagem significativa acontece quando o aluno liga o conhecimento novo ao que já sabe. Ensino e aprendizagem se influenciam, e variar as estratégias e a interação na sala ajuda."
   - _tela:_ **fluxograma**: conhecimento prévio → ponte → conhecimento novo, com balões de conversa entre alunos ao lado.
3. **autores**
   - "Os grandes nomes do desenvolvimento infantil são Piaget e Vygotsky. Vera Candau é da didática, e Otaíza Romanelli, da história da educação."
   - _tela:_ **classificação em caixas**: "desenvolvimento" (Piaget, Vygotsky) × "outras áreas" (Candau, Romanelli).
4. **mediacao**
   - "Mediar é propor o que o aluno ainda não faz sozinho, mas consegue com ajuda. É a zona de desenvolvimento proximal, de Vygotsky, com planejamento intencional."
   - "Desafio sem apoio, repetição mecânica ou separar só por idade não é mediação."
   - _tela:_ **pirâmide e níveis**: degrau "sozinho", faixa "com ajuda" brilhando, degrau "ainda não". Fala 2: três cartões cinza caem.
5. **behaviorismo**
   - "E o behaviorismo, do inglês behavior, comportamento, é a abordagem comportamentalista, que Mizukami descreve entre as abordagens do ensino."
   - _tela:_ **cartão**: a palavra "behavior" se traduzindo em "comportamento", com o nome de Mizukami.

**Resumo:** "Significativa: liga ao que já sei" · "Mediar é ajudar no que ainda não faz sozinho" · "Behavior é comportamento".

> Questões-alvo: c20f1ba9-c271-5579-89c0-1aea7bbf58a4, eecb99ea-a8d5-5488-bf2b-f025fc90b9d1, f629ec9a-939a-504b-a630-a63a315b0203, 629735d6-f407-511a-b332-af1c2b826c64
> Fonte: Ausubel, Psicologia educacional; Vygotsky, A formação social da mente; Mizukami, Ensino: as abordagens do processo. Conteúdo doutrinário.

---

## VA-2157 · Pontos que mais caem: dança na escola e educação somática
`pontos-ensino-arte-danca-2` · Ensino de arte e dança · 4 questões · lote 0
<!-- fila n=586 -->

1. **abertura**
   - "Quatro pontos de dança-educação, com autores brasileiros e estrangeiros."
   - _tela:_ **cartão**: dois corpos, um andando na rua e outro dançando, lado a lado em roxo.
2. **cotidiano-dancado**
   - "O que separa o movimento do dia a dia do movimento dançado? A dança submete o movimento a regras de ritmo e de expressão, com intenção. Não é só ter música."
   - _tela:_ **tabela comparativa**: pegar um objeto (gesto prático) × o mesmo gesto repetido com ritmo e intenção (gesto dançado).
3. **costa**
   - "Costa, em mil novecentos e sessenta e dois, define a dança como arte que ensina regras para o movimento rítmico e expressivo, nascido do desejo de exprimir o estado da alma."
   - "Essa definição junta regra e espontaneidade, uma tensão que a educação somática ajuda a pensar: aprender pela percepção do próprio corpo."
   - _tela:_ **cartão de lei** estilizado com a citação de Costa; as palavras "regras" e "desejo espontâneo" puxam para lados opostos.
4. **contato-laban**
   - "O contato-improvisação é um processo criativo em que duas ou mais pessoas dançam a partir do contato e do peso compartilhado. Laban, por sua vez, dá ferramentas para observar e analisar qualquer movimento."
   - _tela:_ **fluxograma**: dois corpos trocando apoio de peso; ao lado, os quatro fatores de Laban (peso, espaço, tempo, fluxo).
5. **klauss-vianna**
   - "Klauss Vianna trabalhou com o corpo de qualquer pessoa, não só de bailarinos: conhecer o próprio corpo, deixá-lo disponível e perceber a relação dele com o ambiente."
   - _tela:_ **classificação em caixas**: estudantes, donas de casa, atores e bailarinos na mesma sala, sob a frase "seres humanos".

**Resumo:** "Dança: ritmo e expressão com intenção" · "Contato-improvisação: peso compartilhado" · "Klauss Vianna: corpo disponível para todos".

> Questões-alvo: 6c2e3ce4-1bfe-55b7-820d-d6b8d485d0c7, bdeee439-b96f-51bf-8841-58fbd1fa1f74, 6e9e8610-83cd-5a3e-bdf5-04c420bf2ea5, 3c2134a8-a2d0-5568-8174-5da8ad59bdea
> Fonte: Klauss Vianna, A dança; Laban, Domínio do movimento; Ida Mara Freire, Dança-educação (2001); Costa (1962). Conteúdo doutrinário.

---

## VA-2158 · Pontos que mais caem: LDB, a União e os documentos nacionais
`pontos-ldb-lei-9-394-1` · LDB (Lei 9.394/1996) · 4 questões · lote 0
<!-- fila n=587 -->

1. **abertura**
   - "Quatro pontos de LDB que parecem fáceis, mas têm pegadinha na palavra."
   - _tela:_ **cartão**: a capa da LDB com o número 9.394 em destaque roxo.
2. **sigla**
   - "LDBEN é Lei de Diretrizes e Bases da Educação Nacional. É a Lei nove mil trezentos e noventa e quatro, de vinte de dezembro de mil novecentos e noventa e seis."
   - _tela:_ **classificação em caixas**: as letras L-D-B-E-N se abrem uma a uma; versões trocadas ("Base Nacional Comum", "Lei da Educação") caem.
3. **colaboracao**
   - "O artigo nono diz que cabe à União estabelecer, em colaboração com os Estados, o Distrito Federal e os Municípios, as competências e diretrizes para a educação infantil, o fundamental e o médio, para garantir uma formação básica comum."
   - "Repare na lista completa de parceiros: estados, Distrito Federal e municípios. A banca costuma tirar um deles."
   - _tela:_ **cartão de lei** do art. 9º, IV. Fala 2: quatro peças (União, Estados, DF, Municípios) se encaixam; uma peça some e o quebra-cabeça fica incompleto.
4. **documentos**
   - "Documentos com validade nacional que estruturam a educação: a LDB, o Plano Nacional de Educação e a Base Nacional Comum Curricular, além das Diretrizes Curriculares Nacionais. O ECA protege direitos, mas não organiza o sistema de ensino."
   - _tela:_ **pirâmide e níveis**: CF no topo e, abaixo, LDB, PNE, DCN e BNCC; o ECA fica ao lado, em outra cor.
5. **numeros**
   - "Números que caem: LDB, nove mil trezentos e noventa e quatro. ECA, oito mil e sessenta e nove. PNE de dois mil e quatorze, treze mil e cinco. Lei doze mil setecentos e noventa e seis, que altera a LDB."
   - _tela:_ **classificação em caixas** em forma de jogo da memória: o número vira e mostra o nome da lei.

**Resumo:** "LDBEN: Diretrizes e Bases da Educação Nacional" · "União com Estados, DF e Municípios" · "LDB, PNE e BNCC são nacionais".

> Questões-alvo: 59951c04-c512-5a9e-ac7b-41409df6bfed, 06af71ba-ac7c-5960-8fa5-5c6889f64aae, f3372c8d-9cb1-50ad-8c90-dbeebf97f333, d477c4bd-a6d0-569e-a5ef-2d21231d3fe7
> Fonte: LDB, art. 9º, IV (planalto.gov.br/ccivil_03/leis/l9394.htm); CF/1988, arts. 205 e 211; Lei 8.069/1990; Lei 13.005/2014.

---

## VA-2159 · Pontos que mais caem: carga horária, gestão democrática e alterações da LDB
`pontos-ldb-lei-9-394-2` · LDB (Lei 9.394/1996) · 4 questões · lote 0
<!-- fila n=588 -->

1. **abertura**
   - "Mais quatro pontos de LDB, com dois números que você precisa saber de cor."
   - _tela:_ **contador e percentuais**: os números 800 e 200 girando num painel roxo.
2. **papel-da-ldb**
   - "A LDB vale para todo o país. Ela define as diretrizes e bases que os sistemas de ensino federal, estaduais e municipais seguem. O município organiza sua rede, mas dentro dela."
   - _tela:_ **pirâmide e níveis**: a LDB como guarda-chuva sobre três casinhas, sistema federal, estadual e municipal.
3. **carga-horaria**
   - "Na educação básica, fundamental e médio, a carga mínima anual é de oitocentas horas, em pelo menos duzentos dias de efetivo trabalho escolar."
   - "No ensino médio, a lei prevê ampliação progressiva dessa carga."
   - _tela:_ **contador e percentuais**: um calendário que conta até 200 dias e um relógio que soma 800 horas. ⚖️
4. **gestao-democratica**
   - "A gestão democrática está no artigo catorze: os profissionais da educação participam da elaboração do projeto pedagógico, e a comunidade escolar participa dos conselhos escolares."
   - _tela:_ **cartão de lei** do art. 14 com dois ícones: professores escrevendo o PPP e pais numa mesa de conselho.
5. **lei-que-altera**
   - "Atenção ao jeito de ler as leis: a Lei doze mil setecentos e noventa e seis não criou uma lei nova sobre educação. Ela altera a LDB. Muitas leis só mudam artigos de outras."
   - _tela:_ **fluxograma**: um livro da LDB recebendo adesivos com as leis que o alteraram ao longo dos anos.

**Resumo:** "800 horas em 200 dias" · "Art. 14: gestão democrática" · "Lei 12.796 altera a LDB".

> Questões-alvo: 922fcd95-5dc8-50e5-b343-8d9d4e969768, fbe44268-fa59-550b-9646-94168efd0338, 16554e6d-d88d-5bd4-936b-fb898c550b81, 0db3d873-a9d8-5afc-8f9a-5b6853a5c9e2
> Fonte: LDB, arts. 8º, 14 e 24, I (planalto.gov.br/ccivil_03/leis/l9394.htm); Lei 12.796/2013; Lei 14.644/2023 (conselhos escolares); Lei 14.945/2024 (ensino médio). ⚖️ Conferir a redação atual do art. 24, §1º, e do art. 14.

---

## VA-2160 · Pontos que mais caem: inglês na BNCC e habilidades da língua
`pontos-lingua-inglesa-1` · Língua inglesa · 4 questões · lote 0
<!-- fila n=589 -->

1. **abertura**
   - "Três pontos de inglês para o professor, com perguntas que podem vir em inglês. A ideia é o que importa."
   - _tela:_ **cartão**: um balão de fala com "Hello" e um livro roxo da BNCC ao lado.
2. **oralidade**
   - "Na BNCC de inglês, o eixo oralidade junta compreender e produzir textos orais, em situações reais, com negociação de sentidos. Não é imitar sotaque de nativo nem esperar dominar a gramática primeiro."
   - "A BNCC trata o inglês como língua franca, falada por gente do mundo todo."
   - _tela:_ **fluxograma** de conversa: ouvir ↔ falar, com balões de várias bandeiras e a etiqueta "língua franca".
3. **habilidades**
   - "As quatro habilidades: ouvir e ler são receptivas; falar e escrever são produtivas, porque o aluno produz a língua."
   - _tela:_ **tabela comparativa**: receptive (listening, reading) × productive (speaking, writing), com setas entrando e saindo de uma cabeça.
4. **metodos**
   - "Métodos usados no ensino de inglês: gramática e tradução, método direto, abordagem natural, sugestopedia, abordagem comunicativa. Voz passiva não é método: é conteúdo de gramática."
   - _tela:_ **linha do tempo** dos métodos; um cartão "passive voice" tenta entrar e vai para uma caixa "gramática".
5. **generos**
   - "E os gêneros textuais: frase no imperativo com vocabulário técnico, como 'aperte bem os parafusos', é típica de manual de instruções."
   - _tela:_ **cartão**: um manual com a frase "Tighten the screws securely" e o verbo no imperativo destacado.

**Resumo:** "Oralidade: compreender e produzir" · "Produtivas: speaking e writing" · "Imperativo técnico: manual".

> Questões-alvo: 6335449f-e943-5f18-ac73-76485158f1fb, aa9b2c06-20e1-5675-9031-1f86fad9a249, 019a4710-3b84-5993-9bdb-1d72e4fe4cdb, 9e8dd92b-f069-5df1-b58f-386be4d69734
> Fonte: BNCC, Língua Inglesa (eixos oralidade, leitura, escrita, conhecimentos linguísticos e dimensão intercultural), basenacionalcomum.mec.gov.br; Richards e Rodgers, Approaches and methods in language teaching.

---

## VA-2161 · Pontos que mais caem: empenho, ordenador de despesa e repartição de impostos
`pontos-contabilidade-publica-4` · Contabilidade pública · 5 questões · lote 0
<!-- fila n=596 -->

1. **abertura**
   - "Cinco pontos de despesa pública e de receitas repartidas com os municípios."
   - _tela:_ **fluxograma** fixo no rodapé: empenho → liquidação → pagamento, que acompanha o vídeo.
2. **etapas**
   - "A despesa passa por empenho, liquidação e pagamento. É proibido fazer despesa sem empenho prévio. Em casos previstos em lei, pode-se dispensar só a emissão da nota de empenho, não o empenho."
   - "Quando não se sabe o valor exato, usa-se o empenho por estimativa. E o empenho global cobre despesas contratuais parceladas."
   - _tela:_ **cartão de lei** do art. 60 da Lei 4.320 com os três parágrafos acendendo: dispensa da nota, estimativa e global.
3. **competencia**
   - "Se o ente não usa empenho global, cada parcela é empenhada no mês em que ela vence. Então, num mês sem parcela, a despesa orçamentária do contrato é zero."
   - _tela:_ **linha do tempo** de um contrato com fichas de empenho surgindo só nos meses das parcelas.
4. **ordenador**
   - "Ordenador de despesa é a autoridade de cujos atos resultam empenho, autorização de pagamento ou dispêndio de recursos. É ele quem responde pela despesa, e opera o sistema integrado de execução, o Siafic, no seu âmbito."
   - _tela:_ **cartão**: uma caneta assinando a nota de empenho, com o rótulo "ordenador de despesa" sobre a mão.
5. **correcao**
   - "Se um pagamento foi lançado duas vezes, o caixa e a dívida ficam baixos demais. Corrigir é estornar o lançamento a mais, voltando ativo e passivo ao valor certo."
   - _tela:_ **tabela comparativa** "lançado" × "correto", com o estorno apagando a linha duplicada.
6. **reparticao**
   - "Dos impostos do estado, os municípios recebem cinquenta por cento do IPVA dos veículos licenciados no seu território e vinte e cinco por cento do ICMS. O imposto sobre heranças e doações, o ITCMD, não é repartido."
   - _tela:_ **contador e percentuais**: três moedas estaduais; IPVA divide ao meio, ICMS solta um quarto, ITCMD fica inteiro com o estado. ⚖️

**Resumo:** "Sem empenho, não há despesa" · "Ordenador responde pela despesa" · "IPVA 50%, ICMS 25%, ITCMD 0%".

> Questões-alvo: 96f0d12c-00d0-5e10-958e-5dacc3dd594b, 74689509-8358-5083-a21f-a55ce45e373a, 2e616a92-cf22-5037-98d9-d6d231ddbabd, 26111219-0ef3-5b36-ae31-03b048666b6a, 2676fd04-74c3-5725-8a5a-748726db766d
> Fonte: Lei 4.320/1964, arts. 58 a 65 (planalto.gov.br/ccivil_03/leis/l4320.htm); Decreto-Lei 200/1967, art. 80, §1º; Decreto 10.540/2020 (Siafic); CF/1988, art. 158, III e IV. ⚖️ A EC 132/2023 troca o ICMS pelo IBS até 2033: conferir o texto vigente do art. 158 na data da gravação.

---

## VA-2162 · Pontos que mais caem: mensuração, características da informação e riscos de auditoria
`pontos-contabilidade-publica-6` · Contabilidade pública · 5 questões · lote 0
<!-- fila n=597 -->

1. **abertura**
   - "Cinco pontos de normas contábeis do setor público e de auditoria, quase todos de vocabulário."
   - _tela:_ **cartão**: um glossário azul com cinco verbetes.
2. **mensuracao**
   - "Bases de mensuração de ativos no setor público: custo histórico, valor de mercado, custo de reposição, preço líquido de venda e valor em uso. O custo histórico é o valor pago na aquisição."
   - _tela:_ **classificação em caixas**: cinco etiquetas de preço sobre o mesmo bem, com a de custo histórico mostrando a nota fiscal da compra.
3. **caracteristicas**
   - "As características qualitativas da informação contábil são relevância, representação fidedigna, compreensibilidade, tempestividade, comparabilidade e verificabilidade. Funcionam juntas."
   - "Materialidade não é característica: é restrição, junto com custo-benefício."
   - _tela:_ **pirâmide e níveis** com as seis características em blocos; "materialidade" fica numa faixa lateral "restrições".
4. **erro**
   - "Erro, em auditoria, é o ato não intencional: omissão, desatenção, desconhecimento ou má interpretação. Se for de propósito, é fraude."
   - _tela:_ **tabela comparativa**: erro (borracha) × fraude (máscara).
5. **riscos**
   - "Risco inerente é a chance de a distorção existir. Risco de controle é a chance de o controle interno da entidade não prevenir nem detectar a distorção a tempo. Risco de detecção é a chance de o auditor não encontrá-la."
   - _tela:_ **fluxograma** de três peneiras: a distorção nasce (inerente), passa pela peneira da entidade (controle) e pela do auditor (detecção).
6. **evidencias**
   - "As informações que o auditor usa para chegar às conclusões da opinião se chamam evidências."
   - _tela:_ **cartão**: pasta com o carimbo "evidências" e documentos saindo dela.

**Resumo:** "Custo histórico: o valor pago" · "Materialidade é restrição" · "Risco de controle: o controle interno falha".

> Questões-alvo: 3812e9b1-e540-5c5d-920e-a3ae6dadbac0, 7fdd7e60-4790-5b06-9c7d-b54d1828d505, 44919159-114a-52b4-8d98-ea3c90abeda9, 1e9d4854-17db-5289-aef9-97077af43fc8, cd112e12-0d10-5c44-8ba4-d5d7e0e29a97
> Fonte: NBC TSP Estrutura Conceitual, caps. 3 e 7 (CFC); NBC TA 200 (riscos de auditoria); NBC TA 500 (evidência); NBC TA 240 (fraude e erro).

---

## VA-2163 · Pontos que mais caem: poder de polícia, serviço público, fundações e retrocessão
`pontos-direito-administrativo-3` · Direito administrativo · 5 questões · lote 0
<!-- fila n=598 -->

1. **abertura**
   - "Cinco pontos de direito administrativo que exigem atenção a detalhes do Supremo e da doutrina."
   - _tela:_ **cartão**: martelo do STF sobre um mapa de órgãos públicos azuis.
2. **policia-stf**
   - "O Supremo decidiu que o poder de polícia pode ser delegado, por lei, a empresas estatais de direito privado com capital majoritariamente público, que prestem só serviço público próprio do Estado, sem concorrência."
   - "Delega-se o consentimento, a fiscalização e a sanção. A ordem de polícia, que é criar a regra, fica com o Estado."
   - _tela:_ **classificação em caixas**: as quatro fases do ciclo de polícia; três delas passam para uma estatal, "ordem" fica presa ao Estado com um cadeado. ⚖️
3. **servico-publico**
   - "Serviço público centralizado é prestado pela própria administração direta, como uma secretaria. Descentralizado é por outra pessoa: por outorga a uma entidade da indireta, ou por delegação a particulares, como concessionárias e permissionárias."
   - _tela:_ **fluxograma**: Estado → secretaria (centralizado) | autarquia (outorga) | concessionária (delegação).
4. **fundacoes**
   - "Fundações públicas são entidades da administração indireta, criadas para atividades de interesse social, como educação, saúde e cultura. Podem ser de direito público, criadas por lei, ou de direito privado, com criação autorizada por lei."
   - _tela:_ **tabela comparativa**: fundação de direito público (lei cria) × de direito privado (lei autoriza).
5. **retrocessao**
   - "Retrocessão é o direito do antigo dono de pedir o bem desapropriado de volta, ou indenização, quando o Estado dá ao bem um destino que não é de interesse público: a tredestinação ilícita."
   - "Se o Estado usa o bem para outra finalidade pública, a tredestinação é lícita e não há retrocessão."
   - _tela:_ **tabela comparativa**: terreno desapropriado vira escola em vez de hospital (lícita, sem retrocessão) × vira loteamento privado (ilícita, cabe retrocessão).
6. **controle**
   - "O orçamento tem controle interno, de cada poder, e controle externo, feito pelo Legislativo com o auxílio do Tribunal de Contas."
   - _tela:_ **pirâmide e níveis**: controle interno dentro de cada prédio; acima, o Legislativo e o Tribunal de Contas fiscalizando.

**Resumo:** "Polícia delegável a estatal de serviço público, menos a ordem" · "Outorga e delegação" · "Retrocessão: tredestinação ilícita".

> Questões-alvo: ec00ead0-494b-579e-83d6-8be69cc1e44e, 364fe61a-3056-57d1-8dc1-bd3e9b899168, d376228e-6f34-5227-bbb5-5bfc75ccbf28, 83f551f2-3be7-555e-b89c-e2d2a7af0c3b, f40a0dba-9e34-5701-a641-23e4e80e3c29
> Fonte: STF, RE 633.782 (Tema 532); CF/1988, arts. 37, XIX, 70, 71, 74 e 175; Código Civil, art. 519 (retrocessão); Decreto-Lei 3.365/1941; Di Pietro, Direito Administrativo. ⚖️ Conferir a tese do Tema 532.

---

## VA-2164 · Pontos que mais caem: RREO, prestação de contas, RCL e empresa dependente
`pontos-lei-responsabilidade-fiscal-1` · Lei de Responsabilidade Fiscal · 5 questões · lote 0
<!-- fila n=599 -->

1. **abertura**
   - "Cinco pontos da Lei de Responsabilidade Fiscal, a Lei Complementar cento e um, de dois mil."
   - _tela:_ **cartão de lei** da LC 101/2000 com cinco abas laterais numeradas.
2. **rreo**
   - "O Relatório Resumido da Execução Orçamentária sai a cada bimestre. Ele traz a execução da receita e da despesa e, entre outros, a receita corrente líquida, os resultados nominal e primário e os restos a pagar."
   - "Os limites de pessoal e de dívida ficam no outro relatório, o de Gestão Fiscal, que é quadrimestral."
   - _tela:_ **tabela comparativa** que se monta: RREO (bimestral; RCL, nominal e primário, restos a pagar) × RGF (quadrimestral; pessoal, dívida, garantias).
3. **prestacao-contas**
   - "As contas do chefe do Executivo recebem parecer prévio do Tribunal de Contas, e quem julga é o Legislativo. O resultado da apreciação das contas tem ampla divulgação."
   - _tela:_ **fluxograma**: prefeito presta contas → Tribunal de Contas emite parecer prévio → Câmara julga → divulgação. ⚖️
4. **controlada-dependente**
   - "Empresa controlada é aquela em que o ente tem a maioria do capital com direito a voto. Se ela recebe dinheiro do ente para pagar pessoal, custeio ou capital, fora aumento de participação acionária, ela é empresa estatal dependente."
   - _tela:_ **classificação em caixas**: "controlada" e, dentro dela, "dependente", com um cano de recursos do ente para salários e custeio.
5. **rcl**
   - "A receita corrente líquida soma as receitas correntes: tributárias, de contribuições, patrimoniais, industriais, agropecuárias, de serviços, transferências correntes e outras. Depois deduz algumas parcelas, como as transferências constitucionais."
   - "Receita de capital, como vender um imóvel, não entra na RCL."
   - _tela:_ **contador e percentuais**: um funil recebe as receitas correntes; um cartão "alienação de bens" bate na borda e fica de fora.
6. **metas-fiscais**
   - "O Anexo de Metas Fiscais faz parte da Lei de Diretrizes Orçamentárias. Ele fixa metas anuais de receita, despesa, resultados nominal e primário e dívida, para o ano e os dois seguintes."
   - _tela:_ **pirâmide e níveis**: PPA, LDO (com o anexo brilhando) e LOA; uma régua de três anos sai do anexo.

**Resumo:** "RREO: bimestral, nominal e primário" · "Dependente recebe para pagar pessoal ou custeio" · "Metas fiscais ficam na LDO".

> Questões-alvo: f099c201-a8e3-54ad-8757-480e507937b9, 482d87a4-57fb-5f54-9382-e2d05f243b89, 838d0bee-62ff-5db4-8762-8e4cc534b261, a7b582c5-ca41-586c-bc8f-d6fffc2fd109, 6e4242a1-d0c9-5386-b82b-90593b76e6da
> Fonte: LC 101/2000, arts. 2º, II, III e IV, 4º, §1º, 52 a 57 (planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm); CF/1988, art. 31, §2º e art. 71, I. ⚖️ Conferir os arts. 56 e 57 após a ADI 2.238.

---

## VA-2165 · Pontos que mais caem: regimes de execução, habilitação, dispensa e alienação
`pontos-licitacoes-lei-14-133-3` · Licitações (Lei 14.133/2021) · 5 questões · lote 0
<!-- fila n=600 -->

1. **abertura**
   - "Cinco pontos da Lei catorze mil cento e trinta e três, com números que mudam todo ano."
   - _tela:_ **contador e percentuais**: um calendário virando de ano com valores em reais sendo atualizados.
2. **competencia**
   - "Legislar sobre normas gerais de licitação e contratos é competência privativa da União. Estados e municípios podem fazer normas específicas, sem contrariar as gerais."
   - _tela:_ **pirâmide e níveis**: União no topo com "normas gerais"; estados e municípios abaixo com "normas específicas".
3. **regimes**
   - "Na execução indireta de obras e serviços de engenharia, a lei admite sete regimes: empreitada por preço unitário, empreitada por preço global, empreitada integral, contratação por tarefa, contratação integrada, contratação semi-integrada e fornecimento com prestação de serviço associado."
   - _tela:_ **classificação em caixas**: sete caixas azuis acendendo uma a uma enquanto são faladas.
4. **habilitacao**
   - "Habilitação confere se o licitante tem capacidade: jurídica, técnica, fiscal, social e trabalhista, e econômico-financeira. Em regra vem depois do julgamento, e só o vencedor entrega todos os documentos."
   - _tela:_ **fluxograma**: julgamento → habilitação só do primeiro colocado; quatro pastas de documentos ao lado.
5. **dispensa**
   - "A dispensa por valor tem dois tetos, atualizados por decreto todo ano. Em dois mil e vinte e cinco: cento e vinte e cinco mil, quatrocentos e cinquenta e um reais e quinze centavos para obras, serviços de engenharia e manutenção de veículos; e sessenta e dois mil, setecentos e vinte e cinco reais e cinquenta e nove centavos para os demais."
   - _tela:_ **contador e percentuais**: dois contadores sobem até os valores; um selo "Decreto anual" aparece embaixo. ⚖️
6. **alienacao**
   - "Para vender imóvel público, é preciso interesse público justificado, autorização legislativa, avaliação prévia e licitação na modalidade leilão. Para bens móveis, avaliação e leilão, sem precisar de lei autorizando."
   - _tela:_ **tabela comparativa**: imóvel (lei + avaliação + leilão) × móvel (avaliação + leilão), com martelo de leiloeiro nos dois.

**Resumo:** "Normas gerais: União" · "Sete regimes de execução" · "Imóvel: lei, avaliação e leilão".

> Questões-alvo: 557bc49e-6072-5b1d-b5bb-05cfe05b880c, 892b93a8-1923-585d-b686-58506ed6ff55, b07226c1-f757-56e3-8a75-49017682d37b, 587cd5dd-7bd5-513d-b48b-5f68e98bf2b7, 9776046a-799b-589b-9503-e4a61bfe0fff
> Fonte: CF/1988, art. 22, XXVII; Lei 14.133/2021, arts. 46, 62 a 70, 75, I e II, e 76 (planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm); Decreto 12.343/2024 (valores de 2025). ⚖️ Conferir o decreto de atualização vigente (valores de 2026) antes de gravar.

---

## VA-2166 · Gerenciamento de projetos: escopo, tempo, custos e riscos
`gerenciamento-projetos` · Administração · lacuna do edital (0 questões) · lote 0
<!-- fila n=601 -->

1. **o-que-e-projeto**
   - "Projeto é um esforço temporário para criar um produto, serviço ou resultado único. Tem começo e fim definidos."
   - "Rotina, como a folha de pagamento de todo mês, não é projeto: é operação. Reformar uma escola ou implantar um sistema novo é projeto."
   - _tela:_ **tabela comparativa**: projeto (linha com início e fim, troféu no final) × operação (círculo que se repete).
2. **triplice-restricao**
   - "Todo projeto equilibra escopo, tempo e custo, a tríplice restrição. Mexeu em um, mexe nos outros: aumentar o escopo pede mais prazo ou mais dinheiro. E tudo isso afeta a qualidade."
   - _tela:_ **pirâmide e níveis** em triângulo: escopo, tempo e custo nos vértices e "qualidade" no centro; um vértice estica e os outros se ajustam.
3. **escopo-tempo-custo**
   - "Escopo é o que entra e o que não entra no projeto, detalhado na estrutura analítica, a EAP, que quebra o trabalho em pacotes menores."
   - "O tempo vira cronograma, com a sequência das atividades e o caminho crítico, a sequência mais longa, que não pode atrasar. O custo vira orçamento, controlado ao longo do projeto."
   - _tela:_ **fluxograma**: a EAP como árvore que se abre em pacotes; depois um gráfico de Gantt com a faixa vermelha do caminho crítico.
4. **riscos**
   - "Risco é um evento incerto que, se acontecer, afeta o projeto, para o bem ou para o mal. Gerenciar é identificar, analisar a probabilidade e o impacto, e planejar a resposta."
   - "Para ameaças: evitar, transferir, mitigar ou aceitar."
   - _tela:_ **contador e percentuais**: matriz de probabilidade × impacto que se pinta de verde a vermelho; quatro cartões de resposta caem sobre a zona vermelha.
5. **ciclo-portfolio**
   - "O projeto passa por iniciação, planejamento, execução, monitoramento e controle, e encerramento. E portfólio é o conjunto de projetos e programas de uma organização, escolhidos pelos objetivos estratégicos."
   - _tela:_ **linha do tempo** com as cinco fases; no fim, vários projetos entram numa pasta "portfólio".

**Resumo:** "Projeto é temporário e único" · "Escopo, tempo e custo andam juntos" · "Risco: probabilidade e impacto".

> Questões-alvo: nenhuma no app (lacuna do edital, Técnico de Controle; ver docs/plano-conteudo/03-lacunas-edital-por-cargo.md).
> Fonte: PMI, Guia PMBOK (6ª e 7ª ed.); Vargas, Gerenciamento de projetos. Conteúdo conceitual, sem norma legal.

---

## VA-2167 · Planejamento estratégico: missão, visão, cenários e SWOT
`planejamento-estrategico` · Administração · lacuna do edital (0 questões) · lote 0
<!-- fila n=602 -->

1. **niveis**
   - "O planejamento tem três níveis. O estratégico é da cúpula e olha a organização inteira no longo prazo. O tático é das áreas, no médio prazo. O operacional é das tarefas, no curto prazo."
   - _tela:_ **pirâmide e níveis**: estratégico no topo, tático no meio, operacional na base, com relógios de longo, médio e curto prazo.
2. **identidade**
   - "Começa pela identidade. Missão é a razão de existir: o que a organização faz e para quem. Visão é aonde ela quer chegar. Valores são os princípios que guiam as decisões."
   - _tela:_ **classificação em caixas**: três cartões, missão (bússola), visão (horizonte) e valores (balança).
3. **swot**
   - "A análise SWOT cruza o ambiente interno e o externo. Dentro: forças e fraquezas, que a organização controla. Fora: oportunidades e ameaças, que ela não controla."
   - "Em português, FOFA: forças, oportunidades, fraquezas e ameaças."
   - _tela:_ **tabela comparativa** 2×2 que se monta: linhas "interno" e "externo", colunas "ajuda" e "atrapalha"; as quatro células ganham as letras S, W, O, T.
4. **cenarios**
   - "Cenários são futuros possíveis que a organização imagina para se preparar: um otimista, um provável e um pessimista. Eles ajudam a escolher estratégias que funcionem em mais de um caminho."
   - _tela:_ **linha do tempo** que se divide em três setas para o futuro, de cores diferentes.
5. **objetivos-indicadores**
   - "Da análise saem os objetivos estratégicos, as metas e os indicadores, para medir se a organização está chegando lá. E a administração por objetivos, a APO, combina metas entre chefes e equipes."
   - _tela:_ **fluxograma**: missão → SWOT → objetivos → metas → indicadores, com um painel de velocímetros no fim.

**Resumo:** "Estratégico, tático e operacional" · "Missão, visão e valores" · "SWOT: interno e externo".

> Questões-alvo: nenhuma no app (lacuna do edital, Técnico de Controle).
> Fonte: Chiavenato e Sapiro, Planejamento estratégico; Oliveira, Planejamento estratégico; Drucker (administração por objetivos). Conteúdo conceitual, sem norma legal.

---

## VA-2168 · SIAFIC e prestação de contas ao Tribunal de Contas
`siafic-prestacao-contas` · Contabilidade pública · lacuna do edital (0 questões) · lote 0
<!-- fila n=603 -->

1. **o-que-e**
   - "SIAFIC é o Sistema Único e Integrado de Execução Orçamentária, Administração Financeira e Controle. O Decreto dez mil quinhentos e quarenta, de dois mil e vinte, define o padrão mínimo de qualidade desse sistema."
   - _tela:_ **cartão de lei** do Decreto 10.540/2020, com a sigla SIAFIC se abrindo palavra por palavra.
2. **unico**
   - "Cada ente tem um SIAFIC só, mantido e gerenciado pelo Poder Executivo, e usado por todos os poderes e órgãos daquele ente: prefeitura, câmara, autarquias e fundações."
   - _tela:_ **fluxograma**: um servidor central do Executivo com cabos ligando a câmara, a prefeitura, autarquias e fundações.
3. **requisitos**
   - "O sistema registra os atos e fatos da execução em tempo real, segue o plano de contas do setor público, identifica cada usuário que lança, guarda o histórico e libera as informações ao público pela internet."
   - _tela:_ **classificação em caixas**: quatro selos (tempo real, plano de contas, usuário identificado, transparência) sobre a tela do sistema. ⚖️
4. **prestacao-contas**
   - "As contas do chefe do Executivo vão ao Tribunal de Contas, que emite parecer prévio. Quem julga é o Legislativo. No município, o parecer só deixa de valer por decisão de dois terços da Câmara."
   - "E as contas ficam sessenta dias por ano à disposição de qualquer contribuinte, que pode questioná-las."
   - _tela:_ **fluxograma**: SIAFIC gera os dados → Tribunal de Contas emite parecer → Câmara julga (contador "2/3") → população consulta (calendário de 60 dias).
5. **relampago**
   - "Pergunta-relâmpago: a câmara pode ter um sistema contábil próprio, separado do da prefeitura? Não. O SIAFIC é único por ente."
   - _tela:_ **pergunta-relâmpago** com dois computadores que se fundem num só.

**Resumo:** "Um SIAFIC por ente, gerido pelo Executivo" · "Tempo real e transparência" · "Tribunal dá parecer, Legislativo julga".

> Questões-alvo: nenhuma no app (lacuna do edital, Técnico de Controle).
> Fonte: Decreto 10.540/2020 (planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/d10540.htm); LRF, art. 48, §§1º, III, e 6º, e art. 56; CF/1988, arts. 31, §§2º e 3º, 71 e 75. ⚖️ Conferir o texto do decreto (prazos de adequação e requisitos) e as instruções do Tribunal de Contas do estado do concurso.

---

## VA-2169 · Pontos que mais caem: seleção, demissão e qualidade de vida no trabalho
`pontos-gestao-pessoas-2` · Gestão de pessoas · 4 questões · lote 0
<!-- fila n=608 -->

1. **abertura**
   - "Três pontos de gestão de pessoas: escolher bem, desligar bem e cuidar de quem fica."
   - _tela:_ **linha do tempo** da vida no emprego: seleção → trabalho → desligamento, em azul.
2. **selecao**
   - "Seleção escolhe, entre os recrutados, quem melhor se adapta ao cargo. Dois objetivos: adequar a pessoa ao cargo e garantir eficiência e eficácia dela no cargo."
   - _tela:_ **fluxograma** de funil: candidatos recrutados → testes e entrevistas → o escolhido encaixando numa silhueta de cargo.
3. **demissao**
   - "Demitir também exige técnica. A conversa é reservada, objetiva e respeitosa, com os motivos claros, sem humilhar e sem prolongar. A decisão já vem tomada, e a pessoa recebe as orientações sobre direitos e próximos passos."
   - _tela:_ **classificação em caixas**: verde (local reservado, clareza, respeito, orientação) × vermelho (público, humilhação, enrolação).
4. **qvt-walton**
   - "Para Walton, a qualidade de vida no trabalho tem oito critérios: remuneração justa, condições seguras e saudáveis, uso e desenvolvimento das capacidades, chance de crescer e segurança no emprego, integração social, respeito aos direitos, equilíbrio entre trabalho e vida pessoal, e relevância social do trabalho."
   - "Falta de promoção ou desrespeito a direitos são o oposto."
   - _tela:_ **pirâmide e níveis** em roda com oito fatias que acendem em sequência; duas etiquetas vermelhas tentam entrar e são barradas.

**Resumo:** "Seleção: pessoa certa e eficiente no cargo" · "Demissão com respeito e clareza" · "Walton: oito critérios de QVT".

> Questões-alvo: 2c96adea-64ff-5625-b576-b63824158431, 826c7834-47ea-558f-9751-42b58c2a6ad9, 6255be96-8672-5615-a33b-40ce61bd18ad, d9c08b60-6a69-5601-a72c-0239cdcef3a7
> Fonte: Chiavenato, Gestão de pessoas; Walton, Quality of working life (1973). Conteúdo conceitual.

---

## VA-2170 · Pontos que mais caem: portaria, alvará e documentos da secretaria
`pontos-redacao-oficial-1` · Redação oficial · 4 questões · lote 0
<!-- fila n=609 -->

1. **abertura**
   - "Quatro pontos de documentos oficiais que caem para quem vai trabalhar em secretaria."
   - _tela:_ **cartão**: uma mesa com carimbo, papel timbrado e caneta.
2. **portaria**
   - "Portaria é o ato pelo qual uma autoridade dá ordens ou regula o funcionamento do serviço. Tem número e data, o nome da autoridade que expede, o texto do que decide e a assinatura com nome e cargo."
   - "Fecho como 'nestes termos, pede deferimento' é de requerimento, não de portaria."
   - _tela:_ **classificação em caixas** sobre o desenho de uma portaria: cada parte acende (número e data, autoridade, texto, assinatura); um balão "pede deferimento" voa para um requerimento ao lado.
3. **alvara**
   - "Alvará de licença, localização e funcionamento é emitido pela prefeitura, sempre a pedido do interessado. É ela que diz se aquele negócio pode funcionar naquele endereço."
   - _tela:_ **cartão**: uma vitrine de loja com um alvará pendurado e o brasão genérico de prefeitura, sem nome de cidade.
4. **boas-praticas**
   - "Quem redige documento oficial conhece o padrão de cada documento, usa corretamente os pronomes de tratamento, revisa o texto e consulta os manuais oficiais."
   - _tela:_ **fluxograma**: padrão → redação → revisão → envio, com o Manual de Redação da Presidência ao lado.
5. **rotina**
   - "Na rotina de uma secretaria, o servidor redige atas de reunião, relatórios, ofícios e portarias, entre outros."
   - _tela:_ **classificação em caixas**: quatro pastas (ata, relatório, ofício, portaria) caindo numa gaveta.

**Resumo:** "Portaria: número, data, autoridade, texto, assinatura" · "Alvará: prefeitura, a pedido" · "Revise sempre".

> Questões-alvo: 902bb00a-874f-57d2-a05d-163c2fb6febb, 52ac7842-32ce-5853-b00d-6497a2c39253, 70639833-dd28-56b3-8ff9-b1f81427e8b7, 713f5afe-e5eb-587d-ac0e-39382be18066
> Fonte: Manual de Redação da Presidência da República, 3ª ed. (2018), gov.br/planalto; CF/1988, art. 30, I e VIII (competência municipal para uso e ocupação do solo).

---

## VA-2171 · Pontos que mais caem: ofício, vocativo, ata e clareza
`pontos-redacao-oficial-2` · Redação oficial · 4 questões · lote 0
<!-- fila n=610 -->

1. **abertura**
   - "Quatro pontos do Manual de Redação da Presidência, a referência das bancas."
   - _tela:_ **cartão**: a capa do Manual de Redação, 3ª edição, em azul.
2. **vocativo**
   - "No vocativo, a regra é 'Senhor' ou 'Senhora' mais o cargo: Senhor Prefeito, Senhora Diretora. 'Excelentíssimo Senhor' fica só para os chefes de Poder: Presidente da República, do Congresso e do Supremo."
   - "E 'Ilustríssimo' e 'Digníssimo' foram abolidos."
   - _tela:_ **tabela comparativa**: "Senhor + cargo" (maioria) × "Excelentíssimo Senhor" (três chefes de Poder); "Ilmo." e "DD." são riscados.
3. **oficio**
   - "Desde dois mil e dezoito, o ofício é o padrão único: substituiu o memorando e o aviso. Serve para tratar de assuntos oficiais entre órgãos e também com particulares, e leva número e ano, local e data."
   - _tela:_ **fluxograma**: memorando e aviso entram num funil e sai "padrão ofício"; um ofício vai para um banco e outro para outro órgão.
4. **ata**
   - "Ata é o registro resumido e claro do que se disse e decidiu numa reunião. Traz data, hora, local, presentes, a ordem do dia e as decisões, e é assinada por quem a lavra e pelos participantes, conforme o regimento."
   - _tela:_ **cartão**: uma ata sendo escrita linha a linha, com os campos se destacando.
5. **clareza**
   - "Para ter clareza: ordenar as ideias e as palavras, usar frases curtas e vocabulário adequado. Períodos longos, ambiguidade e excesso de informação atrapalham."
   - _tela:_ **tabela comparativa**: frase longa e confusa × a mesma frase reescrita curta e direta.

**Resumo:** "Senhor Prefeito" · "Ofício é o padrão único" · "Clareza: ordem e frases curtas".

> Questões-alvo: 825e1522-faad-5642-b731-aa95dcc3375f, ead02c57-48b6-5120-89c9-96619e3f953a, 614fa774-eb74-5e1e-90e6-d50546a0fab8, 57981708-4980-50bd-a176-f07d1bde5b65
> Fonte: Manual de Redação da Presidência da República, 3ª ed. (2018), caps. 2 a 4; Decreto 9.758/2019 (formas de tratamento, planalto.gov.br/ccivil_03/_ato2019-2022/2019/decreto/d9758.htm).

---

## VA-2172 · Serviço Social e reprodução das relações sociais
`servico-social-reproducao-relacoes-sociais` · Fundamentos do serviço social · 21 questões · lote 0
<!-- fila n=636 -->

1. **iamamoto**
   - "Marilda Iamamoto mostra que o Serviço Social só se entende dentro da história da sociedade. A profissão nasce no Brasil nos anos trinta, ligada à Igreja Católica, para responder à questão social do capitalismo industrial."
   - "Ela é especialização do trabalho coletivo, e o assistente social é trabalhador assalariado: vende sua força de trabalho, com autonomia relativa."
   - _tela:_ **linha do tempo** rosa: 1936 primeira escola de Serviço Social em São Paulo → anos 1940 assistência estatal → 1957 regulamentação. Fala 2: um assistente social no centro de um **fluxograma** entre empregador, usuário e Estado, com a etiqueta "autonomia relativa". ⚖️
2. **reproducao**
   - "No processo de produção e reprodução das relações sociais, a profissão é polarizada por interesses de classes. Atende o usuário e, ao mesmo tempo, responde a quem a contrata."
   - "A questão social é lida a partir da lei geral da acumulação capitalista: a riqueza cresce junto com a pobreza."
   - _tela:_ **tabela comparativa** com duas forças puxando o assistente social em direções opostas, "capital" e "trabalho". Fala 2: dois gráficos subindo juntos, riqueza e pobreza.
3. **renovacao**
   - "José Paulo Netto descreve a renovação do Serviço Social em três perspectivas: modernizadora, nos anos sessenta; reatualização do conservadorismo, de base fenomenológica; e intenção de ruptura, de base marxista, que leva ao projeto ético-político."
   - _tela:_ **linha do tempo** com três ramos: Araxá e Teresópolis (modernizadora), Sumaré e Alto da Boa Vista (reatualização), Método BH (intenção de ruptura).
4. **dimensoes**
   - "A profissão tem três dimensões: teórico-metodológica, ético-política e técnico-operativa. Para Yolanda Guerra, a técnico-operativa é a forma de aparecer da profissão, pela qual ela é reconhecida."
   - "E as três se pensam juntas. A prática não é aplicar teoria como receita, e a teoria não se desliga da prática."
   - _tela:_ **pirâmide e níveis** em triângulo com as três dimensões; a técnico-operativa fica de frente para o espectador, com a etiqueta "o que aparece".
5. **investigativa**
   - "O Serviço Social é profissão interventiva e investigativa ao mesmo tempo. A postura de pesquisa sustenta o planejamento, que não é burocracia nem coisa espontânea: é escolha de direção com base em estudo."
   - _tela:_ **fluxograma**: investigar → planejar → intervir → avaliar, girando.
6. **familias-plantao**
   - "No trabalho social com famílias, a família é vista como construção social, sem modelo único, e o trabalho exige base teórica. E o plantão social é o espaço histórico de respostas emergenciais aos usuários."
   - _tela:_ **classificação em caixas**: várias composições de família lado a lado; ao fundo, uma porta com a placa "plantão social".

**Resumo:** "Profissão na divisão sociotécnica do trabalho" · "Três perspectivas da renovação" · "Técnico-operativa é a forma de aparecer".

> Questões-alvo: 6a94beef-e22d-59d6-9037-489d0e082cc3, 964c5292-5e99-564c-90ac-661891389566, 9eb37884-aa9d-5867-9f28-66709783fab1, 00112d58-c231-5aeb-b036-8c9fd48ec4a5, 248eb1f9-62fe-593f-8a9d-a6e3f39a6bb9, 03ce28c8-6813-5e32-ae1b-029b46182f75, 80f19afd-1aaa-503b-9744-3bedfa6e9599, 171b7ca4-f243-5132-b8e7-1c760e84a750, 4a527c71-4b5d-5751-8da5-8a2e6c772a48, 2bfadd0e-916c-502f-a0cb-df0442339fb7, ee087174-76d5-5cd2-aab0-a01143c8cc4f, e15e9b44-9dfe-54ca-8468-758ef29cb041, 7be1316b-7e9e-5dfc-9a5c-4190be10582f, a15bdaaa-05cd-5e27-ae3f-f703a8e69e0b, 5c73d31c-601e-558a-a890-7541d295bd1d, 5c06110a-2ee4-5062-86b1-045c3b9d3a74, 7b057980-759f-5ab7-a11a-4999b967f95a, e583adfe-7eb9-5da1-9289-5882520a58f6, c3406361-ae7b-58cb-942e-f49b81e6c5fe, 62398516-f21e-5491-a346-45e7e106486d, 66f5cf8d-b1c1-5765-b004-5a8bcfee3b6d
> Fonte: Iamamoto e Carvalho, Relações sociais e Serviço Social no Brasil; Iamamoto, Serviço Social em tempo de capital fetiche; Netto, Ditadura e Serviço Social; Guerra, A instrumentalidade do Serviço Social; Santos, Na prática a teoria é outra?; Lei 8.662/1993. ⚖️ Conferir datas da linha do tempo (1936 e 1957, Lei 3.252).

---

## VA-2173 · Pontos que mais caem: firewall, detecção de intrusão e propriedade intelectual
`pontos-nocoes-informatica-5` · Noções de informática · 4 questões · lote 0
<!-- fila n=644 -->

1. **abertura**
   - "Quatro pontos de segurança da informação, com nomes de ferramentas que a banca troca."
   - _tela:_ **cartão**: um muro de tijolos azuis com fogo estilizado, o firewall, protegendo uma rede.
2. **firewall**
   - "Firewall é a barreira entre a rede interna e a externa. Ele bloqueia o tráfego indesejado e deixa passar o permitido, de acordo com regras."
   - _tela:_ **fluxograma**: pacotes chegando ao muro; os verdes passam e os vermelhos voltam.
3. **access-list**
   - "Essas regras ficam numa lista conferida antes de o pacote entrar: a lista de acesso, em inglês access list ou ACL."
   - _tela:_ **classificação em caixas**: uma prancheta de porteiro com "permitir" e "negar" ao lado do muro.
4. **ids**
   - "O sistema de detecção de intrusão, o IDS, observa a rede e os sistemas atrás de sinais de ataque: login não autorizado, atividade suspeita, privilégio indevido, pedidos fora do comum."
   - "Ele detecta e avisa. Remover vírus é trabalho do antivírus."
   - _tela:_ **tabela comparativa**: IDS (câmera e alarme) × antivírus (vassoura removendo praga). Os quatro sinais aparecem como alertas na tela do IDS.
5. **defesas-ameacas**
   - "Separe defesa de ameaça. Defesas: firewall, antivírus, criptografia. Ameaças: worm, cavalo de Troia, phishing."
   - _tela:_ **classificação em caixas**: escudos verdes de um lado e pragas vermelhas do outro.
6. **propriedade-intelectual**
   - "Propriedade intelectual protege as criações da mente: obras, invenções, marcas, programas de computador. Inclui os direitos autorais e a propriedade industrial."
   - _tela:_ **pirâmide e níveis**: "propriedade intelectual" no topo, dividida em "direito autoral" (livro, música, software) e "propriedade industrial" (patente, marca).

**Resumo:** "Firewall filtra por regras" · "IDS detecta e avisa" · "Propriedade intelectual protege criações".

> Questões-alvo: 547df698-3a69-5710-b772-3c0b66040628, c9f2542a-34c6-5cdb-a21a-de008320de4f, ebfe1a9e-2232-5a0b-8f35-2f79aa4cb812, 32549705-9377-5c96-9178-b45ea7714628
> Fonte: Cartilha de Segurança para Internet (cartilha.cert.br); Lei 9.610/1998 (direitos autorais); Lei 9.279/1996 (propriedade industrial); Lei 9.609/1998 (software).

---

## VA-2174 · Pontos que mais caem: código de posturas, alvará e passeios
`pontos-codigo-posturas-obras-1` · Código de posturas e obras · 3 questões · lote 0
<!-- fila n=645 -->

1. **abertura**
   - "Três pontos de código de posturas e de obras. Cada município tem o seu, mas a lógica se repete. Os números exatos, como multas e alturas, você confere no código da sua cidade."
   - _tela:_ **cartão**: um livro "Código de Posturas" genérico, sem nome de cidade, sobre o mapa de um bairro.
2. **multas-sancoes**
   - "O código de posturas é poder de polícia do município. As sanções são administrativas: multa, apreensão e inutilização de produtos, interdição, cassação ou cancelamento do alvará."
   - "Multa não paga vira dívida ativa. Reincidente é quem repete a mesma infração. E pagar a multa não livra ninguém de reparar o dano."
   - _tela:_ **classificação em caixas**: cinco sanções em caixas azuis. Fala 2: **fluxograma** multa → não paga → dívida ativa, e um carimbo "e ainda repara o dano".
3. **alvara**
   - "Para abrir um negócio, o empresário pede à prefeitura o alvará de licença de localização e funcionamento. Decreto, portaria ou autorização da Câmara não fazem esse papel."
   - _tela:_ **fluxograma**: empresário → pedido na prefeitura → vistoria → alvará na parede da loja.
4. **muros-passeios**
   - "Os códigos costumam obrigar o dono de terreno em rua pavimentada ou com meio-fio a construir muro e calçada no padrão da prefeitura. A altura do muro e o modelo do passeio estão no código de cada município."
   - _tela:_ **cartão**: corte de um lote com muro e calçada; uma régua aparece com um ponto de interrogação e a legenda "consulte o código local".

**Resumo:** "Posturas: sanções administrativas" · "Multa não paga vira dívida ativa" · "Abrir negócio: alvará".

> Questões-alvo: 7c7c8ba3-82e8-5a70-8e13-d107e0961441, a81dee95-d60c-5ba7-b88e-c00652b92d50, ea8b2ecd-2aa4-593d-b6ef-c3667843fa3f
> Fonte: CF/1988, art. 30, I e VIII; CTN, art. 78 (poder de polícia); Lei 6.830/1980 (dívida ativa). As questões vêm do código de posturas de outro município: o vídeo não cita seus graus de multa nem a altura do muro.

---

## VA-2175 · Pontos que mais caem: teoria hipodérmica, pesquisa de opinião e publicidade pública
`pontos-comunicacao-organizacional-2` · Comunicação organizacional · 4 questões · lote 0
<!-- fila n=650 -->

1. **abertura**
   - "Quatro pontos de comunicação: uma teoria antiga, uma ferramenta de pesquisa e uma lei de publicidade."
   - _tela:_ **cartão**: um megafone azul voltado para uma multidão de silhuetas.
2. **boa-comunicacao**
   - "Boa comunicação tem objetividade, clareza e simplicidade, conhece o público e sabe ouvir. Linguagem inadequada é o contrário."
   - _tela:_ **classificação em caixas**: quatro selos verdes e um vermelho que sai de cena.
3. **hipodermica**
   - "A teoria hipodérmica, ou da bala mágica, é das primeiras da comunicação, do começo do século vinte. Ela vê o público como massa passiva: a mensagem entra como uma injeção e provoca a resposta desejada."
   - "Foi muito usada na propaganda das guerras, e depois as pesquisas mostraram que o público não é tão passivo assim."
   - _tela:_ **fluxograma**: emissor → seringa → receptor que reage igual; na fala 2, as silhuetas começam a reagir de formas diferentes.
4. **pesquisa**
   - "Para saber o que a população pensa dos serviços públicos, faz-se pesquisa de opinião com uma amostra que represente a população, questionário claro e margem de erro conhecida. Não é preciso entrevistar todo mundo."
   - _tela:_ **contador e percentuais**: uma cidade de bonequinhos de onde sai uma amostra colorida; um medidor de margem de erro aparece ao lado.
5. **lei-12232**
   - "A Lei doze mil duzentos e trinta e dois, de dois mil e dez, trata da licitação de serviços de publicidade por agências de propaganda. Inclui criar, planejar, produzir peças e desenvolver formas inovadoras de comunicação publicitária."
   - "Mas proíbe incluir no mesmo contrato assessoria de imprensa, relações públicas e a realização de eventos festivos."
   - _tela:_ **cartão de lei** do art. 2º, com duas listas: "incluídos" em verde e "vedados" (assessoria de imprensa, eventos festivos) em vermelho.

**Resumo:** "Hipodérmica: público passivo" · "Pesquisa com amostra representativa" · "Lei 12.232: eventos festivos fora".

> Questões-alvo: 7040246a-1bc3-56dd-96cd-bf9fd9f88e62, 9150b743-4a3a-57b0-a0f6-f74a91c4cb37, 385931ce-f791-5079-b892-0b4ff28e4e92, ad267219-4072-5940-a1c8-8f595124ac72
> Fonte: Lei 12.232/2010, art. 2º, §§1º e 2º (planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12232.htm); Wolf, Teorias da comunicação; Lasswell. ⚖️ Conferir a redação atual do art. 2º.

---

## VA-2176 · Pontos que mais caem: Taylor, Fayol e os níveis de planejamento
`pontos-teoria-geral-administracao-1` · Teoria geral da administração · 4 questões · lote 0
<!-- fila n=651 -->

1. **abertura**
   - "Quatro pontos de teoria geral da administração. É a base que aparece em quase toda prova de gestão."
   - _tela:_ **linha do tempo** azul: Taylor (1903–1911), Fayol (1916), Weber, relações humanas.
2. **processos**
   - "Os processos de uma organização se dividem em dois grupos. Os operacionais produzem e entregam o produto ou o serviço. Os gerenciais e de suporte dão sustentação: gerir pessoas, informação, recursos físicos e finanças."
   - _tela:_ **fluxograma**: uma linha central "produção e entrega" e, embaixo, uma faixa de apoio com quatro ícones de suporte.
3. **niveis**
   - "Planejamento operacional é de curto prazo, detalhado, voltado para cada tarefa e feito pelos níveis de execução. O tático é de médio prazo, por áreas. O estratégico é de longo prazo, da organização inteira."
   - _tela:_ **pirâmide e níveis** com os três andares e um relógio em cada um.
4. **teorias**
   - "Cada teoria tem seu foco. A Administração Científica, de Taylor, foca a racionalização do trabalho no nível operacional, o chão de fábrica. A Clássica, de Fayol, foca a estrutura. A Burocracia, a organização formal. As Relações Humanas, as pessoas."
   - _tela:_ **tabela comparativa**: quatro teorias, quatro focos, com um ícone cada (cronômetro, organograma, carimbo, grupo de pessoas).
5. **fayol**
   - "Fayol diz que toda empresa tem seis funções: técnicas, comerciais, financeiras, de segurança, contábeis e administrativas. Função estratégica não está na lista dele."
   - _tela:_ **classificação em caixas**: seis caixas em hexágono; um cartão "estratégica" tenta entrar e é barrado.

**Resumo:** "Operacional produz; suporte sustenta" · "Taylor: tarefa no operacional" · "Fayol: seis funções".

> Questões-alvo: 5b906bb9-c34f-5425-9aa3-3bb23b629873, 04e829b2-f3e8-557e-9451-266dd3f37645, 7696c0e9-2ae9-5513-bab1-8608fa64e1f7, 5c7c1087-564c-533e-871a-f19ee99a9fe3
> Fonte: Chiavenato, Introdução à teoria geral da administração; Maximiano, Teoria geral da administração. Conteúdo conceitual.

---

## VA-2177 · Pontos que mais caem: hipóteses de escrita e métodos de alfabetização
`pontos-alfabetizacao-letramento-1` · Alfabetização e letramento · 3 questões · lote 0
<!-- fila n=654 -->

1. **abertura**
   - "Três pontos de alfabetização: as hipóteses da criança, quem disse o quê e os métodos."
   - _tela:_ **cartão**: um caderno roxo com letras soltas e uma criança escrevendo.
2. **hipoteses**
   - "Emília Ferreiro e Ana Teberosky mostraram que a criança cria hipóteses sobre a escrita: pré-silábica, quando ainda não liga a escrita aos sons; silábica, uma letra para cada sílaba; silábico-alfabética, uma mistura; e alfabética, quando entende que cada letra representa um som."
   - _tela:_ **linha do tempo** com a palavra "boneca" escrita em quatro fases: rabiscos, OEA, BNECA, BONECA.
3. **autores**
   - "A frase 'a escrita não é produto escolar, mas objeto cultural' é de Emília Ferreiro. Magda Soares é referência em letramento. Piaget, base da psicogênese; Vygotsky, da escrita como função cultural."
   - _tela:_ **classificação em caixas**: quatro retratos estilizados e uma palavra-chave para cada.
4. **metodos**
   - "Os métodos de alfabetização se dividem em dois grupos. Sintéticos partem das partes para o todo: letra, sílaba, palavra. Analíticos partem do todo para as partes: palavra, frase, texto."
   - _tela:_ **tabela comparativa** com duas setas opostas: partes → todo (sintético: alfabético, fônico, silábico) e todo → partes (analítico: palavração, sentenciação, global).

**Resumo:** "Pré-silábica, silábica, silábico-alfabética, alfabética" · "Escrita é objeto cultural" · "Sintético: parte ao todo; analítico: todo à parte".

> Questões-alvo: 6bcbd531-c21a-5c76-aa1a-c3db9ee4cfad, 83a41882-9e03-5a4f-98d3-054d0bad8bca, 73dae927-1fa1-5c84-9fa1-e4175ca58afb
> Fonte: Ferreiro e Teberosky, Psicogênese da língua escrita; Soares, Alfabetização: a questão dos métodos. Conteúdo doutrinário.

---

## VA-2178 · Pontos que mais caem: worm, cavalo de Troia e segurança física e lógica
`pontos-nocoes-informatica-1` · Noções de informática · 3 questões · lote 0
<!-- fila n=655 -->

1. **abertura**
   - "Três pontos rápidos de segurança digital, para professores e todo mundo."
   - _tela:_ **cartão**: um notebook com um escudo azul e três pragas digitais rondando.
2. **virus-worm**
   - "O vírus precisa de um programa hospedeiro e de alguém que o execute. O worm se espalha sozinho pela rede, sem ação humana, copiando a si mesmo."
   - _tela:_ **tabela comparativa**: vírus (grudado num arquivo, mão clicando) × worm (minhoca saltando de computador em computador).
3. **tipos-malware**
   - "O cavalo de Troia se disfarça de programa legítimo e faz o mal por dentro. Keylogger grava o que você digita. Rootkit se esconde no sistema. Adware enche a tela de propaganda."
   - _tela:_ **classificação em caixas**: quatro caixas com ícones (cavalo, teclado gravando, toupeira escondida, pop-ups).
4. **fisica-logica**
   - "Segurança lógica protege dados e sistemas: senhas, antivírus, backup, controle de acesso. Segurança física protege o ambiente e os equipamentos: fechaduras, câmeras, proteção contra incêndio e falta de energia."
   - _tela:_ **tabela comparativa**: lógica (cadeado na tela) × física (cadeado na porta, extintor); ameaças caem do lado certo, com "incêndio" indo para física.

**Resumo:** "Worm se espalha sozinho" · "Cavalo de Troia se disfarça" · "Incêndio é risco físico".

> Questões-alvo: 7fd9d13d-3be7-5c4f-996b-98e5986b5b44, f7101c73-a214-5978-aca5-029537f7c8ba, 00ae436c-a5a1-5320-b4f8-c07971814caa
> Fonte: Cartilha de Segurança para Internet (cartilha.cert.br), fascículo de códigos maliciosos; ABNT NBR ISO/IEC 27002 (segurança física e lógica).

---

## VA-2179 · Estatuto da Pessoa com Deficiência: conceito, saúde e trabalho
`estatuto-pessoa-deficiencia-saude-trabalho-finalidade` · Direitos da pessoa com deficiência · 13 questões · lote 0
<!-- fila n=678 -->

1. **finalidade-conceito**
   - "A Lei Brasileira de Inclusão, a treze mil cento e quarenta e seis, de dois mil e quinze, existe para assegurar e promover, em igualdade de condições, os direitos e liberdades da pessoa com deficiência, visando à inclusão e à cidadania."
   - "Pessoa com deficiência é quem tem impedimento de longo prazo, físico, mental, intelectual ou sensorial, que, em interação com barreiras, pode obstruir a participação plena na sociedade."
   - _tela:_ **cartão de lei** do art. 2º com as palavras "longo prazo" e "barreiras" grifadas em rosa. Uma pessoa em cadeira de rodas diante de uma escada que vira rampa: a barreira é que some.
2. **avaliacao**
   - "Quando necessária, a avaliação é biopsicossocial, feita por equipe multiprofissional. Olha os impedimentos do corpo, os fatores socioambientais e pessoais, a limitação nas atividades e a restrição de participação."
   - "Quem cria os instrumentos dessa avaliação é o Poder Executivo."
   - _tela:_ **classificação em caixas**: quatro caixas da avaliação em volta da pessoa; um selo "Poder Executivo" carimba o formulário.
3. **igualdade-capacidade**
   - "Discriminação é qualquer distinção ou exclusão por causa da deficiência, inclusive recusar adaptação razoável. A pessoa não é obrigada a usar benefício de ação afirmativa."
   - "E a deficiência não afeta a capacidade civil: casar, ter filhos, conservar a fertilidade, adotar, exercer a guarda."
   - _tela:_ **tabela comparativa**: "direito" × "escolha" (ação afirmativa é opção). Fala 2: ícones de aliança, berço e família acendem sob o título "capacidade plena".
4. **saude**
   - "Na saúde, a atenção é integral, em todos os níveis de complexidade, pelo SUS. E a pessoa só é atendida sem consentimento prévio em caso de risco de morte ou emergência de saúde."
   - _tela:_ **pirâmide e níveis**: atenção básica, especializada e hospitalar, todas acesas; ao lado, um termo de consentimento com a exceção "risco de morte" destacada.
5. **trabalho-tea**
   - "No trabalho, a pessoa com deficiência tem direito ao trabalho de sua livre escolha, em ambiente acessível e inclusivo, com igualdade de oportunidades."
   - "E a pessoa com transtorno do espectro autista é considerada pessoa com deficiência para todos os efeitos legais, e pode ter a carteira de identificação, a Ciptea."
   - _tela:_ **cartão**: uma mesa de trabalho adaptada. Fala 2: a carteira Ciptea com o símbolo do autismo e a Lei 12.764/2012. ⚖️
6. **relampago**
   - "Pergunta-relâmpago: prioridade para quem tem mais de sessenta anos está na Lei Brasileira de Inclusão? Não: está no Estatuto da Pessoa Idosa. A LBI garante prioridade à pessoa com deficiência."
   - _tela:_ **pergunta-relâmpago** com dois livros, LBI e Estatuto da Pessoa Idosa, e o contador de três segundos.

**Resumo:** "Longo prazo + barreiras" · "Capacidade civil plena" · "Autismo é deficiência para todos os efeitos".

> Questões-alvo: 17f75443-1ab7-51b4-a01a-fb86aa2a5d3c, 66ad2f68-8ec6-52fe-85e6-9c7c5fa0d178, 00f1cf2b-85f7-5ffc-b15b-992dda0c7861, b699ca0e-2551-592c-8819-87b4204e21a7, 1de35c8f-b129-5b8c-a5ed-2dbe11f4dc5a, 7c95f28a-edc7-5746-96ab-196d4b8305b1, 72bf9d26-9705-53e3-ba76-10a0d982cc69, 8183957a-fd2a-5b4d-9111-63684ea79e70, 8af59b30-9055-5ca5-8e64-c1cb605c2caf, d9898585-be91-5264-99ca-e0890ac809ca, 1b1c9907-295d-58f0-b3ad-d5344a83af1b, ee5a16d1-892f-52e8-899d-03c9db06b1af, 4cce2d62-2477-5b50-9c42-aa4338e3fe83
> Fonte: Lei 13.146/2015, arts. 1º a 9º, 13, 15, 18 e 34 (planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm); Lei 12.764/2012, arts. 1º, §2º, e 3º-A (Ciptea, incluído pela Lei 13.977/2020). ⚖️ Conferir a validade da Ciptea no texto atual.

---

## VA-2180 · Pontos que mais caem: ética com colegas, chefia e sigilo
`pontos-etica-servico-publico-1` · Ética no serviço público · 3 questões · lote 0
<!-- fila n=679 -->

1. **abertura**
   - "Três pontos de ética no serviço público, do jeito que a banca cobra para o administrativo."
   - _tela:_ **cartão**: uma balança azul sobre uma mesa de repartição.
2. **colegas-chefia**
   - "Com colegas e chefia, a conduta ética é respeito e cooperação. Julgar e comentar atitudes de colegas e superiores pelas costas é antiético. Elogiar o bom trabalho e ficar fora de fofoca é correto."
   - _tela:_ **tabela comparativa**: verde (elogio, cooperação, discrição) × vermelho (julgamento, fofoca).
3. **empregados**
   - "Na relação de quem chefia com os subordinados, são antiéticos a injustiça, o nepotismo, o favoritismo e o assédio moral ou sexual. O esperado é respeito e consideração."
   - _tela:_ **classificação em caixas**: quatro caixas vermelhas com os desvios e uma caixa verde "respeito e consideração".
4. **sigilo**
   - "O que acontece no trabalho fica no trabalho, mesmo depois do expediente. Informação do serviço não se comenta com amigos, com políticos nem com ninguém de fora."
   - _tela:_ **cartão**: a porta da repartição se fechando com um cadeado e o relógio marcando fim do expediente.

**Resumo:** "Não julgue colegas pelas costas" · "Nepotismo e assédio são antiéticos" · "Sigilo também fora do expediente".

> Questões-alvo: 24e6424b-4974-544e-a9d8-ef13fbed0482, b6c4411c-c8c6-5ad5-93aa-9913babdb900, b72a593e-c39c-5942-80fc-d2427673c5ba
> Fonte: Decreto 1.171/1994, Seção I, regras VI e X, e Seção II, XIV (planalto.gov.br/ccivil_03/decreto/d1171.htm), como referência geral de conduta; Súmula Vinculante 13 do STF (nepotismo).

---

## VA-2181 · Projeto profissional e projeto societário no Serviço Social
`projeto-profissional-projeto-societario` · Fundamentos do serviço social · 15 questões · lote 0
<!-- fila n=709 -->

1. **societario**
   - "José Paulo Netto chama de projetos societários as propostas coletivas para a sociedade inteira, que expressam interesses de classes. Todo projeto profissional se vincula a algum projeto societário."
   - _tela:_ **pirâmide e níveis**: projeto societário como base larga, projeto profissional apoiado nela.
2. **profissional**
   - "O projeto profissional é construído pelo sujeito coletivo da categoria. Ele traz a autoimagem da profissão, elege valores, define objetivos e funções, formula requisitos para o exercício e normas de comportamento, e baliza a relação com usuários, outras profissões e instituições."
   - _tela:_ **classificação em caixas**: seis caixas rosas encaixadas como blocos de um prédio chamado "projeto profissional".
3. **etico-politico**
   - "O projeto ético-político do Serviço Social tem no seu núcleo a liberdade como valor ético central, entendida como escolher entre alternativas concretas. Daí o compromisso com a autonomia, a emancipação e a plena expansão dos indivíduos."
   - "Ele se vincula a um projeto de nova ordem social, sem dominação nem exploração de classe, etnia e gênero."
   - _tela:_ **cartão** com a palavra "liberdade" no centro e três palavras orbitando: autonomia, emancipação, expansão dos indivíduos.
4. **materializacao**
   - "Esse projeto se materializa em três peças: o Código de Ética de mil novecentos e noventa e três, a Lei de Regulamentação, oito mil seiscentos e sessenta e dois, também de noventa e três, e as Diretrizes Curriculares da ABEPSS, de noventa e seis."
   - _tela:_ **linha do tempo**: 1993 Código de Ética e Lei 8.662 → 1996 Diretrizes Curriculares, os três documentos se juntando num tripé.
5. **metodo**
   - "Na leitura de Netto sobre Marx, teoria é a reprodução, no pensamento, do movimento real do objeto, e a sociedade burguesa é uma totalidade concreta e dinâmica. Método não é um conjunto de regras formais aplicadas de fora."
   - _tela:_ **tabela comparativa**: "método como receita" (riscado) × "método como reprodução do movimento real" (espiral em movimento).
6. **planejamento**
   - "Para Mioto, o planejamento é elemento do qual a ação profissional não pode abrir mão: é ele que permite projetar a ação a partir do conhecimento da realidade."
   - _tela:_ **fluxograma**: conhecer a realidade → planejar → projetar a ação.

**Resumo:** "Projeto profissional se vincula a um societário" · "Liberdade é o valor central" · "Código, Lei 8.662 e Diretrizes".

> Questões-alvo: 0a63384c-0a0a-5841-ab9d-e498af6c38ff, ed58528c-8a79-53e8-8ec2-7cd0c2ac6bf6, 7b6318cb-c2a8-5b8d-bb41-6c4e00cdc718, e90dab8e-be0d-577f-9446-eb0fb335bcf9, 285c9767-9311-51e5-94b1-484ea6f5d238, de35e001-c602-5b07-b0b2-c0fd7487b402, e65a3802-9b83-5562-97b3-2341ce246666, 5be0cd14-b83f-5b57-a5e5-aa5670fe4bd2, 1dd38423-0f36-57af-96df-84895512178d, 4a49af08-098d-5b48-aeb1-d4e2b4ce3a8c, 5c6f89ef-ca66-5834-90f0-1e83131bc592, 5d9df906-f1fa-5d9a-a097-900aa50ae7fe, 4cdda95e-1d7b-5c90-8759-a370686e0c1a, e456b7aa-ed06-57a9-a29c-9c69e351bf15, b4bbccaa-5e16-5a9a-9148-6cd4c8e48d8b
> Fonte: Netto, A construção do projeto ético-político do Serviço Social (1999); Netto, Introdução ao estudo do método de Marx; Iamamoto, O Serviço Social na contemporaneidade; Mioto (2009); Código de Ética do/a Assistente Social (Res. CFESS 273/1993); Lei 8.662/1993.

---

## VA-2182 · Pontos que mais caem: FPM, orçamento participativo e indicadores do gasto
`pontos-orcamento-publico-1` · Orçamento público · 3 questões · lote 0
<!-- fila n=727 -->

1. **abertura**
   - "Três pontos de orçamento público: uma transferência, uma forma de participação e quatro palavras que começam com E."
   - _tela:_ **cartão**: um cofre azul com três gavetas.
2. **fpm**
   - "O Fundo de Participação dos Municípios é a parte que a União repassa aos municípios da arrecadação do imposto de renda e do IPI. É transferência constitucional e, em regra, não tem destino amarrado: entra no caixa geral."
   - "Mas atenção: como é receita de impostos, ela entra na base dos mínimos de saúde e de educação."
   - _tela:_ **fluxograma**: IR e IPI → União → fatia do FPM → caixa do município, com duas setas finas para "base de cálculo de saúde e educação". ⚖️
3. **participativo**
   - "Orçamento participativo é a população ajudando a decidir onde investir, em assembleias e plenárias. Ele não tira do Legislativo o papel de votar o orçamento: soma a voz do cidadão ao processo."
   - _tela:_ **linha do tempo** do ciclo: assembleias nos bairros → prioridades → proposta do Executivo → votação na Câmara.
4. **indicadores**
   - "Para medir o desempenho do gasto, quatro Es: economicidade, gastar menos pelo mesmo; eficiência, fazer mais com o recurso; eficácia, cumprir a meta; e efetividade, mudar de fato a realidade."
   - _tela:_ **classificação em caixas**: quatro caixas com a letra E e um ícone cada (cofrinho, engrenagem, alvo, comunidade sorrindo); publicidade e rentabilidade são barradas.

**Resumo:** "FPM: sem vinculação específica" · "Participativo soma o cidadão" · "Economicidade, eficiência, eficácia e efetividade".

> Questões-alvo: 17fc60bd-839d-5b3f-b075-111ec31908be, ee8c5bf9-da21-53c5-879a-42547afd232a, b4151e9a-6fec-56d9-becd-68b6272060f4
> Fonte: CF/1988, arts. 159, I, b, d, e f, 165, 198, §2º, III, e 212; LC 141/2012, art. 7º. ⚖️ A EC 132/2023 muda a composição do FPM com o imposto seletivo: conferir o art. 159 vigente.

---

## VA-2183 · Pontos que mais caem: estratégia, centralização e as habilidades de Katz
`pontos-teoria-geral-administracao-2` · Teoria geral da administração · 3 questões · lote 0
<!-- fila n=728 -->

1. **abertura**
   - "Três pontos de teoria da administração, cada um com uma lista curta para decorar."
   - _tela:_ **cartão**: um tabuleiro de xadrez azul em cima de uma mesa de escritório.
2. **estrategia**
   - "Estratégia vem do mundo militar: aplicar forças em larga escala contra um inimigo. Na empresa, é mobilizar todos os recursos, de forma global, para atingir os objetivos de longo prazo."
   - _tela:_ **mapa animado** de batalha que se transforma num organograma com setas em direção a um alvo.
3. **centralizacao**
   - "Centralizar põe as decisões no topo. Vantagens: decide quem tem visão global, as decisões ficam mais coerentes e se evita retrabalho. Desvantagens: decisões mais lentas e longe do problema."
   - "E centralizar aumenta a supervisão sobre as decisões, não diminui."
   - _tela:_ **tabela comparativa**: centralização (pirâmide com um ponto de decisão) × descentralização (vários pontos), com prós e contras entrando em cada lado.
4. **katz**
   - "Robert Katz diz que o administrador precisa de três habilidades: técnicas, para fazer o trabalho; humanas, para lidar com pessoas; e conceituais, para enxergar a organização como um todo."
   - "Quanto mais alto o cargo, mais pesa a conceitual; quanto mais baixo, mais pesa a técnica."
   - _tela:_ **pirâmide e níveis**: três faixas inclinadas, técnica larga embaixo e estreita em cima, conceitual ao contrário, humana igual em todos os níveis.

**Resumo:** "Estratégia: todos os recursos rumo ao objetivo" · "Centralizar aumenta a supervisão" · "Katz: técnica, humana e conceitual".

> Questões-alvo: d698a1e2-a866-51a6-a282-510d645e8fef, 7a6018eb-951a-5f97-8262-45e647b37bc4, b8ce5709-b676-54bf-934f-c783ec1f1ce6
> Fonte: Chiavenato, Introdução à teoria geral da administração; Katz, Skills of an effective administrator (1955). Conteúdo conceitual.

---

## VA-2184 · O que muda quando o débito vai para a dívida ativa
`efeitos-inscricao-divida-ativa` · Direito tributário · 14 questões · lote 0
<!-- fila n=735 -->

1. **o-que-e**
   - "Dívida ativa tributária é o crédito que não foi pago no prazo e foi inscrito pela repartição competente, depois de esgotado o prazo para pagamento. A inscrição gera a certidão de dívida ativa, que é o título para a execução fiscal."
   - _tela:_ **fluxograma**: lançamento → notificação → prazo vence sem pagamento → inscrição → certidão de dívida ativa → execução fiscal.
2. **termo**
   - "O termo de inscrição traz: nome do devedor e dos corresponsáveis, a quantia e a forma de calcular os juros, a origem, a natureza e o fundamento legal do débito, a data da inscrição e o processo de origem."
   - "Se houver falha no termo ou na certidão, ela pode ser corrigida até a decisão de primeira instância, com a substituição da certidão."
   - _tela:_ **cartão de lei** dos arts. 202 e 203 do CTN, com os campos do termo acendendo num formulário.
3. **presuncao**
   - "A dívida regularmente inscrita tem presunção de certeza e liquidez e vale como prova pré-constituída. Mas a presunção é relativa: o devedor pode derrubá-la com prova inequívoca."
   - "E os juros de mora que continuam correndo não tiram a liquidez da dívida."
   - _tela:_ **classificação em caixas**: um selo "certeza e liquidez" com o rótulo "relativa"; uma lupa com "prova inequívoca" racha o selo.
4. **efeitos**
   - "Depois da inscrição, continuam correndo juros e multa, e a dívida pode ser parcelada e cobrada administrativamente. O contribuinte não consegue certidão negativa enquanto ela estiver em aberto."
   - "E vender ou onerar bens depois da inscrição, sem reservar o suficiente para pagar, faz presumir fraude."
   - _tela:_ **tabela comparativa**: "continua" (juros, multa, parcelamento) × "fica bloqueado" (certidão negativa). Fala 2: uma placa "vende-se" com o carimbo "fraude presumida".
5. **prazos-sigilo**
   - "A cobrança prescreve em cinco anos, contados da constituição definitiva do crédito. Os livros fiscais devem ser guardados até a prescrição dos créditos a que se referem."
   - "E o sigilo fiscal não impede divulgar as inscrições em dívida ativa."
   - _tela:_ **linha do tempo** de cinco anos com o marco "constituição definitiva"; uma caixa de livros fiscais guardada até o fim da linha; um cartaz "lista de inscritos" sem cadeado.
6. **fiscalizacao**
   - "A legislação de fiscalização vale para todos, inclusive imunes e isentos. A fiscalização pode examinar qualquer contribuinte, e não valem normas que limitem o direito de examinar livros e documentos."
   - _tela:_ **classificação em caixas**: empresas, igrejas e entidades isentas na mesma fila de fiscalização, com um auditor de prancheta.

**Resumo:** "Certidão de dívida ativa é título executivo" · "Presunção relativa de certeza e liquidez" · "Prescreve em 5 anos".

> Questões-alvo: 7718f6a0-cf4e-5a92-ab86-aae46c9a4f5b, 2eaa868d-6892-5f1d-a720-573a2f64e5a4, a9e10f4a-2d62-5b81-be10-94e410cfe1cb, 6ff4d470-b64f-5d31-b07b-c0cac7c112d0, 4fd89131-3aa8-5b68-acc5-7180ce036928, 476ff966-10fe-51ab-abf6-271f6247a0e5, 6a68bbae-1419-546c-97a1-18ee594f865f, 987fc0ce-914d-5205-8ba3-298460388cca, a8b7e9e7-a0a4-5bb7-94a4-1253abbdf9b8, 1ca67527-fb0e-583e-a8b8-5c4fc8c12706, bd5faa33-0a39-5c13-b986-76ac7849a6e5, 1491bbe9-c7fa-5e5f-99b2-46509d24a840, 5cf68a81-291b-5539-a3e6-340255acb89a, c7c17cca-9bee-5505-b31c-2dd565551cd3
> Fonte: CTN, arts. 174, 185, 194, 195, 198, §3º, e 201 a 204 (planalto.gov.br/ccivil_03/leis/l5172compilado.htm); Lei 6.830/1980, arts. 2º e 3º. Duas questões citam valores de códigos tributários de outros municípios (UFM e percentual de encargo): o vídeo não usa esses números.

---

## VA-2185 · Questão social e políticas sociais: causa e resposta
`questao-social-x-politicas-sociais` · Fundamentos do serviço social · 14 questões · lote 0
<!-- fila n=736 -->

1. **conceito**
   - "Questão social é o conjunto das expressões das desigualdades da sociedade capitalista madura: desemprego, fome, moradia precária, violência. Não é um termo vazio: tem uma origem clara."
   - _tela:_ **cartão** rosa com a palavra "questão social" e, em volta, ícones de desemprego, fome, casa precária e violência.
2. **genese**
   - "A gênese está numa contradição: a produção é coletiva, milhões trabalham juntos, mas a apropriação dos frutos é privada, fica com poucos. É a relação entre capital e trabalho."
   - "E ela não se resolve sem a mediação do Estado."
   - _tela:_ **fluxograma**: muitas mãos produzindo → uma pilha de produtos → um único cofre. Uma balança desequilibrada fecha a cena.
3. **dimensoes**
   - "Iamamoto lembra que a questão social é também rebeldia: envolve a luta dos trabalhadores por direitos. Ela tem uma dimensão estrutural e uma histórica, e suas expressões não podem ser separadas da origem comum."
   - "Ela cruza desigualdades de classe com as de gênero, de raça e de território."
   - _tela:_ **classificação em caixas**: duas caixas, "desigualdade" e "resistência", ligadas por uma corrente; na segunda fala, camadas de classe, gênero, raça e região se sobrepõem num mapa.
4. **questao-racial**
   - "No Brasil, a questão social é marcada pela escravidão: com a abolição, o Estado não criou políticas de inclusão da população negra e ainda incentivou a imigração europeia. Até hoje, a maioria dos mais pobres é negra."
   - "E a profissão levou décadas para pôr a questão racial no centro do debate."
   - _tela:_ **linha do tempo** de 1888 até hoje, com um **contador** que sobe até a parcela de negros entre os 10% mais pobres, segundo o IBGE.
5. **politicas-sociais**
   - "As políticas sociais são as respostas, as formas de enfrentar as expressões multifacetadas da questão social. A questão social é a causa; a política social é a resposta, sempre parcial e fruto de disputa."
   - "Yazbek acrescenta o conceito de reprodução social: a forma como a sociedade se reproduz, nas relações materiais e nas ideias."
   - _tela:_ **tabela comparativa**: "questão social" (causa, contradição) × "política social" (resposta, enfrentamento), com setas indo de uma coluna à outra.

**Resumo:** "Gênese: produção coletiva, apropriação privada" · "Desigualdade e resistência" · "Política social é resposta à questão social".

> Questões-alvo: 9d89cf54-b0ee-5e8e-ab0b-72cb313dbbce, 067330a2-0586-56c4-9983-8bdfae37a5b8, 723d1921-3715-5a8a-9165-aad6f5e6c608, 509d5ff6-8da9-50b5-a209-464649be3e1b, b40aff3b-467c-54ef-a23a-b76881340c13, 54122419-8188-5823-8311-e676e380f7df, 1c7095ff-5820-5209-b420-b68ba1859652, 4c123fdf-9134-5a6a-99ff-c2e6209d6e9f, 8bd2ba1e-13b6-5568-9820-3e2074d79ce8, d2c90d04-a314-5b5b-a52d-62bce237c04a, ce8342b4-b9a0-5561-9b88-2800afd7e3e7, d76e0e37-0f7a-500b-9396-0242b8a04ad1, 7783d23c-a892-59ee-960d-0fdb1c6d4fdf, 3673e20f-3e57-542f-aa14-98f68b6fa2ca
> Fonte: Iamamoto, Serviço social em tempo de capital fetiche (2007) e Trabalho, questão social e serviço social na era das finanças; Yazbek, Pobreza e exclusão social (2009); Pastorini, A categoria "questão social" em debate; IBGE, Síntese de indicadores sociais 2020.

---

## VA-2186 · Seguridade social na Constituição de 1988
`seguridade-social-brasil-constituicao-1988` · Seguridade social · 14 questões · lote 0
<!-- fila n=737 -->

1. **tripe**
   - "A Constituição de 1988 criou a seguridade social: um conjunto de ações dos poderes públicos e da sociedade para garantir três direitos, saúde, previdência e assistência social."
   - "Educação, habitação e trabalho são direitos sociais, mas ficam fora do tripé."
   - _tela:_ **pirâmide e níveis**: um banquinho de três pernas com saúde, previdência e assistência; educação e moradia tentam virar a quarta perna e são barradas.
2. **logicas**
   - "O sistema é híbrido. A saúde é universal, para todos. A previdência segue a lógica do seguro: tem direito quem contribui. A assistência é para quem dela precisar, sem contribuição."
   - "A lógica do seguro vem de Bismarck, na Alemanha; a lógica social, universal, vem de Beveridge, na Inglaterra."
   - _tela:_ **tabela comparativa** com três colunas: saúde (para todos), previdência (quem contribui), assistência (quem precisar). Fala 2: dois retratos, Bismarck sobre "seguro" e Beveridge sobre "universal".
3. **principios**
   - "A lei lista os objetivos: universalidade da cobertura e do atendimento; mesmos benefícios para a cidade e o campo; seletividade e distributividade; irredutibilidade do valor dos benefícios; equidade no custeio; diversidade da base de financiamento; e gestão democrática, com trabalhadores, empregadores, aposentados e governo."
   - _tela:_ **cartão de lei** do art. 194, parágrafo único, com os incisos acendendo um a um; uma armadilha comum aparece riscada: "redutibilidade".
4. **financiamento**
   - "Quem paga? Toda a sociedade, de forma direta e indireta: orçamentos da União, dos estados e dos municípios e contribuições de empregadores, trabalhadores, concursos de prognósticos e importadores."
   - _tela:_ **mapa animado**: várias fontes de dinheiro correndo como rios até um reservatório chamado "orçamento da seguridade social".
5. **critica**
   - "Os autores críticos, como Boschetti, reconhecem o avanço, mas apontam os limites: o Brasil montou uma seguridade sustentada sobretudo na lógica do seguro e nunca chegou ao Estado de bem-estar dos países europeus."
   - "Na América Latina, os sistemas começaram por categorias de trabalhadores e só depois se ampliaram."
   - _tela:_ **pergunta-relâmpago**: "1988 trouxe o Estado de bem-estar europeu?"; a resposta aparece com uma balança entre conquistas e limites.

**Resumo:** "Saúde, previdência e assistência" · "Universal, contributiva e para quem precisar" · "Irredutibilidade do valor dos benefícios".

> Questões-alvo: a62906eb-e8e5-5013-aaba-739007c9c26b, 59de1107-fca9-58b0-b7a6-20ed403620f8, af0333e2-d7e3-5ace-8900-45d4412aa619, a7636882-b229-5aa1-b2af-f9b6b9b41fe2, d11dc882-b7fc-52cb-9019-caad57faf6f8, 816031a1-db0a-55b8-9874-f3d7198c0a14, 34455b29-6ca4-543e-aecc-b4a013a97269, da8603a1-eb24-5214-b46f-5c2f0e46feee, 1073e1ea-cb90-5ac4-ab65-e8a70ecb1178, 5c01b832-865f-5b4d-9d93-c2d81d1360b5, f8af4630-3270-5f85-909e-00391c6dbaf5, 13cd22bc-d651-5b1a-808a-c222fd0e5e21, c4583286-a060-5523-876b-6cda0e9d0173, 6668db43-7a5c-5201-8cca-797a0f655a61
> Fonte: CF/1988, arts. 6º e 194 a 204 (planalto.gov.br/ccivil_03/constituicao/constituicao.htm); Lei 8.212/1991, art. 1º; Boschetti, Seguridade social no Brasil: conquistas e limites; CFESS, Carta de Maceió (2000).
