// v91 · "Natal 2: Carta ao Papai Noel" (fim de ano, R$ 197 em até 6x, sem prazo). Falas em roteiros/v91.json; visual em src/mundos/fimdeano.tsx.
import { montarLinha } from '../linhaDoTempo';
import { V91 } from '../mundos/fimdeano';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'pedido', 'virada', 'app', 'oferta', 'fecho'], {}, true, { gancho: 12, app: 20, oferta: 30, fecho: 45 });

export const Video = criarVideo({ linha, componentes: V91.cenas, transicoes: V91.transicoes, trilha: 'audio/v91/trilha.wav' });
