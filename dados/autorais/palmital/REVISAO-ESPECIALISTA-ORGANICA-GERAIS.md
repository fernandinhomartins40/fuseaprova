# Revisão especialista: Lei Orgânica e Conhecimentos Gerais de Palmital

Revisão feita em 08/12/2026 sobre `palmital-lei-organica.json` e `palmital-historia-geografia.json`. As questões continuam **autorais**, entram como `rascunho` e não reproduzem nenhuma questão real da FAU.

## Resultado

| Arquivo | Antes | Mantidas | Corrigidas | Removidas | Novas | Depois | Gabaritos A/B/C/D/E |
|---|---|---|---|---|---|---|---|
| palmital-lei-organica.json | 30 | 30 | 0 | 0 | 16 | 46 | 9/9/10/9/9 |
| palmital-historia-geografia.json | 60 | 57 | 3 | 0 | 10 | 70 | 14/14/15/14/13 |

**Validação:**
- os dois arquivos passam no schema `arquivoAutoralDo(PACOTE_PALMITAL_2026)` (script tsx temporário, já apagado);
- os cargos batem com a regra do pacote;
- `vitest src/editais/palmital2026` passa (48 testes).

**Banco:** nada foi gravado. O banco de produção só foi lido, com SELECT.

## 1. O que o edital pede
O edital pede (Anexo II):
- **Lei Orgânica do Município:** só no conteúdo do cargo **Fiscal de Obras** (305). Isso bate com a regra `palmital-lei-organica` → [305].
- **Conhecimentos Gerais, em todos os níveis:** "história, cultura, geografia e turismo em escala municipal", e no nível fundamental também "economia, sociedade, festas, religião". Isso bate com a regra `palmital-historia-geografia` → todos.

## 2. Padrão FAU observado
A leitura foi feita só com SELECT, nos assuntos `lei-organica-municipal` (139 questões), `realidade-municipal` (1.470) e `historia-e-geografia-do-parana` (476). As amostras saíram de provas de 2022 a 2026: Tijucas do Sul, Paula Freitas, Rio Azul, Imbituva, Prudentópolis, Dois Vizinhos, Céu Azul, Terra Roxa e Nova Laranjeiras.

### Lei Orgânica
- **Abertura do enunciado:**
  - "À luz da Lei Orgânica do Município de X/PR, … assinale a alternativa CORRETA";
  - "Em observância à lei orgânica…";
  - "Com base na lei orgânica…, é correto afirmar que".
- **Tamanho:** enunciado de 1 a 3 linhas e alternativas longas.
- **Alternativas espelhadas.** A FAU repete a mesma frase do artigo nas cinco alternativas e troca um só elemento:
  - o tipo de lei (municipal, estadual ou federal);
  - o órgão (Presidente da Câmara, Vice-Presidente, Tribunal de Contas);
  - a idade (18, 21 ou 24 anos);
  - o prazo ou o número de discussões e votações.
- **Itens I a III ou IV:** fechados com "Somente os itens I e II estão corretos" ou "Todos os itens estão corretos". Às vezes vêm com "Após análise dos itens".
- **Distratores típicos:**
  - palavras absolutas ("exclusivamente", "livremente", "independentemente de");
  - inversão de efeito (o silêncio vira "veto tácito");
  - troca de quórum (maioria simples × absoluta × 2/3);
  - órgão de outra esfera ("Câmara dos Deputados Estaduais");
  - troca entre decreto e portaria.
- **Temas recorrentes:**
  - natureza do município (pessoa jurídica de direito público interno, autonomia);
  - distritos;
  - substituição do Prefeito;
  - secretários (idade);
  - veto;
  - iniciativa privativa;
  - decreto × portaria;
  - bens públicos;
  - tributos;
  - educação;
  - símbolos e hino.

### Realidade municipal (história, geografia e cultura)
- **Contexto antes da pergunta.** O enunciado abre com 1 a 4 frases de contexto e termina em "Qual das alternativas abaixo se refere a…?". Exemplos:
  - "Em 2024 o município comemora 60 anos de sua emancipação. Qual das alternativas abaixo se refere à data de aniversário…";
  - "O dia 13 de junho é indicado como feriado em homenagem ao padroeiro… Qual das opções…".
- **Alternativas curtas:** um nome, uma data ou um rio, terminando em ponto.
- **Distratores quase sempre absurdos ou de outra região:**
  - "Belgas, congoleses e ruandês";
  - "Rio Ijuí" (RS) para uma cachoeira do Sudoeste do PR;
  - "Tsunami";
  - "Indústria Naval".
  - O aluno que conhece o básico da região acerta por eliminação.
