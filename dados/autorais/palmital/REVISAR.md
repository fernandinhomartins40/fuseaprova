# Palmital: pontos para o dono revisar

Revisão feita em 08/12/2026. Cada questão foi conferida duas vezes contra o texto salvo em `dados/legislacao/palmital-pr/` (ou contra a fonte web citada no campo `fonte`). Todas as questões são **autorais**, nascem como `rascunho` e não citam nem imitam prova real da FAU.

## Contagem

Atualizada em 08/12/2026 pela revisão de especialista (ver `REVISAO-ESPECIALISTA-URBANISTICO.md`).

| Arquivo | Questões | Cargos | Gabaritos A/B/C/D/E |
|---|---|---|---|
| palmital-codigo-obras.json | 60 | 305, 103 | 12/12/12/12/12 |
| palmital-posturas.json | 18 | 305, 108 | 4/4/4/3/3 |
| palmital-zoneamento-parcelamento.json | 27 | 305, 103, 307 | 5/5/5/6/6 |
| palmital-plano-diretor.json | 15 | 103, 307, 305 | 3/3/3/3/3 |
| palmital-lei-organica.json | 46 | 305 | 9/9/10/9/9 |
| palmital-historia-geografia.json | 70 | todos | 14/14/15/14/13 |

## 1. Decisões que dependem do dono
1. **D27 nas videoaulas.** A regra proíbe o nome da prefeitura nas telas, mas os três roteiros de `docs/videoaulas/roteiros-07-palmital.md` tratam de um município específico. Os roteiros usam "o município" nas telas e nas falas. Falta decidir se este lote abre exceção à D27 ou se fica sem gravar.
2. **Prefixo dos enunciados.** As questões dizem "De acordo com a Lei Orgânica do Município de Palmital…", "…o Código de Posturas do Município de Palmital…". Se o app exigir enunciado sem o nome do município (D27 vale para as telas), basta trocar por "do Município".
3. **Numeração das LCs.** A Lei 1.360/2025 renumerou as leis complementares:
   - Plano Diretor 04→05;
   - Parcelamento 06→07;
   - Sistema Viário 07→08;
   - Zoneamento 08→09;
   - Código de Obras 09→10;
   - Macrozoneamento 10→11.

   As questões citam **as duas numerações** ("LC 09/2023, renumerada LC 10/2023"). A própria LC 18/2026 ainda chama o Código de Obras de "LC nº 9, de 2023". Falta decidir qual número a banca vai usar.

## 2. Erros e inconsistências nos textos das leis (nenhuma questão depende deles)

### Código de Obras (LC 09/2023)
- **Anexos não publicados:**
  - os **Anexos I a V** (art. 179) não saíram na matéria do AMP;
  - o art. 7º cita um **Anexo VI** que não está na lista do art. 179.
- **Habite-se:** a seção começa com "parágrafo único" e §§ sem número de artigo.
- **Art. 132, III:** cita "inciso I do art. 151", remissão aparentemente errada.
- **Art. 141:** "150 m² (trezentos metros quadrados)".
- **Art. 169, parágrafo único:** cita "art. 190", que não existe.
- **Rampas:**
  - o Código de Obras diz 8,33% para pedestres e 25% para veículos (art. 53);
  - o Sistema Viário diz 12% e 20% (LC 07/2023, art. 11).
  - A questão cobra só o Código de Obras, e a aula avisa da diferença.

### Zoneamento (LC 08/2023)
- **Anexos citados de forma inconsistente:**
  - os arts. 8º e 30 falam em "Anexo A – Parâmetros, Anexo B – Sede";
  - os arts. 26 e 28 falam em "Anexo G".
  - Nenhum desses anexos foi publicado.
- **§ 6º do art. 12:** diz "AEU", mas a lista chama a zona de "ZEU".
- **Art. 14:** cita a Lei 4.771/1965, revogada.
- **Vigência:** não há artigo de vigência.

### Parcelamento (LC 06/2023)
- A numeração dos incisos dos **arts. 7º e 8º** está bagunçada no texto publicado. As questões citam "art. 7º (inciso sobre declividade)" etc., sem número de inciso.
- **35% de áreas públicas:** aparece no art. 8º (loteamento) e no art. 23 (loteamento fechado).

### Plano Diretor (LC 04/2023)
- **Art. 11 inexistente:** a numeração salta do 10 para o 12.
- **Art. 41:** remete ao "art. 39", provavelmente seria o 40.
- **Art. 54:** cita a "LC 8/2009, art. 136" (Código Tributário?), referência não conferida.
- **Revisão a cada 5 anos (art. 75):** o Estatuto da Cidade pede no máximo 10. A questão pergunta o prazo **da lei municipal**.
- **Área verde por habitante:**
  - o Plano Diretor fala em 12 m² (art. 16, VII);
  - a Lei Orgânica, pela Emenda 12, fala em 15 m² (art. 117-C, V).
  - A questão cita a lei certa no enunciado.

### Sistema Viário (LC 07/2023)
- **Rodovias:** o texto diz "PR 456 e PR 158"; o Viaje Paraná diz **BR-158**. A questão 32 de história atribui "PR-456 e BR-158" ao Viaje Paraná e cobra da lei só a função das rodovias. Conferir.
- **Art. 5º, § 2º:** cita anexos A, B, M, N e O, mas o art. 24 lista A a F.
- **Art. 12:** "1,50 cm".
- **LC 13/2025:** acrescentou o § 4º ao art. 20 (segundo a Lei 1.360/2025), mas o texto **não foi localizado**.

