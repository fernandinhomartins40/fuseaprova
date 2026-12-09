# Revisão especialista: autorais comuns e de educação

Data: 08/12/2026. Revisados os 8 arquivos de `comuns/` e `educacao/`. A pasta `palmital/` não foi tocada.

- Todas as questões continuam **autorais**, com `status: rascunho`.
- Nenhuma foi atribuída a uma prova real, e nenhuma copia questão real.
- A produção foi consultada **só com SELECT**.

## 1. Padrão FAU observado (questões reais publicadas no banco)

### Língua Portuguesa: concordância e regência
- **Transformação com "todas as alterações necessárias"** é o formato que mais aparece em concordância. Exemplo de estrutura: "Assinale a alternativa correta, com todas as alterações necessárias, se passarmos o termo em destaque para o singular/plural". As alternativas mudam o período inteiro, e os distratores trocam só parte das flexões.
- **Lista mista de frases**, cada uma com um erro clássico: "Fazem dois anos", "Houveram", "Existe vários", "Devem haver", "Precisam-se de", "Assisti o espetáculo", "Cheguei no", "Prefiro mais... do que", "Aspirei o cargo". O comando é "Assinale a alternativa CORRETA" ou "em que a concordância verbal está CORRETA".
- **Regência às vezes com texto curto de contexto** (uma situação do dia a dia), seguido de "assinale a frase com regência verbal CORRETA".
- **Lacuna com preposição/crase:** "obedecer ___ sinalização".
- O padrão é a norma-padrão tradicional; a FAU não cobra variação aceita por dicionários de uso.

### Raciocínio lógico e conjuntos
- O edital cita: proposições, valores lógicos, sentenças abertas, **número de linhas da tabela-verdade**, conectivos, proposições simples e compostas, **tautologia**, operação com conjuntos e diagramas lógicos.
- **Não há questão real** de lógica proposicional nem de conjuntos da FAU no banco nem nos 124 lotes da importação 2026. As de "raciocínio lógico" são sequências, datas e problemas. Por isso o estilo seguido é o geral da banca: enunciado curto, 5 alternativas, "CORRETA"/"EXCETO" e assertivas I a IV.

### Legislação educacional
- **Texto introdutório longo** que contextualiza a norma e depois pede o julgamento.
- **Assertivas I a IV ou I a VI** com "Apenas I e II estão corretas", "Apenas I, II e III estão corretas"... "Todas estão corretas".
- **V/F** com sequência ("V, F, V, F, V").
- **EXCETO** e "assinale a alternativa INCORRETA".
- Questões de definição ("É o plano que... Assinale a alternativa CORRETA").
- Os distratores costumam ser absurdos ou invertidos (por exemplo, "Conservar e não assegurar a integridade").

**Lacuna encontrada nos arquivos:**
- concordância não tinha nenhuma questão no formato "passarmos para o plural/singular";
- os quatro arquivos de educação não tinham nenhuma questão de assertivas, V/F ou EXCETO.

As questões novas cobrem essas lacunas.

## 2. Conferência das fontes

| Tema | Fonte oficial conferida | Resultado |
|---|---|---|
| Novo PNE | Lei 15.388, de 14/04/2026: Planalto (`planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15388.htm`) e Câmara (texto atualizado com o Anexo I) | A lei existe e foi sancionada. Conferidos os arts. 1º, 2º, 3º (17 incisos), 4º (12 incisos), 6º, 8º, 9º, 10, 11, 17, 18, 22, 24, 29, 30 e 34, o Anexo I (19 objetivos) e as metas 1.a, 1.c, 3.a, 6.a, 7.a, 7.b, 17.a a 17.d, 18.a, 18.b e 19.a. Tudo confere. |
| ECA Digital | Lei 15.211/2025, texto atualizado da Câmara (espelho do Planalto) | Vigência em 17/03/2026 (art. 41-A, pela Lei 15.352/2026). Conferidos os arts. 1º, 2º, § 1º, 3º, 4º, 5º, 7º, 9º, 17, 20 a 24, 26, 29, 35 e 36-A. Tudo confere. |
| DCN 2013 | Res. CNE/CEB 4/2010, texto integral (o núcleo do livro DCN de 2013) | Conferidos os arts. 6º, 13, 14, 21, 23, 29, 35, 36, 42, 46, 47 e 51. Tudo confere. |
| Referencial Curricular do Paraná | Texto Introdutório de 2018 (versão entregue ao CEE/PR) | Conferidos a abrangência (todo o Sistema Estadual), os 9 princípios, a transição entre etapas, a avaliação, o organizador da Educação Infantil e a ressignificação dos tempos e espaços. Tudo confere. |

Matemática e lógica: todos os cálculos foram refeitos à mão. Gramática: as regras seguem Bechara, Cegalla e o Luft de regência.

