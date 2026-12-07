import React from 'react';
import { fade } from '@remotion/transitions/fade';
import { flip } from '@remotion/transitions/flip';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import type { TransitionPresentation } from '@remotion/transitions';
import type { PropsCena } from '../comum';
import { cor } from '../tema';
import { CenaGancho as MapaPalmital } from '../v50/cenas';
import { CenaGancho as TelaBloqueio, type Notif } from '../v51/cenas';
import { PALETAS as P } from './base';
import { AApp, FDoisPassos, FPadrao, OEtiqueta, OHoje, OIngresso, OPix, ORecibo, P197, P297 } from './fim';
import { GAmpulheta, GBusca, GCalendario, GConversa, GCortica, GEnvelope, GJornalImpresso, GLargada, GOutdoor, GPartidas, GPlacas, GTV } from './ganchos';
import { FGrupo, GAbertura, semMarca } from './grupo';
import { SiteReal } from './siteReal';
import { MAgenda, MAlvo, MCaixa, MCartas, MChecklist, MComparativo, MCronometro, MEscada, MGrafico, MLinha, MQuebra, MRevisao } from './meios';

// Visual de cada vídeo da série "Saiu o concurso" (v52–v77). Os textos falados ficam em scripts/saiu.py.
type C = React.FC<PropsCena>;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Config = { cenas: { gancho: C; meio: C; app: C; oferta: C; fecho: C }; transicoes: TransitionPresentation<any>[] };

const T = [
  [wipe({ direction: 'from-right' }), flip({ direction: 'from-right' }), slide({ direction: 'from-bottom' }), fade()],
  [slide({ direction: 'from-right' }), wipe({ direction: 'from-bottom' }), flip({ direction: 'from-left' }), fade()],
  [flip({ direction: 'from-bottom' }), slide({ direction: 'from-left' }), wipe({ direction: 'from-top-left' }), fade()],
  [wipe({ direction: 'from-left' }), slide({ direction: 'from-top' }), flip({ direction: 'from-right' }), fade()],
];
const ITENS_RECIBO = ['Trilha do seu cargo', '+10 mil questões', 'Simulados', 'Revisão dos erros'];
const PILULA_197 = 'Depois de 21/12: R$ 297';
const ACAO_297 = 'Garantir meu acesso';
const notifs = (n: Notif[]) => n;

const v = (cenas: Config['cenas'], t: number): Config => ({ cenas, transicoes: T[t % 4] });

