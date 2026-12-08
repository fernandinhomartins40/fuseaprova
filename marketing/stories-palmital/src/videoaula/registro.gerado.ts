import { criarVideoaula, Roteiro } from './modelo';

import r0 from '../../roteiros/adjunto-adverbial.json';
import n0 from './narracao/adjunto-adverbial.json';
import r1 from '../../roteiros/adverbios-circunstancias.json';
import n1 from './narracao/adverbios-circunstancias.json';
import r2 from '../../roteiros/areas-figuras-planas.json';
import n2 from './narracao/areas-figuras-planas.json';
import r3 from '../../roteiros/arquivo-tres-idades.json';
import n3 from './narracao/arquivo-tres-idades.json';
import r4 from '../../roteiros/aumentos-sucessivos.json';
import n4 from './narracao/aumentos-sucessivos.json';
import r5 from '../../roteiros/classes-de-palavras.json';
import n5 from './narracao/classes-de-palavras.json';
import r6 from '../../roteiros/colonizacao-sudoeste-oeste.json';
import n6 from './narracao/colonizacao-sudoeste-oeste.json';
import r7 from '../../roteiros/concordancia.json';
import n7 from './narracao/concordancia.json';
import r8 from '../../roteiros/conectivos-relacoes-de-sentido.json';
import n8 from './narracao/conectivos-relacoes-de-sentido.json';
import r9 from '../../roteiros/contagem-principio-multiplicativo.json';
import n9 from './narracao/contagem-principio-multiplicativo.json';
import r10 from '../../roteiros/conversao-de-unidades.json';
import n10 from './narracao/conversao-de-unidades.json';
import r11 from '../../roteiros/crase.json';
import n11 from './narracao/crase.json';
import r12 from '../../roteiros/ctb-natureza-infracoes.json';
import n12 from './narracao/ctb-natureza-infracoes.json';
import r13 from '../../roteiros/custo-fixo-variavel-lucro.json';
import n13 from './narracao/custo-fixo-variavel-lucro.json';
import r14 from '../../roteiros/datas-idades-calendario.json';
import n14 from './narracao/datas-idades-calendario.json';
import r15 from '../../roteiros/digrafo-encontro-consonantal.json';
import n15 from './narracao/digrafo-encontro-consonantal.json';
import r16 from '../../roteiros/divisao-silabica.json';
import n16 from './narracao/divisao-silabica.json';
import r17 from '../../roteiros/eca-artigos-iniciais.json';
import n17 from './narracao/eca-artigos-iniciais.json';
import r18 from '../../roteiros/eca-direitos-fundamentais.json';
import n18 from './narracao/eca-direitos-fundamentais.json';
import r19 from '../../roteiros/epi-epc.json';
import n19 from './narracao/epi-epc.json';
import r20 from '../../roteiros/equacao-segundo-grau.json';
import n20 from './narracao/equacao-segundo-grau.json';
import r21 from '../../roteiros/formacao-de-palavras.json';
import n21 from './narracao/formacao-de-palavras.json';
import r22 from '../../roteiros/fracoes-de-uma-quantidade.json';
import n22 from './narracao/fracoes-de-uma-quantidade.json';
import r23 from '../../roteiros/funcao-primeiro-grau.json';
import n23 from './narracao/funcao-primeiro-grau.json';
import r24 from '../../roteiros/gestao-escolar-democratica.json';
import n24 from './narracao/gestao-escolar-democratica.json';
import r25 from '../../roteiros/hiato-ditongo-tritongo.json';
import n25 from './narracao/hiato-ditongo-tritongo.json';
import r26 from '../../roteiros/horas-e-minutos.json';
import n26 from './narracao/horas-e-minutos.json';
import r27 from '../../roteiros/interpretacao-o-que-o-texto-nao-diz.json';
import n27 from './narracao/interpretacao-o-que-o-texto-nao-diz.json';
import r28 from '../../roteiros/lancamento-decadencia.json';
import n28 from './narracao/lancamento-decadencia.json';
import r29 from '../../roteiros/lei-8080-8142.json';
import n29 from './narracao/lei-8080-8142.json';
import r30 from '../../roteiros/letras-e-sons.json';
import n30 from './narracao/letras-e-sons.json';
import r31 from '../../roteiros/lrf-limite-pessoal.json';
import n31 from './narracao/lrf-limite-pessoal.json';
import r32 from '../../roteiros/media-simples-ponderada.json';
import n32 from './narracao/media-simples-ponderada.json';
import r33 from '../../roteiros/mediana-moda.json';
import n33 from './narracao/mediana-moda.json';
import r34 from '../../roteiros/multiplicar-dividir-arredondar.json';
import n34 from './narracao/multiplicar-dividir-arredondar.json';
import r35 from '../../roteiros/municipio-distrito-emancipacao.json';
import n35 from './narracao/municipio-distrito-emancipacao.json';
import r36 from '../../roteiros/numeros-decimais.json';
import n36 from './narracao/numeros-decimais.json';
import r37 from '../../roteiros/oracoes-substantivas.json';
import n37 from './narracao/oracoes-substantivas.json';
import r38 from '../../roteiros/oxitonas-monossilabos.json';
import n38 from './narracao/oxitonas-monossilabos.json';
import r39 from '../../roteiros/parana-fronteiras.json';
import n39 from './narracao/parana-fronteiras.json';
import r40 from '../../roteiros/parana-relevo-regioes.json';
import n40 from './narracao/parana-relevo-regioes.json';
import r41 from '../../roteiros/parana-rios.json';
import n41 from './narracao/parana-rios.json';
import r42 from '../../roteiros/paroxitonas.json';
import n42 from './narracao/paroxitonas.json';
import r43 from '../../roteiros/pnab-principios-diretrizes.json';
import n43 from './narracao/pnab-principios-diretrizes.json';
import r44 from '../../roteiros/porcentagem-parte-total.json';
import n44 from './narracao/porcentagem-parte-total.json';
import r45 from '../../roteiros/preco-troco-lucro.json';
import n45 from './narracao/preco-troco-lucro.json';
import r46 from '../../roteiros/preposicoes.json';
import n46 from './narracao/preposicoes.json';
import r47 from '../../roteiros/progressao-aritmetica-geometrica.json';
import n47 from './narracao/progressao-aritmetica-geometrica.json';
import r48 from '../../roteiros/pronomes-de-tratamento.json';
import n48 from './narracao/pronomes-de-tratamento.json';
import r49 from '../../roteiros/raciocinio-logico.json';
import n49 from './narracao/raciocinio-logico.json';
import r50 from '../../roteiros/razao-divisao-proporcional.json';
import n50 from './narracao/razao-divisao-proporcional.json';
import r51 from '../../roteiros/receita-orcamentaria-divida-ativa.json';
import n51 from './narracao/receita-orcamentaria-divida-ativa.json';
import r52 from '../../roteiros/referencia-pronominal.json';
import n52 from './narracao/referencia-pronominal.json';
import r53 from '../../roteiros/regra-de-tres.json';
import n53 from './narracao/regra-de-tres.json';
import r54 from '../../roteiros/restos-a-pagar.json';
import n54 from './narracao/restos-a-pagar.json';
import r55 from '../../roteiros/s-final-plural.json';
import n55 from './narracao/s-final-plural.json';
import r56 from '../../roteiros/saude-da-familia-matricial.json';
import n56 from './narracao/saude-da-familia-matricial.json';
import r57 from '../../roteiros/sequencias-repetitivas.json';
import n57 from './narracao/sequencias-repetitivas.json';
import r58 from '../../roteiros/sinonimos-antonimos-contexto.json';
import n58 from './narracao/sinonimos-antonimos-contexto.json';
import r59 from '../../roteiros/sistemas-de-equacoes.json';
import n59 from './narracao/sistemas-de-equacoes.json';
import r60 from '../../roteiros/sus-principios.json';
import n60 from './narracao/sus-principios.json';
import r61 from '../../roteiros/tabela-de-frequencia.json';
import n61 from './narracao/tabela-de-frequencia.json';
import r62 from '../../roteiros/tema-central-do-texto.json';
import n62 from './narracao/tema-central-do-texto.json';
import r63 from '../../roteiros/tempos-e-modos-verbais.json';
import n63 from './narracao/tempos-e-modos-verbais.json';
import r64 from '../../roteiros/termos-da-oracao.json';
import n64 from './narracao/termos-da-oracao.json';
import r65 from '../../roteiros/tipos-e-generos-textuais.json';
import n65 from './narracao/tipos-e-generos-textuais.json';
import r66 from '../../roteiros/virgula.json';
import n66 from './narracao/virgula.json';
import r67 from '../../roteiros/volume-capacidade.json';
import n67 from './narracao/volume-capacidade.json';

