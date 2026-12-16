# Rodada de concursos novos (pesquisa de 16/12/2026)

O dono pediu para abrir estes concursos de uma vez no Fuse Aprova e na Apostila Certa, e para começar a divulgar ainda nesta semana. Os editais ficam nas pastas ao lado. A ordem da tabela é a data da prova.

| Concurso | Banca | Inscrições | Prova | Situação |
|---|---|---|---|---|
| Orós-CE, Pref. 001/2026 | UPA (Univ. Patativa do Assaré) | encerradas em 06/12 | 27/12/2026 (nível médio, Aditivo III) | **não dá tempo**: inscrições fechadas e prova em 11 dias |
| Paraíso-SP, Pref. 001/2026 (54 cargos) | GL Consultoria | 15 a 29/12 | 17/01/2027 | aberto; 4 alternativas; fundamental: LP 10, Mat/RL 10, CG/Atualidades 10 |
| Pinhão-PR, Câmara 01/2026 (8 cargos) | Instituto OMNI | 27/11 a 28/12 | 17/01/2027 | aberto; 40 questões com 4 alternativas |
| Porto Belo-SC, PS 002/2026 (Educação) | FURB | 05/12 a 04/01 | 17/01/2027 | **processo seletivo**, só cadastro de reserva. O concurso de verdade (7 editais, 90 vagas, 118 cargos; FURB contratada em 30/11) tem edital previsto para o início de 2027 |
| Pinhais-PR, editais 002, 003 e 004/2026 (47 vagas) | FAFIPA | 07/12 a 07/01 | 24/01/2027 | aberto; 60 questões: LP 10, RL 10, Informática 5, CG 5, Específicos 30 (Procurador: 40 específicas) |
| Lucas do Rio Verde-MT, Pref. 001/2026 (19 cargos, só CR) | Selecon | 16/12 a 20/01 | 14/02/2027 | aberto hoje |
| IMA-SC 001/2026 (18 vagas, R$ 7.810 a 12.300) | FURB | prorrogadas até 21/12 | 14/02/2027 | aberto |
| Itapema-SC, Pref. 011/2026 (77 vagas) | FURB | 15/12 a 21/01 | 21/02/2027 | aberto; ver `itapema-2026/LEIA-ME.md` |
| Balneário Camboriú-SC, Guarda Municipal 001/2026 (90 vagas) | FURB | 05/01 a 03/02 | 28/02/2027 | edital publicado; 50 questões: LP 10, CG 5, Legislação 10, Específicos 25 |
| São José dos Pinhais-PR, Pref. 545/2026 (83 vagas) | Instituto AOCP | 14/12 a 11/02 | 04/04/2027 | aberto; 50 questões (Advogado: 80) |
| PM-PR, Soldado (1.000 vagas) | FGV | edital previsto para jan/2027 | 1º semestre de 2027 | banca definida em 27/11 |
| Bombinhas-SC, Pref. | FURB | sem edital | — | FURB contratada em 26/11; edital sem data |
| Curitiba-PR, Pref. editais 4, 5 e 6/2026 (348 vagas) | FAFIPA | encerradas em 05/11 | **já aplicada** em 06 e 13/12 | não há concurso novo da prefeitura com banca definida. O contrato com a FAFIPA vale 24 meses (até jul/2028) |

## Onde buscar provas anteriores de cada banca (acervo `fuseaprova-acervo`)

| Banca | Concursos | Situação no coletor |
|---|---|---|
| Selecon | Lucas do Rio Verde | **já coletada**: 125 certames, 345 cadernos (roda pelo PC do dono) |
| FGV | PM-PR | **já coletada** (`bancas/fgv.py`) |
| Instituto AOCP | São José dos Pinhais | site da banca sem caderno, mas há **453 certames da AOCP no JC Concursos**, já catalogados |
| FURB | Itapema, IMA, Balneário Camboriú, Porto Belo, Bombinhas | **falta ligar**. O site (`concursos.furb.br`) lista 452 certames no sitemap e o robots libera as páginas. Os cadernos vêm num `.zip` com 1 PDF por cargo. Os anexos até meados de 2026 estão em `anexos.cdn.selecao.net.br`, cujo robots.txt é `Disallow: /`, e **não entram**. Os novos estão em `anexos-r2.selecao.net.br` (sem robots.txt): são 16 certames de 2026 com zip, entre eles o **PS 010/2026 da Prefeitura de Itapema**. Mais 23 certames da FURB vêm por Estude Grátis e JC |
| FAFIPA | Pinhais (e o próximo de Curitiba) | o `bancas.json` tem o site errado (`fafipa.org`). O site certo é `fundacaofafipa.org.br` (732 certames no sitemap, robots libera), mas **o caderno só fica na Área do Candidato, com login e por cerca de 9 dias**. O coletor não entra com login. Sem fonte pública de caderno |
| GL Consultoria | Paraíso-SP | reprovada em 13/12: publica só gabarito |
| Instituto OMNI | Câmara de Pinhão | não está no coletor; a sondar |
| UPA | Orós | não vale a pena (prova em 27/12) |

O PCI Concursos não serve: o robots.txt proíbe `/*.pdf` e o download tem captcha.

## Plano de conteúdo
1. **Base comum (já existe):** Português, Raciocínio Lógico, Informática e Atualidades do acervo atual servem a todos os concursos. Cada trilha é alinhada ao quadro de provas do edital (D54), como em Palmital.
2. **Banca igual:** coletar FURB (zip no servidor liberado) e publicar Selecon, FGV e AOCP (JC) que já estão na fila. Isso cobre Itapema, IMA, Balneário, Lucas, SJP e PM-PR.
3. **Banca sem fonte (FAFIPA, GL, OMNI):** cada concurso usa só questões da própria banca (regra do dono, 16/12/2026). Sem provas da banca, a saída é buscar mais provas dela (PCI, prefeituras), nunca usar outra banca. As autorais (lei local) continuam valendo.
4. **Conteúdo local (autoral):** Lei Orgânica e história de cada município (Itapema: Lei 517/1990; Pinhais; Paraíso; Lucas; SJP; Balneário). Também a legislação da Guarda Municipal (Lei 13.022/2014), que é o específico de Balneário.
5. Cada concurso segue o roteiro de `docs/NOVO-CONCURSO.md`.
