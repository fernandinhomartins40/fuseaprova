// v82 · parceria Portal Douglas Souza · vídeo explicativo para o Douglas (não é anúncio). Falas em roteiros/v82.json.
import { CenaMarca } from '../comum';
import { montarLinha } from '../linhaDoTempo';
import { CENAS, TRANSICOES } from './cenas';
import { criarVideo } from '../Video';
import narracao from './narracao.json';

export const linha = montarLinha(narracao, ['abertura', 'oque', 'quem', 'cargo', 'trilha', 'questao', 'revisao', 'sentir', 'preco', 'gravar', 'fecho'], {}, true, { abertura: 20, quem: 20, preco: 20, gravar: 30, fecho: 45 });

export const Video = criarVideo({ linha, componentes: { ...CENAS, marca: CenaMarca }, transicoes: TRANSICOES, trilha: 'audio/v82/trilha.wav' });
