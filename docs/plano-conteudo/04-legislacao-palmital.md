# 04: Legislação de Palmital-PR cobrada no concurso 01/2026

Pesquisa feita em 07/12/2026. Fonte do edital: `dados/editais/palmital-2026/ANEXO_II_-_CONTEUDO_PROGRAMATICO_-_PALMITAL.pdf` e `EDITAL_CONCURSO_PUBLICO_PALMITAL_2.pdf`.

**Confirmação do município:** todas as páginas do Anexo II têm o cabeçalho "MUNICÍPIO DE PALMITAL, ESTADO DO PARANÁ". O CNPJ das leis baixadas, 75.680.025/0001-82, e o endereço "Rua Moisés Lupion, 1001, CEP 85270-000" são de Palmital-PR. **Cuidado:** existe também Palmital-SP, com um Código de Obras diferente (LC 364/2023 da Câmara de Palmital-SP). Ele aparece nas buscas e não serve.

Cópias salvas em `dados/legislacao/palmital-pr/` (37 arquivos). Os `.pdf` vieram do portal da Prefeitura e são quase todos digitalizações sem camada de texto, então precisam de OCR. Os `.txt` foram extraídos das matérias HTML do Diário Oficial dos Municípios do Paraná (AMP) e trazem o link e o código identificador no cabeçalho.

---

## 1. Resposta direta: Código de Obras

**Achei, e está atualizado.** O Código de Obras em vigor é a **Lei Complementar nº 09/2023, de 18/10/2023**, "Institui o Código de Obras do Município":
- foi publicada no **Diário Oficial dos Municípios do Paraná (AMP), edição 2882, de 20/10/2023**, com código identificador **D95B3B50**: https://www.diariomunicipal.com.br/amp/materia/D95B3B50 ;
- tem 181 artigos e 14 capítulos, e entrou em vigor 90 dias depois da publicação, em janeiro de 2024;
- revogou o código antigo, a **Lei 857/2011**.

O código passou por duas mudanças depois:
- **Renumeração.** A Lei 1.360/2025 e a Lei 1.363/2026 renumeraram as leis complementares. Pela Lei 1.363/2026, de 03/03/2026, a LC 09/2023 hoje se chama **LC nº 10/2023**. Na aula, convém citar os dois números.
- **LC nº 18/2026, de 28/08/2026** (AMP D253C810): corrigiu o art. 181. A redação original revogava "Lei nº 847/2011" por erro material. Agora o artigo diz "Revoga-se a Lei nº 857/2011". O conteúdo técnico do código não mudou.

O que falta:
- **Os anexos I a VI não saíram no Diário.** São eles: vagas de estacionamento, compartimentos residenciais, áreas comuns multifamiliares, comércio e serviço, modelo de calçada e definições. As áreas mínimas dos compartimentos ficam nesses anexos (art. 62 e art. 104), e é aí que caem as questões de "medida mínima". **É preciso pedir os anexos à Prefeitura.**
- **O portal da Prefeitura ainda lista só a Lei 857/2011 como "Código de Obras".** Esse portal não tem a categoria "Lei Complementar". Também não use o "Código de Obras de Palmital-PR" do LeisMunicipais e dos espelhos dele, como leggicomunali.it. Naquela página está o texto do **Zoneamento** (30 artigos), por causa da confusão de numeração. O próprio site admite que "o ato não possui o art. 181".

Texto salvo em `dados/legislacao/palmital-pr/lei-complementar-09-2023-codigo-de-obras.txt` e `lei-complementar-18-2026-altera-art181-codigo-de-obras.txt`. O código antigo, revogado, ficou em `lei-857-2011-codigo-de-obras-REVOGADA.pdf`, só para histórico.

---

## 2. Pacote do Plano Diretor revisado (LCs de 18/10/2023, AMP ed. 2882, de 20/10/2023)

