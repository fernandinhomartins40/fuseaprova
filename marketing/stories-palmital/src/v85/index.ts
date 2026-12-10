// v85 · parceria Portal Douglas Souza · "Douglas 3: Comece antes" (anúncio para o Douglas divulgar). Falas em roteiros/v85.json; visual "mundos" em src/mundos/.
import { montarLinha } from '../linhaDoTempo';
import { V85 } from '../mundos/v85';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'meio', 'app', 'oferta', 'fecho'], {}, true, { gancho: 25, oferta: 20, fecho: 45 });

export const Video = criarVideo({ linha, componentes: V85.cenas, transicoes: V85.transicoes, trilha: 'audio/v85/trilha.wav' });
