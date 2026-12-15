// v86 · "Como baixar o aplicativo" (didático, iPhone e Android). Falas em roteiros/v86.json; visual em src/mundos/v86.tsx.
import { montarLinha } from '../linhaDoTempo';
import { V86 } from '../mundos/v86';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'iphone', 'android', 'entrar', 'gratis', 'app', 'fecho'], {}, true, { gancho: 15, iphone: 30, android: 30, entrar: 30, gratis: 25, fecho: 45 });

export const Video = criarVideo({ linha, componentes: V86.cenas, transicoes: V86.transicoes, trilha: 'audio/v86/trilha.wav' });
