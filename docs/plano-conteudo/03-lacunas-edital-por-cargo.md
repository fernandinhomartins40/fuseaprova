# 03 · Lacunas do edital de Palmital por cargo

Data: 07/12/2026. Prova objetiva: data provável 21/02/2027 (edital, item 10.2).

## Como este relatório foi feito

- **Edital:** conteúdo programático do Anexo II, como já está extraído literalmente em
  `packages/shared/src/editais/palmital2026/textos.gerado.ts` (gerado por `dados/editais/palmital-2026/gerar.py`
  a partir do PDF). Vagas e salários vêm do quadro 3.1 a 3.4 do mesmo arquivo.
- **Banco:** consulta só de leitura na produção (`fuseaprova-postgres`, 07/12/2026), com as questões
  `publicada` agrupadas por assunto e pela profissão da prova de origem (`profissaoDoNomeDeCargo`, D46).
  São 14.049 publicadas: 771 de Português, 681 de Matemática, 735 de Conhecimentos Gerais e 11.862 de
  Específicos. Todas têm mini-aula. **Não existe nenhuma questão `autoral` no banco** (nem rascunho).
- **Foco** é o total das profissões do cargo (`PROFISSOES_DO_CARGO_PALMITAL`); **banco** é o total do
  assunto em todas as provas.
- **Classificação** de cada item do Anexo II:
  - **coberto**: 20 questões ou mais num assunto que trata do item;
  - **fraco**: de 1 a 19 questões, ou só questões genéricas, sem o recorte que o edital pede;
  - **AUSENTE**: nenhuma questão trata do item, ou só há questões sobre **outro município** (caso da lei municipal).
- O casamento entre o item do edital e o assunto do banco foi feito à mão. Assuntos largos ("Agronomia",
  "Fisioterapia", "Tecnologia da informação") ficam como "coberto em bloco": o total é bom, mas os
  subtemas não foram contados um a um.
- Busca por palavra-chave no enunciado, no texto de apoio e nas alternativas serviu para conferir itens
  sem assunto próprio (ex.: "Código Sanitário" = 0, "Palmital" = 0).

## Achado central

1. **O app não tem nenhuma questão sobre Palmital.** A busca por "Palmital" deu 0 entre as publicadas e
   0 entre rascunhos e revisões. Os assuntos "Lei Orgânica Municipal" (75), "Código de obras e posturas
   municipal" (22 + 3), "Parcelamento do solo" (12) e "Realidade municipal" (258) são todos de provas
   da FAU de **outros municípios**: Paula Freitas, Tijucas do Sul, Rio Azul, Imbituva, Prudentópolis,
   Céu Azul e mais 25. O aluno estuda a lei de Paula Freitas como se fosse a de Palmital. Isso já estava
   registrado como TODO em `docs/DECISOES.md` (linha 30).
2. **O "técnico" do relato é o Fiscal de Obras (305)**, cargo de nível médio com 1 vaga e R$ 2.568,38.
   O edital não tem cargo de Técnico em Edificações. O Anexo II do Fiscal de Obras pede Lei Orgânica, Lei
   de Zoneamento e Código de Obras e Posturas **do Município**, e nada disso existe no app. O foco do cargo
   (73 questões) fica abaixo do mínimo da D46, então hoje a trilha cai para a área administrativa inteira.
3. A mesma lacuna municipal atinge o **Arquiteto Urbanista (103)**, que pede legislação urbanística
   municipal, o **Fiscal de Tributos (108)**, que pede Código Tributário Municipal e Código de Posturas, e o
   **Técnico Ambiental (307)**, que pede plano diretor, zoneamento e política ambiental municipal.
4. **Todos os 49 cargos** têm em Conhecimentos Gerais "História, Cultura, Geografia e Turismo em escala
   municipal". São de 5 a 6 questões por prova, e o app não tem nada sobre Palmital. Pelo alcance, esta é
   a lacuna de maior impacto.
5. Nos conhecimentos comuns, a **lógica proposicional** abre o programa de Matemática dos três níveis e
   tem só 20 questões. Regência (2) e concordância (5 + 15) também estão fracas em Português.

## 1. Conhecimentos comuns (todos os cargos)

Prova por nível: Superior tem 7 de Português, 7 de Matemática, 6 de Gerais e 20 de Específicos. Médio tem 5, 5, 5 e 20.
Fundamental tem 5, 5, 5 e 10 (Tabelas 9.1 a 9.4).

### Língua Portuguesa (771 questões)

| Item do Anexo II | Assunto no banco | Qtde | Situação |
|---|---|---|---|
| Interpretação de texto, coesão, argumentação | Interpretação de texto 83, Coesão e coerência 59 | 142 | coberto |
| Som e fonema, encontros, dígrafos, divisão silábica | Fonética e fonologia | 143 | coberto |
| Ortografia oficial | Ortografia | 12 | **fraco** |
| Acentuação gráfica | Acentuação gráfica | 79 | coberto |
| Classes de palavras, conjugação, flexão de gênero e número | Classes de palavras | 135 | coberto |
| Sintaxe, coordenação e subordinação | Sintaxe | 94 | coberto |
| Concordância nominal e verbal | Concordância nominal 5, verbal 15 | 20 | **fraco** (nominal quase nada) |
| Regência verbal e nominal | Regência | 2 | **fraco** |
| Crase | Crase | 36 | coberto |
| Conotação, denotação, homonímia, paronímia, sinônimos, antônimos | Semântica 46, Figuras 3 | 49 | coberto |
| Tipologia, tipos e gêneros textuais | Gêneros e tipos textuais | 8 | **fraco** |
| Pontuação | Pontuação | 30 | coberto |
| Estrutura e formação de palavras | Formação de palavras | 21 | coberto (no limite) |

### Matemática e Raciocínio Lógico (681 questões)