- **Itens I a IV:** listas de distritos, rios, unidades de conservação ou pioneiros, fechadas com "Apenas I e IV."
- **V/F:** usado na etimologia do nome, com sequências do tipo "V, F, F, F".
- **Como cada tema é cobrado:**

  | Tema | Como aparece |
  |---|---|
  | Datas | Aniversário, com a data comemorada e não a da lei. A emancipação vem quase sempre como contexto. |
  | Município de origem | "Qual a cidade da qual X foi desmembrado?" |
  | Distritos | Lista de nomes |
  | Limites | Pares de municípios vizinhos |
  | Rios | O rio que margeia o município |
  | Economia | Epíteto ("Capital Nacional do Frango"), produto que marcou a história, cooperativa |
  | Cultura | Festa típica, grupo de imigrantes, padroeiro, feriado, igreja |
  | Turismo | Unidades de conservação, cachoeiras, circuitos de caminhada |
  | Atualidade local | Notícia recente do município, na disciplina "Atualidades" |

- **Temas raros:** a FAU quase não cobra a população do IBGE com número exato nem os símbolos (hino, bandeira, brasão) fora da Lei Orgânica.

**Como isso foi usado.** As novas questões imitam o **formato** (contexto + "Qual das alternativas abaixo se refere", itens I a IV, V/F, alternativas espelhadas) e não o conteúdo de nenhuma questão real.

## 3. Lei Orgânica: conferência das 30 questões
Cada questão foi conferida contra estas fontes:
- **Texto de 1990:** o OCR do texto consolidado, e as páginas 6 e 7 do PDF oficial foram vistas como imagem.
- **Emendas 09 a 15:** os textos do AMP, em `.txt`.
- **Emenda 07/2021:** o OCR do PDF.

| Nº | Dispositivo | Situação | Conferência |
|---|---|---|---|
| 1 | art. 2º | mantida | texto de 1990, que a Emenda 12 não alterou |
| 2 | art. 5º | mantida | brasão, bandeira e hino (imagem da p. 6 do PDF) |
| 3 | art. 7º, § 2º | mantida | Emenda 12, art. 1º: "na forma de lei complementar" |
| 4 | art. 12, IV | mantida | Emenda 12, art. 7º |
| 5 | art. 13, § 1º | mantida | Emenda 12, art. 8º |
| 6 | art. 14, § 1º | mantida | Emenda 12, art. 8º: 70% |
| 7 | art. 14, § 2º, II | mantida | Emenda 12, art. 8º |
| 8 | art. 17, IV | mantida | 1/3; a Emenda 12 não alterou o inciso IV |
| 9 | arts. 17, IX, e 81 | mantida | 15 dias; os dois artigos não foram alterados |
| 10 | art. 17, XXVII | mantida | Emenda 14/2025: 2/3 |
| 11 | art. 18, § 4º | mantida | Emenda 12, art. 10 |
| 12 | art. 18, caput | mantida | texto de 1990 |
| 13 | art. 34 | mantida | Emenda 12, art. 17 |
| 14 | art. 35, § 1º | mantida | Emenda 15/2026 (12/08/2026) |
| 15 | art. 37 | mantida | Emenda 07/2021, com vigência desde 1º/01/2022 |
| 16 | art. 41, § 1º | mantida | Emenda 12, art. 22 |
| 17 | art. 41, § 2º, IV | mantida | Emenda 12, art. 22 |
| 18 | art. 51, I a III | mantida | 1990; a Emenda 13 revogou só o § 5º |
| 19 | art. 51, § 2º | mantida | Emenda 12, art. 27 |
| 20 | art. 54, § 3º | mantida | Emenda 12, art. 28 |
| 21 | art. 55 | mantida | 15 dias úteis; o silêncio vale como sanção |
| 22 | art. 58 | mantida | Emenda 12, art. 29 (VIII: Regime Jurídico e Previdenciário) |
| 23 | art. 69, § 4º | mantida | Emenda 11: 180 dias |
| 24 | art. 74 | mantida | Emenda 12, art. 35 |
| 25 | arts. 78 e 79 | mantida | 90 dias; no último ano, eleição pela Câmara em 30 dias |
| 26 | art. 85 | mantida | Emenda 12, art. 38 |
| 27 | art. 86, § 5º | mantida | Emenda 12, art. 39: 21 anos |
| 28 | art. 132-B, § 2º | mantida | Emenda 12, art. 58: 15% |
| 29 | art. 170-A | mantida | Emendas 09 e 12 |
| 30 | art. 177, II | mantida | Emenda 12, art. 83: 15 dias **úteis**. O texto de 1990 dizia só "15 dias". |

