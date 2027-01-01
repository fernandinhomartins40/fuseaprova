// Entrada própria dos vídeos de Palmital de 2027 (bundle leve; public em tmp/public-2027, montado por scripts/palmital2027.sh).
import '../fontes';
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { montarLinha, type Narracao } from '../linhaDoTempo';
import { ALTURA, FPS, LARGURA } from '../tema';
import { criarVideo } from '../Video';
import falas from '../fuse-janeiro/j02.json';
import { DOMINGOS } from './domingos';

const narracao: Narracao = Object.fromEntries(falas.map((f) => [f.nome, [f]]));
const linha = montarLinha(narracao, ['domingos', 'inscrito', 'licao', 'oferta', 'fecho'], {}, true, { domingos: 8, oferta: 10, fecho: 24 });
const Domingos = criarVideo({ linha, componentes: DOMINGOS.cenas, transicoes: DOMINGOS.transicoes, trilha: 'audio/trilha.wav' });

registerRoot(() => <Composition id="domingos" component={Domingos} durationInFrames={linha.duracao} fps={FPS} width={LARGURA} height={ALTURA} />);
