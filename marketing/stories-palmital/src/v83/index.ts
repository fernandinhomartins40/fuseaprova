// v83 · parceria Portal Douglas Souza · "Douglas 1: Eu também posso". Falas em roteiros/v83.json; visual "mundos" em src/mundos/v83.tsx.
import { montarLinha } from '../linhaDoTempo';
import { V83 } from '../mundos/v83';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'meio', 'app', 'oferta', 'fecho'], {}, true, { gancho: 25, oferta: 20, fecho: 45 });

export const Video = criarVideo({ linha, componentes: V83.cenas, transicoes: V83.transicoes, trilha: 'audio/v83/trilha.wav' });
