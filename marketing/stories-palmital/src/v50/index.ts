import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import { CenaMarca } from '../comum';
import { montarLinha } from '../linhaDoTempo';
import { criarVideo } from '../Video';
import { CenaApp, CenaFecho, CenaGancho, CenaOferta, CenaRota } from './cenas';
import narracao from './narracao.json';

// V50 · "A rota até a prova" (mapa e alfinete em Palmital → estrada com 3 paradas → celular como GPS → maquininha 6x → link) — voz Raquel
export const linha = montarLinha(narracao, ['gancho', 'rota', 'app', 'oferta', 'fecho'], {}, true, { gancho: 20, rota: 20, app: 15, oferta: 20, fecho: 45 });

export const Video = criarVideo({
  linha,
  componentes: { gancho: CenaGancho, rota: CenaRota, app: CenaApp, oferta: CenaOferta, fecho: CenaFecho, marca: CenaMarca },
  transicoes: [slide({ direction: 'from-bottom' }), wipe({ direction: 'from-left' }), slide({ direction: 'from-right' }), fade()],
  trilha: 'audio/v50/trilha.wav',
});
