// v85 · parceria Portal Douglas Souza · "Douglas 3: Comece antes" (anúncio para o Douglas divulgar). Falas em roteiros/v85.json; visual em src/douglas/videos.tsx.
import { CenaMarca } from '../comum';
import { montarLinha } from '../linhaDoTempo';
import { DOUGLAS } from '../douglas/videos';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'meio', 'app', 'oferta', 'fecho'], {}, true, { gancho: 25, oferta: 20, fecho: 45 });

export const Video = criarVideo({ linha, componentes: { ...DOUGLAS.v85.cenas, marca: CenaMarca }, transicoes: DOUGLAS.v85.transicoes, trilha: 'audio/v85/trilha.wav' });