| Item do Anexo II | Assunto no banco | Qtde | Situação |
|---|---|---|---|
| Proposições, valores lógicos, sentenças abertas, tabela-verdade, conectivos, tautologia, equivalência, implicação, argumentos válidos, diagramas lógicos | Raciocínio lógico | 20 | **fraco**: é o primeiro bloco do programa nos 3 níveis |
| Operação com conjuntos | sem assunto próprio | ~0 | **AUSENTE/fraco** |
| Porcentagem | Porcentagem | 112 | coberto |
| Situações-problema | Operações e problemas | 213 | coberto |
| Equações e funções (1º e 2º grau, exponencial) | Equações e funções | 47 | coberto (exponencial a verificar) |
| Razão, proporção | Razão e proporção 21, Regra de três 32 | 53 | coberto |
| Sequências numéricas e de figuras | Sequências | 42 | coberto |
| Análise combinatória | Probabilidade e contagem | 18 | **fraco** |
| Estatística descritiva | Estatística básica | 65 | coberto |
| Áreas e volumes | Geometria | 42 | coberto |

### Conhecimentos Gerais (735 questões)

| Item do Anexo II | Assunto no banco | Qtde | Situação |
|---|---|---|---|
| História, cultura, geografia e turismo **de Palmital** | Realidade municipal (de outros 31 municípios) | 0 de Palmital | **AUSENTE** |
| Escala estadual (Paraná) | História e geografia do Paraná | 94 | coberto |
| Escala nacional | História do Brasil 11, Geografia do Brasil 5, Cultura brasileira 33 | 49 | fraco em história e geografia do Brasil |
| Escala internacional, relações exteriores e diplomacia (só superior) | Atualidades, Política e economia | — | **fraco** |
| Atualidades (política, economia, ciência, saúde, obras públicas…) | Atualidades 201, Política e economia 82, Ciência e tecnologia 13, Meio ambiente 19 | 315 | coberto, mas **perecível**: a prova é em fev/2027 e falta atualidades de 2026 |
| Fundamental: cinema, jornais, televisão, festas, música, religião, esportes | Cultura brasileira | 33 | fraco |

## 2. Conhecimentos específicos por cargo

Os cargos com programa idêntico foram agrupados. Vagas no formato "nº + CR". CR é cadastro reserva.

### 305 · Fiscal de Obras (médio, 1 + CR, R$ 2.568,38): cargo do relato

Foco: 73 questões (`fiscal_obras`). A trilha usa a área administrativa inteira.

| Item do Anexo II | Assunto no banco | Qtde (foco/banco) | Situação |
|---|---|---|---|
| Lei Orgânica do Município | Lei Orgânica Municipal (outros municípios) | 5 / 75; 0 de Palmital | **AUSENTE** |
| Lei de Zoneamento do Município | nenhum | 0 | **AUSENTE** |
| Código de Obras e Posturas do Município | Código de obras e posturas (Paula Freitas, Tijucas do Sul…) | 12 / 25; 0 de Palmital | **AUSENTE** |
| Legislação Ambiental | Legislação ambiental | 0 / 93 | coberto no banco, fora do foco |
| Cálculo de áreas | Geometria (Matemática) | 42 | fraco no recorte de planta e lote |
| Interpretação de projetos e mapas urbanos | nenhum ("escala 1:" = 4) | ~4 | **AUSENTE** |
| Desenho técnico | Desenho técnico e CAD | 8 / 16 | **fraco** |
| NR 1, NR 6, NR 18 e NR 35 | Segurança do trabalho e NRs | 14 / 309 | coberto no geral; **fraco** por NR (NR-18 ≈9, NR-35 ≈5, NR-6 ≈12, NR-1 ≈6) |
| Mecânica dos solos | Engenharia civil (granulometria 11) | 3 / 233 | **fraco** |
| Lei 14.133/2021 | Licitações | 6 / 108 | coberto |
| Lei 10.520/2002 (pregão, revogada em 30/12/2023) | busca "10.520" | 3 | fraco: ensinar como revogada e o que a 14.133 absorveu |
| LC 101/2000 (LRF) | Lei de Responsabilidade Fiscal | 0 / 93 | coberto no banco |
| Atos administrativos (2 vezes no programa) | Atos administrativos 53, Direito administrativo 41 | 8 / 94 | coberto |
| Contratos: alteração, extinção, prazo, equilíbrio econômico-financeiro | dentro de Licitações | — | fraco |
| Bens públicos | nenhum | 0 | **AUSENTE** |
| Serviços públicos (conceito, modalidades, formas de prestação) | nenhum | 0 | **AUSENTE** |
| Noções de administração pública (contabilidade, orçamento, tributação, RH) | Contabilidade pública, Orçamento, Servidores | 346 / 15 / 59 | coberto no banco |
| Noções de informática | Noções de informática | 4 / 212 | coberto |

### 103 · Arquiteto Urbanista (superior, 1 + CR, R$ 5.672,58)

Foco: 141 (`arquitetura`).

| Item | Assunto | Qtde (foco/banco) | Situação |
|---|---|---|---|
| Projeto, métodos de desenho, programa de necessidades | Arquitetura e urbanismo | 69 | coberto |
| Topografia, cortes, aterros, taludes, arrimos | Topografia | 4 / 29 | fraco no foco |
| Conforto ambiental: térmico, acústico e lumínico | dentro de Arquitetura e urbanismo | — | **fraco** |
| Acessibilidade (NBR 9050) | Acessibilidade | 4 / 21 | coberto (no limite) |
| Planejamento participativo, projeto urbano, paisagismo, infraestrutura urbana | Planejamento urbano e Estatuto da Cidade | 18 / 19 | **fraco** |
| **Legislação urbanística municipal**: código de obras, uso e ocupação do solo, zoneamento, taxa de ocupação, recuos, parcelamento | Código de obras 4/22, Parcelamento 1/12 (outros municípios e Lei 6.766) | 0 de Palmital | **AUSENTE** (só a Lei 6.766 é coberta, e fraca) |
| Sistemas estruturais: concreto, alvenaria, madeira, aço | Estruturas e fundações 10, Construção civil 126 | 15 / 136 | coberto no banco |
| Reurbanização, habitação popular, praças | — | — | **fraco** |
| Canteiro, coberturas, impermeabilização, esquadrias, revestimentos | Construção civil | 14 / 126 | coberto no banco |
| Normas técnicas, legislação profissional (Lei 12.378/2010, CAU) | busca "12.378" = 1 | 1 | **AUSENTE** |
| AutoCAD | Desenho técnico e CAD 4/16, busca "AutoCAD" 13 | ~13 | **fraco** |
| BIM | sem assunto próprio | — | **fraco/AUSENTE** |