### Perímetro urbano
- A Lei 1.360/2025 cita a LC 14/2025, que muda o perímetro urbano e "revoga a LC 05/2023". Pela lista da própria lei, a LC 05/2023 é a revisão do Plano Diretor, o que não faz sentido. Talvez se refira à numeração antiga.
- Não usei esse assunto em questões.

### Macrozoneamento (LC 10/2023)
- O texto publicado escreve "Art. 10, 20, 30…" no lugar de 1º, 2º, 3º. As questões citam pelo sentido (ex.: "art. 5º" = Zona de Ocupação Restrita).

### Código de Posturas (Lei 858/2011)
- **Fonte:** PDF digitalizado, lido por OCR sem acentos. Linhas cortadas nos arts. 4º, 9º, 53, 65, 100 e 102.
- **Capítulos repetidos:** VI e VIII são quase idênticos (arts. 98–102 = 128–132).
- **Inflamáveis e explosivos:**
  - há duas seções sobre o tema;
  - o art. 87 **veda** qualquer depósito, mas os arts. 122, 123 e 126 permitem com licença.
- **Art. 42:** mistura UFM com "500% do salário mínimo".
- **Número da lei:** o carimbo mostra "LEI Nº 043/2011" junto do 858. As questões usam 858/2011, como no nome do arquivo e no catálogo.

### Lei Orgânica
- **Texto-base:** OCR do PDF de 2018, **sem acentos**. Os números de artigo foram corrigidos à mão nos trechos usados.
- **Emendas 01 a 05** (1998–2017): **não localizadas**. Só se sabe o que a Emenda 08/2022 diz delas (a 05/2017 trata do orçamento impositivo).
- **Emenda 11:** o arquivo se chama `emenda-lei-organica-11-2023.txt`, mas a emenda é de **05/02/2024**, publicada em 07/02/2024. As questões dizem "Emenda nº 011 (05/02/2024)".
- **Emenda 12/2023:** foi publicada com trechos **riscados misturados** ao texto novo, e não dá para saber qual redação vale. Nenhuma questão usa estes pontos:
  - art. 20, III (faltas que levam à perda do mandato);
  - art. 28, § 6º (subsídio do presidente);
  - art. 45, II (licença de 6 meses ou de 20 dias);
  - a correção pelo IPCA/FIPE.
- **Emenda 13/2024:** parece revogar as emendas impositivas de 1,2% da RCL. Não virou questão.
- **Art. 18, § 1º do texto de 1990:** diz que vereador não pode ser preso salvo em flagrante. Essa imunidade formal não existe para vereador na CF/88. A questão cobra só a inviolabilidade do caput.
- **Arquivo consolidado** (`lei-organica-consolidada-NAO-OFICIAL.md`):
  - as emendas **não foram fundidas** ao texto, cada artigo alterado ganhou uma nota;
  - os arts. 72, 82 e 135 não foram localizados no OCR para receber a nota.

## 3. História e geografia: dados para conferir
- **Aniversário:** o diagnóstico PAPI (Prefeitura, 2026) fala em **21 de janeiro**. A lei de criação é de 25/01/1961 e a instalação foi em 15/11/1961. Nenhuma questão cobra o aniversário. **Resolvido na revisão especialista:** o calendário de feriados do TJPR (Decreto Judiciário 645/2024) lista 21 de janeiro como aniversário do município; virou questão (ver `REVISAO-ESPECIALISTA-ORGANICA-GERAIS.md`).
- **Diagnóstico PAPI:** tem incoerências internas de números, por isso só os dados de agricultura (soja, leite, estabelecimentos), coordenadas e população 60+ foram usados.
- **Dados que mudam com o tempo:**
  - prefeito (Roberto Carlos Rossi em 2025 e 2026);
  - estimativa de população (12.879 em 2025);
  - PIB per capita 2023;
  - presidência da Câmara.
  - Antes de publicar as questões, verificar se não houve atualização.
- **Área:** o IBGE dá 817,647 km² (2022) e 821,733 km² (2025). As questões 41 e 42 usam "cerca de 818 km²" e "mais próxima de 820 km²".
- **IPARDES:** o *Caderno Estatístico Municipal* não abriu (404 ou tempo esgotado). Clima, IDH-M e emprego formal ficaram sem fonte.
- **Símbolos:** a lei do hino e da bandeira **não foi localizada**. Existe descrição da bandeira em site não oficial (FOTW), que não foi usada.
- **Casa da Pedra:** "primeira caverna vulcânica descoberta no País" é afirmação do Viaje Paraná. A questão atribui a frase à fonte.
- **Rodovia 158:** BR-158 (Viaje Paraná) × PR 158 (LC 07/2023). Ver item 2.

## 4. Itens de revisão por questão
- **Lei Orgânica, questão do art. 7º, § 2º (administrador distrital):** o município hoje não tem distritos. A regra é só uma possibilidade.
- **Lei Orgânica, questão do art. 17, IX / art. 81 (licença por mais de 15 dias):** o texto de 1990 foi mantido, porque a Emenda 12 não alterou esse ponto.
- **Zoneamento/Parcelamento:** a distribuição de gabaritos ficou 4/4/3/5/4, porque mover mais respostas quebraria a ordem natural das alternativas numéricas.
- **História e geografia:** a distribuição de gabaritos ficou 11/12/15/12/10, pelo mesmo motivo.
