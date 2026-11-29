import { fade } from '@remotion/transitions/fade';
import { flip } from '@remotion/transitions/flip';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import { CenaMarca } from '../comum';
import { montarLinha } from '../linhaDoTempo';
import { criarVideo } from '../Video';
import { CenaApp, CenaFecho, CenaGancho, CenaOferta, CenaPreparar } from './cenas';
import narracao from './narracao.json';

// V49 · "Plantão" (TV liga no PLANTÃO: saiu o concurso → 3 cartas do preparo → celular com as telas → cartão e 6 parcelas → link) — voz Lucas
export const linha = montarLinha(narracao, ['gancho', 'preparar', 'app', 'oferta', 'fecho'], {}, true, { gancho: 25, preparar: 15, app: 15, oferta: 20, fecho: 45 });

export const Video = criarVideo({
  linha,
  componentes: { gancho: CenaGancho, preparar: CenaPreparar, app: CenaApp, oferta: CenaOferta, fecho: CenaFecho, marca: CenaMarca },
  transicoes: [wipe({ direction: 'from-right' }), flip({ direction: 'from-right' }), slide({ direction: 'from-bottom' }), fade()],
  trilha: 'audio/v49/trilha.wav',
});
