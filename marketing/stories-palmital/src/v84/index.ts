// v84 · parceria Portal Douglas Souza · "Douglas 2: Como funciona" (anúncio para o Douglas divulgar). Falas em roteiros/v84.json; visual em src/douglas/videos.tsx.
import { CenaMarca } from '../comum';
import { montarLinha } from '../linhaDoTempo';
import { DOUGLAS } from '../douglas/videos';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'cargo', 'licao', 'questao', 'oferta', 'fecho'], {}, true, { gancho: 25, oferta: 20, fecho: 45 });

export const Video = criarVideo({ linha, componentes: { ...DOUGLAS.v84.cenas, marca: CenaMarca }, transicoes: DOUGLAS.v84.transicoes, trilha: 'audio/v84/trilha.wav' });
