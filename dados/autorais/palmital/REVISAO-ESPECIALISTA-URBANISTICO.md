# Revisão de especialista: legislação urbanística de Palmital

Revisão feita em 08/12/2026 sobre os arquivos autorais (`rascunho`) de Código de Obras, Zoneamento e Parcelamento, Código de Posturas e Plano Diretor.

**Textos usados:**
- os textos oficiais em `dados/legislacao/palmital-pr/`:
  - LC 09/2023 com a LC 18/2026;
  - LCs 04, 06, 07, 08 e 10/2023;
  - Lei 1.360/2025;
- o Código de Posturas (Lei 858/2011), lido por OCR local do PDF digitalizado.

**Regras seguidas:**
- Nenhuma questão foi atribuída a prova real.
- Nenhuma questão real foi copiada.
- Nada foi escrito em produção. Usei só `SELECT` para estudar o estilo.

## 1. Padrão FAU observado
O detalhe está em `PADRAO-FAU-LEGISLACAO-MUNICIPAL.md`. A base são 229 questões reais de legislação municipal e urbanística no banco, e 41 delas foram lidas uma a uma.

**Enunciado**
- Abre citando a lei e o município ("Conforme a Lei nº …, Código de Obras do Município de …").
- Muitas vezes copia o caput do artigo e corta no ponto cobrado.
- **Tamanho:**
  - mediana de 130 a 290 caracteres em Código de Obras, Posturas e Lei Orgânica;
  - 380 a 650 em Parcelamento e Planejamento, que usam muitas assertivas.

**Comandos**
- "assinale a alternativa CORRETA", "INCORRETA", "EXCETO" e "NÃO", em maiúsculas.
- Também completa a frase com dois-pontos, sem comando.

**Assertivas**
- Usa I a IV com "Estão corretas:".
- As alternativas seguem o modelo "Somente as afirmativas I, II e III" … "Todas as afirmativas".
- A afirmativa falsa troca uma palavra da lei.

**Lacunas**
- Duas ou três, com "preenche correta e respectivamente as lacunas".

**Distratores**
- Números em escada (1/2/3/4/5 m, 5/15/25/35/45%).
- Troca de prazo, de escala e de competência (Prefeito × Prefeitura × Câmara).
- Absolutos ("em qualquer hipótese").
- Mistura de institutos (embargo × demolição, loteamento × desmembramento, usos nocivos × incômodos).

**Situação com cálculo**
- Aparece para Fiscal e Arquiteto: vagas, área por taxa de ocupação.
- O edital de Palmital também pede "Cálculo de Áreas" ao Fiscal de Obras (305).

**Edital (Anexo II)**
- **Fiscal de Obras (305):** Lei Orgânica, Lei de Zoneamento, Código de Obras e Posturas e cálculo de áreas.
- **Arquiteto Urbanista:** legislação urbanística municipal (códigos de obras, uso e ocupação do solo, zoneamento, taxa de ocupação, recuos, parcelamento) e acessibilidade.

## 2. Revisão das questões existentes

Todos os gabaritos, artigos, números e prazos das 70 questões existentes foram conferidos contra o texto oficial. **Não encontrei gabarito errado, número trocado nem artigo citado errado.** Nenhuma questão depende dos Anexos I a VI nem dos trechos com erro material listados no REVISAR.md.

### 2.1 Código de Obras (`palmital-codigo-obras.json`, questões 1 a 30): todas mantidas