### 108 · Fiscal de Tributos (superior, 1 + CR, R$ 2.246,17)

Foco: 265 (`fiscal_tributos`).

| Item | Assunto | Qtde | Situação |
|---|---|---|---|
| Espécies tributárias, obrigação, lançamento, crédito, dívida ativa, CTN, CF | Direito tributário | 239 / 314 | coberto |
| **Código Tributário Municipal** (de Palmital) | 59 questões citam o CTM de outros municípios | 0 de Palmital | **AUSENTE** |
| **Código de Posturas Municipal** | Código de posturas e obras | 2 | **AUSENTE** |
| Legislação municipal: IPTU, ITBI, taxas, obrigações acessórias | busca IPTU 26, ITBI 12 (genéricas) | — | fraco no geral; AUSENTE para Palmital |
| Lei federal do ISS (LC 116/2003) | busca "116/2003" = 2 | 2 | **fraco** |
| Simples Nacional (LC 123/2006), nota fiscal eletrônica | busca 15; NF-e não achada | ~15 | **fraco** |
| Auditoria, contabilidade, livros fiscais | Auditoria 9, Contabilidade geral 10 | 19 | fraco |
| Lei 8.137/1990 (crimes contra a ordem tributária) | busca = 5 | 5 | **fraco** |

### 101 · Agente Sanitário (superior, 1 + CR, R$ 4.349,81)

Foco: 284 (`saneamento` 29, `endemias` 191, `vigilancia_saude` 64).

| Item | Assunto | Qtde | Situação |
|---|---|---|---|
| Água potável, tratamento, doenças de veiculação hídrica, esgoto, dejetos, lixo | Saneamento básico 6, Gerenciamento de resíduos 98 (de serviços gerais) | 6 técnicas | **fraco** |
| Poluição da água, do ar e do solo | Meio ambiente 23, Legislação ambiental 93 | — | fraco no recorte sanitário |
| Defesas do organismo, imunidade | Imunização 77 (vacinal) | — | **fraco** (imunologia básica) |
| Produtos e reagentes, preparo de soluções químicas, fases do tratamento da água | nenhum | 0 | **AUSENTE** |
| Atribuições do inspetor sanitário, ações da Vigilância Sanitária | Vigilância em saúde | 205 | coberto |
| Processo administrativo sanitário: infração, intimação, termo, interdição | nenhum específico | — | **fraco** |
| **Código Sanitário Estadual** (Código de Saúde do Paraná) | busca "Código Sanitário" = 0, "13.331" = 0 | 0 | **AUSENTE** |
| Atendimento ao público, conflitos | Atendimento ao público | 73 | coberto |

### 307 · Técnico Ambiental (médio técnico, 1 + CR, R$ 1.848,68)

Foco: 122 (`meio_ambiente`).

| Item | Assunto | Qtde | Situação |
|---|---|---|---|
| Política ambiental nos 3 níveis, PNMA, direito ambiental, princípios, responsabilidade | Legislação ambiental | 89 | coberto |
| Política ambiental **municipal** e **estadual (PR)** | nenhum | 0 | **AUSENTE** |
| Licenciamento, EIA/RIMA, AIA (CONAMA 01/86 e 237/97) | dentro de Legislação ambiental | — | coberto (a conferir) |
| Plano diretor, zoneamento | Planejamento urbano | 1 | **fraco**; o de Palmital está AUSENTE |
| Recursos hídricos, SINGREH (Lei 9.433/1997) | busca = 6 | 6 | **fraco** |
| ISO 14000 | Gestão ambiental (ISO 14000) | 14 | **fraco** |
| Crimes ambientais (Lei 9.605/1998), apreensão, infração administrativa (Decreto 6.514/2008) | dentro de Legislação ambiental | — | coberto em parte; **fraco** no Decreto 6.514 |
| Incêndios florestais, recuperação de áreas degradadas, recursos renováveis | Engenharia florestal 13, Prevenção e combate a incêndio 1 | 14 | **fraco** |
| Código Florestal: APP, reserva legal (Lei 12.651/2012) | busca = 13 | 13 | **fraco** |
| Gerenciamento costeiro (Lei 7.661/1988) | busca = 2 | 2 | **fraco** |
| Biodiversidade (CDB), Lei de Biossegurança (11.105/2005) | nenhum | 0 | **AUSENTE** |

### 401 · Agente de Combate a Endemias (médio, 2 + CR, R$ 3.242,00)

Foco: 191 (`endemias`).

| Item | Assunto | Qtde | Situação |
|---|---|---|---|
| Processo saúde-doença | Processo saúde-doença | 29 | coberto |
| Vigilância epidemiológica | Vigilância em saúde | 69 | coberto |
| **Dengue: Instruções para Pessoal de Combate ao Vetor. Manual de Normas Técnicas (MS/FUNASA, 2001, 3ª ed.)** | Doenças transmissíveis 50; busca "Dengue" 80, "Aedes" 49, nenhuma presa ao manual | — | **fraco**: é o único conteúdo técnico do cargo e não há questões no recorte do manual (tipos de depósito A1 a E, tratamento focal e perifocal, ciclos, pesquisa larvária, boletins e formulários) |

### 201 · Professor Licenciatura Plena (superior, **25 + CR**, R$ 2.936,82; tem redação)

Foco: 637 (`professor`). É o cargo com mais vagas do edital.

| Item | Assunto | Qtde | Situação |
|---|---|---|---|
| Psicologia da educação | Desenvolvimento e aprendizagem | 17 / 48 | coberto no banco |
| História, filosofia e sociologia da educação; pensamento pedagógico brasileiro | Fundamentos da educação | 95 | coberto (Freire e Saviani a conferir) |
| PNE antigo (Lei 13.005/2014) | Plano Nacional de Educação | 17 / 21 | fraco, mas o edital pede o novo |
| **Novo PNE 2026–2036 (Lei 15.388/2026)** | nenhum: a lei é de abril/2026 | 0 | **AUSENTE** |
| LDB e Lei 12.796/2013 | LDB 33/53, Legislação educacional 35 | 88 | coberto |
| ECA (Lei 8.069/1990) | ECA | 40 / 192 | coberto |
| **ECA Digital (Lei 15.211/2025)** | busca = 2 a 4 | ~4 | **fraco** |
| PPP, didática, planejamento, gestão escolar, cidadania | Gestão escolar e PPP 68, Didática 103 | 171 | coberto |
| Alfabetização e letramento | Alfabetização e letramento | 19 / 20 | fraco/limite |
| BNCC | BNCC | 60 / 81 | coberto |
| **Referencial Curricular do Paraná** | busca = 17 | 17 | **fraco** |
| DCN da Educação Infantil (Res. CNE/CEB 5/2009) | Educação infantil | 33 / 102 | coberto |
| DCN da Educação Básica (2013) | nenhum específico | — | **fraco** |

