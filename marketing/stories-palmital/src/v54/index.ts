// v54 · série "Saiu o concurso" · 04/12 · "Como estudar?" — gerado por scripts/saiu.py (visual em src/saiu/videos.tsx)
import { CenaMarca } from '../comum';
import { montarLinha } from '../linhaDoTempo';
import { VIDEOS } from '../saiu/videos';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'meio', 'app', 'oferta', 'fecho'], {}, true, { gancho: 25, meio: 15, app: 15, oferta: 20, fecho: 45 });

export const Video = criarVideo({ linha, componentes: { ...VIDEOS.v54.cenas, marca: CenaMarca }, transicoes: VIDEOS.v54.transicoes, trilha: 'audio/v54/trilha.wav' });