| Nº | Artigo | Situação |
|---|---|---|
| 1 | art. 2º, III | Mantida |
| 2 | art. 4º | Mantida |
| 3 | art. 6º, p.u. | Mantida |
| 4 | art. 17 | Mantida. O texto publicado diz "CREA-PR no CAU-PR" (falta o "ou"); o sentido é alternativo. |
| 5 | art. 18, § 1º | Mantida |
| 6 | art. 19 | Mantida |
| 7 | art. 21, p.u. | Mantida |
| 8 | art. 24, III | Mantida |
| 9 | art. 25 | Mantida |
| 10 | art. 27, § 1º | Mantida |
| 11 | art. 27, §§ 2º a 4º | Mantida |
| 12 | art. 31 | Mantida |
| 13 | art. 33, p.u. | Mantida |
| 14 | art. 37 | Mantida |
| 15 | art. 39 | Mantida |
| 16 | art. 48 | Mantida |
| 17 | art. 51, § 1º | Mantida |
| 18 | art. 53, § 1º | Mantida. Cobra só o Código de Obras (8,33% e 25%); a divergência com o Sistema Viário continua anotada no REVISAR.md. |
| 19 | art. 60 | Mantida |
| 20 | art. 63, §§ 2º a 4º | Mantida |
| 21 | art. 64, I | Mantida |
| 22 | art. 65 | Mantida |
| 23 | art. 72, § 1º | Mantida |
| 24 | art. 101 | Mantida |
| 25 | art. 164 | Mantida |
| 26 | arts. 166 e 167 | Mantida |
| 27 | LC 18/2026; art. 181 | Mantida. Os distratores B e C dizem que a Lei 852/2011 era o "antigo Plano Diretor" e a Lei 856/2011 a "antiga lei de parcelamento". Conferi: a LC 04/2023, art. 77, revoga a Lei 852/2011, e a LC 06/2023, art. 47, revoga a Lei 856/2011. As descrições são verdadeiras. |
| 28 | art. 142, II e III | Mantida |
| 29 | art. 175 | Mantida |
| 30 | art. 168, § 2º | Mantida |

### 2.2 Zoneamento e Parcelamento (`palmital-zoneamento-parcelamento.json`, 1 a 20): 20 corrigidas, só na forma

- **Conteúdo e gabarito:** os 20 conferem com a LC 08/2023 (arts. 3º, 10, 12 e §§ 6º e 8º, 14, 21, 22 e 24) e com a LC 06/2023 (arts. 4º, 7º, 8º, 10, 11, 16, 30 e 38).
- **Correção:** os enunciados citavam só a numeração antiga. Pela decisão do REVISAR.md, passaram a citar as duas:
  - "Lei Complementar nº 08/2023 de Palmital (renumerada LC nº 09/2023)";
  - "… nº 06/2023 … (renumerada LC nº 07/2023)".
- **Ressalva da questão 5 (art. 14):** a lei cita o Código Florestal revogado (Lei 4.771/1965). A questão cobra só as faixas que a lei municipal fixa (30 m e 50 m), sem depender da remissão.

### 2.3 Plano Diretor, Sistema Viário e Macrozoneamento (`palmital-plano-diretor.json`, 1 a 10): 10 corrigidas, só na forma
- **Conteúdo e gabarito:** conferem com a LC 04/2023 (arts. 4º, 16, VII, 34, 46, 48, 54, § 1º, 65, 72 e 75), a LC 07/2023 (art. 5º, vias locais) e a LC 10/2023 (Zona de Ocupação Restrita, 10 anos).
- **Correção:** dupla numeração no enunciado:
  - 04 → 05;
  - 07 → 08;
  - 10 → 11.
- **Questão 10 (Macrozoneamento):** é o ponto mais delicado da renumeração. A antiga "LC 10/2023" (Macrozoneamento) virou LC 11/2023, e o número **10/2023 passou a ser do Código de Obras**. O enunciado agora diz "LC nº 10/2023 (renumerada LC nº 11/2023)", e o campo "atenção" da mini-aula explica a troca.

### 2.4 Código de Posturas (`palmital-posturas.json`, 1 a 10): todas mantidas

Conferidas contra o OCR do PDF:
- art. 7º (5 a 100 UFM);
- art. 8º (dobro);
- arts. 17 e 18 (8 dias);
- art. 10 (7 dias);
- art. 58 (60 dB);
- art. 59 (7h e 20h);
- art. 60 (8h às 18h);
- art. 66 (1h e 3h);
- art. 117 (3 m);
- art. 85, p.u. (qualquer pessoa do povo).

