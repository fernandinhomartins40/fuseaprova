# Plano: varredura da internet guiada pelo Provas Brasil (16/12/2026)

## Quanto temos hoje
| | Provas |
|---|---|
| Provas lidas e prontas, de 2022 em diante | 4.608 |
| Provas lidas e prontas, de todos os anos | 6.457 |
| Provas de prefeituras e câmaras que o Provas Brasil lista, de 2022 em diante | 39.712 |
| Dessas, as que faltam no acervo | 36.536, em 2.069 concursos |

As provas prontas de 2022 em diante, por banca: Cebraspe 1.886, FEPESE 1.476, AMEOSC 399, IGEDUC 245, FURB 203, NC-UFPR 116, Access 96, Univida 59, Univali 23, Selecon 22, Gama 21 e EDUCA-PB 20.

A lista dos 2.069 concursos que faltam está em `catalogo/lacunas-provasbrasil.csv`, no repositório do acervo.

## Como funciona
1. O Provas Brasil serve de **mapa**: mostra quais provas existem (cidade, ano, banca e cargos). Ele não entrega os arquivos.
2. Para cada concurso que falta, um agente procura o caderno e o gabarito em qualquer fonte aberta:
   - site da prefeitura ou da câmara, diário oficial e portal da transparência;
   - site da banca, inclusive as versões antigas guardadas no web.archive.org;
   - blogs, sites de concurso regionais e jornais;
   - Drive, Scribd e GitHub públicos.
3. O agente anota cada link conferido em uma planilha de achados. Quando um site tem muitas provas, ele marca esse site como "fonte boa".
4. Eu confiro os achados e baixo as provas para o acervo. Cada "fonte boa" vira um coletor automático no GitHub.
5. O PCI fica como rota manual: o dono baixa pela lista `docs/PCI-BAIXAR-PRIMEIRO.md`.

## Ficam de fora
- QConcursos, TEC, Gran e Estratégia (regra do coletor).
- Qualquer site com captcha, login ou cadastro.
- Fontes estrangeiras.

## Ordem das rodadas
No máximo 2 agentes ao mesmo tempo.

| Rodada | Bancas | Concursos | Situação |
|---|---|---|---|
| 1 | FURB e FEPESE | 42 | feito: FEPESE abre as provas (coletor ampliado para 200 por rodada); FURB só deixa gabarito, cadernos pelo PCI |
| 1 | AMEOSC | 82 | feito: 81 achados no site oficial; lista para baixar no navegador em docs/AMEOSC-BAIXAR.md |
| 2 | Objetiva | 122 | feito: o site só publica gabaritos (cadernos ficam na área do candidato, com login). Cadernos só pelo PCI |
| 2 | Selecon | 37 | feito: o site selecon.org.br tem cerca de 900 cadernos de 2021 a 2025, com gabarito oficial. Coletor novo no ar; a tarefa do PC baixa sozinha |
| 3 | Access, Univida, Gama, Univali e FAFIPA | 67 | em andamento |
| 4 | Demais bancas (Fundatec, Avança SP, Consulplan, Cotec etc.) | cerca de 1.700 | parcial: IBADE tem cadernos abertos (vira coletor); Avança SP só em 2026; FGV e IDCAP só gabarito; Fundatec e Vunesp bloqueiam robô; 14 bancas sem conclusão |
