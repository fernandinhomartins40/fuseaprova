// v89 · "Dez minutos por dia" (anúncio para impulsionar, R$ 197 em até 6x, sem prazo). Falas em roteiros/v89.json; visual em src/mundos/impulsionar.tsx.
import { montarLinha } from '../linhaDoTempo';
import { V89 } from '../mundos/impulsionar';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'certo', 'app', 'oferta', 'fecho'], {}, true, { gancho: 12, app: 20, oferta: 30, fecho: 45 });

export const Video = criarVideo({ linha, componentes: V89.cenas, transicoes: V89.transicoes, trilha: 'audio/v89/trilha.wav' });