### 122 a 125, 128 e 129 · Técnico Controle (Administração, Agricultura, Central de Controles, Educação, Saúde, Procuradoria)

Superior, só CR, R$ 5.394,10. O programa dos 6 é idêntico. Salário alto e nível superior genérico:
deve atrair muitos candidatos. Foco: `administracao`, `controle_interno`, `contabilidade`, `licitacao` e
`administrativo`, com 1.073 questões.

| Item | Assunto | Qtde (banco) | Situação |
|---|---|---|---|
| Administração geral, estrutura e cultura organizacional, centralização, fluxogramas, processo decisório | Teoria geral da administração | 27 | **fraco** (fluxogramas e diagnóstico organizacional ausentes) |
| Estratégia e planejamento estratégico, cenários, APO | nenhum específico | — | **AUSENTE/fraco** |
| Gerenciamento de projetos: escopo, custos, tempo, riscos, portfólio | nenhum (só dentro de TI) | — | **AUSENTE** |
| Orçamento público, princípios, ciclo, créditos adicionais, execução | Orçamento público 15, Contabilidade pública 346 | 361 | coberto |
| LRF | LRF | 93 | coberto |
| Matemática financeira: juros, taxas, amortização, fluxo de caixa | Matemática financeira | 9 + 2 | **fraco** |
| Gestão de pessoas, competências, liderança, clima | Gestão de pessoas | 19 | **fraco** |
| RH público: registros, admissão, frequência, férias, folha, prescrição | Departamento pessoal e folha 2, Servidores 59 | — | **fraco** |
| Materiais, curva ABC, estoques, compras, armazenagem, patrimônio | Administração de materiais | 48 | coberto |
| Compras públicas, edital, TR e projeto básico | Licitações | 108 | coberto |
| Gestão de documentos e arquivologia | Arquivologia | 96 | coberto |
| PPA, LDO, LOA; Contabilidade Aplicada ao Setor Público | Contabilidade pública | 346 | coberto |
| **SIAFIC (Decreto 10.540/2020)** | busca = 1 | 1 | **AUSENTE** |
| **Prestação de contas ao TCE-PR** | Controle externo e Tribunal de Contas 29; busca "Tribunal de Contas do Estado" 26 (genérica) | — | **fraco**: nada do TCE-PR nem do SIM-AM |

### 126 · Técnico Controle Finanças (superior, CR, R$ 5.394,10)

Tem o programa do Auxiliar Administrativo (ver 403, coberto) mais tesouraria.

| Item | Assunto | Situação |
|---|---|---|
| Ética, atos, contratos, licitação, atendimento, redação oficial, arquivologia, informática | ver 403 | coberto |
| Receita e despesa (estágios), restos a pagar, regime de caixa e de competência, transferências | Contabilidade pública 346 | coberto |
| Conciliação bancária, retenções, tributação de notas fiscais, aplicações e tarifas | nenhum específico | **fraco** |
| SIAFIC, prestação de contas ao TCE-PR | ver acima | **AUSENTE / fraco** |

### 127 · Técnico Controle Licitação (superior, CR, R$ 5.394,10)

| Item | Assunto | Situação |
|---|---|---|
| Lei 4.320/1964, orçamento, receitas e despesas, tramitação, controle interno e externo | Contabilidade pública 346, Orçamento 15, Controle externo 29 | coberto |
| Lei 14.133/2021 | Licitações 108 | coberto |
| Atos administrativos, direito administrativo | 94 | coberto |
| LRF | 93 | coberto |
| Serviços públicos: conceito, modalidades, formas de prestação | nenhum | **AUSENTE** |
| Informática | 212 | coberto |

### 403 · Auxiliar Administrativo (fundamental, 6 + CR, R$ 1.690,00)

Foco: 485 (`administrativo`).

| Item | Assunto | Qtde | Situação |
|---|---|---|---|
| Ética e código de ética do servidor | Ética no serviço público | 35 / 57 | coberto |
| Atos, contratos, licitação | Atos 27, Licitações 41 | 68 | coberto |
| Atendimento ao público, servidores públicos | 20 + 9 | 29 | coberto |
| Excelência em serviços públicos | nenhum | — | **fraco** |
| Correspondência comercial | dentro de Redação oficial | — | fraco |
| Redação oficial, padrão ofício, atos oficiais | Redação oficial | 113 | coberto |
| Arquivologia | Arquivologia | 72 | coberto |
| Comunicação interpessoal, trabalho em equipe | Relações humanas | 32 | coberto |
| Recebimento e armazenamento de materiais | Administração de materiais | 32 | coberto |
| Informática | Noções de informática | 60 | coberto |

### 104 e 105 · Enfermeiro e Enfermeiro 12/36 (superior, 3 + 2 + CR; têm prova prática)

Foco: 399 (`enfermagem`). Quase tudo coberto: procedimentos 59, imunização 29, doenças transmissíveis
28, SUS 45, saúde da mulher 26, vigilância 21, PNAB 19, criança 12, saúde mental 15, urgência 9/50,
CME 8/163. As lacunas são:

| Item | Situação |
|---|---|
| SIAB (substituído por e-SUS/SISAB; busca 17) e SISVAN (busca 6) | **fraco**: ensinar o que mudou |
| Processo de Enfermagem e SAE (Res. COFEN 736/2024) | **fraco** |
| Código de ética e legislação profissional (Lei 7.498/1986, Res. COFEN 564/2017) | **fraco** (Ética profissional na saúde: 4) |
| Planejamento, organização e controle do serviço de enfermagem | **fraco** (Planejamento em saúde: 5) |
| Prevenção e tratamento de lesões de pele | **fraco** (Dermatologia: 2 a 15) |
| Envelhecimento | **fraco** (Geriatria 14, Saúde do idoso 3) |
| Plantão hospitalar | **fraco** |

