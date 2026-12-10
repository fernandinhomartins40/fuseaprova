// v84 · parceria Portal Douglas Souza · "Douglas 2: Como funciona" (anúncio para o Douglas divulgar). Falas em roteiros/v84.json; visual "mundos" em src/mundos/.
import { montarLinha } from '../linhaDoTempo';
import { V84 } from '../mundos/v84';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'cargo', 'licao', 'questao', 'oferta', 'fecho'], {}, true, { gancho: 25, oferta: 20, fecho: 45 });

export const Video = criarVideo({ linha, componentes: V84.cenas, transicoes: V84.transicoes, trilha: 'audio/v84/trilha.wav' });
