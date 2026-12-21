// v94s · cópia do v94 para Sengés (5-mega do piloto) · "Ano Novo 3: Mega da Virada" (sorte de 1 em 50 milhões × estudo; R$ 197 em até 6x). Falas em roteiros/v94.json; visual em src/mundos/fimdeano.tsx.
import { montarLinha } from '../linhaDoTempo';
import { V94S } from '../mundos/fimdeano';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['gancho', 'chance', 'virada', 'vida', 'app', 'oferta', 'fecho'], {}, true, { gancho: 12, chance: 16, virada: 16, vida: 20, app: 20, oferta: 30, fecho: 45 });

export const Video = criarVideo({ linha, componentes: V94S.cenas, transicoes: V94S.transicoes, trilha: 'audio/v94/trilha.wav' });
