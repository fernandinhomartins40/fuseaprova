import React from 'react';
import { fade } from '@remotion/transitions/fade';
import { flip } from '@remotion/transitions/flip';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import type { TransitionPresentation } from '@remotion/transitions';
import type { PropsCena } from '../comum';
import { PALETAS as P } from '../saiu/base';
import { AApp, FPadrao, OEtiqueta, ORecibo, P197 } from '../saiu/fim';
import { GBusca, GConversa, GTV } from '../saiu/ganchos';
import { MComparativo, MEscada } from '../saiu/meios';

// Anúncios da parceria com o Portal Douglas Souza (v83–v85). As falas ficam em roteiros/vNN.json.
type C = React.FC<PropsCena>;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Config = { cenas: Record<string, C>; transicoes: TransitionPresentation<any>[] };
const SITE = 'fuseaprova.com.br';

export const DOUGLAS: Record<string, Config> = {
  v83: {
    cenas: {
      gancho: (p) => <GConversa {...p} pal={P.terra} titulo="Isso não é / *pra mim?*" grupo="Família" mensagens={[{ de: 'Tia Cida', texto: 'Saiu o concurso da Prefeitura!', frac: 0.05 }, { de: 'Pedro', texto: 'Bora fazer?', frac: 0.3 }, { eu: true, texto: 'Eu nem sei por onde começar…', frac: 0.62 }]} />,
      meio: (p) => <MEscada {...p} pal={P.noite} titulo="Um passo / *de cada vez.*" degraus={['Não sei\npor onde\ncomeçar', 'Escolho\nmeu cargo', 'Estudo\ntodo dia']} topo={'Prova\nde Palmital'} />,
      app: (p) => <AApp {...p} pal={P.petroleo} titulo="O app mostra / *o caminho.*" itens={[{ t: 'Trilha do cargo', icone: 'trilha' }, { t: 'Questões da FAU', icone: 'questao' }, { t: 'Explicação no erro', icone: 'explica' }]} telas={['trilha', 'questao', 'erro']} />,
      oferta: (p) => <ORecibo {...p} pal={P.marinho} titulo="Curso / *completo.*" preco={P197} itens={['Trilha do seu cargo', '+10 mil questões', 'Simulados', 'Videoaulas']} pilula="Depois de 21/12: R$ 297" />,
      fecho: (p) => <FPadrao {...p} manchete="Eu também / *posso.*" acao={SITE} semBio paleta="coral" />,
    },
    transicoes: [wipe({ direction: 'from-right' }), flip({ direction: 'from-right' }), slide({ direction: 'from-bottom' }), fade()],
  },
  v84: {
    cenas: {
      gancho: (p) => <GBusca {...p} pal={P.cobalto} titulo="Acha / *difícil?*" consulta="como estudar pro concurso de Palmital" resultados={[{ titulo: 'Concurso Prefeitura de Palmital', texto: 'Inscrições até 27/12 · prova prevista para 21/02' }, { titulo: 'O que cai na prova do meu cargo?', texto: 'Conteúdo do edital, cargo por cargo' }, { titulo: 'Dá pra estudar pelo celular?', texto: 'Lições curtas, no seu ritmo' }]} />,
      cargo: (p) => <AApp {...p} pal={P.petroleo} titulo="1. Escolha / *o cargo.*" itens={[{ t: 'Seu cargo', icone: 'cargo' }, { t: 'Só o que cai', icone: 'alvo' }]} telas={['edital', 'cargo']} />,
      licao: (p) => <AApp {...p} pal={P.verde} titulo="2. Lições / *curtas.*" modo="direita" itens={[{ t: 'Poucos minutos', icone: 'relogio' }, { t: 'Onde estiver', icone: 'celular' }]} telas={['trilha', 'licao']} />,
      questao: (p) => <AApp {...p} pal={P.ameixa} titulo="3. Errou? / *Entendeu.*" itens={[{ t: 'Estilo FAU', icone: 'questao' }, { t: 'Explicação na hora', icone: 'explica' }]} telas={['questao', 'erro']} />,
      oferta: (p) => <OEtiqueta {...p} pal={P.marinho} titulo="Curso / *preparatório.*" preco={P197} pilula="Depois de 21/12: R$ 297" />,
      fecho: (p) => <FPadrao {...p} manchete="Comece / *hoje.*" acao={SITE} semBio paleta="turquesa" />,
    },
    transicoes: [slide({ direction: 'from-right' }), wipe({ direction: 'from-bottom' }), flip({ direction: 'from-left' }), slide({ direction: 'from-left' }), fade()],
  },
  v85: {
    cenas: {
      gancho: (p) => <GTV {...p} pal={P.marinho} titulo="Atenção, / *Palmital!*" vinheta="ATENÇÃO" selo="ATÉ 27/12" manchete="Inscrições até 27/12" sub="Concurso da Prefeitura de Palmital" letreiro="INSCRIÇÕES ATÉ 27/12   •   PROVA PREVISTA PARA 21/02   •   COMECE A ESTUDAR ANTES" doc="CONCURSO" carimbo="ATÉ 27/12" bloco={['PREPARATÓRIO', 'Fuse', 'Aprova']} />,
      meio: (p) => <MComparativo {...p} pal={P.noite} titulo="Sozinho ou / *com caminho?*" esq="Sozinho" dir="Com caminho" pares={[['Não sabe o que cai', 'Trilha do cargo'], ['Erra e não entende', 'Explicação na hora'], ['Esquece o que leu', 'Revisa os erros']]} />,
      app: (p) => <AApp {...p} pal={P.petroleo} titulo="Treine / *até a prova.*" modo="direita" itens={[{ t: 'Simulados', icone: 'simulado' }, { t: 'Revisão dos erros', icone: 'revisao' }]} telas={['simulado', 'revisao']} />,
      oferta: (p) => <OEtiqueta {...p} pal={P.vinho} titulo="Experimente / *grátis.*" preco={P197} pilula="20 questões grátis" tomPilula="verde" />,
      fecho: (p) => <FPadrao {...p} manchete="Não deixe / *pra depois.*" acao={SITE} semBio paleta="roxo" />,
    },
    transicoes: [flip({ direction: 'from-bottom' }), slide({ direction: 'from-left' }), wipe({ direction: 'from-top-left' }), fade()],
  },
};
