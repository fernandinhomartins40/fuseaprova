// v83 · parceria Portal Douglas Souza · "Douglas 1: Eu também posso" (anúncio para o Douglas divulgar). Falas em roteiros/v83.json; visual em src/douglas/videos.tsx.
import { CenaMarca } from '../comum';
import { montarLinha } from '../linhaDoTempo';
import { DOUGLAS } from '../douglas/videos';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'meio', 'app', 'oferta', 'fecho'], {}, true, { gancho: 25, oferta: 20, fecho: 45 });

export const Video = criarVideo({ linha, componentes: { ...DOUGLAS.v83.cenas, marca: CenaMarca }, transicoes: DOUGLAS.v83.transicoes, trilha: 'audio/v83/trilha.wav' });
