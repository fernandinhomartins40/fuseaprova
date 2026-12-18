// v88 · "Quanto vale uma vaga" (anúncio para impulsionar, R$ 197 em até 6x, sem prazo). Falas em roteiros/v88.json; visual em src/mundos/impulsionar.tsx.
import { montarLinha } from '../linhaDoTempo';
import { V88 } from '../mundos/impulsionar';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'vaga', 'app', 'oferta', 'fecho'], {}, true, { gancho: 12, app: 20, oferta: 30, fecho: 45 });

export const Video = criarVideo({ linha, componentes: V88.cenas, transicoes: V88.transicoes, trilha: 'audio/v88/trilha.wav' });
