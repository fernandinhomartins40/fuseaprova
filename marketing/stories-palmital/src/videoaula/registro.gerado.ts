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
import r5 from '../../roteiros/carie-fatores.json';
import n5 from './narracao/carie-fatores.json';
import r6 from '../../roteiros/classes-de-palavras.json';
import n6 from './narracao/classes-de-palavras.json';
import r7 from '../../roteiros/codigo-de-etica-servico-social.json';
import n7 from './narracao/codigo-de-etica-servico-social.json';
import r8 from '../../roteiros/colonizacao-sudoeste-oeste.json';
import n8 from './narracao/colonizacao-sudoeste-oeste.json';
import r9 from '../../roteiros/conceitos-basicos-primeiros-socorros.json';
import n9 from './narracao/conceitos-basicos-primeiros-socorros.json';
import r10 from '../../roteiros/concordancia.json';
import n10 from './narracao/concordancia.json';
import r11 from '../../roteiros/conectivos-relacoes-de-sentido.json';
import n11 from './narracao/conectivos-relacoes-de-sentido.json';
import r12 from '../../roteiros/contagem-principio-multiplicativo.json';
import n12 from './narracao/contagem-principio-multiplicativo.json';
import r13 from '../../roteiros/conversao-de-unidades.json';
import n13 from './narracao/conversao-de-unidades.json';
import r14 from '../../roteiros/crase.json';
import n14 from './narracao/crase.json';
import r15 from '../../roteiros/ctb-definicoes-veiculos.json';
import n15 from './narracao/ctb-definicoes-veiculos.json';
import r16 from '../../roteiros/ctb-natureza-infracoes.json';
import n16 from './narracao/ctb-natureza-infracoes.json';
import r17 from '../../roteiros/ctb-partes-da-via.json';
import n17 from './narracao/ctb-partes-da-via.json';
import r18 from '../../roteiros/ctb-sistema-nacional.json';
import n18 from './narracao/ctb-sistema-nacional.json';
import r19 from '../../roteiros/ctb-vias-velocidade.json';
import n19 from './narracao/ctb-vias-velocidade.json';
import r20 from '../../roteiros/custo-fixo-variavel-lucro.json';
import n20 from './narracao/custo-fixo-variavel-lucro.json';
import r21 from '../../roteiros/datas-idades-calendario.json';
import n21 from './narracao/datas-idades-calendario.json';
import r22 from '../../roteiros/digrafo-encontro-consonantal.json';
import n22 from './narracao/digrafo-encontro-consonantal.json';
import r23 from '../../roteiros/divisao-silabica.json';
import n23 from './narracao/divisao-silabica.json';
import r24 from '../../roteiros/eca-artigos-iniciais.json';
import n24 from './narracao/eca-artigos-iniciais.json';
import r25 from '../../roteiros/eca-direitos-fundamentais.json';
import n25 from './narracao/eca-direitos-fundamentais.json';
import r26 from '../../roteiros/epi-epc.json';
import n26 from './narracao/epi-epc.json';
import r27 from '../../roteiros/epi-epc-prevencao-acidentes.json';
import n27 from './narracao/epi-epc-prevencao-acidentes.json';
import r28 from '../../roteiros/equacao-segundo-grau.json';
import n28 from './narracao/equacao-segundo-grau.json';
import r29 from '../../roteiros/formacao-de-palavras.json';
import n29 from './narracao/formacao-de-palavras.json';
import r30 from '../../roteiros/fracoes-de-uma-quantidade.json';
import n30 from './narracao/fracoes-de-uma-quantidade.json';
import r31 from '../../roteiros/funcao-primeiro-grau.json';
import n31 from './narracao/funcao-primeiro-grau.json';
import r32 from '../../roteiros/gestao-escolar-democratica.json';
import n32 from './narracao/gestao-escolar-democratica.json';
import r33 from '../../roteiros/hardware-software.json';
import n33 from './narracao/hardware-software.json';
import r34 from '../../roteiros/hiato-ditongo-tritongo.json';
import n34 from './narracao/hiato-ditongo-tritongo.json';
import r35 from '../../roteiros/horas-e-minutos.json';
import n35 from './narracao/horas-e-minutos.json';
import r36 from '../../roteiros/interpretacao-o-que-o-texto-nao-diz.json';
import n36 from './narracao/interpretacao-o-que-o-texto-nao-diz.json';
import r37 from '../../roteiros/ionomero-art.json';
import n37 from './narracao/ionomero-art.json';
import r38 from '../../roteiros/lancamento-decadencia.json';
import n38 from './narracao/lancamento-decadencia.json';
import r39 from '../../roteiros/lei-8080-8142.json';
import n39 from './narracao/lei-8080-8142.json';
import r40 from '../../roteiros/lesao-por-pressao.json';
import n40 from './narracao/lesao-por-pressao.json';
import r41 from '../../roteiros/letras-e-sons.json';
import n41 from './narracao/letras-e-sons.json';
import r42 from '../../roteiros/lrf-limite-pessoal.json';
import n42 from './narracao/lrf-limite-pessoal.json';
import r43 from '../../roteiros/media-simples-ponderada.json';
import n43 from './narracao/media-simples-ponderada.json';
import r44 from '../../roteiros/mediana-moda.json';
import n44 from './narracao/mediana-moda.json';
import r45 from '../../roteiros/multiplicar-dividir-arredondar.json';
import n45 from './narracao/multiplicar-dividir-arredondar.json';
import r46 from '../../roteiros/municipio-distrito-emancipacao.json';
import n46 from './narracao/municipio-distrito-emancipacao.json';
import r47 from '../../roteiros/nocoes-informatica.json';
import n47 from './narracao/nocoes-informatica.json';
import r48 from '../../roteiros/numeros-decimais.json';
import n48 from './narracao/numeros-decimais.json';
import r49 from '../../roteiros/onde-guardar-produtos-limpeza.json';
import n49 from './narracao/onde-guardar-produtos-limpeza.json';
import r50 from '../../roteiros/operacao-segura-maquinas.json';
import n50 from './narracao/operacao-segura-maquinas.json';
import r51 from '../../roteiros/oracoes-substantivas.json';
import n51 from './narracao/oracoes-substantivas.json';
import r52 from '../../roteiros/oxitonas-monossilabos.json';
import n52 from './narracao/oxitonas-monossilabos.json';
import r53 from '../../roteiros/padrao-cores-recipientes-lixo.json';
import n53 from './narracao/padrao-cores-recipientes-lixo.json';
import r54 from '../../roteiros/parana-fronteiras.json';
import n54 from './narracao/parana-fronteiras.json';
import r55 from '../../roteiros/parana-relevo-regioes.json';
import n55 from './narracao/parana-relevo-regioes.json';
import r56 from '../../roteiros/parana-rios.json';
import n56 from './narracao/parana-rios.json';
import r57 from '../../roteiros/parecer-previo-contas-prefeito.json';
import n57 from './narracao/parecer-previo-contas-prefeito.json';
import r58 from '../../roteiros/paroxitonas.json';
import n58 from './narracao/paroxitonas.json';
import r59 from '../../roteiros/pecas-comandam-ciclo-motor.json';
import n59 from './narracao/pecas-comandam-ciclo-motor.json';
import r60 from '../../roteiros/pnab-principios-diretrizes.json';
import n60 from './narracao/pnab-principios-diretrizes.json';
import r61 from '../../roteiros/porcentagem-parte-total.json';
import n61 from './narracao/porcentagem-parte-total.json';
import r62 from '../../roteiros/preco-troco-lucro.json';
import n62 from './narracao/preco-troco-lucro.json';
import r63 from '../../roteiros/preposicoes.json';
import n63 from './narracao/preposicoes.json';
import r64 from '../../roteiros/progressao-aritmetica-geometrica.json';
import n64 from './narracao/progressao-aritmetica-geometrica.json';
import r65 from '../../roteiros/pronomes-de-tratamento.json';
import n65 from './narracao/pronomes-de-tratamento.json';
import r66 from '../../roteiros/raciocinio-logico.json';
import n66 from './narracao/raciocinio-logico.json';
import r67 from '../../roteiros/razao-divisao-proporcional.json';
import n67 from './narracao/razao-divisao-proporcional.json';
import r68 from '../../roteiros/receita-orcamentaria-divida-ativa.json';
import n68 from './narracao/receita-orcamentaria-divida-ativa.json';
import r69 from '../../roteiros/referencia-pronominal.json';
import n69 from './narracao/referencia-pronominal.json';
import r70 from '../../roteiros/regra-de-tres.json';
import n70 from './narracao/regra-de-tres.json';
import r71 from '../../roteiros/restos-a-pagar.json';
import n71 from './narracao/restos-a-pagar.json';
import r72 from '../../roteiros/s-final-plural.json';
import n72 from './narracao/s-final-plural.json';
import r73 from '../../roteiros/saude-da-familia-matricial.json';
import n73 from './narracao/saude-da-familia-matricial.json';
import r74 from '../../roteiros/seguranca-trabalho-nrs.json';
import n74 from './narracao/seguranca-trabalho-nrs.json';
import r75 from '../../roteiros/sequencias-repetitivas.json';
import n75 from './narracao/sequencias-repetitivas.json';
import r76 from '../../roteiros/sinonimos-antonimos-contexto.json';
import n76 from './narracao/sinonimos-antonimos-contexto.json';
import r77 from '../../roteiros/sistemas-de-equacoes.json';
import n77 from './narracao/sistemas-de-equacoes.json';
import r78 from '../../roteiros/sus-principios.json';
import n78 from './narracao/sus-principios.json';
import r79 from '../../roteiros/suspensao-extincao-exclusao.json';
import n79 from './narracao/suspensao-extincao-exclusao.json';
import r80 from '../../roteiros/tabela-de-frequencia.json';
import n80 from './narracao/tabela-de-frequencia.json';
import r81 from '../../roteiros/tema-central-do-texto.json';
import n81 from './narracao/tema-central-do-texto.json';
import r82 from '../../roteiros/tempos-e-modos-verbais.json';
import n82 from './narracao/tempos-e-modos-verbais.json';
import r83 from '../../roteiros/termos-da-oracao.json';
import n83 from './narracao/termos-da-oracao.json';
import r84 from '../../roteiros/tipos-e-generos-textuais.json';
import n84 from './narracao/tipos-e-generos-textuais.json';
import r85 from '../../roteiros/vigilancia-saude-saneamento.json';
import n85 from './narracao/vigilancia-saude-saneamento.json';
import r86 from '../../roteiros/virgula.json';
import n86 from './narracao/virgula.json';
import r87 from '../../roteiros/volume-capacidade.json';
import n87 from './narracao/volume-capacidade.json';