### 2.5 Removidas
Nenhuma.

## 3. Questões novas (todas autorais, `rascunho`, com mini-aula e `fonte`)

### 3.1 Código de Obras: 30 novas (questões 31 a 60, total 60)

| Nº | Gab. | Formato | Artigo e tema |
|---|---|---|---|
| 31 | A | completar | art. 3º: licença e responsável técnico |
| 32 | C | assertivas I–IV | arts. 8º, 10, 12 e 13: competências do Município e do proprietário |
| 33 | E | INCORRETA | arts. 16 e 18: baixa de responsabilidade técnica |
| 34 | C | completar | art. 21, II: escalas da planta baixa |
| 35 | D | CORRETA | art. 21: taxa de reentrada, prazo, documentos |
| 36 | E | assertivas (todas) | art. 24: obras que dispensam licença |
| 37 | A | lacunas | art. 27, §§ 2º a 4º: reembolso em 5 dias + 20% |
| 38 | D | completar | art. 31: habite-se parcial |
| 39 | B | completar | art. 29: requisitos do habite-se |
| 40 | C | lacunas | arts. 37, p.u., e 41: paralisação > 3 meses; pé-direito 2,10 m |
| 41 | E | SALVO | art. 36: dispensa de tapume |
| 42 | D | completar | art. 44, III: movimento de terra > 5.000 m² |
| 43 | B | lacunas | art. 50: portas de 80 cm e 60 cm |
| 44 | C | cálculo | art. 51, § 7º: degrau de escada coletiva (2e + p) |
| 45 | D | assertivas I–IV | arts. 51 a 53: escadas em leque, corrimão, material incombustível, antiderrapante |
| 46 | B | INCORRETA | arts. 56 a 59 e 61: saliências, beirais, balanço, ar-condicionado |
| 47 | A | completar | art. 66, III: acesso a 25 m da esquina (> 2.000 m²) |
| 48 | B | CORRETA | arts. 66, 67 e 70: acessos e vagas |
| 49 | D | assertivas I–IV | art. 85: cisternas e retenção |
| 50 | A | cálculo | art. 101, §§ 1º a 3º: contagem de pavimentos e elevador |
| 51 | B | CORRETA | art. 101, §§ 2º e 4º a 7º: regras dos elevadores |
| 52 | E | completar | arts. 113 e 116: vias de 12 m e 15 m |
| 53 | A | CORRETA | arts. 117, 121 e 124: edifícios de apartamentos |
| 54 | C | cálculo | arts. 130, V, e 135: sanitários de loja e restaurante |
| 55 | E | assertivas (todas) | art. 142: postos de combustíveis |
| 56 | C | INCORRETA | arts. 157, 160 e 161: fiscalização e auto de infração |
| 57 | D | assertivas I–IV | arts. 162 e 165: defesa e multas |
| 58 | E | EXCETO | art. 168: hipóteses de embargo |
| 59 | A | completar | arts. 168 e 172: interdição × embargo |
| 60 | B | CORRETA | arts. 170 e 173 a 175: demolição |

Os gabaritos do arquivo de 60 questões ficaram em 12 por letra, sem sequência previsível.

**Cobertura atingida:**
- definições (art. 2º);
- competências e responsabilidades (arts. 8º a 18);
- consulta prévia, projeto e alvará (arts. 19 a 27);
- habite-se (arts. 29 e 31);
- canteiro e tapumes (arts. 36 a 41);
- escavações (art. 44);
- portas, escadas e rampas (arts. 48 a 53);
- saliências e recuos (arts. 56 a 61);
- estacionamento (arts. 63 a 70);
- passeios (art. 72);
- drenagem e cisternas (arts. 6º e 85);
- elevadores (art. 101);
- residências em série e condomínio (arts. 109 a 116);
- multifamiliares (arts. 117 a 124);
- comércio e restaurantes (arts. 130 e 135);
- postos (art. 142);
- fiscalização, auto, defesa, multa, embargo, interdição e demolição (arts. 157 a 176);
- revogação do código antigo (art. 181, LC 18/2026).

