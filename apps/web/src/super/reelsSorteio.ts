/**
 * D51: o sorteio desenhado num canvas 1080×1920 (formato Reels) e gravado direto do canvas,
 * sem gravar a tela. A linha do tempo é pura (testada): abertura, 3 rodadas (contagem 3-2-1,
 * nomes girando e freando, ganhador) e o fechamento com os 3 ganhadores.
 */

export const LARGURA = 1080;
export const ALTURA = 1920;

const ABERTURA = 2;
const CONTAGEM = 3;
const GIRO = 4.5;
const MOSTRA = 2.5;
const RODADA = CONTAGEM + GIRO + MOSTRA;
const FECHAMENTO = 5;

export function duracaoSorteio(premios: number): number {
  return ABERTURA + premios * RODADA + FECHAMENTO;
}

export type Quadro =
  | { fase: 'abertura'; revelados: number }
  | { fase: 'contagem'; rodada: number; numero: number; revelados: number }
  | { fase: 'giro'; rodada: number; nome: string; revelados: number }
  | { fase: 'mostra'; rodada: number; nome: string; revelados: number; p: number }
  | { fase: 'fim'; revelados: number; p: number };

/** Nomes que passam no giro de cada rodada: só quem ainda está na urna, e o último é o ganhador. */
export function nomesDoGiro(nomes: string[], ganhadores: string[], aleatorio: () => number, passos = 40): string[][] {
  return ganhadores.map((g, i) => {
    const naUrna = nomes.filter((n) => !ganhadores.slice(0, i).includes(n));
    const giro = Array.from({ length: passos - 1 }, () => naUrna[Math.floor(aleatorio() * naUrna.length)] ?? g);
    return [...giro, g];
  });
}

/** O que mostrar no segundo `t` do vídeo. */
export function quadroEm(t: number, ganhadores: string[], giros: string[][]): Quadro {
  if (t < ABERTURA) return { fase: 'abertura', revelados: 0 };
  const r = Math.floor((t - ABERTURA) / RODADA);
  if (r >= ganhadores.length) return { fase: 'fim', revelados: ganhadores.length, p: Math.min(1, (t - ABERTURA - ganhadores.length * RODADA) / FECHAMENTO) };
  const dentro = t - ABERTURA - r * RODADA;
  if (dentro < CONTAGEM) return { fase: 'contagem', rodada: r, numero: CONTAGEM - Math.floor(dentro), revelados: r };
  if (dentro < CONTAGEM + GIRO) {
    const p = (dentro - CONTAGEM) / GIRO;
    const nomes = giros[r]!;
    // freia como roleta de verdade: rápido no começo, devagar no fim (easeOutCubic)
    const i = Math.min(nomes.length - 1, Math.floor((1 - (1 - p) ** 3) * nomes.length));
    return { fase: 'giro', rodada: r, nome: nomes[i]!, revelados: r };
  }
  return { fase: 'mostra', rodada: r, nome: ganhadores[r]!, revelados: r + 1, p: (dentro - CONTAGEM - GIRO) / MOSTRA };
}

/* ---------------------------------------------------------------- desenho */

const FONTE = "'Baloo 2', 'Nunito', system-ui, sans-serif";
const OURO = '#ffc233';
const LARANJA = '#ff7a1a';

function caixa(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, raio: number) {
  c.beginPath();
  c.roundRect(x, y, w, h, raio);
}

function caber(c: CanvasRenderingContext2D, texto: string, max: number, tamanho: number, peso = 800) {
  let t = tamanho;
  c.font = `${peso} ${t}px ${FONTE}`;
  while (c.measureText(texto).width > max && t > 30) {
    t -= 4;
    c.font = `${peso} ${t}px ${FONTE}`;
  }
}

/** Confete determinístico (mesmo desenho a cada quadro, só cai com o tempo). */
function confete(c: CanvasRenderingContext2D, p: number) {
  const cores = [OURO, LARANJA, '#4ade80', '#60a5fa', '#f472b6', '#ffffff'];
  for (let i = 0; i < 140; i++) {
    const x = ((i * 7919) % LARGURA) + Math.sin(p * 6 + i) * 30;
    const y = ((i * 104729) % 600) - 600 + p * (ALTURA + 700) * (0.6 + ((i * 31) % 40) / 100);
    c.save();
    c.translate(x, y);
    c.rotate(p * 8 + i);
    c.fillStyle = cores[i % cores.length]!;
    c.fillRect(-9, -5, 18, 10);
    c.restore();
  }
}

