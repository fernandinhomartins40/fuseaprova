// v86 · "Baixe o aplicativo" (iPhone e Android) para os alunos. Falas em roteiros/v86.json; visual em src/mundos/v86.tsx.
import { montarLinha } from '../linhaDoTempo';
import { V86 } from '../mundos/v86';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'app', 'iphone', 'android', 'entrar', 'fecho'], {}, true, { gancho: 15, iphone: 20, android: 40, entrar: 20, fecho: 45 });

export const Video = criarVideo({ linha, componentes: V86.cenas, transicoes: V86.transicoes, trilha: 'audio/v86/trilha.wav' });