// Gerado por scripts/lote.py.
export const videoaulas = [
  { id: 'adjunto-adverbial', ...criarVideoaula(r0 as unknown as Roteiro, n0) },
  { id: 'adverbios-circunstancias', ...criarVideoaula(r1 as unknown as Roteiro, n1) },
  { id: 'areas-figuras-planas', ...criarVideoaula(r2 as unknown as Roteiro, n2) },
  { id: 'arquivo-tres-idades', ...criarVideoaula(r3 as unknown as Roteiro, n3) },
  { id: 'aumentos-sucessivos', ...criarVideoaula(r4 as unknown as Roteiro, n4) },
  { id: 'carie-fatores', ...criarVideoaula(r5 as unknown as Roteiro, n5) },
  { id: 'classes-de-palavras', ...criarVideoaula(r6 as unknown as Roteiro, n6) },
  { id: 'codigo-de-etica-servico-social', ...criarVideoaula(r7 as unknown as Roteiro, n7) },
  { id: 'colonizacao-sudoeste-oeste', ...criarVideoaula(r8 as unknown as Roteiro, n8) },
  { id: 'conceitos-basicos-primeiros-socorros', ...criarVideoaula(r9 as unknown as Roteiro, n9) },
  { id: 'concordancia', ...criarVideoaula(r10 as unknown as Roteiro, n10) },
  { id: 'conectivos-relacoes-de-sentido', ...criarVideoaula(r11 as unknown as Roteiro, n11) },
  { id: 'contagem-principio-multiplicativo', ...criarVideoaula(r12 as unknown as Roteiro, n12) },
  { id: 'conversao-de-unidades', ...criarVideoaula(r13 as unknown as Roteiro, n13) },
  { id: 'crase', ...criarVideoaula(r14 as unknown as Roteiro, n14) },
  { id: 'ctb-definicoes-veiculos', ...criarVideoaula(r15 as unknown as Roteiro, n15) },
  { id: 'ctb-natureza-infracoes', ...criarVideoaula(r16 as unknown as Roteiro, n16) },
  { id: 'ctb-partes-da-via', ...criarVideoaula(r17 as unknown as Roteiro, n17) },
  { id: 'ctb-sistema-nacional', ...criarVideoaula(r18 as unknown as Roteiro, n18) },
  { id: 'ctb-vias-velocidade', ...criarVideoaula(r19 as unknown as Roteiro, n19) },
  { id: 'custo-fixo-variavel-lucro', ...criarVideoaula(r20 as unknown as Roteiro, n20) },
  { id: 'datas-idades-calendario', ...criarVideoaula(r21 as unknown as Roteiro, n21) },
  { id: 'digrafo-encontro-consonantal', ...criarVideoaula(r22 as unknown as Roteiro, n22) },
  { id: 'divisao-silabica', ...criarVideoaula(r23 as unknown as Roteiro, n23) },
  { id: 'eca-artigos-iniciais', ...criarVideoaula(r24 as unknown as Roteiro, n24) },
  { id: 'eca-direitos-fundamentais', ...criarVideoaula(r25 as unknown as Roteiro, n25) },
  { id: 'epi-epc', ...criarVideoaula(r26 as unknown as Roteiro, n26) },
  { id: 'epi-epc-prevencao-acidentes', ...criarVideoaula(r27 as unknown as Roteiro, n27) },
  { id: 'equacao-segundo-grau', ...criarVideoaula(r28 as unknown as Roteiro, n28) },
  { id: 'formacao-de-palavras', ...criarVideoaula(r29 as unknown as Roteiro, n29) },
  { id: 'fracoes-de-uma-quantidade', ...criarVideoaula(r30 as unknown as Roteiro, n30) },
  { id: 'funcao-primeiro-grau', ...criarVideoaula(r31 as unknown as Roteiro, n31) },
  { id: 'gestao-escolar-democratica', ...criarVideoaula(r32 as unknown as Roteiro, n32) },
  { id: 'hardware-software', ...criarVideoaula(r33 as unknown as Roteiro, n33) },
  { id: 'hiato-ditongo-tritongo', ...criarVideoaula(r34 as unknown as Roteiro, n34) },
  { id: 'horas-e-minutos', ...criarVideoaula(r35 as unknown as Roteiro, n35) },
  { id: 'interpretacao-o-que-o-texto-nao-diz', ...criarVideoaula(r36 as unknown as Roteiro, n36) },
  { id: 'ionomero-art', ...criarVideoaula(r37 as unknown as Roteiro, n37) },
  { id: 'lancamento-decadencia', ...criarVideoaula(r38 as unknown as Roteiro, n38) },
  { id: 'lei-8080-8142', ...criarVideoaula(r39 as unknown as Roteiro, n39) },
  { id: 'lesao-por-pressao', ...criarVideoaula(r40 as unknown as Roteiro, n40) },
  { id: 'letras-e-sons', ...criarVideoaula(r41 as unknown as Roteiro, n41) },
  { id: 'lrf-limite-pessoal', ...criarVideoaula(r42 as unknown as Roteiro, n42) },
  { id: 'media-simples-ponderada', ...criarVideoaula(r43 as unknown as Roteiro, n43) },
  { id: 'mediana-moda', ...criarVideoaula(r44 as unknown as Roteiro, n44) },
  { id: 'multiplicar-dividir-arredondar', ...criarVideoaula(r45 as unknown as Roteiro, n45) },
  { id: 'municipio-distrito-emancipacao', ...criarVideoaula(r46 as unknown as Roteiro, n46) },
  { id: 'nocoes-informatica', ...criarVideoaula(r47 as unknown as Roteiro, n47) },
  { id: 'numeros-decimais', ...criarVideoaula(r48 as unknown as Roteiro, n48) },
  { id: 'onde-guardar-produtos-limpeza', ...criarVideoaula(r49 as unknown as Roteiro, n49) },
  { id: 'operacao-segura-maquinas', ...criarVideoaula(r50 as unknown as Roteiro, n50) },
  { id: 'oracoes-substantivas', ...criarVideoaula(r51 as unknown as Roteiro, n51) },
  { id: 'oxitonas-monossilabos', ...criarVideoaula(r52 as unknown as Roteiro, n52) },
  { id: 'padrao-cores-recipientes-lixo', ...criarVideoaula(r53 as unknown as Roteiro, n53) },
  { id: 'parana-fronteiras', ...criarVideoaula(r54 as unknown as Roteiro, n54) },
  { id: 'parana-relevo-regioes', ...criarVideoaula(r55 as unknown as Roteiro, n55) },
  { id: 'parana-rios', ...criarVideoaula(r56 as unknown as Roteiro, n56) },
  { id: 'parecer-previo-contas-prefeito', ...criarVideoaula(r57 as unknown as Roteiro, n57) },
  { id: 'paroxitonas', ...criarVideoaula(r58 as unknown as Roteiro, n58) },
  { id: 'pecas-comandam-ciclo-motor', ...criarVideoaula(r59 as unknown as Roteiro, n59) },
  { id: 'pnab-principios-diretrizes', ...criarVideoaula(r60 as unknown as Roteiro, n60) },
  { id: 'porcentagem-parte-total', ...criarVideoaula(r61 as unknown as Roteiro, n61) },
  { id: 'preco-troco-lucro', ...criarVideoaula(r62 as unknown as Roteiro, n62) },
  { id: 'preposicoes', ...criarVideoaula(r63 as unknown as Roteiro, n63) },
  { id: 'progressao-aritmetica-geometrica', ...criarVideoaula(r64 as unknown as Roteiro, n64) },
  { id: 'pronomes-de-tratamento', ...criarVideoaula(r65 as unknown as Roteiro, n65) },
  { id: 'raciocinio-logico', ...criarVideoaula(r66 as unknown as Roteiro, n66) },
  { id: 'razao-divisao-proporcional', ...criarVideoaula(r67 as unknown as Roteiro, n67) },
  { id: 'receita-orcamentaria-divida-ativa', ...criarVideoaula(r68 as unknown as Roteiro, n68) },
  { id: 'referencia-pronominal', ...criarVideoaula(r69 as unknown as Roteiro, n69) },
  { id: 'regra-de-tres', ...criarVideoaula(r70 as unknown as Roteiro, n70) },
  { id: 'restos-a-pagar', ...criarVideoaula(r71 as unknown as Roteiro, n71) },
  { id: 's-final-plural', ...criarVideoaula(r72 as unknown as Roteiro, n72) },
  { id: 'saude-da-familia-matricial', ...criarVideoaula(r73 as unknown as Roteiro, n73) },
  { id: 'seguranca-trabalho-nrs', ...criarVideoaula(r74 as unknown as Roteiro, n74) },
  { id: 'sequencias-repetitivas', ...criarVideoaula(r75 as unknown as Roteiro, n75) },
  { id: 'sinonimos-antonimos-contexto', ...criarVideoaula(r76 as unknown as Roteiro, n76) },
  { id: 'sistemas-de-equacoes', ...criarVideoaula(r77 as unknown as Roteiro, n77) },
  { id: 'sus-principios', ...criarVideoaula(r78 as unknown as Roteiro, n78) },
  { id: 'suspensao-extincao-exclusao', ...criarVideoaula(r79 as unknown as Roteiro, n79) },
  { id: 'tabela-de-frequencia', ...criarVideoaula(r80 as unknown as Roteiro, n80) },
  { id: 'tema-central-do-texto', ...criarVideoaula(r81 as unknown as Roteiro, n81) },
  { id: 'tempos-e-modos-verbais', ...criarVideoaula(r82 as unknown as Roteiro, n82) },
  { id: 'termos-da-oracao', ...criarVideoaula(r83 as unknown as Roteiro, n83) },
  { id: 'tipos-e-generos-textuais', ...criarVideoaula(r84 as unknown as Roteiro, n84) },
  { id: 'vigilancia-saude-saneamento', ...criarVideoaula(r85 as unknown as Roteiro, n85) },
  { id: 'virgula', ...criarVideoaula(r86 as unknown as Roteiro, n86) },
  { id: 'volume-capacidade', ...criarVideoaula(r87 as unknown as Roteiro, n87) },
];
