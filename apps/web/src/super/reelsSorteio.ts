/**
 * D51: o vídeo do sorteio, desenhado num canvas 1080×1920 (Reels) com a marca Fuse Aprova e
 * gravado direto do canvas. A linha do tempo é pura (testada): abertura com o logo, 3 rodadas
 * (contagem 3-2-1 e o ganhador aparece direto, com a foto) e o pódio final. Sem nomes girando:
 * o dono achou que causaria estranheza em quem assiste.
 */

export const LARGURA = 1080;
export const ALTURA = 1920;

const ABERTURA = 3;
const CONTAGEM = 3;
const MOSTRA = 4;
const RODADA = CONTAGEM + MOSTRA;
const FECHAMENTO = 7;

export function duracaoSorteio(premios: number): number {
  return ABERTURA + premios * RODADA + FECHAMENTO;
}

export type Quadro =
  | { fase: 'abertura'; p: number; revelados: number }
  | { fase: 'contagem'; rodada: number; numero: number; pNumero: number; revelados: number }
  | { fase: 'mostra'; rodada: number; nome: string; revelados: number; p: number }
  | { fase: 'fim'; revelados: number; p: number };

/** O que mostrar no segundo `t` do vídeo. */
export function quadroEm(t: number, ganhadores: string[]): Quadro {
  if (t < ABERTURA) return { fase: 'abertura', p: t / ABERTURA, revelados: 0 };
  const r = Math.floor((t - ABERTURA) / RODADA);
  if (r >= ganhadores.length) return { fase: 'fim', revelados: ganhadores.length, p: Math.min(1, (t - ABERTURA - ganhadores.length * RODADA) / FECHAMENTO) };
  const dentro = t - ABERTURA - r * RODADA;
  if (dentro < CONTAGEM) return { fase: 'contagem', rodada: r, numero: CONTAGEM - Math.floor(dentro), pNumero: dentro % 1, revelados: r };
  return { fase: 'mostra', rodada: r, nome: ganhadores[r]!, revelados: r + 1, p: (dentro - CONTAGEM) / MOSTRA };
}

/* =============================================================== desenho */

export type Perfil = { nome: string | null; foto: HTMLImageElement | null };
export type Imagens = { logo: HTMLImageElement | null; capiFesta: HTMLImageElement | null; capiTorcida: HTMLImageElement | null; coroa: HTMLImageElement | null };

const FONTE = "'Baloo 2', 'Nunito', system-ui, sans-serif";
const LARANJA = '#FF6A1F';
const LARANJA_ESC = '#D9480F';
const TEAL = '#0F7C86';
const TINTA = '#2D2F36';
const OURO = '#FFC233';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const saidaVolta = (p: number) => {
  const c = 1.70158;
  return 1 + (c + 1) * (p - 1) ** 3 + c * (p - 1) ** 2;
};
const saida3 = (p: number) => 1 - (1 - clamp(p)) ** 3;
const trecho = (p: number, de: number, ate: number) => clamp((p - de) / (ate - de));

function texto(c: CanvasRenderingContext2D, t: string, x: number, y: number, tamanho: number, cor: string, peso = 800, max = 960) {
  let tam = tamanho;
  c.font = `${peso} ${tam}px ${FONTE}`;
  while (c.measureText(t).width > max && tam > 28) {
    tam -= 3;
    c.font = `${peso} ${tam}px ${FONTE}`;
  }
  c.fillStyle = cor;
  c.fillText(t, x, y);
}

function imagem(c: CanvasRenderingContext2D, img: HTMLImageElement | null, cx: number, cy: number, largura: number) {
  if (!img || !img.naturalWidth) return;
  const h = (largura * img.naturalHeight) / img.naturalWidth;
  c.drawImage(img, cx - largura / 2, cy - h / 2, largura, h);
}

