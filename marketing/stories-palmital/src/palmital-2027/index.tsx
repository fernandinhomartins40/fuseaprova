// Entrada própria dos vídeos de Palmital de 2027 (bundle leve; public em tmp/public-2027, montado por scripts/palmital2027.sh).
import '../fontes';
import type { TransitionPresentation } from '@remotion/transitions';
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import type { PropsCena } from '../comum';
import { montarLinha, type Narracao } from '../linhaDoTempo';
import { ALTURA, FPS, LARGURA } from '../tema';
import { criarVideo } from '../Video';
import { A } from './a';
import { B } from './b';
import { C } from './c';
import { DOMINGOS } from './domingos';
import narracoes from './narracoes.json';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type V = { j: string; cenas: Record<string, React.FC<PropsCena>>; tr: TransitionPresentation<any>[] };
const VIDEOS: Record<string, V> = { domingos: { j: 'j02', cenas: DOMINGOS.cenas, tr: DOMINGOS.transicoes }, ...A, ...B, ...C };

const comps = Object.entries(VIDEOS).map(([id, v]) => {
  const falas = (narracoes as unknown as Record<string, Record<string, Narracao[string][number]>>)[v.j];
  const ordem = Object.keys(v.cenas).filter((c) => c !== 'marca');
  const narracao: Narracao = Object.fromEntries(ordem.map((c) => [c, [falas[c]]]));
  const linha = montarLinha(narracao, ordem, {}, true, { [ordem[0]]: 8, oferta: 10, fecho: 24 });
  return { id, linha, Video: criarVideo({ linha, componentes: v.cenas, transicoes: v.tr, trilha: `audio/trilha-${v.j}.wav` }) };
});

registerRoot(() => <>{comps.map((c) => <Composition key={c.id} id={c.id} component={c.Video} durationInFrames={c.linha.duracao} fps={FPS} width={LARGURA} height={ALTURA} />)}</>);
