// v78 · série "Saiu o concurso" · campanha · "Concurso cultural" — gerado por scripts/saiu.py (visual em src/saiu/videos.tsx)
import { CenaMarca } from '../comum';
import { montarLinha } from '../linhaDoTempo';
import { VIDEOS } from '../saiu/videos';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'meio', 'app', 'oferta', 'fecho'], {}, true, { gancho: 25, meio: 15, app: 15, oferta: 20, fecho: 45 });

export const Video = criarVideo({ linha, componentes: { ...VIDEOS.v78.cenas, marca: CenaMarca }, transicoes: VIDEOS.v78.transicoes, trilha: 'audio/v78/trilha.wav' });
