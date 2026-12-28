# Franca-SP: Concursos Públicos nº 10, 11, 12 e 13/2026

Conferido em 28/12/2026 nas fontes oficiais abaixo (município e UF conferidos no cabeçalho). Os dados do app estão em `edital.json`, montado por script a partir do texto dos PDFs; o pacote é gerado com `python -I -X utf8 dados/editais/gerar_pacote.py franca-sp-2026`.

- **Banca:** IBAM
- **Prova objetiva:** 28/02/2027
- **Inscrições:** 18/12/2026 a 18/01/2027
- **Cargos:** 51; **vagas imediatas:** 0 + cadastro de reserva
- **Regime:** CLT (Lei Complementar Municipal nº 01/1995).
- **Validade:** 1 ano a partir da homologação, prorrogável por igual período.
- **Nota mínima:** 50% do total de pontos da prova objetiva. Nos editais 11 e 12, também é preciso ficar entre os primeiros colocados para ir à fase seguinte.

## Links oficiais
- Inscrições no IBAM-SP: https://www.ibamsp-concursos.org.br
- CP 10/2026: https://www3.franca.sp.gov.br/noticia/40572/cp-10-2026.html
- CP 11/2026: https://www3.franca.sp.gov.br/noticia/40575/cp-11-2026.html
- CP 12/2026: https://www3.franca.sp.gov.br/noticia/40576/cp-12-2026.html
- CP 13/2026: https://www3.franca.sp.gov.br/noticia/40577/cp-13-2026-mdicos.html
- Edital CP 10/2026: https://www3.franca.sp.gov.br/pdf/20261218090435_6b2521537ebd8_01_-_Edital_de_Abertura_CP_010.2026.pdf
- Edital CP 11/2026: https://www3.franca.sp.gov.br/pdf/20261218091251_6b252343b06ef_01_-_Edital_de_Abertura_CP_11.2026_-_Educacao.pdf
- Edital CP 12/2026: https://www3.franca.sp.gov.br/pdf/20261218091505_6b2523c9b4e14_01_-_Edital_de_Abertura_CP_12.2026_-_Duas_fases_-_diversos.pdf
- Edital CP 13/2026: https://www3.franca.sp.gov.br/pdf/20261218091651_6b25243369ebe_01_-_Edital_de_Abertura_CP_13.2026_-_Medicos.pdf

## Retificações
- Nenhuma até a data da conferência.

## Arquivos lidos
- Editais de abertura dos Concursos Públicos nº 10, 11, 12 e 13/2026, baixados do site da Prefeitura (o site do IBAM-SP proíbe robôs e não foi usado). Os PDFs não foram guardados no repositório; estão nos links oficiais.

## Brasão
- `dados/brasoes/franca-sp.png`: Wikimedia Commons, "Brasão de Franca.gif" (Thiagoleal1993), fundo retirado e ampliado. CC BY-SA 4.0.

## Observações
Quatro editais com a mesma banca, as mesmas inscrições e a mesma data de prova formam um concurso só, todo de cadastro de reserva. O CP 14/2026 (substitutos) também aparece no site da Prefeitura, mas sem edital publicado em 28/12/2026, e ficou fora.

Pontos do próprio edital: no CP 12, o quadro de Eletricista e Motorista I soma 35 questões (10, 10 e 15), que dão os 100 pontos, mas a linha do total diz 30; valem os itens. No CP 11, os dez empregos de Professor PEB II têm o mesmo programa específico, e os “Conhecimentos Pedagógicos”, comuns a todos, não têm linha própria no quadro de questões; por isso entraram junto dos específicos. No CP 13, os cinco empregos médicos têm o mesmo programa. O código 373 vale para todos os PEB II, então o `codigo` do app é a ordem na lista e o código do edital está nos requisitos.