**Resultado:** não houve erro de gabarito nem artigo revogado. Cada questão tem uma única resposta correta.

### Novas questões de Lei Orgânica (16)
Foram escritas para cobrir lacunas em processo legislativo, Câmara, Prefeito, administração, bens e servidores.

| Nº | Dispositivo | Gab. | Formato |
|---|---|---|---|
| 31 | art. 1º (Lei Estadual 4.338/1961) | B | direto |
| 32 | art. 7º, § 1º (distritos, lei municipal e plebiscito) | D | alternativas espelhadas. O texto foi conferido na imagem da p. 7 do PDF. |
| 33 | art. 43 (quando o Presidente da Câmara vota) | E | itens I a IV |
| 34 | art. 40 (abertura da sessão com 1/3) | A | direto |
| 35 | art. 46, § 2º (vaga sem suplente: TRE em 48 h) | C | direto |
| 36 | art. 52, §§ 1º e 2º (iniciativa privativa e popular de 5%) | B | "assinale a CORRETA" |
| 37 | art. 55 (veto parcial, 30 dias, maioria absoluta, sanção tácita) | D | itens I a III |
| 38 | art. 57 (dois turnos, interstício de 24 h) | A | direto |
| 39 | art. 60 (medida provisória em calamidade, perde a eficácia em 30 dias) | C | direto |
| 40 | arts. 65 e 67, § 1º (plebiscito e referendo: metade mais um dos eleitores) | E | direto |
| 41 | art. 69, § 3º (parecer do TCE só cai por 2/3) | B | direto |
| 42 | art. 78, parágrafo único (recusa do Presidente da Câmara: perde o cargo na Mesa) | C | direto |
| 43 | art. 88 (portaria × decreto) | D | direto |
| 44 | arts. 178 e 179 (bens: alienação, uso por terceiros, afetação) | E | "assinale a CORRETA" |
| 45 | art. 169, I (concurso: 30 dias e 20 dias úteis) | A | lacunas |
| 46 | art. 171, XVIII (licença especial de 3 meses por quinquênio) | C | direto |

**Dispositivos evitados de propósito**, porque o texto publicado deixa dúvida:
- **Art. 20, III, art. 28, § 6º, e art. 45, II:** a Emenda 12 foi publicada com trechos riscados misturados ao texto novo.
- **Art. 25 × art. 20, VIII (Emenda 12):** um fala em 15 dias para a posse do vereador e o outro em 10. Os dois textos estão em conflito.
- **Art. 163, IX (contratação temporária):** a redação mistura "improrrogável… vedada a recontratação" com "prorrogável por igual período".
- **Art. 171, XX (creche "de zero a seis três anos"):** o texto publicado mistura a idade antiga e a nova.
- **Art. 18, § 1º (imunidade formal de vereador):** a regra não tem respaldo na CF/88.

## 4. História e geografia: conferência das 60 questões

### Fontes consultadas
- **IBGE, Biblioteca:** *Histórico e Formação Administrativa* (PDF baixado e lido).
- **API do IBGE:**
  - agregados 4714, 6579 e 9514 (SIDRA);
  - indicadores do Panorama (96385, 29167, 47001, 60029, 60030 e 60045);
  - localidades.
  - A página HTML do IBGE Cidades responde 403 a acesso automatizado e não foi contornada.
- **IBGE, REGIC 2018:** tabela `REGIC2018_Municipios_Hierarquia_e_regiao.xlsx`, no geoftp.
- **Viaje Paraná:** PDF oficial da página do município (node 11698, de 09/05/2019), lido na íntegra.
- **TJPR, Decreto Judiciário nº 645/2024:** calendário de feriados locais das comarcas para 2025.
- **IAT:** plano das bacias do Piquiri e Paraná 2, pelo trecho citado na busca. Os PDFs do IAT devolveram 404 ou HTML.
- **Prefeitura:** *Diagnóstico PAPI 2026*, PDF publicado no site da OMS.
- **Leis municipais** salvas em `dados/legislacao/palmital-pr/`.