### 308 · Técnico de Enfermagem (médio técnico, 5 + CR; tem prova prática)

Foco: 358 (`tecnico_enfermagem`). Mesmo programa do Enfermeiro, sem SAE. Coberto, com os mesmos
pontos fracos: SIAB/SISVAN, código de ética COFEN, lesões de pele, envelhecimento e plantão.

### 113 e 114 · Médico Clínico Geral 40h e 20h (superior, 2 + 2 + CR)

Foco: 811 (`medicina`): clínica médica 270, doenças transmissíveis 42, saúde mental 44, endocrinologia 15,
urgência 17, PNAB 16, SUS 12. **Coberto.** Fracos: Normas Operacionais Básicas do SUS (NOB 91/93/96;
busca "NOB" com falso positivo) e o Código de Ética Médica (Res. CFM 2.217/2018; 6 questões).

### 115 · Médico Ginecologista (1 + CR)

G.O. 90 e Saúde da mulher 39: **coberto**. Fracos: endoscopia ginecológica, assoalho pélvico.
**AUSENTE:** "análise previdenciária".

### 116 e 117 · Médico Neuropediatra e Pediatra (1 + 1 + CR)

Pediatria 56 e Saúde da criança 39: **coberto**. O Anexo II do Neuropediatra repete o do Pediatra, sem
neurologia infantil própria. Fracos: Política Nacional de Promoção da Saúde (Promoção da saúde: 20, em
geral), violência doméstica, afogamento e intoxicações.

### 107 · Farmacêutico (1 + CR)

Foco: 310 (farmacologia 95, assistência farmacêutica 81, farmacotécnica 34, cálculos 14, ética 11,
legislação 7, SUS 20). **Coberto.** Fracos: farmácia hospitalar e dose unitária, estéreis, nutrição
parenteral e quimioterápicos, farmacoeconomia e farmacoepidemiologia (quase **AUSENTES**), legislação
farmacêutica (7).

### 109 · Fisioterapeuta (2 + CR)

Fisioterapia 226 em bloco: **coberto**. Fracos: saúde do trabalhador e ergonomia (5) e o código de ética
(Res. COFFITO 424/2013).

### 110 · Fonoaudiólogo (1 + CR)

Fonoaudiologia 292 (audiologia, linguagem, motricidade e voz): **coberto**. **AUSENTE:** a Lei 8.112/1990,
que o Anexo II pede (provável erro da banca; só 1 menção). Fraco: saúde escolar.

### 111 · Jornalista (1 + CR)

Foco: 28 (Jornalismo e assessoria 25; Comunicação organizacional 11 no banco): **fraco no todo**.
**AUSENTES:** legislação de comunicação social (Lei 12.232/2010 de agências, Lei 13.188/2015 de direito de
resposta, LAI), Código de Ética dos Jornalistas, opinião pública e pesquisas, comunicação governamental
e media training (2).

### 112 · Médico Veterinário (2 + CR)

Medicina veterinária 221 em bloco: **coberto**. Fracos: inspeção de produtos de origem animal (RIISPOA,
Decreto 9.013/2017), processo administrativo sanitário, plantas tóxicas, código de ética CFMV e
"Legislação Federal".

### 118 · Nutricionista (1 + CR)

Foco: 368. **Coberto.** Fracos: PAT, rotulagem nutricional (RDC 429/2020 e IN 75/2020), análise
sensorial, código de ética do CFN (Res. 599/2018).

### 119 · Odontólogo (3 + CR)

Odontologia clínica 205/458, farmacologia 35, biossegurança 23, SUS 18: **coberto**. Fracos: índices
epidemiológicos em saúde bucal e ética (CFO 118/2012; 4 a 5 questões).

### 120 · Profissional em TI (1 + CR)

TI 179 em bloco e informática 42: **coberto em bloco**. Fracos prováveis: IA e aprendizado de máquina,
nuvem, ISO 27001/27002, COBIT e ITIL, LGPD (busca 2) e Marco Civil.

### 121 · Psicólogo (2 + CR)

Foco: 281. **Coberto.** Fracos: ECA Digital (Lei 15.211/2025) e NOB-SUAS.

### 102 · Assistente Social (2 + CR)

Foco: 268 (fundamentos 96, ética 32, SUAS 27, ECA 24, Lei 8.662 23, idoso 11, PcD 11). **Coberto.**
**AUSENTE:** relações étnico-raciais no Brasil. Fracos: famílias e novas modalidades, territórios e redes
(15), gestão e avaliação de políticas.

### 106 · Engenheiro Agrônomo (1 + CR)

Agronomia 153, num único assunto: **coberto em bloco**. Fracos prováveis: produção e nutrição animal
(Zootecnia: 2 a 9), hidráulica, irrigação e barragens de terra, mecanização, perícia agronômica e
agrotóxicos (Lei 14.785/2023).

### 301 e 302 · Agente Comunitário de Saúde (6 + CR) e Atendente de Farmácia (1 + CR)

O Anexo II deu ao ACS o programa do Atendente de Farmácia (D44). Foco: 247 (`acs`) + 143
(`farmacia_tecnico`).

| Item | Situação |
|---|---|
| Relações humanas, atendimento | coberto |
| Formas farmacêuticas, vias, farmacologia, classes terapêuticas | coberto (Farmacologia 28/184) |
| Desinfecção, esterilização, assepsia, biossegurança | coberto (CME 21/163) |
| Legislação farmacêutica, sanitária, trabalhista; Lei do exercício (Lei 13.021/2014) | **fraco** (16) |
| Portaria 344/1998 (controle especial) | **fraco** (busca: 3) |
| Dispensação, armazenamento, distribuição | coberto (Assistência farmacêutica: 43) |
| Gerenciamento de resíduos de serviços de saúde (RDC 222/2018) | **fraco** (7) |
| Farmácia hospitalar | **fraco** |
| SUS, Leis 8.080 e 8.142 | coberto |

### 303 · Educador Social (2 + CR)

Foco: 157. ECA 55 e SUAS 23: **coberto**. Fracos ou ausentes:

