// v80 · série "Saiu o concurso" · campanha · "O grupo" — gerado por scripts/saiu.py (visual em src/saiu/videos.tsx)
import { montarLinha } from '../linhaDoTempo';
import { VIDEOS } from '../saiu/videos';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'meio', 'app', 'oferta', 'fecho'], {}, false, { gancho: 25, meio: 15, app: 15, oferta: 20, fecho: 45 });

export const Video = criarVideo({ linha, componentes: { ...VIDEOS.v80.cenas }, transicoes: VIDEOS.v80.transicoes, trilha: 'audio/v80/trilha.wav' });