### Resultado por questão
| Nº | Situação | Fonte que confirma |
|---|---|---|
| 1–7 | mantidas | IBGE Histórico (texto literal conferido: 1929, 15 homens, São José em 19/03, lugarejos, 25/03/1929) |
| 8 | mantida | Viaje Paraná: "grande quantidade de palmitos" |
| 9 | mantida | IBGE: gentílico palmitalense. A Lei Orgânica (art. 3º, I) também usa "palmitalenses". |
| 10–19 | mantidas | IBGE: Lei 790/1951, Lei 4.338/1961, instalação em 15/11/1961, Lei 4.784/1963 (Altamira), Lei 5.492/1967 (Laranjal), Lei 7.571/1982, Lei 9.533/1991, distrito-sede desde 1997 |
| 20–23 | mantidas | Viaje Paraná |
| **24** | **corrigida** | O enunciado dizia que a festa se baseia "no principal cultivo agrícola". O Viaje Paraná chama o milho de principal cultivo, mas a soja lidera o Valor Bruto da Produção (questão 45). A premissa foi tirada para não contradizer a questão 45, e a explicação avisa da diferença. |
| **25** | **corrigida** | O texto dizia "peroh", mas a fonte escreve **"perohê"**. Enunciado e explicação foram ajustados. |
| 26–29 | mantidas | Viaje Paraná: Gruta de Bom Jesus, Casa da Pedra (afirmação atribuída à fonte), duas unidades de conservação, regras de caça e pesca |
| 30–34 | mantidas | Viaje Paraná: vizinhos, Laranjal, PR-456/BR-158, 380 km e 120 km |
| 35–37 | mantidas | API de Localidades do IBGE |
| 38 | mantida | bioma Mata Atlântica (IBGE). Não foi lido direto na API; ver incertezas. |
| 39–42 | mantidas | IBGE: 13.033 (2022), 14.865 (2010), 15,94 hab/km², 817,647 km² (821,733 km² em 2025) |
| 43 | mantida | REGIC 2018: "Centro Local (5)", confirmado na planilha |
| 44 | mantida | IBGE, PIB per capita 2023: R$ 31.211,59 |
| 45–48, 59 | mantidas | Diagnóstico PAPI 2026 (Prefeitura): soja 44%, leite 15%, sericicultura, assentamentos e 1.292 estabelecimentos. O texto foi conferido no PDF. |
| 49, 50, 60 | mantidas | indicadores do IBGE: 99,21%, 33,82% e 71,49% |
| **51** | **corrigida** | O diagnóstico PAPI traz 2.242 idosos (17,2%), número que **não confere** com o IBGE. No SIDRA (tabela 9514, Censo 2022), a soma das faixas de 60 anos ou mais dá **2.286** (≈ 17,5%). A questão agora usa o dado do IBGE e a fonte foi trocada. O gabarito continua C. |
| 52 | mantida | LC 10/2023, art. 7º (impresso "Art. 70"): Piquiri, Cantu e Logrador |
| 53, 55 | mantidas | Lei Orgânica: art. 155, § 2º, XI, e art. 13, § 2º (Emenda 12) |
| 54, 57 | mantidas | LC 07/2023, art. 5º, e LC 08/2023, art. 12, § 1º, conferidos |
| 56 | mantida | Roberto Carlos Rossi sanciona leis em 2025 e 2026 (Lei 1.387/2026, Decreto 67/2025) e o PAPI o indica para 2025–2028. O mandato cobre a data da prova (21/02/2027). |
| 58 | mantida | Viaje Paraná: relevo montanhoso e esportes radicais |

**Nenhuma questão foi removida.** Todas têm fonte oficial ou institucional que confirma o fato.

### Novas questões de história e geografia (10)
| Nº | Tema | Gab. | Formato | Fonte |
|---|---|---|---|---|
| 61 | Aniversário: **21 de janeiro** | A | contexto + "Qual das alternativas abaixo se refere" | TJPR, Decreto 645/2024; PAPI |
| 62 | Feriado de 7 de janeiro: Natal ucraniano | E | contexto | TJPR |
| 63 | Feriado de 6 de agosto: São Bom Jesus (comunidade ucraniana) | B | contexto | TJPR e Viaje Paraná |
| 64 | Rio Piquiri banha o município | D | contexto, com distratores de outras regiões | IAT e LC 10/2023 |
| 65 | REGIC: vinculação a Guarapuava (Centro Sub-Regional A) | A | contexto | REGIC 2018 |
| 66 | Divisões regionais do IBGE | E | itens I a IV | API de Localidades |
| 67 | Formação administrativa | B | itens I a IV | IBGE Histórico |
| 68 | Cultura e turismo | D | V/F | Viaje Paraná |
| 69 | Dia da Padroeira (8/12 = Imaculada Conceição) | A | contexto | TJPR e calendário litúrgico |
| 70 | Família pioneira vinda de Santa Maria do Oeste | E | direto | Viaje Paraná e IBGE |