- **Política Nacional do Idoso (Lei 8.842/1994):** fraco, com 4 a 7 questões.
- **Orientações Técnicas para os Serviços de Acolhimento (CNAS/CONANDA, 2009):** fraco, com 16 em Acolhimento.
- Temas psicossociais (abuso sexual, trabalho infantil, gravidez precoce, autismo, TDAH, alienação
  parental pela Lei 12.318/2010, redução de danos, situação de rua): fracos ou **AUSENTES**.
- Mediação de conflitos e trabalho com grupos: fraco.

### 309 · Técnico em Radiologia (1 + CR)

Foco: 70 (radiologia 44, anatomia 15): **fraco no todo**. **AUSENTES ou fracos:** a legislação do
operador de raios X (Lei 7.394/1985, Decreto 92.790/1986, RDC 611/2022, que substituiu a Portaria 453/1998),
NOB-SUS 96 e NOAS 2002 (6) e o Programa de Controle de Infecção Hospitalar (Portaria 2.616/1998).

### 402 · Auxiliar de Consultório Dentário (3 + CR)

Foco: 387 (clínica 249, biossegurança 84, anatomia 14, radiologia 13): **coberto**. Fracos: PGRSS em
odontologia (RDC 222/2018), ergonomia e trabalho a 4 mãos, controle de estoque.

### 304, 306, 404, 405 · Eletricista, Mecânico de Máquinas Pesadas, Coletor, Lavador de Veículos

O programa é genérico: equipamentos, processos, higiene e segurança. **Coberto** por Eletricidade básica
65, Mecânica básica 231, Segurança e NRs 309, Limpeza 172, Resíduos 98 e Higiene 57. Os fracos são o
**Lavador**, sem conteúdo de produtos e processos de lavagem, e o **Mecânico**, com pouco de hidráulica e
diesel pesado.

### 406 e 407 · Motorista (8 + CR) e Operador de Máquinas (4 + CR); os dois têm prova prática

CTB 392, primeiros socorros 108, direção defensiva 38, mecânica 231 e operação de máquinas 132:
**coberto**. A conferir: resoluções do CONTRAN recentes.

### 409 e 410 · Vigia e Vigia 12x36 (3 + 4 + CR)

Segurança patrimonial e rotinas 20, Vigilância e portaria 19, NRs e higiene: **coberto (no limite)**.
Ronda e segurança predial têm 39 ao todo.

### 408 · Pedreiro (1 + CR)

O Anexo II não traz conteúdo específico (D45 e D46). O banco tem Construção civil 126. Nada a fazer até a
FAU publicar o programa.

## 3. O que o app não tem por natureza

### 3.1 Legislação municipal de Palmital-PR (0 questões hoje)

| Norma | Cargos que pedem | Item do Anexo II |
|---|---|---|
| Lei Orgânica do Município | 305 | "Lei Orgânica do Município" |
| Código de Obras | 305, 103 | "Código de Obras e Posturas do Município"; "códigos de obras" |
| Código de Posturas | 305, 108 | idem; "Código de Posturas Municipal" |
| Lei de Zoneamento / Uso e Ocupação do Solo | 305, 103, 307 | "Lei de Zoneamento"; "uso e ocupação do solo, zoneamento, taxa de ocupação, recuos" |
| Lei de Parcelamento do Solo Urbano (municipal) | 103 | "parcelamento do solo" |
| Plano Diretor Municipal (e leis do sistema viário e do perímetro urbano, se vierem no pacote) | 307, 103 | "plano diretor, zoneamento" |
| Código Tributário Municipal e legislação tributária (ISS, IPTU, ITBI, taxas, NFS-e) | 108 | "Código Tributário Municipal, legislação tributária municipal, obrigações acessórias" |
| Política/Código Municipal de Meio Ambiente | 307 | "Política ambiental… municipal" |
| História, geografia, cultura, turismo e dados de Palmital | **todos os 49** | Conhecimentos Gerais em "escala municipal" |

O Estatuto dos Servidores de Palmital **não** é pedido por nenhum cargo. Ele só ajudaria os itens
"Servidores públicos" (126 e 403) e "recursos humanos" (305 e 127). Prioridade baixa.

### 3.2 Legislação estadual do Paraná

- Código de Saúde do Paraná: Lei 13.331/2001 e o regulamento, Decreto 5.711/2002 (101, "Código Sanitário Estadual"): **AUSENTE**.
- Referencial Curricular do Paraná (SEED-PR) (201): **fraco**.
- Prestação de contas ao TCE-PR: LC 113/2005 (Lei Orgânica do TCE-PR), Regimento e instruções do SIM-AM (122 a 129): **fraco**.
- Política ambiental estadual (307): **AUSENTE**.

### 3.3 Leis federais específicas fracas ou ausentes

- Educação e infância:
  - Lei 15.388/2026, Novo PNE (201): AUSENTE.
  - Lei 15.211/2025, ECA Digital (201 e 121): fraco.
  - DCN da Educação Básica de 2013 (201): fraco.
- Tributário (108):
  - LC 116/2003, ISS: fraco.
  - LC 123/2006, Simples Nacional: fraco.
  - Lei 8.137/1990: fraco.
- Administração pública:
  - Lei 10.520/2002 (305): fraco, e revogada.
  - Decreto 10.540/2020, SIAFIC (122 a 129): AUSENTE.
  - Bens públicos e serviços públicos (305 e 127): AUSENTE.
  - Lei 8.112/1990 (110): AUSENTE.
- Assistência social:
  - Lei 8.842/1994, Política Nacional do Idoso (303): fraco.
  - Orientações Técnicas para os Serviços de Acolhimento (303): fraco.
- Meio ambiente (307):
  - Decreto 6.514/2008, Lei 9.433/1997, Lei 12.651/2012 e Lei 7.661/1988: fracos.
  - Lei 11.105/2005 e a CDB: AUSENTES.
- Radiologia (309):
  - Lei 7.394/1985, Decreto 92.790/1986 e RDC 611/2022: fracos.
  - Portaria 2.616/1998, de infecção hospitalar: AUSENTE.