## 3. Resultado por arquivo

| Arquivo | Antes | Mantidas | Corrigidas | Removidas | Novas | Depois |
|---|---|---|---|---|---|---|
| `comuns/comum-concordancia.json` | 17 | 2 | 15 (enunciado) | 0 | 5 | 22 |
| `comuns/comum-regencia.json` | 18 | 15 | 3 | 0 | 3 | 21 |
| `comuns/comum-conjuntos.json` | 16 | 16 | 0 | 0 | 3 | 19 |
| `comuns/comum-logica-proposicional.json` | 24 | 24 | 0 | 0 | 4 | 28 |
| `educacao/edu-novo-pne.json` | 20 | 20 | 0 | 0 | 4 | 24 |
| `educacao/edu-eca-digital.json` | 10 | 10 | 0 | 0 | 2 | 12 |
| `educacao/edu-dcn-2013.json` | 10 | 10 | 0 | 0 | 2 | 12 |
| `educacao/edu-referencial-pr.json` | 10 | 10 | 0 | 0 | 2 | 12 |

**Em todos os arquivos, os gabaritos foram reequilibrados.**
- **Problema:** as questões seguiam o ciclo fixo E, C, A, D, B.
- **Correção:**
  - as alternativas foram trocadas de lugar, sem mudar nenhum texto;
  - agora cada letra aparece de 2 a 6 vezes por arquivo;
  - nenhuma letra aparece 3 vezes seguidas.
- **Alternativas numéricas:** ficaram em ordem crescente, a mesma que o importador usa.
- **Conferência por script:** em todas as questões antigas a resposta certa e o conjunto de alternativas continuam os mesmos. A exceção é a regência nº 7, corrigida de propósito.

### 3.1 Concordância (`comum-concordancia`)
**Duplicatas resolvidas.**
- **Causa:** 11 questões tinham o enunciado "Assinale a alternativa em que a concordância verbal está de acordo com a norma-padrão." e 4 tinham o mesmo enunciado com "nominal". Como o id vem de assunto + enunciado, o importador acusou 13 duplicatas.
- **Correção:** cada uma ganhou um enunciado próprio, que nomeia o ponto cobrado.

| Nº | Situação | O quê |
|---|---|---|
| 1 a 12, 14, 15, 17 | corrigida (só o enunciado) | Enunciado distinto (faltar, chegar, sujeito composto, haver/existir, fazer, haver com auxiliar, "se" apassivador, "se" indeterminador, horas, "mais de um", "é proibido", "anexo", "menos", "mesmo", coletivo). Na nº 15, o enunciado passou a dizer "no sentido de 'próprio'", para não deixar margem a "mesmo" como advérbio ("de fato"). Gabaritos conferidos: todos corretos. |
| 13, 16 | mantida | "meio" advérbio; "obrigada". |

### 3.2 Regência (`comum-regencia`)

| Nº | Situação | O quê |
|---|---|---|
| 7 | **corrigida** | **Problema:** a versão antiga dava como certa "pagou aos fornecedores" e errada "pagou os fornecedores". O Luft e o uso corrente aceitam "pagar alguém", então a questão era passível de recurso.<br>**Correção:** a questão agora traz os dois complementos ("pagou o salário atrasado aos servidores"). Com eles, a norma-padrão é inequívoca: a coisa é objeto direto e a pessoa, objeto indireto. Fonte: Bechara; Luft, *Dicionário prático de regência verbal*. |
| 12 | corrigida (enunciado) | Era igual ao da nº 18 (duplicata do importador). Agora: 'o verbo "simpatizar"'. |
| 18 | corrigida (enunciado) | O enunciado ficou distinto (orações iniciadas por pronome relativo). |
| demais | mantidas | Gabaritos conferidos. O título da aula "Namorar, custar e implicar" virou "Namorar e custar", porque a aula não trata de "implicar". |

### 3.3 Conjuntos e lógica
Todas as 16 + 24 foram mantidas. As contas foram refeitas: interseções, uniões, a fórmula de 2 e de 3 conjuntos, 2ⁿ subconjuntos, valorações, De Morgan, negação da condicional, quantificadores e modus ponens/tollens.

### 3.4 Educação
Todas as 50 foram mantidas, sem erro de conteúdo. Cada número, prazo e percentual bate com o texto oficial (seção 2).

## 4. Questões novas (todas autorais, com `fonte` e a aula do subtema)

