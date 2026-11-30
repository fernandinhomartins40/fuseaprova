// v59 · série "Saiu o concurso" · 09/12 · "Edição extra" — gerado por scripts/saiu.py (visual em src/saiu/videos.tsx)
import { CenaMarca } from '../comum';
import { montarLinha } from '../linhaDoTempo';
import { VIDEOS } from '../saiu/videos';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'meio', 'app', 'oferta', 'fecho'], {}, true, { gancho: 25, meio: 15, app: 15, oferta: 20, fecho: 45 });

export const Video = criarVideo({ linha, componentes: { ...VIDEOS.v59.cenas, marca: CenaMarca }, transicoes: VIDEOS.v59.transicoes, trilha: 'audio/v59/trilha.wav' });