/** Fundo da marca: creme quente, raios girando em laranja, bolhas suaves e grão. */
function fundo(c: CanvasRenderingContext2D, t: number) {
  const g = c.createLinearGradient(0, 0, 0, ALTURA);
  g.addColorStop(0, '#FFF1E8');
  g.addColorStop(0.55, '#FFE2CC');
  g.addColorStop(1, '#FFC9A3');
  c.fillStyle = g;
  c.fillRect(0, 0, LARGURA, ALTURA);
  c.save();
  c.translate(LARGURA / 2, 760);
  c.rotate(t * 0.08);
  c.fillStyle = 'rgba(255,106,31,0.07)';
  for (let i = 0; i < 16; i++) {
    c.rotate((Math.PI * 2) / 16);
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(-90, -1700);
    c.lineTo(90, -1700);
    c.closePath();
    c.fill();
  }
  c.restore();
  for (let i = 0; i < 7; i++) {
    const x = ((i * 389) % LARGURA) + Math.sin(t * 0.5 + i) * 40;
    const y = ((i * 677) % ALTURA) + Math.cos(t * 0.4 + i * 2) * 50;
    const r = 60 + ((i * 53) % 90);
    c.fillStyle = i % 2 ? 'rgba(15,124,134,0.07)' : 'rgba(255,194,51,0.14)';
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
  // grão leve (determinístico por quadro)
  c.fillStyle = 'rgba(80,40,10,0.035)';
  const s = Math.floor(t * 30);
  for (let i = 0; i < 900; i++) c.fillRect((i * 7919 + s * 131) % LARGURA, (i * 104729 + s * 977) % ALTURA, 2, 2);
}

function cabecalho(c: CanvasRenderingContext2D, img: Imagens, entrada: number) {
  const e = saidaVolta(clamp(entrada));
  c.save();
  c.globalAlpha = clamp(entrada * 2);
  c.translate(LARGURA / 2, 180);
  c.scale(0.6 + 0.4 * e, 0.6 + 0.4 * e);
  imagem(c, img.logo, 0, 0, 520);
  c.restore();
  // selo "SORTEIO OFICIAL"
  c.save();
  c.globalAlpha = clamp(entrada * 2 - 0.4);
  c.fillStyle = TEAL;
  c.beginPath();
  c.roundRect(LARGURA / 2 - 230, 330, 460, 78, 39);
  c.fill();
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  texto(c, 'SORTEIO OFICIAL', LARGURA / 2, 371, 46, '#fff', 900);
  c.restore();
}

function avatar(c: CanvasRenderingContext2D, usuario: string, perfil: Perfil | undefined, cx: number, cy: number, raio: number, anel: string) {
  c.save();
  c.shadowColor = 'rgba(217,72,15,0.35)';
  c.shadowBlur = raio * 0.5;
  c.fillStyle = anel;
  c.beginPath();
  c.arc(cx, cy, raio + raio * 0.12, 0, Math.PI * 2);
  c.fill();
  c.restore();
  c.save();
  c.beginPath();
  c.arc(cx, cy, raio, 0, Math.PI * 2);
  c.clip();
  if (perfil?.foto?.naturalWidth) {
    c.drawImage(perfil.foto, cx - raio, cy - raio, raio * 2, raio * 2);
  } else {
    const g = c.createLinearGradient(cx - raio, cy - raio, cx + raio, cy + raio);
    g.addColorStop(0, LARANJA);
    g.addColorStop(1, TEAL);
    c.fillStyle = g;
    c.fillRect(cx - raio, cy - raio, raio * 2, raio * 2);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const ini = usuario.replace(/[^a-z0-9]/gi, '').slice(0, 2).toUpperCase();
    texto(c, ini, cx, cy + raio * 0.06, raio * 0.95, '#fff', 900);
  }
  c.restore();
}

function confete(c: CanvasRenderingContext2D, p: number, origemY: number, quantos: number, explosao: boolean) {
  const cores = [LARANJA, OURO, TEAL, '#4CBF73', '#1D6FE0', '#F0484D'];
  for (let i = 0; i < quantos; i++) {
    const ang = ((i * 137.5) % 360) * (Math.PI / 180);
    const vel = 500 + ((i * 97) % 700);
    const x = explosao ? LARGURA / 2 + Math.cos(ang) * vel * p : ((i * 7919) % LARGURA) + Math.sin(p * 9 + i) * 40;
    const y = explosao ? origemY + Math.sin(ang) * vel * p + 900 * p * p : ((i * 104729) % 700) - 700 + p * (ALTURA + 900) * (0.55 + ((i * 31) % 45) / 100);
    c.save();
    c.globalAlpha = explosao ? clamp(1.4 - p * 1.4) : 1;
    c.translate(x, y);
    c.rotate(p * 10 + i);
    c.fillStyle = cores[i % cores.length]!;
    if (i % 3) c.fillRect(-10, -6, 20, 12);
    else {
      c.beginPath();
      c.arc(0, 0, 8, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }
}

/** Ganhadores já revelados, em cartõezinhos no pé da tela durante as rodadas. */
function revelados(c: CanvasRenderingContext2D, ganhadores: string[], n: number, perfis: Map<string, Perfil>) {
  for (let i = 0; i < n; i++) {
    const y = 1500 + i * 120;
    c.save();
    c.shadowColor = 'rgba(0,0,0,0.12)';
    c.shadowBlur = 20;
    c.fillStyle = '#fff';
    c.beginPath();
    c.roundRect(150, y - 48, 780, 96, 48);
    c.fill();
    c.restore();
    avatar(c, ganhadores[i]!, perfis.get(ganhadores[i]!), 200, y, 36, i === 0 ? OURO : LARANJA);
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    texto(c, `${i + 1}º`, 260, y + 2, 46, LARANJA_ESC, 900);
    texto(c, `@${ganhadores[i]}`, 340, y + 2, 44, TINTA, 800, 560);
  }
}

export function desenhar(c: CanvasRenderingContext2D, q: Quadro, ganhadores: string[], t: number, teste: boolean, perfis: Map<string, Perfil>, img: Imagens) {
  c.save();
  fundo(c, t);
  c.textAlign = 'center';
  c.textBaseline = 'middle';

  if (q.fase === 'abertura') {
    cabecalho(c, img, q.p * 1.6);
    const e = saida3(trecho(q.p, 0.25, 0.8));
    c.globalAlpha = e;
    texto(c, '3 acessos ao preparatório', LARGURA / 2, 560 - 40 * (1 - e), 76, TINTA, 800);
    texto(c, 'do concurso da Prefeitura de Palmital', LARGURA / 2, 650 - 40 * (1 - e), 50, TEAL, 700);
    c.globalAlpha = 1;
    const capi = saidaVolta(trecho(q.p, 0.35, 1));
    imagem(c, img.capiTorcida, LARGURA / 2, 1250 + 500 * (1 - capi), 600);
  } else if (q.fase !== 'fim') {
    cabecalho(c, img, 1);
    const rodada = q.rodada + 1;
    texto(c, q.fase === 'mostra' ? `${rodada}º sorteado` : `Vai sair o ${rodada}º acesso`, LARGURA / 2, 500, 70, TINTA, 800);

    if (q.fase === 'contagem') {
      const e = saidaVolta(clamp(q.pNumero * 2.2));
      c.save();
      c.translate(LARGURA / 2, 900);
      c.scale(0.4 + 0.6 * e, 0.4 + 0.6 * e);
      c.globalAlpha = clamp(1.6 - q.pNumero * 1.6) + 0.3;
      c.shadowColor = 'rgba(217,72,15,0.45)';
      c.shadowBlur = 60;
      c.fillStyle = LARANJA;
      c.beginPath();
      c.arc(0, 0, 250, 0, Math.PI * 2);
      c.fill();
      c.shadowBlur = 0;
      c.strokeStyle = OURO;
      c.lineWidth = 22;
      c.beginPath();
      c.arc(0, 0, 250, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - q.pNumero));
      c.stroke();
      texto(c, String(q.numero), 0, 16, 320, '#fff', 900);
      c.restore();
    } else {
      // revelação: clarão, foto que salta, nome e confete
      const flash = clamp(1 - q.p * 5);
      const e = saidaVolta(clamp(q.p * 2.5));
      c.save();
      c.translate(LARGURA / 2, 820);
      c.scale(e, e);
      const brilho = c.createRadialGradient(0, 0, 50, 0, 0, 420);
      brilho.addColorStop(0, 'rgba(255,194,51,0.55)');
      brilho.addColorStop(1, 'rgba(255,194,51,0)');
      c.fillStyle = brilho;
      c.beginPath();
      c.arc(0, 0, 420, 0, Math.PI * 2);
      c.fill();
      avatar(c, q.nome, perfis.get(q.nome), 0, 0, 210, OURO);
      c.restore();
      const n = saida3(clamp(q.p * 2.5 - 0.3));
      c.globalAlpha = n;
      texto(c, `@${q.nome}`, LARGURA / 2, 1130 + 30 * (1 - n), 96, LARANJA_ESC, 900, 940);
      const nome = perfis.get(q.nome)?.nome;
      if (nome) texto(c, nome, LARGURA / 2, 1225, 52, TINTA, 700, 900);
      texto(c, 'Parabéns! 🎉', LARGURA / 2, nome ? 1310 : 1240, 60, TEAL, 800);
      c.globalAlpha = 1;
      confete(c, clamp(q.p * 1.2), 820, 120, true);
      if (flash > 0) {
        c.fillStyle = `rgba(255,255,255,${flash * 0.85})`;
        c.fillRect(0, 0, LARGURA, ALTURA);
      }
    }
    // Antes do 1º ganhador o pé da tela fica vazio: a Capi torce ali.
    if (q.fase === 'contagem' && q.revelados === 0) imagem(c, img.capiTorcida, LARGURA / 2, 1560, 380);
    revelados(c, ganhadores, q.fase === 'mostra' ? q.revelados - 1 : q.revelados, perfis);
  } else {
    podio(c, q.p, ganhadores, perfis, img, t);
  }

  // rodapé fixo
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  texto(c, 'fuseaprova.com.br  ·  @fuseaprova', LARGURA / 2, ALTURA - 60, 40, TEAL, 800);

  if (teste) {
    c.save();
    c.translate(LARGURA / 2, ALTURA / 2);
    c.rotate(-0.35);
    texto(c, 'TESTE', 0, 0, 280, 'rgba(220,38,38,0.28)', 900);
    c.restore();
  }
  c.restore();
}

/** Pódio final: 2º à esquerda, 1º no centro (mais alto, coroa), 3º à direita, com as fotos. */
function podio(c: CanvasRenderingContext2D, p: number, ganhadores: string[], perfis: Map<string, Perfil>, img: Imagens, t: number) {
  cabecalho(c, img, 1);
  const titulo = saida3(trecho(p, 0, 0.15));
  c.globalAlpha = titulo;
  texto(c, 'Os ganhadores!', LARGURA / 2, 490, 96, TINTA, 900);
  c.globalAlpha = 1;
  const lugares = [
    { i: 1, x: 220, alt: 290, cor: '#E9EDF5', anel: '#C9CED8', atraso: 0.1 },
    { i: 0, x: 540, alt: 400, cor: OURO, anel: OURO, atraso: 0.22 },
    { i: 2, x: 860, alt: 220, cor: '#FFD9BF', anel: LARANJA, atraso: 0.34 },
  ];
  const chao = 1460;
  for (const l of lugares) {
    const g = ganhadores[l.i];
    if (!g) continue;
    const e = saidaVolta(trecho(p, l.atraso, l.atraso + 0.18));
    const alt = l.alt * clamp(e, 0, 1.08);
    c.save();
    c.shadowColor = 'rgba(0,0,0,0.15)';
    c.shadowBlur = 30;
    c.fillStyle = l.cor;
    c.beginPath();
    c.roundRect(l.x - 150, chao - alt, 300, alt, [28, 28, 0, 0]);
    c.fill();
    c.restore();
    c.globalAlpha = clamp(e);
    texto(c, `${l.i + 1}º`, l.x, chao - alt + 130, 110, l.i === 0 ? '#8A5A00' : LARANJA_ESC, 900);
    const a = saidaVolta(trecho(p, l.atraso + 0.12, l.atraso + 0.3));
    c.globalAlpha = clamp(a);
    const raio = l.i === 0 ? 120 : 100;
    const cy = chao - alt - raio - 30 - 200 * (1 - clamp(a));
    avatar(c, g, perfis.get(g), l.x, cy, raio, l.anel);
    if (l.i === 0 && img.coroa) {
      c.save();
      c.translate(l.x, cy - raio - 40 + Math.sin(t * 3) * 6);
      c.rotate(-0.12);
      imagem(c, img.coroa, 0, 0, 150);
      c.restore();
    }
    texto(c, `@${g}`, l.x, chao - alt + 40, 38, TINTA, 900, 280);
    c.globalAlpha = 1;
  }
  const capi = saidaVolta(trecho(p, 0.5, 0.7));
  imagem(c, img.capiFesta, LARGURA / 2, 1660 + 300 * (1 - capi), 240);
  const cta = saida3(trecho(p, 0.6, 0.75));
  c.globalAlpha = cta;
  texto(c, 'Vamos chamar vocês no Direct!', LARGURA / 2, 580, 50, TEAL, 800);
  c.globalAlpha = 1;
  confete(c, (p * 1.6) % 1, 0, 160, false);
}