| Arquivo | Nº | Tema | Formato FAU imitado | Gabarito |
|---|---|---|---|---|
| concordância | 18 | Plural de "o servidor recém-nomeado..." | "passarmos para o plural, com todas as alterações" | C |
| concordância | 19 | Singular de "As agentes de saúde..." | "passarmos para o singular" | A |
| concordância | 20 | "bastante" adjetivo × advérbio | "Assinale a alternativa em que..." | B |
| concordância | 21 | "Fomos nós que organizamos" | idem | E |
| concordância | 22 | Frase com ERRO (haver impessoal) entre frases corretas ("em anexo", "é necessário paciência") | ERRO/INCORRETA | B |
| regência | 19 | Obedecer → "obedecem-lhe" | pronome oblíquo | E |
| regência | 20 | compatível com / contrário a | lacunas | C |
| regência | 21 | Lista mista; certa: "assistiu o paciente" (prestar assistência) | lista de frases | B |
| conjuntos | 17 | Apenas vôlei: 50 − 30 = 20 | problema | B |
| conjuntos | 18 | Somente A com 3 conjuntos: 50 − 15 − 10 + 5 = 30 | problema | C |
| conjuntos | 19 | ∩, ∪, diferença e inclusão | assertivas I a IV | C |
| lógica | 25 | Valoração com p = V, q = F, r = V | "proposição VERDADEIRA" | A |
| lógica | 26 | p ∨ q ≡ ¬p → q | equivalência | B |
| lógica | 27 | Linhas V da tabela de p → q (3) | tabela-verdade | D |
| lógica | 28 | Contradição, 2³ linhas, condicional, De Morgan | assertivas I a IV | D |
| PNE | 21 | Art. 2º, 19 objetivos, FNE consultivo, Inep bienal | assertivas com texto introdutório | D |
| PNE | 22 | Participantes do monitoramento (art. 8º, § 1º) | EXCETO | B |
| PNE | 23 | Meta 7.a (50%, 75% e todas) | definição | D |
| PNE | 24 | Revisão das metas em 5 anos (art. 29) | definição | B |
| ECA Digital | 11 | Vigência, loot boxes, contas de até 16 anos, multa de 10% | V/F | D |
| ECA Digital | 12 | Denúncia anônima vedada (art. 29, § 2º) | INCORRETA | A |
| DCN | 11 | Etapas do art. 21 (Ensino Médio com duração MÍNIMA de 3 anos) | assertivas I a III | E |
| DCN | 12 | Base nacional comum (art. 14, § 1º) | EXCETO | B |
| Referencial PR | 11 | Princípios orientadores | assertivas I a IV | C |
| Referencial PR | 12 | Organizador da Educação Infantil em 6 idades | definição | B |

**Ordem das alternativas na importação.** O importador (`ordenarAlternativas`) embaralha as alternativas de texto e mantém as numéricas em ordem crescente. Por isso a letra final da questão pode mudar na produção. Nas questões de assertivas, isso pode tirar "Todas estão corretas" da última posição.

## 5. Validação
- **Schema:** os 8 arquivos passam em `arquivoAutoralDo(PACOTE_PALMITAL_2026)`, validados com um script tsx.
- **Duplicatas:** nenhum id duplicado (sha1 do enunciado normalizado, como o `idQuestaoAutoral`).
- **Alternativas:** nenhuma questão tem alternativa repetida.
- **Produção:** nada foi importado nem gravado (sem `--confirmar`).
- **Formato:** os arquivos mantêm a quebra de linha CRLF e a indentação originais.

## 6. O que continua incerto
1. **Regência de "namorar" (nº 13) e de "custar" (nº 14).** O gabarito segue a gramática tradicional: "namorar alguém" e "custou-me entender". Dicionários de uso, como o Luft, registram "namorar com" e "eu custei a entender" como usos correntes no Brasil. A FAU cobra a forma tradicional, e as outras alternativas têm erros óbvios, então o risco de duas respostas é baixo. Se quiser zero polêmica, troque as duas.
2. **"Residente na rua" (regência nº 15).** Alguns autores toleram "residente à rua". O gabarito segue a lição dominante (Cegalla, Bechara).
3. **"Mais de um" (concordância nº 10).** O singular é a regra. O plural só é aceito com reciprocidade, que a frase não tem.
4. **Referencial Curricular do Paraná.** O texto conferido é o de 2018. A versão consolidada pela SEED em 2019 pode ter pequenas diferenças de redação. Os pontos cobrados aparecem nas duas descrições, e nenhuma questão pergunta a data da Deliberação CEE/PR 03/2018.
5. **ECA Digital, art. 36-A** (multas para o Fundo Nacional da Criança e do Adolescente, incluído pela Lei 15.504/2026). É uma alteração recente e não é cobrada em nenhuma questão nem aula. Se a banca usar o texto original de 2025, nada do que foi cobrado muda.
6. **`REVISAR-educacao-comuns.md`** ainda mostra as contagens antigas e o ciclo E, C, A, D, B. Este relatório substitui essas informações.
