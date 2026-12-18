// v87 · "Pare de estudar no escuro" (anúncio para impulsionar, R$ 197 em até 6x, sem prazo). Falas em roteiros/v87.json; visual em src/mundos/impulsionar.tsx.
import { montarLinha } from '../linhaDoTempo';
import { V87 } from '../mundos/impulsionar';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'erro', 'app', 'oferta', 'fecho'], {}, true, { gancho: 12, app: 20, oferta: 30, fecho: 45 });

export const Video = criarVideo({ linha, componentes: V87.cenas, transicoes: V87.transicoes, trilha: 'audio/v87/trilha.wav' });
