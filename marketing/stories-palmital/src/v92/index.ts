// v92 · "Ano Novo 1: Contagem regressiva" (fim de ano, R$ 197 em até 6x, sem prazo). Falas em roteiros/v92.json; visual em src/mundos/fimdeano.tsx.
import { montarLinha } from '../linhaDoTempo';
import { V92 } from '../mundos/fimdeano';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'escolha', 'app', 'oferta', 'fecho'], {}, true, { gancho: 12, app: 20, oferta: 30, fecho: 45 });

export const Video = criarVideo({ linha, componentes: V92.cenas, transicoes: V92.transicoes, trilha: 'audio/v92/trilha.wav' });