**O aniversário deixou de ser incerto.** O `REVISAR.md` pedia para conferir a data. O calendário oficial do TJPR registra "dia 21: Palmital (Aniversário do Município)", o que confirma a data do diagnóstico municipal. A questão explica que essa data é diferente da data da lei (25/01/1961) e da data de instalação (15/11/1961).

## 5. Cobertura
### O que a banca mais tende a cobrar
- **Lei Orgânica:**
  - competências e vedações;
  - Câmara (composição, Mesa, sessões, quórum, CPI, voto do Presidente);
  - Vereadores (inviolabilidade, residência);
  - Prefeito (mandato, posse, substituição, vacância, ausência, foro);
  - Secretários;
  - processo legislativo (emenda, iniciativa, urgência, veto, lei complementar, interstício);
  - fiscalização (parecer do TCE, prazos);
  - atos (decreto × portaria);
  - bens;
  - concursos e servidores;
  - símbolos e distritos.
  - **Todos esses temas têm agora pelo menos uma questão.**
- **Conhecimentos Gerais:**
  - formação histórica, pioneiros e nome;
  - emancipação e distritos;
  - aniversário e feriados;
  - limites, rios e regiões;
  - população;
  - economia;
  - festas, gastronomia e grupos de imigrantes;
  - turismo religioso e natural;
  - unidades de conservação.
  - **Todos esses temas estão cobertos.**

### Lacunas que continuam
- **Símbolos municipais:** a lei que descreve o hino, a bandeira e o brasão não foi encontrada. Não há questão sobre o conteúdo desses símbolos.
- **Nome da padroeira:** não há fonte oficial com o título exato. A questão 69 cobra só a data e a festa litúrgica.
- **Clima, altitude, IDH-M e emprego formal:** o Caderno Estatístico do IPARDES continua inacessível. A URL antiga leva a "Página não encontrada" e não há outra URL pública. Esses temas ficaram sem questão.

## 6. O que continua incerto
1. **BR-158 × PR-158.** O Viaje Paraná diz "BR-158"; a LC 07/2023 diz "PR 158". A questão 32 atribui cada grafia à sua fonte. Se a banca cobrar a rodovia, pode usar qualquer uma das duas.
2. **Dados da agropecuária** (questões 45–48 e 59). A fonte é só o diagnóstico da Prefeitura, com dados do IDR-Paraná. O próprio documento tem incoerências: a população por sexo aparece duas vezes com números diferentes, e o número de idosos não bate com o IBGE.
   - A soja ~44% e o leite ~15% não foram conferidos no VBP da SEAB/DERAL.
   - Falta conferir antes de publicar.
3. **Bacia hidrográfica.** O Piquiri banha o município, segundo o trecho do IAT que a busca devolveu, e a LC 10/2023 também o cita. Não consegui abrir o PDF do IAT para ver se **todo** o território fica na bacia do Piquiri ou se parte fica na do Ivaí. A questão 64 pergunta só qual rio banha o município.
4. **Bioma Mata Atlântica** (questão 38). A informação vem do Panorama do IBGE, que bloqueia acesso automatizado. É coerente com o mapa de biomas: no Paraná, o Cerrado aparece só em manchas no Nordeste do estado. Mesmo assim, não foi lida direto na fonte.
5. **Dados perecíveis:** prefeito (questão 56), PIB per capita 2023 (questão 44) e área 2025. Conferir de novo se a publicação atrasar.
6. **Feriados do TJPR** (questões 61–63 e 69). A fonte é o calendário de 2025. Se a Prefeitura mudar o decreto de feriados, conferir o calendário de 2026 ou 2027 do TJPR.
7. **Lei Orgânica:**
   - as Emendas 01 a 05 continuam sem texto localizado;
   - nenhuma questão depende delas;
   - o § 5º do art. 51 (emendas impositivas), incluído em 2017, foi revogado pela Emenda 13/2024 e não virou questão.