// Gerado por scripts/lote.py.
export const videoaulas = [
  { id: 'adjunto-adverbial', ...criarVideoaula(r0 as unknown as Roteiro, n0) },
  { id: 'adverbios-circunstancias', ...criarVideoaula(r1 as unknown as Roteiro, n1) },
  { id: 'areas-figuras-planas', ...criarVideoaula(r2 as unknown as Roteiro, n2) },
  { id: 'arquivo-tres-idades', ...criarVideoaula(r3 as unknown as Roteiro, n3) },
  { id: 'aumentos-sucessivos', ...criarVideoaula(r4 as unknown as Roteiro, n4) },
  { id: 'classes-de-palavras', ...criarVideoaula(r5 as unknown as Roteiro, n5) },
  { id: 'colonizacao-sudoeste-oeste', ...criarVideoaula(r6 as unknown as Roteiro, n6) },
  { id: 'concordancia', ...criarVideoaula(r7 as unknown as Roteiro, n7) },
  { id: 'conectivos-relacoes-de-sentido', ...criarVideoaula(r8 as unknown as Roteiro, n8) },
  { id: 'contagem-principio-multiplicativo', ...criarVideoaula(r9 as unknown as Roteiro, n9) },
  { id: 'conversao-de-unidades', ...criarVideoaula(r10 as unknown as Roteiro, n10) },
  { id: 'crase', ...criarVideoaula(r11 as unknown as Roteiro, n11) },
  { id: 'ctb-natureza-infracoes', ...criarVideoaula(r12 as unknown as Roteiro, n12) },
  { id: 'custo-fixo-variavel-lucro', ...criarVideoaula(r13 as unknown as Roteiro, n13) },
  { id: 'datas-idades-calendario', ...criarVideoaula(r14 as unknown as Roteiro, n14) },
  { id: 'digrafo-encontro-consonantal', ...criarVideoaula(r15 as unknown as Roteiro, n15) },
  { id: 'divisao-silabica', ...criarVideoaula(r16 as unknown as Roteiro, n16) },
  { id: 'eca-artigos-iniciais', ...criarVideoaula(r17 as unknown as Roteiro, n17) },
  { id: 'eca-direitos-fundamentais', ...criarVideoaula(r18 as unknown as Roteiro, n18) },
  { id: 'epi-epc', ...criarVideoaula(r19 as unknown as Roteiro, n19) },
  { id: 'equacao-segundo-grau', ...criarVideoaula(r20 as unknown as Roteiro, n20) },
  { id: 'formacao-de-palavras', ...criarVideoaula(r21 as unknown as Roteiro, n21) },
  { id: 'fracoes-de-uma-quantidade', ...criarVideoaula(r22 as unknown as Roteiro, n22) },
  { id: 'funcao-primeiro-grau', ...criarVideoaula(r23 as unknown as Roteiro, n23) },
  { id: 'gestao-escolar-democratica', ...criarVideoaula(r24 as unknown as Roteiro, n24) },
  { id: 'hiato-ditongo-tritongo', ...criarVideoaula(r25 as unknown as Roteiro, n25) },
  { id: 'horas-e-minutos', ...criarVideoaula(r26 as unknown as Roteiro, n26) },
  { id: 'interpretacao-o-que-o-texto-nao-diz', ...criarVideoaula(r27 as unknown as Roteiro, n27) },
  { id: 'lancamento-decadencia', ...criarVideoaula(r28 as unknown as Roteiro, n28) },
  { id: 'lei-8080-8142', ...criarVideoaula(r29 as unknown as Roteiro, n29) },
  { id: 'letras-e-sons', ...criarVideoaula(r30 as unknown as Roteiro, n30) },
  { id: 'lrf-limite-pessoal', ...criarVideoaula(r31 as unknown as Roteiro, n31) },
  { id: 'media-simples-ponderada', ...criarVideoaula(r32 as unknown as Roteiro, n32) },
  { id: 'mediana-moda', ...criarVideoaula(r33 as unknown as Roteiro, n33) },
  { id: 'multiplicar-dividir-arredondar', ...criarVideoaula(r34 as unknown as Roteiro, n34) },
  { id: 'municipio-distrito-emancipacao', ...criarVideoaula(r35 as unknown as Roteiro, n35) },
  { id: 'numeros-decimais', ...criarVideoaula(r36 as unknown as Roteiro, n36) },
  { id: 'oracoes-substantivas', ...criarVideoaula(r37 as unknown as Roteiro, n37) },
  { id: 'oxitonas-monossilabos', ...criarVideoaula(r38 as unknown as Roteiro, n38) },
  { id: 'parana-fronteiras', ...criarVideoaula(r39 as unknown as Roteiro, n39) },
  { id: 'parana-relevo-regioes', ...criarVideoaula(r40 as unknown as Roteiro, n40) },
  { id: 'parana-rios', ...criarVideoaula(r41 as unknown as Roteiro, n41) },
  { id: 'paroxitonas', ...criarVideoaula(r42 as unknown as Roteiro, n42) },
  { id: 'pnab-principios-diretrizes', ...criarVideoaula(r43 as unknown as Roteiro, n43) },
  { id: 'porcentagem-parte-total', ...criarVideoaula(r44 as unknown as Roteiro, n44) },
  { id: 'preco-troco-lucro', ...criarVideoaula(r45 as unknown as Roteiro, n45) },
  { id: 'preposicoes', ...criarVideoaula(r46 as unknown as Roteiro, n46) },
  { id: 'progressao-aritmetica-geometrica', ...criarVideoaula(r47 as unknown as Roteiro, n47) },
  { id: 'pronomes-de-tratamento', ...criarVideoaula(r48 as unknown as Roteiro, n48) },
  { id: 'raciocinio-logico', ...criarVideoaula(r49 as unknown as Roteiro, n49) },
  { id: 'razao-divisao-proporcional', ...criarVideoaula(r50 as unknown as Roteiro, n50) },
  { id: 'receita-orcamentaria-divida-ativa', ...criarVideoaula(r51 as unknown as Roteiro, n51) },
  { id: 'referencia-pronominal', ...criarVideoaula(r52 as unknown as Roteiro, n52) },
  { id: 'regra-de-tres', ...criarVideoaula(r53 as unknown as Roteiro, n53) },
  { id: 'restos-a-pagar', ...criarVideoaula(r54 as unknown as Roteiro, n54) },
  { id: 's-final-plural', ...criarVideoaula(r55 as unknown as Roteiro, n55) },
  { id: 'saude-da-familia-matricial', ...criarVideoaula(r56 as unknown as Roteiro, n56) },
  { id: 'sequencias-repetitivas', ...criarVideoaula(r57 as unknown as Roteiro, n57) },
  { id: 'sinonimos-antonimos-contexto', ...criarVideoaula(r58 as unknown as Roteiro, n58) },
  { id: 'sistemas-de-equacoes', ...criarVideoaula(r59 as unknown as Roteiro, n59) },
  { id: 'sus-principios', ...criarVideoaula(r60 as unknown as Roteiro, n60) },
  { id: 'tabela-de-frequencia', ...criarVideoaula(r61 as unknown as Roteiro, n61) },
  { id: 'tema-central-do-texto', ...criarVideoaula(r62 as unknown as Roteiro, n62) },
  { id: 'tempos-e-modos-verbais', ...criarVideoaula(r63 as unknown as Roteiro, n63) },
  { id: 'termos-da-oracao', ...criarVideoaula(r64 as unknown as Roteiro, n64) },
  { id: 'tipos-e-generos-textuais', ...criarVideoaula(r65 as unknown as Roteiro, n65) },
  { id: 'virgula', ...criarVideoaula(r66 as unknown as Roteiro, n66) },
  { id: 'volume-capacidade', ...criarVideoaula(r67 as unknown as Roteiro, n67) },
];