- Farmácia (301 e 302): Portaria 344/1998, RDC 222/2018 e Lei 13.021/2014 são fracas.
- Exercício profissional: Lei 12.378/2010 do CAU (103) está AUSENTE. Lei 7.498/1986 do COFEN (104, 105 e 308) é fraca.
- Comunicação (111): Lei 12.232/2010 e Lei 13.188/2015 estão AUSENTES.
- Veterinária e agronomia: Decreto 9.013/2017, o RIISPOA (112), e Lei 14.785/2023, de agrotóxicos (106), são fracos.

### 3.4 Normas técnicas e regulamentadoras

- NR-1, NR-6, NR-18 e NR-35 (305), com o texto vigente do MTE: fracas, cada uma com menos de 12 questões.
- ABNT NBR 9050, sobre acessibilidade (103): coberta no limite, com 21.
- NBR 6492 (representação de projetos), NBR 13532 (elaboração de projetos) e NBR 15575 (desempenho), que
  cabem em "Normas técnicas" (103): AUSENTES. A ABNT é paga: escrever resumo próprio, sem copiar o texto.
- ISO 14001 (307) e ISO/IEC 27001 e 27002 (120): fracas.

### 3.5 Manuais e protocolos do Ministério da Saúde e de conselhos

- *Dengue: Instruções para Pessoal de Combate ao Vetor. Manual de Normas Técnicas*, MS/FUNASA, 2001, 3ª
  ed. revisada (401). É o único conteúdo técnico do cargo.
- NOB-SUS 01/96 e NOAS-SUS 01/2002 (309, 113 e 114).
- Política Nacional de Promoção da Saúde (116 e 117).
- Códigos de ética profissionais: COFEN 564/2017, CFM 2.217/2018, CFN 599/2018, CFO 118/2012, COFFITO
  424/2013, CFMV, CAU e FENAJ.

## 4. Plano de material de apoio

Regras para tudo o que for produzido:

- As questões são **autorais**, com `origem='autoral'`, sem `prova_origem_id` e **status `rascunho`**.
  Elas só passam para `publicada` depois da revisão humana. Nunca citar FAU, ano ou prova no enunciado.
- O texto da lei de Palmital tem de vir da fonte oficial (Câmara ou Prefeitura), com o número e a data da
  versão consolidada registrados no resumo.
- Cada resumo traz o link oficial e a data em que foi consultado.

Prioridade: **P1** atinge todos os cargos, um cargo com muitas vagas ou o relato do aluno. **P2** atinge
cargo de salário alto ou só com CR, com muitos candidatos prováveis, ou um item que é todo o específico
do cargo. **P3** são lacunas pontuais de cargo com 1 vaga.

| # | Lacuna | Cargos (vagas) | Material | Prioridade | Fonte a obter |
|---|---|---|---|---|---|
| 1 | Palmital: história, emancipação, geografia, distritos, economia, cultura, turismo, símbolos, dados do IBGE | todos os 49 | apostila curta (8 a 12 p.) + 60 questões autorais + 2 videoaulas | **P1** | site da Prefeitura (história), IBGE Cidades, IPARDES (Caderno Estatístico do Município), Lei Orgânica (símbolos), Câmara |
| 2 | Pacote de legislação urbanística de Palmital: Lei Orgânica, Código de Obras, Código de Posturas, Zoneamento e uso do solo, Parcelamento, Plano Diretor | 305 (1), 103 (1), 307 (1), 108 (1) | 1 resumo por lei + 80 questões autorais (30 de LOM, 30 de Obras e Posturas, 20 de Zoneamento e Parcelamento) + 1 videoaula por lei; unidade própria na trilha do 305 | **P1** (relato do aluno) | leis municipais (seção 5) |
| 3 | Lógica proposicional e conjuntos | todos | 40 questões autorais + mini-aulas; primeiro, ver se há questões FAU reais em `rascunho` ou `revisao` desses temas | **P1** | não precisa de fonte externa |
| 4 | Português: regência, concordância, tipologia, ortografia | todos | 40 questões autorais + resumo; conferir rascunhos FAU antes | **P1** | — |
| 5 | Atualidades 2026 (até jan/2027) | todos | 50 questões autorais em lotes mensais + resumo; renovar até a prova | **P1** | fontes jornalísticas e oficiais (Agência Brasil, AEN-PR) |
| 6 | Novo PNE (Lei 15.388/2026), Referencial Curricular do Paraná, ECA Digital, DCN 2013 | 201 (25), 121 (2) | resumo de cada um + 50 questões + videoaula do Novo PNE | **P1** | Planalto, SEED-PR, MEC |
| 7 | Manual de Dengue MS/FUNASA 2001 | 401 (2) | apostila do manual + 30 questões + videoaula | **P2** (é todo o específico) | PDF na BVS-MS |
| 8 | Técnico Controle: planejamento estratégico, projetos (PMBOK), matemática financeira, RH e folha, SIAFIC, TCE-PR e SIM-AM | 122 a 129 (CR, R$ 5,4 mil) | resumo + 60 questões autorais | **P2** | Decreto 10.540/2020, LC-PR 113/2005, instruções do TCE-PR |
| 9 | Código Sanitário do Paraná e processo administrativo sanitário | 101 (1) | resumo + 25 questões | **P2** | Lei 13.331/2001 e Decreto 5.711/2002 (legislação PR / SESA) |
| 10 | Tributário municipal de Palmital + LC 116, LC 123, Lei 8.137 | 108 (1) | resumo + 30 questões | **P2** | CTM de Palmital, Planalto |
| 11 | NRs 1, 6, 18 e 35, mecânica dos solos, leitura de projeto e cálculo de áreas em planta, bens e serviços públicos | 305 (1), 127 | 40 questões + mini-aulas | **P2** (complementa o item 2) | textos vigentes das NRs (gov.br/trabalho) |
| 12 | Educador Social: PNI (8.842), Orientações Técnicas de Acolhimento, alienação parental, redução de danos | 303 (2) | resumo + 25 questões | **P2** | Planalto, MDS/CNAS |
| 13 | Farmácia: Portaria 344/98, RDC 222/2018, Lei 13.021/2014 | 301 (6), 302 (1) | 25 questões | **P2** | ANVISA, Planalto |
| 14 | Enfermagem: SAE e ética COFEN, SIAB para e-SUS, SISVAN, lesões de pele | 104, 105, 308 (10 vagas) | 30 questões | **P2** | COFEN, MS |
| 15 | Ambiental: Decreto 6.514, 9.433, 12.651, 7.661, 11.105, ISO 14001, política estadual e municipal | 307 (1) | resumo + 30 questões | **P3** | Planalto, IAT-PR |
| 16 | Arquiteto: Lei 12.378 (CAU), BIM, conforto ambiental, NBRs de projeto | 103 (1) | 25 questões + resumo | **P3** | Planalto, CAU/BR |
| 17 | Radiologia: Lei 7.394, Decreto 92.790, RDC 611/2022, NOB 96, NOAS 2002, Portaria 2.616 | 309 (1) | 20 questões | **P3** | Planalto, ANVISA, MS |
| 18 | Jornalista: legislação de comunicação, ética FENAJ, opinião pública | 111 (1) | 25 questões | **P3** | Planalto, FENAJ |
| 19 | Códigos de ética das profissões de saúde | 107, 109, 112, 113 a 119 | 10 questões por conselho | **P3** | sites dos conselhos |
| 20 | Fonoaudiólogo: Lei 8.112/1990 | 110 (1) | 15 questões | **P3** | Planalto |
| 21 | Assistente Social: relações étnico-raciais (Lei 12.288/2010) | 102 (2) | 10 questões | **P3** | Planalto |