| Lei (nº original → nº após a Lei 1.363/2026) | Assunto | Revogou | Alterações posteriores | Situação | Arquivo |
|---|---|---|---|---|---|
| LC 04/2023 → LC 05/2023 | Revisão do Plano Diretor (77 artigos) | Lei 852/2011 | nenhuma encontrada | encontrada/atualizada | `lei-complementar-04-2023-plano-diretor.txt` (AMP D4E6E911) |
| LC 05/2023 → LC 06/2023 | Perímetro urbano | — | **revogada pela LC 02/2025 → LC 14/2025** (AMP C886B9EE, texto não baixado) | encontrada/substituída | — |
| LC 06/2023 → LC 07/2023 | Parcelamento e remembramento do solo urbano (47 artigos) | Lei 856/2011 | nenhuma encontrada | encontrada/atualizada | `lei-complementar-06-2023-parcelamento-do-solo.txt` (AMP 4B8B6390) |
| LC 07/2023 → LC 08/2023 | Sistema Viário Básico (26 artigos) | — | LC 01/2025 → LC 13/2025 (acrescenta o § 4º ao art. 20); Decreto 44/2026 (suplementa o Anexo F) | encontrada/possivelmente desatualizada (falta o texto das alterações) | `lei-complementar-07-2023-sistema-viario.txt` (AMP A4F75921) |
| LC 08/2023 → LC 09/2023 | **Zoneamento de Uso e Ocupação do Solo Urbano da Sede** (30 artigos: zonas ZIT, ZRC, ZCS, ZI, ZR, ZEU, APP e AVP, taxa de ocupação, coeficiente, recuos) | nada expresso (a Lei 860/2011 fica revogada tacitamente) | nenhuma encontrada | encontrada/atualizada, **sem os anexos A e B** (parâmetros e mapa) | `lei-complementar-08-2023-zoneamento-uso-ocupacao.txt` (AMP 9899989B) |
| **LC 09/2023 → LC 10/2023** | **Código de Obras** (181 artigos) | Lei 857/2011 (após a LC 18/2026) | LC 18/2026 (art. 181) | **encontrada/atualizada, sem os anexos I a VI** | `lei-complementar-09-2023-codigo-de-obras.txt` (AMP D95B3B50) |
| LC 10/2023 → LC 11/2023 | Macrozoneamento | Lei 853/2011 (tacitamente) | nenhuma encontrada | encontrada/atualizada | `lei-complementar-10-2023-macrozoneamento.txt` (AMP C74DD72F) |
| Lei 1.360/2025 e Lei 1.363/2026 | Renumeração das leis complementares | — | — | encontradas | `lei-1360-2025-…txt`, `lei-1363-2026-…pdf` |

O art. 4º da LC 04/2023 inclui o **Código de Posturas** entre as leis do Plano Diretor. Mesmo assim, **não achei Código de Posturas novo**. O vigente continua sendo a Lei 858/2011 (seção 3).

---

## 3. Demais leis municipais

