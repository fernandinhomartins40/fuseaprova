# Padrão FAU em legislação municipal e urbanística

Levantamento feito em 08/12/2026, só com `SELECT` no banco de produção (`questoes` com `origem = 'fau_real'`). Serve de guia de **estilo** para as questões autorais de Palmital. Nenhuma questão real foi copiada; os exemplos abaixo descrevem a forma, não o conteúdo.

## Amostra

| Assunto no banco | Questões reais | Enunciado (média / mediana, caracteres) | Alternativa (média) |
|---|---|---|---|
| lei-organica-municipal | 139 | 209 / 134 | 143 |
| codigo-de-obras-e-posturas-municipal | 28 | 281 / 202 | 68 |
| acessibilidade-nbr-9050 | 23 | 345 / 185 | 33 |
| planejamento-urbano | 23 | 511 / 379 | 84 |
| direito-urbanistico-parcelamento-do-solo | 12 | 651 / 644 | 45 |
| codigo-de-posturas | 4 | 278 / 288 | 45 |

As provas lidas com atenção (41 questões de obras, posturas, parcelamento e planejamento) são de Fiscal de Obras, Fiscal de Obras e Posturas, Fiscal de Rendas e Posturas, Agente Fiscal, Arquiteto/Urbanista e Engenheiro Civil (2023 a 2026), de vários municípios do Paraná.

## Como a FAU forma o enunciado
1. **Abre citando a lei**, quase sempre com o nome do município e às vezes com o número:
   - "Conforme a Lei nº …, Código de Obras do Município de …";
   - "De acordo com o Código de Posturas do Município de …";
   - "Nos termos da Lei nº …";
   - "Com base nas disposições do Capítulo V do Código de Obras…".
   Às vezes cita só "o Código de Obras do Município" ou "a legislação municipal", sem número.
2. **Muitas vezes copia o caput do artigo** e corta a frase no número cobrado: "…será obrigatória a instalação de, no mínimo, 1 elevador nas edificações com mais de:".
3. **Contextualiza antes de perguntar** em questões mais longas: uma ou duas frases sobre o tema ("O Código de Posturas contém as medidas de polícia administrativa…") e só depois a pergunta.
4. **Situação-problema com cálculo** aparece para Fiscal e Arquiteto: número de vagas por área, vagas reservadas em estacionamento, área máxima de edícula pela taxa de ocupação.
5. **Remete ao artigo** quando a lei é longa: "Seguindo as indicações do Art. 19 do código de obras local…".

## Comandos usados
- "assinale a alternativa CORRETA" (o mais comum, com CORRETA em maiúsculas);
- "assinale a única alternativa que apresenta uma informação INCORRETA";
- "EXCETO" e "NÃO" em maiúsculas ("…propõe-se, EXCETO:", "…NÃO consta…");
- completar a frase com dois-pontos, sem comando nenhum.

## Assertivas (I, II, III, IV)
- Comuns em parcelamento (Lei 6.766/1979 e leis municipais), definições do Código de Obras e demolição/embargo.
- Fecho típico: "Estão corretas:" ou "Em relação aos itens acima, assinale a alternativa correta:".
- Alternativas no formato "Somente as afirmativas I, II e III." / "Somente as afirmativas I, II e IV." / … / "Todas as afirmativas." ou "Apenas I." / "I e II apenas." / "I, II e III.".
- "Todas as afirmativas estão corretas" é gabarito com frequência quando o enunciado lista hipóteses copiadas da lei.
- A afirmativa falsa costuma trocar **uma palavra** do texto legal (embargo vira "ato que determina a demolição"; prazo de validade vira "prazo de conclusão").

## Lacunas
- Usam "__________" e o fecho "Assinale a alternativa que preenche correta e respectivamente as lacunas".
- Alternativas com os números por extenso entre parênteses: "0,80 m (oitenta centímetros) e 2,00 m (dois metros)".
- Duas ou três lacunas, sempre números da mesma frase da lei (espessura de paredes internas, externas e de divisa; faixa livre e altura de tapume).

## Distratores
- **Troca de número** em escada: 1,00 / 2,00 / 3,00 / 4,00 / 5,00 m; 5% / 15% / 25% / 35% / 45%; 50 / 60 / 75 / 90 / 100 pessoas. O certo fica em qualquer posição.
- **Troca de prazo** (6 meses / 1 ano / 2 anos / 3 anos / 5 anos) e de escala (1:30, 1:40, 1:50, 1:100, 1:200).
- **Troca de competência**: Prefeito × Prefeitura × Câmara × Poder Judiciário × Vice-Prefeito.
- **Absolutos**: "em qualquer hipótese", "independentemente de", "sem qualquer restrição", "é livre".
- **Mistura de institutos**: usos nocivos × incômodos × perigosos × tolerados; loteamento × desmembramento × remembramento; embargo × demolição.
- **Repetição do tronco**: as cinco alternativas repetem a mesma frase e mudam só o final (ex.: "O Alvará … será concedido mediante requerimento …, juntamente com …").

## Como aplicamos nas autorais de Palmital
- Abertura citando a lei, com as duas numerações das LCs ("LC nº 09/2023, renumerada LC nº 10/2023"), conforme o REVISAR.md.
- Mistura de formatos: completar a frase, CORRETA/INCORRETA, EXCETO, assertivas I a IV com "Estão corretas:", lacunas e situação com cálculo.
- Distratores numéricos em escada e trocas de instituto, sempre inequivocamente errados pelo texto da lei.
- Gabaritos equilibrados entre A e E. O importador reordena as alternativas com semente e põe as numéricas em ordem crescente, então a letra final pode mudar; a distribuição no arquivo serve só de controle.
- Nada que dependa dos Anexos não publicados nem de trecho com erro material.
