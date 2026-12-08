# Para o dono revisar: autorais de educação (C4) e comuns (C5)

Data: 08/12/2026. Todas as questões são **autorais**, com `status: rascunho` e `origem: autoral`. Nenhuma é atribuída a prova real.

## O que foi gerado
| Arquivo | Assunto | Cargos | Questões |
|---|---|---|---|
| `educacao/edu-novo-pne.json` | Novo PNE (Lei 15.388/2026) | 201 | 20 |
| `educacao/edu-referencial-pr.json` | Referencial Curricular do Paraná | 201 | 10 |
| `educacao/edu-eca-digital.json` | ECA Digital (Lei 15.211/2025) | 201, 121 | 10 |
| `educacao/edu-dcn-2013.json` | DCN da Educação Básica (Res. CNE/CEB 4/2010, livro de 2013) | 201 | 10 |
| `comuns/comum-logica-proposicional.json` | Lógica proposicional | todos | 24 |
| `comuns/comum-conjuntos.json` | Operações com conjuntos | todos | 16 |
| `comuns/comum-regencia.json` | Regência verbal e nominal | todos | 18 |
| `comuns/comum-concordancia.json` | Concordância verbal e nominal | todos | 17 |

- **Resumos:** `educacao/resumos/`.
- **Roteiro da videoaula:** `docs/videoaulas/roteiros-08-educacao.md` (VA-801).
- **Questões reais encontradas:** `comuns/REAIS-ENCONTRADAS.md`.

## Formato
Cada arquivo traz `{assunto, nome, cargos, status, origem, questoes[]}`. Cada questão tem:
- `enunciado`;
- `alternativas`, no formato `{letra, texto}`, A a E, como o `AlternativaJson` do schema;
- `gabarito`;
- `explicacao`;
- `aula`, no formato `{titulo, texto, exemplos, macete, atencao}`, como o `AulaJson`. Ela ensina o tema e não entrega a resposta;
- `fonte`.

As aulas são uma por **subtema** e se repetem entre questões do mesmo subtema.

Os slugs `edu-*` e `comum-*` ainda **não existem** como assuntos na produção. Na importação, decidir se viram assuntos novos ou se são mapeados para os que já existem:
- `raciocinio-logico`;
- `regencia`;
- `concordancia-verbal` / `concordancia-nominal`;
- o assunto "Plano Nacional de Educação".

## Pontos de dúvida
1. **Regência de "pagar"** (comum-regencia, questão 7): o gabarito segue a gramática tradicional ("pagar **aos** fornecedores"). Alguns gramáticos e dicionários (Luft) registram "pagar o fornecedor" como uso corrente. Se preferir evitar polêmica, troque a questão.
2. **Concordância com "mais de um"** (comum-concordancia, questão 10): o singular é a regra. O plural é aceito quando há reciprocidade ("Mais de um se abraçaram"). A frase da questão não tem reciprocidade, então o gabarito vale.
3. **Referencial Curricular do Paraná:**
   - O texto conferido é a versão de 2018 entregue ao CEE (PDF da USP), porque os links do CEE/PR deram 404 hoje.
   - A página da SEED confirma a **Deliberação CEE/PR 03/2018**, mas não informa o dia, e uma fonte secundária fala em 22/11/2018. Por isso nenhuma questão pergunta a data.
   - A SEED diz que a versão final foi consolidada em 2019. Pode haver pequenas diferenças de texto em relação a 2018. Os 9 princípios e os pontos usados nas questões aparecem nas duas descrições.
4. **DCN 2013:**
   - As questões usam só a Res. CNE/CEB 4/2010 (DCN Gerais), que é o núcleo do livro de 2013.
   - Ficaram fora de propósito as DCN do Ensino Médio do livro (Res. 2/2012), que foram substituídas depois.
   - O portal do CNE respondeu 429. O texto foi lido em cópia integral, com a referência do DOU.
5. **ECA Digital:**
   - Usado o texto atualizado: vigência em 17/03/2026 (art. 41-A, Lei 15.352/2026) e art. 36-A (Lei 15.504/2026).
   - A ANPD como autoridade vem do Decreto 12.622/2025 e aparece só na aula, não como gabarito.
6. **Gabaritos:** as alternativas foram rodadas para espalhar o gabarito entre A e E. Dentro de cada arquivo, a sequência segue o ciclo E, C, A, D, B. Se o app mostrar as questões na ordem do arquivo, convém embaralhar na importação.
7. **Numeração da videoaula:** usei **VA-801** para não colidir com as faixas 201, 401 e 601 das outras frentes. O VA-609 (outra frente) já fala do PNE com foco nas diretrizes; este é complementar. Ver se vale fundir.
8. **Questões reais de regência e concordância** (lotes 098, 100 e 103 da importação FAU 2026): entram pelo fluxo normal da importação. Não foram copiadas aqui.