Ficou de fora, por ser de menor incidência: casos omissos com o CONCIDADE (art. 177, citado na explicação da questão 11 de Posturas), recreação coletiva (art. 71), lotes baldios (art. 73) e vaga de 25 m² (art. 63, § 1º).

### 3.2 Zoneamento e Parcelamento: 7 novas (21 a 27, total 27)

| Nº | Gab. | Formato | Artigo e tema |
|---|---|---|---|
| 21 | C | cálculo | LC 08, art. 22, II: taxa de ocupação (270 ÷ 450 = 60%) |
| 22 | E | cálculo | LC 08, art. 22, III: coeficiente de aproveitamento (1,5 × 400 = 600 m²) |
| 23 | A | completar | LC 08, art. 23, p.u.: alvarás anteriores |
| 24 | B | completar | LC 06, art. 5º: onde se admite parcelamento |
| 25 | E | EXCETO | LC 06, art. 7º: vedações ao parcelamento |
| 26 | C | lacunas | LC 06, art. 26: vias internas do loteamento fechado (150 m e 300 m) |
| 27 | D | lacunas | LC 06, art. 8º, II e III: 15% e metade para equipamentos comunitários |

Gabaritos: 5/5/5/6/6.

### 3.3 Código de Posturas: 8 novas (11 a 18, total 18)

| Nº | Gab. | Formato | Artigo e tema |
|---|---|---|---|
| 11 | A | completar | art. 2º: casos omissos (Conselho do Plano Diretor) |
| 12 | B | completar | arts. 17 e 18: pagamento da multa em 5 dias |
| 13 | C | EXCETO | art. 15: requisitos do auto de infração |
| 14 | D | completar | arts. 11 e 12: infração de incapaz ou coagido |
| 15 | E | assertivas (todas) | arts. 6º, § 2º, 35, 79 e 83, § 1º |
| 16 | A | lacunas | art. 93: antenas e ERB (300 m e 500 m) |
| 17 | B | completar | art. 109, III: bancas de jornal (2 m) |
| 18 | C | EXCETO | arts. 115 e 117: anúncios proibidos × anúncio luminoso |

Gabaritos: 4/4/4/3/3.

### 3.4 Plano Diretor: 5 novas (11 a 15, total 15)

| Nº | Gab. | Formato | Artigo e tema |
|---|---|---|---|
| 11 | A | EXCETO | art. 6º: princípios |
| 12 | B | completar | art. 40: outorga onerosa |
| 13 | D | completar | arts. 42 a 44: transferência do direito de construir |
| 14 | C | completar | arts. 46 a 48: preempção (30 dias) |
| 15 | E | CORRETA | art. 65: concessão de uso especial para fins de moradia |

Gabaritos: 3 por letra.

## 4. Validação
- O formato foi validado com o Zod do próprio pacote, por script `tsx` local:
  - `arquivoAutoralDo(PACOTE_PALMITAL_2026)`;
  - `AulaQuestao` para cada mini-aula.
- Resultado: os 4 arquivos passaram (60, 27, 18 e 15 questões), e os cargos estão de acordo com a regra do pacote.
- Não havia banco local (Docker parado), então o importador não rodou nem em simulação. Nada foi rodado com `--confirmar`.
- **Lembrete:** o importador reordena as alternativas com semente e põe as numéricas em ordem crescente. A letra final de algumas questões muda, mas o gabarito acompanha a alternativa.

## 5. Pontos que continuam incertos

### 5.1 Numeração das LCs
É o maior risco para o aluno. Cada número antigo coincide com o número novo de **outra** lei:

| Número | Antes da Lei 1.360/2025 | Depois |
|---|---|---|
| 07/2023 | Sistema Viário | Parcelamento |
| 08/2023 | Zoneamento | Sistema Viário |
| 09/2023 | Código de Obras | Zoneamento |
| 10/2023 | Macrozoneamento | Código de Obras |

- A própria LC 18/2026 ainda chama o Código de Obras de "LC nº 9".
- Se a banca citar só o número, a questão pode ficar ambígua. As autorais sempre citam as duas numerações **e** o assunto da lei.
- Continua pendente a decisão do dono (REVISAR.md, item 1.3).

### 5.2 Erros materiais do Código de Obras
Encontrei estes, além dos já listados no REVISAR.md. Nenhuma questão depende deles; convém acrescentá-los à seção 2 do REVISAR.md.

**Remissões erradas ou circulares**
- **Art. 28, parágrafo único:** manda anexar "os documentos previstos no art. 24", que é a lista de obras dispensadas de licença. Provavelmente queria o art. 21.
- **Art. 31, § 2º:** remete ao próprio art. 31.
- **Art. 64, caput:** remete ao "art. 66" para a área de estacionamento; o certo seria o art. 63.
- **Art. 72, § 3º:** fala da "intimação a que se refere o § 3º", ou seja, de si mesmo; o certo seria o § 2º.
- **Art. 130, V, alínea das farmácias:** remete a um "inciso IV" que não corresponde.

**Números e frações**
- **Art. 55 (marquises):** diz que a altura livre mínima é de 2,80 m e, em seguida, que "a altura da marquise nunca poderá ser superior a 2 m", o que é incoerente (talvez quisesse dizer espessura). Evitei o artigo, exceto o inciso VI, que também não foi usado.
- **Art. 131, II:** "3/12 (um doze avos)", fração e extenso divergentes.

**Estrutura e redação**
- **Arts. 63 e 80:** a numeração dos parágrafos está quebrada:
  - no art. 63, há um parágrafo único seguido de §§ 1º a 5º;
  - no art. 80, os §§ 1º e 2º aparecem duas vezes.
- **Art. 1º, parágrafo único:** "Lei do Piano Diretor" (erro de digitação).

### 5.3 Código de Posturas
- O texto vem de OCR sem acentos.
- O art. 93, I, tem um trecho cortado ("e [a] uma distância menor que 300 m"). O sentido foi reconstruído pelo contexto e é o mesmo que o resumo já usava. Se houver uma cópia limpa da lei na Câmara, convém conferir.
- O art. 73, § 1º, está truncado e não foi usado.
- Continuam valendo os avisos do REVISAR.md:
  - capítulos VI e VIII repetidos;
  - contradição sobre inflamáveis (arts. 87 × 122, 123 e 126). Nenhuma questão usa esses pontos.

### 5.4 Questão 54 do Código de Obras (sanitários)
- A questão aplica o art. 130, V (comércio em geral) à loja e o art. 135 (restaurantes) ao restaurante.
- Está correta pelo texto. Mesmo assim, o restaurante também é "edificação comercial", e um aluno pode perguntar se a regra dos 300 m² do art. 130 se aplica a ele.
- O art. 135 diz "independente da área construída", o que resolve a dúvida. A explicação deixa isso claro.

### 5.5 Vigência
- Não achei alteração do Código de Obras além da LC 18/2026, nem da Lei 858/2011, no material salvo.
- Não fiz nova busca na internet. A dúvida de vigência levantada no REVISAR.md é só sobre a LC 13/2025 (Sistema Viário, § 4º do art. 20), e nenhuma questão nova usa o art. 20 do Sistema Viário.

### 5.6 Tabelas dos anexos
- Taxas de ocupação por zona, áreas mínimas de cômodos e vagas por uso continuam fora, porque os anexos não foram publicados.
- O Fiscal de Obras pode encontrar na prova questões de cálculo com esses números. As autorais cobram só os conceitos e as contas que a lei define no texto (taxa de ocupação, coeficiente de aproveitamento, contagem de pavimentos, degrau, sanitários por área).
