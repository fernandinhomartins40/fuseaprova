import { fade } from '@remotion/transitions/fade';
import { flip } from '@remotion/transitions/flip';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import { CenaMarca } from '../comum';
import { montarLinha } from '../linhaDoTempo';
import { criarVideo } from '../Video';
import { CenaApp, CenaFecho, CenaGancho, CenaOferta, CenaPreparar } from './cenas';
import narracao from './narracao.json';

// V51 · "Notificação" (celular vibra com as notificações do concurso → lista do preparo → celular girando com selos → seletor 1x a 6x → link) — voz Ana Alice
export const linha = montarLinha(narracao, ['gancho', 'preparar', 'app', 'oferta', 'fecho'], {}, true, { gancho: 20, preparar: 20, app: 15, oferta: 20, fecho: 45 });

export const Video = criarVideo({
  linha,
  componentes: { gancho: CenaGancho, preparar: CenaPreparar, app: CenaApp, oferta: CenaOferta, fecho: CenaFecho, marca: CenaMarca },
  transicoes: [slide({ direction: 'from-top' }), flip({ direction: 'from-left' }), wipe({ direction: 'from-bottom' }), fade()],
  trilha: 'audio/v51/trilha.wav',
});