| Lei | Data | Última alteração encontrada | URL oficial | Texto | Situação | Cargos que cobram |
|---|---|---|---|---|---|---|
| **Lei Orgânica do Município** | 05/04/1990 | **Emenda 015/2026** (12/08/2026, § 1º do art. 35). Antes dela: Emendas 09/2023 (art. 170-A), 10/2023, 11/2023, **12/2023** (reforma ampla, cerca de 84 mil caracteres, publicada em 07/02/2024), 13/2024 e 14/2025 | Texto-base: portal, "Estatuto dos Servidores e Lei Orgânica" (`uploads/611ea442a5b6200e80f5ee2050ff56de.pdf`). Emendas: AMP | PDF digitalizado de 61 páginas, publicado em 2018. **Não incorpora as emendas 07 a 15.** As emendas 09 a 15 foram salvas em .txt e as 07 e 08 em PDF | encontrada/**desatualizada**: falta uma versão consolidada oficial. A Emenda 12/2023 reescreve boa parte | Fiscal de Obras (citada no edital) e base para Técnicos de Controle |
| **Código de Posturas** (Lei 858/2011) | 2011 | nenhuma encontrada no portal nem no AMP | `uploads/1ef4e2348823e5a2036563f4372bd505.pdf` | PDF digitalizado de 23 páginas | encontrada, com status de vigência a confirmar | **Fiscal de Obras** ("Código de Obras e Posturas") e **Fiscal de Tributos** |
| **Código Tributário Municipal** (Lei 594/2005, original nº 046/2005) | 08/12/2005 | Leis 933/2013, 1.072/2017, 1.115/2018 (taxa de lixo) e **1.228/2022** (art. 46). O **Decreto 67/2025** (art. 212 do CTN) diz que a versão consolidada oficial é a do LeisMunicipais | portal `uploads/e0a866b08deb58f30054845226002a4c.pdf`; consolidação em leismunicipais.com.br/a1/codigo-tributario-palmital-pr | O PDF do portal tem só 1,7 MB e parece incompleto. **O LeisMunicipais bloqueia acesso automatizado** (desafio Cloudflare), então não foi baixado | encontrada/possivelmente desatualizada no portal | **Fiscal de Tributos** |
| **Estatuto dos Servidores** (Lei 172/1991, antiga Lei 14/91) | 29/07/1991 | Leis 1.083/2017 e 1.119/2019 (licença-paternidade). Segundo o LeisMunicipais, há alteração em 03/03/2026, não identificada no portal | portal `uploads/2ef4e3e759c0da09b139fecee0c4d76b.pdf` | PDF digitalizado de 28 páginas, mais as alterações | encontrada/possivelmente desatualizada | Auxiliar Administrativo e Técnico de Controle de Finanças ("Servidores públicos"), Técnicos de Controle (RH) |
| **Plano de Cargos e Salários** (Lei 691/2008, original nº 014/2008) | 25/04/2008 | Leis 768/2009, 774/2009, 793/2010, 830/2011, 850/2011, 975/2014, 1.221/2022, 1.261/2023 e **1.387/2026** (requisitos do ACS, citada no edital) | portal e AMP 3E1A5F1B | PDF digitalizado de 61 páginas; 1.387/2026 em .txt | encontrada/possivelmente desatualizada (sem versão consolidada) | ACS (Lei 1.387/2026) e atribuições de todos os cargos |
| **Plano de Carreira do Magistério** (Lei 1.176/2021) | 2021 | nenhuma alteração achada; a Portaria 373/2023 criou comissão de reformulação | portal `uploads/f482570fe8456920e8671cbce598bc26.pdf` | PDF | encontrada | Professor (o art. 14 aparece no edital) |
| **Código Sanitário Municipal** (Lei 926/2013) e Vigilância Sanitária (Lei 922/2013) | 2013 | nenhuma encontrada | portal | PDFs digitalizados | encontradas | Agente Sanitário (de apoio; o edital cobra o **estadual**) |
| SIM: inspeção de produtos de origem animal (Lei 1.255/2023) | 2023 | — | portal | PDF | encontrada | Médico Veterinário ("Processo Administrativo Sanitário") |
| Conselho e Fundo Municipal de Meio Ambiente e Saneamento (Lei 1.291/2024) | 2024 | — | portal | PDF | encontrada | Técnico Ambiental ("política ambiental municipal") |
| BIM nas obras públicas (Decreto 092/2025) | 2025 | — | portal (texto não baixado) | PDF | encontrada | Arquiteto Urbanista (o edital cobra BIM) |
| PPA, LDO e LOA (LDO 2027 = Lei 1.378/2026; LOA 2026 = Lei 1.355/2025) | — | — | portal e AMP 5C1392F9 | — | encontradas, não baixadas | Técnicos de Controle (exemplo local) |

---

## 4. Legislação estadual (PR) e federal citada no Anexo II, por cargo

As leis federais têm texto oficial e gratuito em planalto.gov.br, e as estaduais em legislacao.pr.gov.br. Não baixei nenhuma delas porque são estáveis e fáceis de achar. A coluna "Observação" indica o que verificar.

| Norma | Cargos | Observação |
|---|---|---|
| **Código Sanitário do Estado do PR** (Lei estadual 13.331/2001 e Decreto 5.711/2002) | Agente Sanitário; também citado nos arts. 139 e 141 do Código de Obras | número de memória, **não conferido nesta pesquisa**; conferir no site da Sesa-PR |
| Lei 8.080/90, Lei 8.142/90, CF arts. 196 e 198, PNAB 2017 (Portaria 2.436/2017), NOB-SUS 96, NOAS 2002 | Farmacêutico, Médicos, Técnico em Radiologia, ACS, Atendente de Farmácia, Enfermagem | — |
| Portaria SVS/MS 344/1998 | ACS e Atendente de Farmácia (o conteúdo do ACS no edital é cópia do de farmácia) | — |
| Lei 11.350/2006 e Lei municipal 1.387/2026 | ACS e ACE (edital, item de vagas) | — |
| CTN (Lei 5.172/66), CF (sistema tributário), LC 116/2003 (ISS), LC 123/2006, Lei 8.137/1990 | Fiscal de Tributos | — |
| Lei 14.133/2021, Lei 10.520/2002 (revogada em 30/12/2023, mas o edital ainda cobra), LC 101/2000 e Lei 4.320/64 | Fiscal de Obras, Técnico de Controle de Licitação e demais Técnicos de Controle | ensinar que a 10.520 está revogada |
| NR 1, NR 6, NR 18 e NR 35 (MTE) | Fiscal de Obras | gratuitas em gov.br/trabalho |
| Lei 9.605/98, Lei 12.651/2012 (Código Florestal), Lei 6.938/81, Lei 9.433/97, Lei 11.105/2005, Decreto 6.514/2008, Resoluções Conama 001/86 e 237/97 | Técnico Ambiental | o zoneamento municipal (LC 08/2023, art. 14) ainda cita a revogada Lei 4.771/65 |
| ECA (Lei 8.069/90), **ECA Digital (Lei 15.211/2025)**, Estatuto da Pessoa Idosa (10.741/03), Estatuto da Pessoa com Deficiência (13.146/15), Lei 8.842/94, LOAS, NOB-SUAS | Assistente Social, Psicólogo, Professor, Educador Social | — |
| LDB (9.394/96), Lei 12.796/2013, **PNE 2026-2036 (Lei 15.388, de 14/04/2026)**, BNCC, Referencial Curricular do Paraná, DCNs 2013 | Professor | o PNE novo é recente; conferir o texto |
| Lei 8.662/93 e Código de Ética CFESS | Assistente Social | — |
| Lei 8.112/90 | Fonoaudiólogo (o edital cita a lei federal) | — |
| LGPD (13.709/18) e Marco Civil (12.965/14) | Profissional em TI | — |
| CTB (Lei 9.503/97) e Resoluções Contran | Motorista e Operador de Máquinas | — |
| Manual de Normas Técnicas da Dengue (Funasa, 2001) | Agente de Combate a Endemias | material público do Ministério da Saúde |
| Decreto 1.171/94 (Código de Ética do Servidor Civil Federal) | Auxiliar Administrativo e Técnico de Controle de Finanças | o edital diz "Código de ética do Servidor Público" sem especificar |

## 5. Normas técnicas (ABNT e ISO): pagas, não baixadas

| Norma | Onde aparece | Cargos | Apoio público |
|---|---|---|---|
| **NBR 9050:2015** (acessibilidade; atualizada pela edição de 2020) | Código de Obras, arts. 4 e 63 e seguintes; edital: "acessibilidade arquitetônica" | Arquiteto e Fiscal de Obras | Lei 13.146/2015, Decreto 5.296/2004 e guias da Secretaria Nacional dos Direitos da PcD. A ABNT já liberou a NBR 9050 de graça em acordos com o MPF; conferir se a edição vigente está aberta |
| NBR 10068:1987 (folhas de desenho) e NBR 6492 (representação de projetos de arquitetura) | Código de Obras, art. 36 e seguintes; edital: "Desenho Técnico" | Fiscal de Obras e Arquiteto | apostilas de desenho técnico de universidades e institutos federais |
| NBR 5626 (água fria) e normas de esgoto, gás e para-raios (NBR 8160, NBR 15526, NBR 5419) | Código de Obras, arts. 89 a 98 | Fiscal de Obras e Arquiteto | resumos em manuais de concessionárias (Sanepar, Copel) |
| ISO 14000/14001 | edital | Técnico Ambiental | material do Inmetro |
| ISO/IEC 27001 e 27002 | edital | Profissional em TI | guias do GSI/PR e do TCU sobre segurança da informação |
| Normas do Corpo de Bombeiros-PR (CSCIP e NPTs) | Código de Obras, arts. 99 e 178 | Fiscal de Obras | **gratuitas** no site do CBMPR |

---

## 6. O que pedir à Prefeitura ou à Câmara (via e-SIC ou ofício)

1. **Anexos I a VI do Código de Obras (LC 09/2023, hoje LC 10/2023)**, com as tabelas de compartimentos, vagas e calçada e as definições. É a prioridade máxima para Fiscal de Obras e Arquiteto.
2. **Anexos A e B e mapa do Zoneamento (LC 08/2023)**, com os parâmetros de taxa de ocupação, coeficiente, recuos e altura por zona.
3. **Lei Orgânica consolidada** com as emendas 01 a 15. Só existe o texto de 1990 em imagem e as emendas avulsas. A Emenda 12/2023 é uma reforma ampla.
4. **Código de Posturas:** confirmar se a Lei 858/2011 continua em vigor, se tem alterações e se há minuta nova ligada à revisão do Plano Diretor.
5. **Código Tributário consolidado em PDF.** A Prefeitura aponta para o LeisMunicipais, que bloqueia acesso automatizado.
6. **Estatuto dos Servidores e Plano de Cargos consolidados**, com a alteração de 03/03/2026 citada pelo LeisMunicipais.
7. **Textos da LC 02/2025 (perímetro), da LC 01/2025 (sistema viário) e do Decreto 44/2026.** Estão no AMP (C886B9EE e outros), mas não foram baixados.

Canais: e-SIC da Prefeitura (portal da transparência, "Formulário de Pedido de Informações"); Câmara: camarapalmitalpr@gmail.com, (42) 3657-1426. **O robots.txt do site da Câmara (camarapalmital.pr.gov.br) proíbe acesso automatizado** (`Disallow: /`), então ele não foi rastreado. Consulta manual é permitida.

## 7. Fontes e observações de método

- **Portal da Prefeitura:** http://www.palmital.pr.gov.br/portal/portal-legislacao.php?modulo=127 (Leis), com busca por súmula. Não tem robots.txt.
- **Diário Oficial dos Municípios do Paraná (AMP):** https://www.diariomunicipal.com.br/amp/ (entidade 17809, Prefeitura de Palmital). O robots.txt permite tudo. É a fonte das LCs de 2023 em diante.
- O site do Plano Diretor (planodiretorpalmital.net) saiu do ar; o domínio não existe mais. As cópias de 2022 no Wayback Machine trazem só as audiências públicas.
- **LeisMunicipais e leis.org:** bloqueados por Cloudflare, não usados. O espelho leggicomunali.it está acessível, mas **é de terceiro, tem numeração trocada e tem direitos reservados**, por isso não foi salvo.
- **Erros dos próprios textos oficiais, úteis em aula:** o art. 181 original do Código de Obras revogava "847/2011" (corrigido pela LC 18/2026); o zoneamento cita o Código Florestal de 1965, que está revogado; o edital do Fiscal de Obras cita a Lei 10.520/02, também revogada.
