// v90 · "Natal 1: O presente que dura" (fim de ano, R$ 197 em até 6x, sem prazo). Falas em roteiros/v90.json; visual em src/mundos/fimdeano.tsx.
import { montarLinha } from '../linhaDoTempo';
import { V90 } from '../mundos/fimdeano';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'presente', 'app', 'oferta', 'fecho'], {}, true, { gancho: 12, app: 20, oferta: 30, fecho: 45 });

export const Video = criarVideo({ linha, componentes: V90.cenas, transicoes: V90.transicoes, trilha: 'audio/v90/trilha.wav' });
