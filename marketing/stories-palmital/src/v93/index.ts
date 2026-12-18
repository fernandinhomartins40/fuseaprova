// v93 · "Ano Novo 2: A meta que muda a vida" (fim de ano, R$ 197 em até 6x, sem prazo). Falas em roteiros/v93.json; visual em src/mundos/fimdeano.tsx.
import { montarLinha } from '../linhaDoTempo';
import { V93 } from '../mundos/fimdeano';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'meta', 'plano', 'app', 'oferta', 'fecho'], {}, true, { gancho: 12, app: 20, oferta: 30, fecho: 45 });

export const Video = criarVideo({ linha, componentes: V93.cenas, transicoes: V93.transicoes, trilha: 'audio/v93/trilha.wav' });