export const VIDEOS: Record<string, Config> = {
  v52: v({
    gancho: (p) => <GPlacas {...p} pal={P.marinho} titulo="A contagem / *começou.*" de={26} para={25} rotulo="DIAS" legenda={'para acabar a inscrição\ndo concurso de Palmital'} />,
    meio: (p) => <MLinha {...p} pal={P.marinho} titulo="O calendário / *do concurso.*" pontos={[{ rotulo: 'HOJE', data: '02/12' }, { rotulo: 'INSCRIÇÃO', data: '27/12', nota: 'último dia' }, { rotulo: 'PROVA', data: '21/02' }]} />,
    app: (p) => <AApp {...p} pal={P.marinho} titulo="Um plano / *pronto pra você.*" itens={[{ t: 'Trilha do cargo', icone: 'trilha' }, { t: 'Questões da FAU', icone: 'questao' }, { t: 'Revisão dos erros', icone: 'revisao' }]} telas={['trilha', 'questao', 'revisao']} />,
    oferta: (p) => <ORecibo {...p} pal={P.marinho} titulo="Tudo isso / *por R$ 197.*" preco={P197} itens={ITENS_RECIBO} pilula={PILULA_197} />,
    fecho: (p) => <FPadrao {...p} manchete="Comece / *hoje mesmo.*" acao="Garantir por R$ 197" paleta="coral" />,
  }, 0),
  v53: v({
    gancho: (p) => <GConversa {...p} pal={P.petroleo} titulo="Já chegou / *no grupo?*" grupo="Família" mensagens={[{ de: 'Tia Cida', texto: 'Gente, saiu o concurso da Prefeitura!', frac: 0.04 }, { de: 'Pedro', texto: 'Sério? Quantos cargos?', frac: 0.34 }, { de: 'Tia Cida', texto: '49 cargos! Prova em 21/02', frac: 0.58 }, { eu: true, texto: 'Vou estudar. Por onde começo?', frac: 0.82 }]} />,
    meio: (p) => <MQuebra {...p} pal={P.petroleo} titulo="Três peças / *do preparo.*" pecas={['Conteúdo do cargo', 'Questões da banca', 'Revisão dos erros']} icones={['livro', 'questao', 'revisao']} selo="Preparo completo" />,
    app: (p) => <AApp {...p} pal={P.petroleo} titulo="Tudo junto / *no celular.*" modo="direita" itens={[{ t: 'Conteúdo do cargo', icone: 'livro' }, { t: 'Questões da FAU', icone: 'questao' }, { t: 'Revisão dos erros', icone: 'revisao' }]} telas={['licao', 'questao', 'revisao']} />,
    oferta: (p) => <OIngresso {...p} pal={P.petroleo} titulo="Seu acesso / *por R$ 197.*" preco={P197} pilula={PILULA_197} />,
    fecho: (p) => <FPadrao {...p} manchete="Garanta / *o seu acesso.*" acao="Garantir por R$ 197" paleta="roxo" />,
  }, 1),
  v54: v({
    gancho: (p) => <GBusca {...p} pal={P.cobalto} titulo="Pesquisando / *como estudar?*" consulta="como estudar pro concurso de Palmital" resultados={[{ titulo: 'Concurso Prefeitura de Palmital', texto: '49 cargos · inscrições até 27/12 · prova em 21/02' }, { titulo: 'Edital e cargos do concurso', texto: 'Requisitos e conteúdo de cada cargo' }, { titulo: 'Como montar um plano de estudo', texto: 'Constância, questões da banca e revisão' }]} />,
    meio: (p) => <MAgenda {...p} pal={P.cobalto} titulo="A resposta: / *constância.*" bloco="Um pouco de estudo por dia" rodape="Todo dia, até a prova." />,
    app: (p) => <AApp {...p} pal={P.cobalto} titulo="O plano / *já vem pronto.*" itens={[{ t: 'Lições curtas', icone: 'raio' }, { t: 'No seu ritmo', icone: 'relogio' }, { t: 'Trilha do cargo', icone: 'trilha' }]} telas={['trilha', 'licao', 'questao']} />,
    oferta: (p) => <OEtiqueta {...p} pal={P.cobalto} titulo="Valor / *promocional.*" preco={P197} pilula={PILULA_197} />,
    fecho: (p) => <FPadrao {...p} manchete="Garanta / *até 21/12.*" acao="Garantir por R$ 197" paleta="turquesa" />,
  }, 2),
  v55: v({
    gancho: (p) => <GTV {...p} pal={P.marinho} titulo="Atenção, / *Palmital!*" vinheta="ATENÇÃO" selo="ATÉ 21/12" manchete="Valor promocional até 21/12" sub="Fuse Aprova por R$ 197 · em até 6x sem juros" letreiro="VALOR PROMOCIONAL ATÉ 21/12   •   DEPOIS, R$ 297   •   INSCRIÇÕES ATÉ 27/12   •   PROVA EM 21/02" doc="OFERTA" carimbo="ATÉ 21/12" bloco={['PREPARATÓRIO', 'Fuse', 'Aprova']} />,
    meio: (p) => <MChecklist {...p} pal={P.marinho} titulo="Sua lista / *de hoje.*" painel="Para hoje" tarefas={['Escolher o seu cargo', 'Garantir o preparatório', 'Começar a trilha hoje']} />,
    app: (p) => <AApp {...p} pal={P.marinho} titulo="Você leva / *tudo isso.*" modo="direita" itens={[{ t: 'Trilha do cargo', icone: 'trilha' }, { t: 'Simulados', icone: 'simulado' }, { t: 'Questão explicada', icone: 'explica' }]} telas={['trilha', 'simulado', 'questao']} />,
    oferta: (p) => <OHoje {...p} pal={P.marinho} titulo="Só até / *21/12.*" preco={P197} palavra="21/12" pilula="Depois: R$ 297" />,
    fecho: (p) => <FPadrao {...p} manchete="Garanta / *até 21/12.*" acao="Garantir por R$ 197" paleta="azul" />,
  }, 3),
  v56: v({
    gancho: (p) => <GCalendario {...p} pal={P.vinho} titulo="Seis de / *dezembro.*" dia={6} faltam="21 dias" legenda={'para acabar\na inscrição'} />,
    meio: (p) => <MEscada {...p} pal={P.vinho} titulo="Degrau por / *degrau.*" degraus={['Inscrição', 'Estudo\ndiário', 'Simulados']} topo={'Prova\n21/02'} />,
    app: (p) => <AApp {...p} pal={P.vinho} titulo="Cada degrau / *no app.*" itens={[{ t: 'Trilha do cargo' }, { t: '+10 mil questões' }, { t: 'Simulados' }]} telas={['trilha', 'questao', 'simulado']} />,
    oferta: (p) => <OEtiqueta {...p} pal={P.vinho} titulo="Acesso / *completo.*" preco={P197} pilula="Trilha · questões · simulados" tomPilula="branco" />,
    fecho: (p) => <FPadrao {...p} manchete="Suba o / *primeiro degrau.*" acao={ACAO_297} paleta="azul" />,
  }, 0),
  v57: v({
    gancho: (p) => <MapaPalmital {...p} titulo="Palmital, / *faltam 20 dias.*" />,
    meio: (p) => <MAlvo {...p} pal={P.verde} titulo="Mire no / *seu cargo.*" centro="O que cai pro seu cargo" dardos={['Edital', 'Cargo', 'Questões']} />,
    app: (p) => <AApp {...p} pal={P.verde} titulo="Foco / *no seu cargo.*" modo="direita" itens={[{ t: 'Leia o edital', icone: 'livro' }, { t: 'Ache o seu cargo', icone: 'cargo' }, { t: 'Trilha do cargo', icone: 'trilha' }]} telas={['edital', 'cargo', 'trilha']} />,
    oferta: (p) => <OPix {...p} pal={P.verde} titulo="Libera / *na hora.*" preco={P197} />,
    fecho: (p) => <FPadrao {...p} manchete="Mire / *na sua vaga.*" acao={ACAO_297} paleta="petroleo" />,
  }, 1),
  v58: v({
    gancho: (p) => <TelaBloqueio {...p} titulo="Lembrete / *de hoje.*" notifs={notifs([{ titulo: 'Faltam 19 dias', texto: 'Inscrições até 27/12', frac: 0.05 }, { titulo: 'Estudo de hoje', texto: 'Sua lição está pronta', frac: 0.42 }, { titulo: 'Revisão pronta', texto: '3 questões pra rever', frac: 0.74 }])} />,
    meio: (p) => <MCronometro {...p} pal={P.noite} titulo="Quinze / *minutos.*" minutos={15} fatias={['Lição', 'Questões', 'Revisão']} />,
    app: (p) => <AApp {...p} pal={P.noite} titulo="O app / *te lembra.*" itens={[{ t: 'Lembretes', icone: 'relogio' }, { t: 'Lições curtas', icone: 'raio' }, { t: 'Revisão na hora', icone: 'revisao' }]} telas={['licao', 'questao', 'revisao']} />,
    oferta: (p) => <ORecibo {...p} pal={P.noite} titulo="Tudo por / *R$ 197.*" preco={P197} itens={ITENS_RECIBO} />,
    fecho: (p) => <FPadrao {...p} manchete="Quinze minutos / *começam hoje.*" acao={ACAO_297} paleta="magenta" />,
  }, 2),
  v59: v({
    gancho: (p) => <GJornalImpresso {...p} pal={P.grafite} titulo="Edição / *extra!*" manchete={'Concurso de Palmital\ntem 49 cargos'} data="Palmital, 9 de dezembro de 2026" chamada="Inscrições até 27/12; prova em 21 de fevereiro" />,
    meio: (p) => <MGrafico {...p} pal={P.grafite} titulo="Um pouco / *todo dia.*" barras={[70, 140, 210, 280]} rotulos={['Sem. 1', 'Sem. 2', 'Sem. 3', 'Sem. 4']} legenda="Fazendo 10 questões por dia" />,
    app: (p) => <AApp {...p} pal={P.grafite} titulo="Questões / *de sobra.*" modo="direita" itens={[{ t: '+10 mil questões', icone: 'questao' }, { t: 'Questão explicada', icone: 'explica' }, { t: 'Simulados', icone: 'simulado' }]} telas={['questao', 'erro', 'simulado']} />,
    oferta: (p) => <OIngresso {...p} pal={P.grafite} titulo="Seu passe / *de estudo.*" preco={P197} />,
    fecho: (p) => <FPadrao {...p} manchete="Comece a sua / *semana 1.*" acao={ACAO_297} paleta="rosa" />,
  }, 3),
  v60: v({
    gancho: (p) => <GCortica {...p} pal={P.terra} titulo="Anota / *aí!*" notas={['Inscrição\naté 27/12', 'Prova\n21/02', '49\ncargos']} />,
    meio: (p) => <MRevisao {...p} pal={P.terra} titulo="Errou? / *Volta.*" pergunta="Qual palavra está escrita corretamente?" opcoes={['excessão', 'esceção', 'exceção']} />,
    app: (p) => <AApp {...p} pal={P.terra} titulo="Aprenda / *com o erro.*" itens={[{ t: 'Explicação na hora', icone: 'explica' }, { t: 'Mini-aula', icone: 'video' }, { t: 'Revisão dos erros', icone: 'revisao' }]} telas={['erro', 'questao', 'revisao']} />,
    oferta: (p) => <OPix {...p} pal={P.terra} titulo="R$ 197 / *até 21/12.*" preco={P197} />,
    fecho: (p) => <FPadrao {...p} manchete="Anote / *mais essa.*" acao={ACAO_297} paleta="turquesa" />,
  }, 0),
  v61: v({
    gancho: (p) => <GPartidas {...p} pal={P.grafite} titulo="Destino: / *Prefeitura.*" linhas={[{ destino: 'ESTUDO', data: 'HOJE', status: 'EMBARQUE' }, { destino: 'INSCRIÇÃO', data: '27/12', status: 'ABERTA' }, { destino: 'PROVA', data: '21/02', status: 'PREVISTA', corStatus: cor.azul }]} />,
    meio: (p) => <MLinha {...p} pal={P.cobalto} titulo="Sua rota / *até a prova.*" pontos={[{ rotulo: 'HOJE', data: '11/12' }, { rotulo: 'INSCRIÇÃO', data: '27/12', nota: 'faltam 16 dias' }, { rotulo: 'PROVA', data: '21/02', nota: 'faltam 72 dias' }]} />,
    app: (p) => <AApp {...p} pal={P.cobalto} titulo="Embarque / *no plano.*" modo="direita" itens={[{ t: 'Trilha do cargo', icone: 'trilha' }, { t: 'Simulados', icone: 'simulado' }, { t: 'Revisão dos erros', icone: 'revisao' }]} telas={['trilha', 'simulado', 'revisao']} />,
    oferta: (p) => <OEtiqueta {...p} pal={P.cobalto} titulo="Sua / *passagem.*" preco={P197} pilula="Acesso completo" tomPilula="verde" />,
    fecho: (p) => <FPadrao {...p} manchete="Embarque / *hoje.*" acao={ACAO_297} paleta="azul" />,
  }, 1),
  v62: v({
    gancho: (p) => <GOutdoor {...p} pal={P.noite} titulo="Tá na / *placa!*" linha1="Faltam" linha2="15 dias" rodape="Inscrições até 27/12" />,
    meio: (p) => <MComparativo {...p} pal={P.noite} titulo="Com plano / *é outra coisa.*" esq="Sem plano" dir="Com plano" pares={[['Estuda o que aparece', 'Estuda o que cai'], ['Esquece o que leu', 'Revisa os erros'], ['Para no meio', 'Sabe o próximo passo']]} />,
    app: (p) => <AApp {...p} pal={P.noite} titulo="O plano / *tá aqui.*" itens={[{ t: 'Estudo do dia' }, { t: 'Revisão dos erros' }, { t: 'Simulados' }]} telas={['trilha', 'revisao', 'simulado']} />,
    oferta: (p) => <ORecibo {...p} pal={P.noite} titulo="Quanto / *custa?*" preco={P197} itens={ITENS_RECIBO} />,
    fecho: (p) => <FPadrao {...p} manchete="Estude / *com plano.*" acao={ACAO_297} paleta="roxo" />,
  }, 2),
  v63: v({
    gancho: (p) => <GAmpulheta {...p} pal={P.terra} titulo="Duas / *semanas.*" faltam="14 dias" legenda={'para acabar\na inscrição'} />,
    meio: (p) => <MCaixa {...p} pal={P.terra} titulo="Monte o / *seu kit.*" itens={[{ t: 'Trilha do cargo', icone: 'trilha' }, { t: 'Questões da FAU', icone: 'questao' }, { t: 'Simulados', icone: 'simulado' }, { t: 'Revisão', icone: 'revisao' }]} rotulo="Seu preparo" />,
    app: (p) => <AApp {...p} pal={P.terra} titulo="Tudo / *num app.*" modo="direita" itens={[{ t: 'Lições curtas', icone: 'raio' }, { t: 'Videoaulas', icone: 'video' }, { t: 'Questão explicada', icone: 'explica' }]} telas={['licao', 'questao', 'simulado']} />,
    oferta: (p) => <OIngresso {...p} pal={P.terra} titulo="O kit / *completo.*" preco={P197} />,
    fecho: (p) => <FPadrao {...p} manchete="Duas semanas / *bem usadas.*" acao={ACAO_297} paleta="azul" />,
  }, 3),
  v64: v({
    gancho: (p) => <GLargada {...p} pal={P.petroleo} titulo="Dada a / *largada.*" grito="VALENDO!" legenda={'Faltam 13 dias\npara a inscrição acabar'} />,
    meio: (p) => <MCartas {...p} pal={P.petroleo} titulo="Três passos / *pra largar.*" cartas={[{ t: 'Faça a\ninscrição', icone: 'cargo' }, { t: 'Estude\ntodo dia', icone: 'livro' }, { t: 'Treine com\nsimulados', icone: 'simulado' }]} />,
    app: (p) => <AApp {...p} pal={P.petroleo} titulo="Largue / *com o app.*" itens={[{ t: 'Trilha do cargo' }, { t: '+10 mil questões' }, { t: 'Simulados' }]} telas={['trilha', 'questao', 'simulado']} />,
    oferta: (p) => <OPix {...p} pal={P.petroleo} titulo="Acesso / *na hora.*" preco={P197} />,
    fecho: (p) => <FPadrao {...p} manchete="Largue / *na frente.*" acao={ACAO_297} paleta="turquesa" />,
  }, 0),
  v65: v({
    gancho: (p) => <GEnvelope {...p} pal={P.vinho} titulo="Chegou / *um lembrete.*" cabecalho="LEMBRETE" linhas={['Inscrição até 27/12', 'Prova em 21/02', '49 cargos']} />,
    meio: (p) => <MAgenda {...p} pal={P.vinho} titulo="Sua / *semana.*" bloco="Um bloco de estudo por dia" rodape="Sete dias, sete blocos." />,
    app: (p) => <AApp {...p} pal={P.vinho} titulo="Cabe / *na rotina.*" modo="direita" itens={[{ t: 'Lições curtas', icone: 'raio' }, { t: 'No seu ritmo', icone: 'relogio' }, { t: 'Onde estiver', icone: 'celular' }]} telas={['licao', 'trilha', 'questao']} />,
    oferta: (p) => <OEtiqueta {...p} pal={P.vinho} titulo="Quanto / *custa?*" preco={P197} pilula="Acesso completo" tomPilula="verde" />,
    fecho: (p) => <FPadrao {...p} manchete="Comece / *esta semana.*" acao={ACAO_297} paleta="coral" />,
  }, 1),
  v66: v({
    gancho: (p) => <GTV {...p} pal={P.marinho} titulo="Urgente, / *Palmital!*" vinheta="URGENTE" selo="URGENTE" manchete="Faltam 11 dias para o fim das inscrições" sub="Concurso da Prefeitura de Palmital · 49 cargos" letreiro="INSCRIÇÕES ATÉ 27/12   •   PROVA EM 21/02   •   49 CARGOS   •   BANCA FAU" carimbo="ATÉ 27/12" />,
    meio: (p) => <MQuebra {...p} pal={P.marinho} titulo="Cada parte / *conta.*" pecas={['Português', 'Matemática', 'Conhecimentos gerais']} icones={['livro', 'alvo', 'explica']} selo="Cada ponto conta" />,
    app: (p) => <AApp {...p} pal={P.marinho} titulo="Treine / *cada parte.*" itens={[{ t: 'Português', icone: 'livro' }, { t: 'Matemática', icone: 'questao' }, { t: 'Conhec. gerais', icone: 'explica' }]} telas={['trilha', 'questao', 'simulado']} />,
    oferta: (p) => <ORecibo {...p} pal={P.marinho} titulo="Tudo por / *R$ 197.*" preco={P197} itens={ITENS_RECIBO} />,
    fecho: (p) => <FPadrao {...p} manchete="Não deixe / *pra depois.*" acao={ACAO_297} paleta="rosa" />,
  }, 2),
  v67: v({
    gancho: (p) => <GConversa {...p} pal={P.ameixa} titulo="Faltam / *10 dias.*" grupo="Amigos do trabalho" mensagens={[{ de: 'Júlia', texto: 'Já fez a inscrição de Palmital?', frac: 0.04 }, { de: 'Marcos', texto: 'Ainda não… faltam 10 dias, né?', frac: 0.36 }, { de: 'Júlia', texto: 'Isso! Vai até 27/12', frac: 0.6 }, { eu: true, texto: 'Bora fazer hoje e já começar a estudar', frac: 0.84 }]} />,
    meio: (p) => <MChecklist {...p} pal={P.ameixa} titulo="Sua lista / *da semana.*" painel="Esta semana" tarefas={['Fazer a inscrição', 'Escolher o cargo', 'Estudar todo dia']} />,
    app: (p) => <AApp {...p} pal={P.ameixa} titulo="O app / *te ajuda.*" modo="direita" itens={[{ t: 'Ache o seu cargo', icone: 'cargo' }, { t: 'Trilha do cargo', icone: 'trilha' }, { t: 'Simulados', icone: 'simulado' }]} telas={['cargo', 'trilha', 'simulado']} />,
    oferta: (p) => <OIngresso {...p} pal={P.ameixa} titulo="Garanta o / *seu acesso.*" preco={P197} />,
    fecho: (p) => <FPadrao {...p} manchete="Marque / *como feito.*" acao={ACAO_297} paleta="petroleo" />,
  }, 3),
  v68: v({
    gancho: (p) => <GBusca {...p} pal={P.grafite} titulo="Até / *quando?*" consulta="até quando vai a inscrição de Palmital" resultados={[{ titulo: 'Inscrições até 27 de dezembro', texto: 'Concurso da Prefeitura de Palmital · 49 cargos' }, { titulo: 'Prova em 21 de fevereiro', texto: 'Prova objetiva da banca FAU' }, { titulo: 'Faltam 9 dias', texto: 'Faça a sua inscrição no site da FAU' }]} />,
    meio: (p) => <MAlvo {...p} pal={P.grafite} titulo="Estude / *no alvo.*" centro="O que cai pro seu cargo" dardos={['Edital', 'Questões', 'Revisão']} />,
    app: (p) => <AApp {...p} pal={P.grafite} titulo="Cada hora / *rende.*" itens={[{ t: 'Questões da FAU', icone: 'questao' }, { t: 'Questão explicada', icone: 'explica' }, { t: 'Revisão dos erros', icone: 'revisao' }]} telas={['questao', 'erro', 'revisao']} />,
    oferta: (p) => <OEtiqueta {...p} pal={P.grafite} titulo="R$ 197, / *até 21/12.*" preco={P197} pilula="Acesso completo" tomPilula="verde" />,
    fecho: (p) => <FPadrao {...p} manchete="Faltam / *nove dias.*" acao={ACAO_297} paleta="azul" />,
  }, 0),
  v69: v({
    gancho: (p) => <GPlacas {...p} pal={P.vinho} titulo="A contagem / *continua.*" de={9} para={8} rotulo="DIAS" legenda={'para acabar a inscrição\ndo concurso de Palmital'} />,
    meio: (p) => <MGrafico {...p} pal={P.vinho} titulo="Pequeno / *e constante.*" barras={[5, 35, 70, 105]} rotulos={['Dia 1', 'Dia 7', 'Dia 14', 'Dia 21']} legenda="Fazendo 5 questões por dia" />,
    app: (p) => <AApp {...p} pal={P.vinho} titulo="Treino / *de verdade.*" modo="direita" itens={[{ t: 'Questões da FAU', icone: 'questao' }, { t: 'Simulados', icone: 'simulado' }, { t: 'Revisão dos erros', icone: 'revisao' }]} telas={['questao', 'simulado', 'revisao']} />,
    oferta: (p) => <OPix {...p} pal={P.vinho} titulo="Comece / *hoje.*" preco={P197} />,
    fecho: (p) => <FPadrao {...p} manchete="Comece / *a contagem.*" acao={ACAO_297} paleta="magenta" />,
  }, 1),
  v70: v({
    gancho: (p) => <GCalendario {...p} pal={P.cobalto} titulo="Uma / *semana.*" dia={20} faltam="7 dias" legenda={'para acabar\na inscrição'} />,
    meio: (p) => <MLinha {...p} pal={P.cobalto} titulo="O que / *vem aí.*" pontos={[{ rotulo: 'HOJE', data: '20/12' }, { rotulo: 'INSCRIÇÃO', data: '27/12', nota: 'falta 1 semana' }, { rotulo: 'PROVA', data: '21/02', nota: 'faltam 63 dias' }]} />,
    app: (p) => <AApp {...p} pal={P.cobalto} titulo="Use bem / *cada dia.*" itens={[{ t: 'Trilha do cargo', icone: 'trilha' }, { t: 'Lições curtas', icone: 'raio' }, { t: 'Simulados', icone: 'simulado' }]} telas={['trilha', 'licao', 'simulado']} />,
    oferta: (p) => <ORecibo {...p} pal={P.cobalto} titulo="Tudo por / *R$ 197.*" preco={P197} itens={ITENS_RECIBO} />,
    fecho: (p) => <FPadrao {...p} manchete="Uma semana. / *Bora!*" acao={ACAO_297} paleta="turquesa" />,
  }, 2),
  v71: v({
    gancho: (p) => <TelaBloqueio {...p} titulo="Faltam / *6 dias.*" notifs={notifs([{ titulo: 'Faltam 6 dias', texto: 'Inscrições até 27/12', frac: 0.05 }, { titulo: 'Já se inscreveu?', texto: 'Concurso da Prefeitura de Palmital', frac: 0.42 }, { titulo: 'Estudo de hoje', texto: 'Sua lição está pronta', frac: 0.74 }])} />,
    meio: (p) => <MRevisao {...p} pal={P.noite} titulo="Erro vira / *acerto.*" pergunta="Quanto é 15% de 200?" opcoes={['15', '20', '30']} />,
    app: (p) => <AApp {...p} pal={P.noite} titulo="Revisão / *automática.*" modo="direita" itens={[{ t: 'Guarda os erros', icone: 'revisao' }, { t: 'Questão explicada', icone: 'explica' }, { t: 'Mini-aula', icone: 'video' }]} telas={['erro', 'revisao', 'questao']} />,
    oferta: (p) => <OIngresso {...p} pal={P.noite} titulo="Seu / *acesso.*" preco={P197} />,
    fecho: (p) => <FPadrao {...p} manchete="Erro vira / *acerto.*" acao={ACAO_297} paleta="azul" />,
  }, 3),
  v72: v({
    gancho: (p) => <GAmpulheta {...p} pal={P.ameixa} titulo="A areia / *tá correndo.*" faltam="5 dias" legenda={'para acabar\na inscrição'} />,
    meio: (p) => <MCronometro {...p} pal={P.ameixa} titulo="Quinze / *por dia.*" minutos={15} fatias={['Lição', 'Questões', 'Revisão']} />,
    app: (p) => <AApp {...p} pal={P.ameixa} titulo="No seu / *ritmo.*" itens={[{ t: 'Lembretes', icone: 'relogio' }, { t: 'Lições curtas', icone: 'raio' }, { t: 'Revisão na hora', icone: 'revisao' }]} telas={['licao', 'questao', 'revisao']} />,
    oferta: (p) => <OEtiqueta {...p} pal={P.ameixa} titulo="Quanto / *custa?*" preco={P297} pilula="Acesso completo" tomPilula="verde" />,
    fecho: (p) => <FPadrao {...p} manchete="Vire a / *ampulheta.*" acao={ACAO_297} paleta="roxo" />,
  }, 0),
  v73: v({
    gancho: (p) => <GJornalImpresso {...p} pal={P.petroleo} titulo="Notícia / *do dia.*" manchete={'Faltam 4 dias\npara se inscrever'} data="Palmital, 23 de dezembro de 2026" chamada="Concurso da Prefeitura tem 49 cargos; prova em 21/02" />,
    meio: (p) => <MEscada {...p} pal={P.petroleo} titulo="O caminho / *até a prova.*" degraus={['Inscrição\naté 27/12', 'Trilha\ndo cargo', 'Simulados']} topo={'Prova\n21/02'} />,
    app: (p) => <AApp {...p} pal={P.petroleo} titulo="O caminho / *no app.*" modo="direita" itens={[{ t: 'Trilha do cargo', icone: 'trilha' }, { t: 'Simulados', icone: 'simulado' }, { t: 'Questão explicada', icone: 'explica' }]} telas={['trilha', 'simulado', 'questao']} />,
    oferta: (p) => <OPix {...p} pal={P.petroleo} titulo="No Pix, / *na hora.*" preco={P297} />,
    fecho: (p) => <FPadrao {...p} manchete="Comece / *antes do Natal.*" acao={ACAO_297} paleta="coral" />,
  }, 1),
  v74: v({
    gancho: (p) => <GEnvelope {...p} pal={P.natal} titulo="Um presente / *pra você.*" tipo="presente" cabecalho="PRO SEU FUTURO" linhas={['Um plano de estudo', 'Pro seu cargo', 'Até a prova']} />,
    meio: (p) => <MComparativo {...p} pal={P.natal} titulo="Agora ou / *depois?*" esq="Deixar pra janeiro" dir="Começar agora" pares={[['Começa atrasado', 'Começa hoje'], ['Corre no fim', 'Estuda com calma'], ['Revisa às pressas', 'Revisa com tempo']]} />,
    app: (p) => <AApp {...p} pal={P.natal} titulo="O presente / *certo.*" itens={[{ t: 'Trilha do cargo', icone: 'trilha' }, { t: 'Questões da FAU', icone: 'questao' }, { t: 'Simulados', icone: 'simulado' }]} telas={['trilha', 'questao', 'simulado']} />,
    oferta: (p) => <OIngresso {...p} pal={P.natal} titulo="Acesso / *completo.*" preco={P297} />,
    fecho: (p) => <FPadrao {...p} manchete="Feliz / *Natal!*" acao={ACAO_297} paleta="coral" />,
  }, 2),
  v75: v({
    gancho: (p) => <GOutdoor {...p} pal={P.natal} titulo="Feliz / *Natal!*" sobre="FUSE APROVA" linha1="Feliz Natal," linha2="Palmital!" rodape="Inscrições até 27/12" />,
    meio: (p) => <MCaixa {...p} pal={P.natal} titulo="Embrulhe o / *seu preparo.*" itens={[{ t: 'Trilha do cargo', icone: 'trilha' }, { t: 'Questões', icone: 'questao' }, { t: 'Simulados', icone: 'simulado' }, { t: 'Revisão', icone: 'revisao' }]} rotulo="Seu preparo" />,
    app: (p) => <AApp {...p} pal={P.natal} titulo="Tudo / *no celular.*" modo="direita" itens={[{ t: 'Lições curtas', icone: 'raio' }, { t: 'Videoaulas', icone: 'video' }, { t: 'Simulados', icone: 'simulado' }]} telas={['licao', 'questao', 'simulado']} />,
    oferta: (p) => <OEtiqueta {...p} pal={P.natal} titulo="Quanto / *custa?*" preco={P297} pilula="Acesso completo" tomPilula="verde" />,
    fecho: (p) => <FPadrao {...p} manchete="Boas festas / *e bons estudos!*" acao={ACAO_297} paleta="coral" />,
  }, 3),
  v76: v({
    gancho: (p) => <GPartidas {...p} pal={P.grafite} titulo="Última / *chamada!*" linhas={[{ destino: 'INSCRIÇÃO', data: '27/12', status: 'ÚLTIMA CHAMADA', corStatus: '#E5262B' }, { destino: 'ESTUDO', data: 'HOJE', status: 'EMBARQUE' }, { destino: 'PROVA', data: '21/02', status: 'PREVISTA', corStatus: cor.azul }]} />,
    meio: (p) => <MChecklist {...p} pal={P.vinho} titulo="Não deixe / *pra amanhã.*" painel="Ainda hoje" tarefas={['Separar os documentos', 'Fazer a inscrição', 'Garantir o preparatório']} />,
    app: (p) => <AApp {...p} pal={P.vinho} titulo="Depois / *da inscrição.*" itens={[{ t: 'Trilha do cargo' }, { t: '+10 mil questões' }, { t: 'Simulados' }]} telas={['trilha', 'questao', 'simulado']} />,
    oferta: (p) => <OHoje {...p} pal={P.vinho} titulo="Garanta / *agora.*" preco={P297} palavra="AGORA" pilula="Inscrições até 27/12" />,
    fecho: (p) => <FPadrao {...p} manchete="Amanhã / *acaba.*" acao={ACAO_297} paleta="azul" />,
  }, 0),
  v77: v({
    gancho: (p) => <GTV {...p} pal={P.marinho} titulo="É hoje, / *Palmital!*" vinheta="PLANTÃO" selo="PLANTÃO" manchete="Hoje é o último dia de inscrição" sub="Concurso da Prefeitura de Palmital · 49 cargos" letreiro="ÚLTIMO DIA DE INSCRIÇÃO   •   FAÇA A SUA NO SITE DA FAU   •   PROVA EM 21/02" carimbo="ÚLTIMO DIA" />,
    meio: (p) => <MLinha {...p} pal={P.marinho} titulo="Depois / *de hoje.*" pontos={[{ rotulo: 'INSCRIÇÃO', data: '27/12', nota: 'último dia' }, { rotulo: 'PROVA', data: '21/02', nota: 'faltam 56 dias' }]} />,
    app: (p) => <AApp {...p} pal={P.marinho} titulo="Busque / *a sua vaga.*" modo="direita" itens={[{ t: 'Trilha do cargo', icone: 'trilha' }, { t: 'Questões da FAU', icone: 'questao' }, { t: 'Simulados', icone: 'simulado' }]} telas={['trilha', 'questao', 'simulado']} />,
    oferta: (p) => <OPix {...p} pal={P.marinho} titulo="Garanta / *o seu preparo.*" preco={P297} />,
    fecho: (p) => <FDoisPassos {...p} pal={P.marinho} />,
  }, 1),
  // D51: campanha da amostra grátis e do sorteio (fora do calendário diário)
  v78: v({
    gancho: (p) => <GTV {...p} pal={P.marinho} titulo="Vídeo oficial / *do sorteio!*" vinheta="SORTEIO" selo="OFICIAL" manchete="Este é o vídeo oficial do sorteio" sub="3 acessos ao preparatório do concurso de Palmital · sorteio em 14/12" letreiro="SIGA O PERFIL   •   COMENTE NESTE VÍDEO MARCANDO 3 AMIGOS   •   REPOSTE ESTE VÍDEO NOS STORIES   •   SORTEIO AO VIVO EM 14/12" doc="SORTEIO" carimbo="3 ACESSOS" bloco={['SORTEIO', '3 acessos', 'ao preparatório']} dados={[['3', 'ACESSOS'], ['14/12', 'SORTEIO'], ['GRÁTIS', 'PARTICIPAR']]} />,
    meio: (p) => <MChecklist {...p} pal={P.marinho} titulo="Como / *participar.*" painel="Para participar" tarefas={['Siga o perfil', 'Comente marcando 3 amigos', 'Reposte este vídeo']} />,
    app: (p) => <AApp {...p} pal={P.cobalto} titulo="Estude / *grátis já.*" itens={[{ t: 'Trilha do cargo', icone: 'trilha' }, { t: '20 questões grátis', icone: 'questao' }, { t: 'Questão explicada', icone: 'explica' }]} telas={['trilha', 'licao', 'questao']} />,
    oferta: (p) => <GCalendario {...p} pal={P.vinho} titulo="Sorteio / *em 14/12.*" dia={14} faltam="14/12" legenda={'sorteio\nao vivo'} />,
    fecho: (p) => <FPadrao {...p} manchete="Comente / *neste vídeo!*" acao="Ver as regras" paleta="azul" />,
  }, 2),
  v79: v({
    gancho: (p) => <TelaBloqueio {...p} titulo="Estude / *grátis.*" notifs={notifs([{ titulo: '20 questões grátis', texto: 'Na trilha do seu cargo', frac: 0.05 }, { titulo: 'Sem Pix e sem cartão', texto: 'É só criar a conta e começar', frac: 0.42 }, { titulo: 'Concurso de Palmital', texto: 'Comece hoje a se preparar', frac: 0.74 }])} />,
    meio: (p) => <GPlacas {...p} pal={P.petroleo} titulo="Questões / *grátis.*" topo="GRÁTIS" de={0} para={20} rotulo="QUESTÕES" legenda={'na trilha do seu cargo,\ncom explicação'} />,
    app: (p) => <AApp {...p} pal={P.petroleo} titulo="Veja como / *funciona.*" modo="direita" itens={[{ t: 'Trilha do cargo', icone: 'trilha' }, { t: 'Questão explicada', icone: 'explica' }, { t: 'Sem Pix e cartão', icone: 'check' }]} telas={['trilha', 'questao', 'erro']} />,
    oferta: (p) => <GConversa {...p} pal={P.verde} aviso="Só a equipe envia mensagens neste grupo. Questão de manhã, resposta à noite." titulo="Grupo / *de estudos.*" grupo="Estudos Palmital" mensagens={[{ de: 'Fuse Aprova', texto: 'Questão do dia: qual palavra está correta?', frac: 0.05 }, { de: 'Fuse Aprova', texto: 'A) excessão   B) exceção', frac: 0.32 }, { de: 'Fuse Aprova', texto: 'Resposta: B, exceção. Amanhã tem mais!', frac: 0.62 }]} />,
    fecho: (p) => <FPadrao {...p} manchete="Comece / *grátis hoje.*" acao="Estudar grátis" paleta="turquesa" />,
  }, 3),
  // v80: só o grupo, sem marca e sem oferta (teste: o grupo sozinho atrai mais?)
  v80: v({
    gancho: semMarca(GAbertura),
    meio: semMarca((p) => <GConversa {...p} pal={P.verde} aviso="Só a equipe envia mensagens neste grupo. Questão de manhã, resposta à noite." titulo="Questão da banca / *todo dia.*" grupo="Concurso Palmital" mensagens={[{ de: '8h · Questão do dia', texto: '📌 Qual palavra está correta?', frac: 0.05 }, { de: 'Equipe', texto: 'A) excessão   B) exceção', frac: 0.22 }, { de: '20h · Resposta', texto: '✅ B, exceção! Amanhã tem mais.', frac: 0.6 }]} />),
    app: semMarca((p) => <MChecklist {...p} pal={P.petroleo} titulo="Como / *entrar.*" painel="É fácil" tarefas={['Toque no link da bio', 'Entre no grupo', 'Estude todo dia']} />),
    oferta: semMarca((p) => <MLinha {...p} pal={P.verde} titulo="Grátis / *até a prova.*" pontos={[{ rotulo: 'HOJE', data: 'Entre', nota: 'no grupo' }, { rotulo: 'TODO DIA', data: '8h e 20h' }, { rotulo: 'PROVA', data: '21/02' }]} />),
    fecho: semMarca(FGrupo),
  }, 1),
  // v81: como fazer a inscrição (Edital nº 01/2026, itens 3.1 e 5.2 a 5.12; botões do site da FAU em 07/12)
  v81: v({
    gancho: (p) => <GConversa {...p} pal={P.petroleo} titulo="Como faz a / *inscrição?*" grupo="Família" mensagens={[{ de: 'Tia Cida', texto: 'Alguém sabe fazer a inscrição do concurso?', frac: 0.04 }, { de: 'Pedro', texto: 'Qual é o site?', frac: 0.4 }, { eu: true, texto: 'Eu te mostro o passo a passo!', frac: 0.75 }]} />,
    meio: (p) => <SiteReal {...p} pal={P.cobalto} titulo="No site / *da FAU.*" passos={[{ img: 'home', url: 'concursosfau.com.br', de: 0, ate: 0, digita: true }, { img: 'home', url: 'concursosfau.com.br', de: 0, ate: 1350, alvo: [104, 1870, 121, 55], zoom: 2.2 }, { img: 'concurso', url: 'concursosfau.com.br/novo/concurso/pmpal', de: 0, ate: 1300, alvo: [87, 1913, 646, 48], zoom: 1.25 }]} />,
    app: (p) => <SiteReal {...p} pal={P.vinho} titulo="Faça o / *cadastro.*" passos={[{ img: 'inscricao', url: 'concursosfau.com.br/novo/inscricao/pmpal', de: 0, ate: 0, alvo: [298, 372, 195, 48], zoom: 2.2 }, { img: 'cadastro', url: 'concursosfau.com.br/novo/inscricao/pmpal', de: 180, ate: 1000, rolaTudo: true }, { img: 'cadastro', url: 'concursosfau.com.br/novo/inscricao/pmpal', de: 1000, ate: 1150, alvo: [112, 1848, 596, 48], zoom: 1.4 }]} />,
    oferta: (p) => <MLinha {...p} pal={P.marinho} titulo="A taxa / *no boleto.*" pontos={[{ rotulo: 'FUNDAMENTAL', data: 'R$ 100' }, { rotulo: 'MÉDIO/TÉCNICO', data: 'R$ 150' }, { rotulo: 'SUPERIOR', data: 'R$ 200', nota: 'pague até 28/12' }]} />,
    fecho: (p) => <FPadrao {...p} manchete="Inscrição / *até 27/12.*" acao="Ver o passo a passo" paleta="turquesa" />,
  }, 3),
};