Estimativa: cerca de 800 questões autorais em rascunho, 15 resumos e apostilas e 8 a 10 videoaulas.
Os itens 1 a 6 sozinhos (cerca de 320 questões) fecham as lacunas que atingem todos os cargos e o relato
do aluno.

Ligação com a trilha. A D46 usa a profissão da prova para o foco, e questão autoral não tem prova. As
autorais municipais precisam entrar no foco do cargo por outro caminho: um assunto próprio, como "Lei
Orgânica de Palmital", ligado ao cargo, ou uma marca de profissão na questão. Essa decisão fica com o
implementador e vai para `docs/DECISOES.md`.

## 5. Fontes oficiais a obter

Esta lista é para o agente que está buscando as leis na internet.

**Palmital-PR (Câmara Municipal e Prefeitura): versão consolidada, com número, data e alterações**

1. Lei Orgânica do Município de Palmital, com as emendas.
2. Código de Obras (Fiscal de Obras e Arquiteto).
3. Código de Posturas, que pode ser a mesma lei do Código de Obras ("Código de Obras e Posturas").
4. Lei de Zoneamento e Uso e Ocupação do Solo Urbano.
5. Lei de Parcelamento do Solo Urbano (municipal).
6. Plano Diretor Municipal e leis complementares (sistema viário, perímetro urbano).
7. Código Tributário Municipal e leis do ISS, da NFS-e, da Planta Genérica de Valores e de taxas.
8. Lei da Política ou do Código Municipal de Meio Ambiente, se houver.
9. Material histórico e geográfico: histórico do município (Prefeitura), IBGE Cidades, Caderno
   Estatístico do IPARDES, hino, brasão e bandeira, data de emancipação, distritos e economia.
10. Opcional: Estatuto dos Servidores Municipais.

**Paraná**

11. Lei Estadual 13.331/2001 (Código de Saúde do Paraná) e Decreto 5.711/2002.
12. Referencial Curricular do Paraná (SEED-PR), na versão vigente.
13. LC Estadual 113/2005 (Lei Orgânica do TCE-PR) e instruções normativas do SIM-AM sobre prestação de contas.
14. Política estadual de meio ambiente (IAT), para o Técnico Ambiental.

**Federais e manuais**

15. Lei 15.388/2026 (Novo PNE 2026–2036) e Lei 15.211/2025 (ECA Digital).
16. DCN Gerais da Educação Básica (MEC, 2013) e Res. CNE/CEB 5/2009.
17. Manual "Dengue: Instruções para Pessoal de Combate ao Vetor – Manual de Normas Técnicas" (MS/FUNASA, 2001, 3ª ed.).
18. NR-1, NR-6, NR-18 e NR-35, no texto vigente do MTE.
19. Decreto 10.540/2020 (SIAFIC).
20. LC 116/2003, LC 123/2006 e Lei 8.137/1990.
21. Lei 8.842/1994 e as Orientações Técnicas para os Serviços de Acolhimento (CNAS/CONANDA, 2009).
22. Portaria SVS/MS 344/1998, RDC ANVISA 222/2018 e Lei 13.021/2014.
23. Lei 7.394/1985, Decreto 92.790/1986, RDC ANVISA 611/2022 e Portaria MS 2.616/1998.
24. NOB-SUS 01/96 e NOAS-SUS 01/2002.
25. Decreto 6.514/2008, Lei 9.433/1997, Lei 12.651/2012, Lei 7.661/1988 e Lei 11.105/2005.
26. Lei 12.378/2010 (CAU). As NBR 6492, 13532 e 15575 só para referência: a ABNT é paga, então escrever
    resumo próprio.
27. Lei 12.232/2010, Lei 13.188/2015 e o Código de Ética dos Jornalistas (FENAJ).
28. Lei 8.112/1990, Lei 12.288/2010 e Lei 10.520/2002 (revogada, só para contexto).
29. Códigos de ética: COFEN 564/2017 com a Lei 7.498/1986, CFM 2.217/2018, CFN 599/2018, CFO 118/2012,
    COFFITO 424/2013 e CFMV.

## Limites deste levantamento

- Os assuntos largos (Agronomia, Fisioterapia, TI, Medicina veterinária, Clínica médica) não foram abertos
  por subtema. "Coberto em bloco" quer dizer que o total é bom, não que cada subitem tenha 20 questões.
- As contagens por palavra-chave são aproximadas e podem ter falsos positivos (ex.: "ISS", "PAT", "BIM",
  "SUAS" casam dentro de outras palavras), por isso não foram usadas para classificar esses itens.
- Os 13.176 rascunhos FAU (importação de 2026) não entraram na contagem. Pode haver questões reais de
  lógica, regência ou NRs ali, e vale conferi-las antes de escrever autorais desses temas comuns. Os
  rascunhos de "Realidade municipal" (1.172) e "Lei Orgânica Municipal" (58) também são de outros municípios.
