# C5: questões reais já existentes (lógica, conjuntos, regência e concordância)

Levantamento de 08/12/2026, antes de escrever questões autorais. Fontes:

- a importação FAU 2026 (`C:/FuseDev/provas/novas-provas/fau-2026/importacao`): os 124 lotes de `trabalho/` (com gabarito definitivo), os assuntos de `enriquecido/` (lotes 1 a 100) e uma busca por palavras-chave nos 124 lotes;
- a produção, só com SELECT (`docker exec fuseaprova-postgres psql`).

## 1. O que a produção já tem

| Assunto (slug) | Publicadas | Rascunho | Revisão | Anuladas |
|---|---|---|---|---|
| `raciocinio-logico` | 20 | 107 | 0 | 0 |
| `regencia` | 2 | 7 | 1 | 27 |
| `concordancia-verbal` | 15 | 43 | 0 | 0 |
| `concordancia-nominal` | 5 | 29 | 0 | 0 |

- **Todos os rascunhos são cópias** de questões já publicadas: são a mesma questão em outro cargo, guardada só para registrar a prova de origem. Comparei os 120 primeiros caracteres do enunciado sem pontuação, e todos os 186 rascunhos batem com uma publicada. Ou seja, não há questão real nova escondida nos rascunhos.
- Há uma única questão em revisão: a `20cf79b1-04d1-55c6-8adb-d68d56b15641` (regência, lote 012 #30, Pref. Boa Esperança do Iguaçu, Eletricista, nº 5).
  - Enunciado: "Os alunos assistiram ___ aula com atenção."
  - O gabarito definitivo da FAU é **A ("a")**, mas a norma-padrão pede **"à"** (assistir, no sentido de ver, é transitivo indireto e "aula" é feminina).
  - Ela continua em revisão porque o gabarito parece errado. **Não serve** para reforçar o assunto.
- Assunto próprio para **lógica proposicional** ou **conjuntos** não existe. Uma busca por "tabela-verdade", "proposição", "conectivo", "tautologia", "diagrama de Venn" e símbolos de conjunto nas publicadas acha 9 questões. Quase todas estão em `raciocinio-logico`. Os 20 de `raciocinio-logico` são, na maior parte, sequências, datas e problemas de lógica, não lógica proposicional.

## 2. Questões reais novas na importação FAU 2026 (ainda fora da produção)

Os lotes 91 a 124 ainda não foram aplicados. Nesses lotes, os enriquecidos 91 a 100 e uma busca nos lotes 101 a 124 acharam o seguinte:

| Lote #n | Chave | Assunto | Gabarito definitivo | Origem (FAU 2026) | Situação |
|---|---|---|---|---|---|
| 098 #22 | `cd0985284d73` | concordância verbal ("As crianças ___ no parque") | B | pmsf2026: Aux. Serviços Gerais "A", Gari, Motorista, Op. Máquinas (#1) | resposta própria bate (B) |
| 098 #23 | `bb341b5fa0be` | concordância nominal | C | pmsf2026: os mesmos 4 cargos (#2) | resposta própria bate (C) |
| 100 #17 | `3207f403f904` | regência verbal (obedecer a) | C | pmsf2026: Mecânico (#1) | resposta própria bate (C) |
| 100 #20 | `988278d767c0` | concordância verbal ("os estudantes ___ para a escola") | B | pmsf2026: Mecânico (#4) | resposta própria bate (B) |
| 103 #4 | `b484b1fd2c73` | regência verbal e nominal (assistir a, necessitar de, obedecer a) | C | pmsf2026: Técnico Administrativo (#3) | lote 103 ainda sem enriquecido; conferi à mão: C está certa |

- Nenhuma delas está na produção: procurei pelo enunciado e não achei.
- Elas entram quando os lotes 98, 100 e 103 forem aplicados, pelo fluxo normal da importação (`LEIA-ME.md`).
- **Lógica proposicional e conjuntos: nenhuma** questão real nos 124 lotes. As da FAU 2026 de "raciocínio lógico" são sequências, problemas de dados, filas e preços (098 #39 e #40, 100 #30, 089 #11 = 094 #1).

## 3. Total real e meta das autorais

| Bloco | Meta | Reais novas | Autorais escritas |
|---|---|---|---|
| Lógica proposicional + conjuntos | 40 | 0 | 40 (lógica 24 e conjuntos 16) |
| Regência + concordância | 40 | 5 (2 de regência e 3 de concordância) | 35 (regência 18 e concordância 17) |

As autorais estão em `comum-logica-proposicional.json`, `comum-conjuntos.json`, `comum-regencia.json` e `comum-concordancia.json`, nesta pasta.
