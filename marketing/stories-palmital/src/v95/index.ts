// v95 · "Ganhador do sorteio: Lucas Burgo" (depoimento dele, autorizado; R$ 197 em até 6x). Falas novas em roteiros/v95.json;
// a fala "lucas" é a gravação dele, e app, oferta e fecho reaproveitam a narração do v88. Visual em src/mundos/ganhador.tsx.
import { montarLinha } from '../linhaDoTempo';
import { V95 } from '../mundos/ganhador';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['abre', 'lucas', 'convite', 'app', 'oferta', 'fecho'], {}, true, { abre: 10, lucas: 10, convite: 16, app: 20, oferta: 30, fecho: 45 });

export const Video = criarVideo({ linha, componentes: V95.cenas, transicoes: V95.transicoes, trilha: 'audio/v95/trilha.wav' });