export function desenhar(c: CanvasRenderingContext2D, q: Quadro, ganhadores: string[], t: number, teste: boolean) {
  // fundo e luz que respira
  const fundo = c.createRadialGradient(LARGURA / 2, 380, 80, LARGURA / 2, 900, 1500);
  fundo.addColorStop(0, '#13205a');
  fundo.addColorStop(0.55, '#0a1230');
  fundo.addColorStop(1, '#050817');
  c.fillStyle = fundo;
  c.fillRect(0, 0, LARGURA, ALTURA);
  const luz = c.createRadialGradient(LARGURA / 2, 0, 0, LARGURA / 2, 0, 900);
  luz.addColorStop(0, `rgba(255,194,51,${0.28 + 0.1 * Math.sin(t * 2)})`);
  luz.addColorStop(1, 'rgba(255,194,51,0)');
  c.fillStyle = luz;
  c.fillRect(0, 0, LARGURA, ALTURA);

  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = OURO;
  c.font = `900 40px ${FONTE}`;
  c.fillText('SORTEIO · 3 ACESSOS', LARGURA / 2, 190);
  c.fillStyle = '#fff';
  c.font = `800 46px ${FONTE}`;
  c.fillText('Preparatório Fuse Aprova', LARGURA / 2, 250);

  // manchete
  const manchete =
    q.fase === 'abertura' ? 'Vai começar!' : q.fase === 'fim' ? 'Parabéns aos ganhadores!' : q.fase === 'mostra' ? `${q.rodada + 1}º ganhador` : `${q.rodada + 1}º acesso`;
  caber(c, manchete, 960, 96, 800);
  c.fillStyle = '#fff';
  c.fillText(manchete, LARGURA / 2, 420);

  // visor
  if (q.fase !== 'fim') {
    const vy = 540;
    const brilho = q.fase === 'mostra' ? 1 : 0;
    c.save();
    c.shadowColor = brilho ? 'rgba(255,194,51,0.8)' : 'rgba(0,0,0,0.5)';
    c.shadowBlur = brilho ? 80 : 40;
    caixa(c, 70, vy, 940, 300, 48);
    const g = c.createLinearGradient(0, vy, 0, vy + 300);
    g.addColorStop(0, brilho ? '#fff6d6' : '#ffffff');
    g.addColorStop(1, brilho ? '#ffd76a' : '#e9edf6');
    c.fillStyle = g;
    c.fill();
    c.restore();
    if (brilho) {
      c.lineWidth = 10;
      c.strokeStyle = OURO;
      caixa(c, 70, vy, 940, 300, 48);
      c.stroke();
    }
    c.fillStyle = '#10162f';
    if (q.fase === 'contagem') {
      const frac = 1 - ((t - ABERTURA) % 1);
      c.font = `900 ${200 + 60 * frac}px ${FONTE}`;
      c.fillStyle = LARANJA;
      c.fillText(String(q.numero), LARGURA / 2, vy + 160);
    } else if (q.fase === 'abertura') {
      c.font = `800 72px ${FONTE}`;
      c.fillText('Boa sorte! 🍀', LARGURA / 2, vy + 150);
    } else {
      const escala = q.fase === 'mostra' ? 1 + 0.08 * Math.max(0, 1 - q.p * 4) : 1;
      c.save();
      c.translate(LARGURA / 2, vy + 150);
      c.scale(escala, escala);
      caber(c, `@${q.nome}`, 860, 92, 900);
      c.fillText(`@${q.nome}`, 0, 0);
      c.restore();
    }
  }

  // pódio com quem já saiu
  const topo = q.fase === 'fim' ? 600 : 960;
  for (let i = 0; i < q.revelados; i++) {
    const y = topo + i * 210;
    const entra = q.fase === 'mostra' && i === q.revelados - 1 ? Math.min(1, q.p * 3) : 1;
    c.save();
    c.globalAlpha = entra;
    c.translate(0, (1 - entra) * 80);
    c.shadowColor = 'rgba(0,0,0,0.45)';
    c.shadowBlur = 40;
    caixa(c, 90, y, 900, 170, 36);
    c.fillStyle = i === 0 ? '#ffd76a' : '#ffffff';
    c.fill();
    c.restore();
    c.save();
    c.globalAlpha = entra;
    c.translate(0, (1 - entra) * 80);
    c.textAlign = 'left';
    c.fillStyle = LARANJA;
    c.font = `900 84px ${FONTE}`;
    c.fillText(`${i + 1}º`, 140, y + 88);
    c.fillStyle = '#10162f';
    caber(c, `@${ganhadores[i]}`, 640, 64, 900);
    c.fillText(`@${ganhadores[i]}`, 290, y + 88);
    c.restore();
  }

  if (q.fase === 'fim') confete(c, q.p);

  c.textAlign = 'center';
  c.fillStyle = 'rgba(255,255,255,0.75)';
  c.font = `700 38px ${FONTE}`;
  c.fillText('fuseaprova.com.br  ·  @fuseaprova', LARGURA / 2, ALTURA - 150);

  if (teste) {
    c.save();
    c.translate(LARGURA / 2, ALTURA / 2);
    c.rotate(-0.35);
    c.fillStyle = 'rgba(255,60,60,0.35)';
    c.font = `900 260px ${FONTE}`;
    c.fillText('TESTE', 0, 0);
    c.restore();
  }
}
