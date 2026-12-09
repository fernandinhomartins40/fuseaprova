import React from 'react';
import { fade } from '@remotion/transitions/fade';
import { flip } from '@remotion/transitions/flip';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import type { TransitionPresentation } from '@remotion/transitions';
import type { PropsCena } from '../comum';
import { PALETAS as P } from '../saiu/base';
import { AApp, FPadrao, ORecibo, P197 } from '../saiu/fim';
import { GConversa, GEnvelope } from '../saiu/ganchos';
import { MCaixa, MChecklist, MEscada } from '../saiu/meios';

type C = React.FC<PropsCena>;

export const CENAS: Record<string, C> = {
  abertura: (p) => <GEnvelope {...p} pal={P.petroleo} titulo="Oi, / *Douglas!*" cabecalho="Para: Douglas Souza" linhas={['O que é o Fuse Aprova', 'Para quem ele é', 'Como mostrar o app']} />,
  oque: (p) => <MCaixa {...p} pal={P.cobalto} titulo="O que é / *o Fuse Aprova.*" itens={[{ t: 'Preparatório', icone: 'livro' }, { t: 'Palmital', icone: 'cargo' }, { t: 'No celular', icone: 'celular' }]} rotulo="Fuse Aprova" />,
  quem: (p) => <GConversa {...p} pal={P.terra} titulo="Para quem / *está perdido.*" grupo="Concurso Palmital" mensagens={[{ de: 'Rosa', texto: 'Quero fazer, mas nem sei por onde começar', frac: 0.12 }, { de: 'Marcos', texto: 'Faz anos que eu não estudo', frac: 0.42 }, { de: 'Cida', texto: 'Cursinho é caro demais pra mim', frac: 0.66 }, { eu: true, texto: 'Dá pra estudar pelo celular?', frac: 0.86 }]} />,
  cargo: (p) => <AApp {...p} pal={P.petroleo} titulo="1. Escolhe / *o cargo.*" itens={[{ t: 'Escolhe o cargo', icone: 'cargo' }, { t: 'Só o que cai na prova', icone: 'alvo' }]} telas={['edital', 'cargo']} />,
  trilha: (p) => <AApp {...p} pal={P.verde} titulo="2. Segue / *a trilha.*" modo="direita" itens={[{ t: 'Trilha do cargo', icone: 'trilha' }, { t: 'Lições curtas', icone: 'raio' }, { t: 'Caminho pronto', icone: 'check' }]} telas={['trilha', 'licao']} />,
  questao: (p) => <AApp {...p} pal={P.cobalto} titulo="3. Responde / *e entende.*" itens={[{ t: '+10 mil questões', icone: 'questao' }, { t: 'Banca FAU', icone: 'alvo' }, { t: 'Explicação na hora', icone: 'explica' }]} telas={['questao', 'erro']} />,
  revisao: (p) => <AApp {...p} pal={P.ameixa} titulo="4. Revisa / *e treina.*" modo="direita" itens={[{ t: 'Revisão dos erros', icone: 'revisao' }, { t: 'Simulados', icone: 'simulado' }, { t: 'Videoaulas', icone: 'video' }]} telas={['revisao', 'simulado']} />,
  sentir: (p) => <MEscada {...p} pal={P.noite} titulo="Eu também / *posso.*" degraus={['Não sei\npor onde\ncomeçar', 'Escolhi\nmeu cargo', 'Estudo\ntodo dia']} topo={'Prova\nde Palmital'} />,
  preco: (p) => <ORecibo {...p} pal={P.marinho} titulo="Quanto / *custa.*" preco={P197} itens={['Trilha do seu cargo', '+10 mil questões', 'Simulados', 'Videoaulas']} pilula="Depois de 21/12: R$ 297" />,
  gravar: (p) => <MChecklist {...p} pal={P.grafite} titulo="Como / *gravar a tela.*" painel="Gravação" tarefas={['Celular na vertical', 'Não perturbe ligado', 'Escolha um cargo', 'Erre uma questão', 'Abra o simulado']} />,
  fecho: (p) => <FPadrao {...p} manchete="Bora juntos, / *Douglas!*" acao="fuseaprova.com.br" semBio paleta="coral" />,
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const TRANSICOES: TransitionPresentation<any>[] = [wipe({ direction: 'from-right' }), flip({ direction: 'from-right' }), slide({ direction: 'from-bottom' }), fade(), slide({ direction: 'from-right' }), wipe({ direction: 'from-bottom' })];
