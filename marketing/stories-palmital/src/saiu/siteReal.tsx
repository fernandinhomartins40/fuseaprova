import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Aviso, limita } from '../comum';
import { Efeito } from '../componentes';
import { Cabeca } from '../campanha/Cabeca';
import { MolduraCelular } from '../campanha/CelularApp';
import { cor, fonte } from '../tema';
import { Fundo } from './base';
import { MLinha, type PropsMeio } from './meios';

// v81: o site real da FAU (capturas de 07/12/2026 num tablet, 820 px de largura) dentro de um iPad em perspectiva,
// com rolagem, zoom no botão, destaque e toque. Um passo por fala; as coordenadas são em px CSS da página capturada.

export type PassoSite = {
  img: 'home' | 'concurso' | 'inscricao' | 'cadastro';
  /** o que o selo do passo diz (ex.: "Toque em Saiba mais") */
  rotulo: string;
  de: number;
  ate: number;
  /** [x, y, largura, altura] do botão a destacar e tocar */
  alvo?: [number, number, number, number];
  zoom?: number;
  /** digita o endereço na barra */
  digita?: boolean;
  /** rola durante a fala inteira (formulário), sem zoom nem toque */
  rolaTudo?: boolean;
};

const DOMINIO = 'concursosfau.com.br';
const LARGURA = 820; // px CSS da página capturada
const TELA = { w: 860, h: 880 };
const ESCALA = TELA.w / LARGURA; // px do vídeo por px CSS
const BEZEL = 30;
const ARO = 7;
const CORPO = { w: TELA.w + 2 * (BEZEL + ARO), h: TELA.h + 2 * (BEZEL + ARO) };
const TOPO = 600; // abaixo do título; o corpo termina acima do Aviso
const STATUS = 34;
const BARRA = STATUS + 76; // barra de status + barra do Safari
const suave = Easing.bezier(0.45, 0, 0.2, 1);
const saida = Easing.bezier(0.16, 1, 0.3, 1);

export const SiteReal: React.FC<PropsMeio & { passos: PassoSite[]; primeiro?: number }> = ({ falas, pal, titulo, passos, primeiro = 1 }) => {
  const frame = useCurrentFrame();
  const atual = Math.max(0, passos.findIndex((_, i) => i === passos.length - 1 || frame < falas[i + 1].ini - 6));
  const p = passos[atual];
  const digitado = p.digita ? DOMINIO.slice(0, Math.round(interpolate(frame, [falas[atual].ini + 6, falas[atual].ini + 36], [0, DOMINIO.length], limita))) : DOMINIO;
  const editando = !!p.digita && frame < falas[atual].ini + 44;
  // entrada: o tablet vem de baixo girando e assenta em ¾; depois balança devagar
  const e = interpolate(frame, [0, 26], [0, 1], { ...limita, easing: saida });
  const ry = -16 * (1 - e) - 8 + Math.sin(frame / 70) * 1.6;
  const rx = 10 * (1 - e) + 5 + Math.cos(frame / 95) * 0.8;
  const rz = -1.2 + Math.sin(frame / 120) * 0.4;
  const brilhoX = 28 + (frame % 300) / 12;
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={falas[0].ini} tamanho={104} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      {/* sombra no "chão", fora do 3D para não girar junto */}
      <div style={{ position: 'absolute', left: 540 - CORPO.w * 0.42, top: TOPO + CORPO.h - 30, width: CORPO.w * 0.84, height: 90, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(0,0,0,0.55), rgba(0,0,0,0))', filter: 'blur(14px)', opacity: e }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: TOPO, height: CORPO.h, perspective: 2400, perspectiveOrigin: '50% 40%' }}>
        <div style={{ position: 'absolute', left: (1080 - CORPO.w) / 2, top: 0, width: CORPO.w, height: CORPO.h, transformStyle: 'preserve-3d', opacity: e, transform: `translateY(${(1 - e) * 120}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)` }}>
          {/* espessura do alumínio (lado direito e de baixo, que a perspectiva mostra) */}
          <div style={{ position: 'absolute', inset: 0, borderRadius: 58, background: '#5E646E', transform: 'translate3d(9px, 11px, -14px)', boxShadow: '0 40px 80px rgba(0,0,0,0.45)' }} />
          {/* aro de alumínio */}
          <div style={{ position: 'absolute', inset: 0, borderRadius: 58, background: 'linear-gradient(135deg, #E4E7EC 0%, #9097A1 22%, #EEF0F3 48%, #868D97 74%, #D3D7DD 100%)', boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,0.7), inset 0 0 0 3px rgba(0,0,0,0.18)' }} />
          {/* vidro preto com a câmera */}
          <div style={{ position: 'absolute', inset: ARO, borderRadius: 52, background: '#07080B', boxShadow: 'inset 0 0 0 2px #1C1F26' }} />
          <div style={{ position: 'absolute', left: CORPO.w / 2 - 7, top: ARO + BEZEL / 2 - 7, width: 14, height: 14, borderRadius: 7, background: 'radial-gradient(circle at 35% 35%, #3A4A66, #0B0D12 60%)', boxShadow: '0 0 0 2px #15171D' }} />
          {/* botões no aro */}
          <div style={{ position: 'absolute', right: 90, top: -4, width: 120, height: 6, borderRadius: 3, background: 'linear-gradient(#C9CDD3, #7D838C)' }} />
          <div style={{ position: 'absolute', right: -4, top: 120, width: 6, height: 70, borderRadius: 3, background: 'linear-gradient(90deg, #7D838C, #C9CDD3)' }} />
          <div style={{ position: 'absolute', right: -4, top: 210, width: 6, height: 70, borderRadius: 3, background: 'linear-gradient(90deg, #7D838C, #C9CDD3)' }} />
          {/* tela */}
          <div style={{ position: 'absolute', left: ARO + BEZEL, top: ARO + BEZEL, width: TELA.w, height: TELA.h, borderRadius: 24, overflow: 'hidden', background: '#fff' }}>
            {passos.map((ps, i) => (
              <Pagina key={i} passo={ps} ini={falas[i].ini} fim={falas[i].fim} visivel={interpolate(frame, [falas[i].ini - 8, falas[i].ini], [0, 1], limita) * (i < passos.length - 1 ? interpolate(frame, [falas[i + 1].ini - 8, falas[i + 1].ini], [1, 0], limita) : 1)} />
            ))}
            <BarraSafari texto={digitado} editando={editando} />
            {/* reflexo do vidro, que corre devagar */}
            <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(115deg, rgba(255,255,255,0) ${brilhoX}%, rgba(255,255,255,0.13) ${brilhoX + 8}%, rgba(255,255,255,0) ${brilhoX + 18}%)` }} />
            <div style={{ position: 'absolute', inset: 0, boxShadow: 'inset 0 0 30px rgba(0,0,0,0.18)' }} />
          </div>
          {/* selo do passo, na frente do tablet */}
          <SeloPasso key={atual} numero={primeiro + atual} texto={p.rotulo} em={falas[atual].ini} />
        </div>
      </div>
      {passos.map((ps, i) => (ps.alvo && !ps.rolaTudo ? <Efeito key={i} nome="pop" em={toqueDe(falas[i].ini, falas[i].fim)} volume={0.5} /> : null))}
      <Aviso />
    </Fundo>
  );
};

const toqueDe = (ini: number, fim: number) => Math.round(ini + (fim - ini) * 0.74);

const icone = (d: string, op = 1) => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#2F7BF6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: op }}>
    <path d={d} />
  </svg>
);

/** Barra de status e barra de endereço do Safari no iPad: mostra só o domínio, como o Safari de verdade. */
const BarraSafari: React.FC<{ texto: string; editando: boolean }> = ({ texto, editando }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: BARRA, background: 'rgba(246,246,248,0.97)', borderBottom: '1.5px solid #DADCE0', zIndex: 3, fontFamily: '-apple-system, "SF Pro Text", system-ui, sans-serif' }}>
      <div style={{ height: STATUS, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px', fontSize: 19, fontWeight: 700, color: '#111' }}>
        <span>
          12:00&nbsp;&nbsp;<span style={{ fontWeight: 500 }}>seg. 7 de dez.</span>
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <svg width="24" height="18" viewBox="0 0 24 18" fill="#111"><path d="M12 15.5l2.6-2.6a3.7 3.7 0 0 0-5.2 0zM12 9.6c2 0 3.9.8 5.3 2.2l1.9-1.9a10.2 10.2 0 0 0-14.4 0l1.9 1.9A7.5 7.5 0 0 1 12 9.6zm0-5.3c3.4 0 6.6 1.3 9 3.7L23 6a14 14 0 0 0-22 0l2 2a12.6 12.6 0 0 1 9-3.7z" /></svg>
          100%
          <span style={{ width: 40, height: 19, borderRadius: 6, border: '2px solid rgba(0,0,0,0.45)', padding: 2 }}>
            <span style={{ display: 'block', width: '100%', height: '100%', borderRadius: 3, background: '#111' }} />
          </span>
        </span>
      </div>
      <div style={{ height: 76, display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px' }}>
        {icone('M4 5h16v14H4zM9 5v14')}
        {icone('M15 18l-6-6 6-6')}
        {icone('M9 18l6-6-6-6', 0.35)}
        <div style={{ flex: 1, margin: '0 22px', height: 52, borderRadius: 14, background: editando ? '#fff' : '#E6E6EA', boxShadow: editando ? '0 0 0 3px #2F7BF6' : 'none', display: 'flex', alignItems: 'center', justifyContent: editando ? 'flex-start' : 'center', gap: 10, padding: '0 18px', fontSize: 25, fontWeight: 500, color: '#111', position: 'relative' }}>
          {editando ? null : <span style={{ position: 'absolute', left: 18, fontSize: 21, fontWeight: 600, color: '#555' }}>AA</span>}
          {editando ? null : <svg width="18" height="20" viewBox="0 0 24 24" fill="#555"><path d="M7 10V8a5 5 0 0 1 10 0v2h1v11H6V10zm2 0h6V8a3 3 0 0 0-6 0z" /></svg>}
          <span>{texto}</span>
          {editando ? <span style={{ width: 3, height: 30, background: '#2F7BF6', opacity: Math.floor(frame / 8) % 2 ? 0 : 1 }} /> : null}
          {editando ? null : (
            <span style={{ position: 'absolute', right: 18, display: 'flex' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.4" strokeLinecap="round"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5" /></svg>
            </span>
          )}
        </div>
        {icone('M12 3v12M7 8l5-5 5 5M5 13v7h14v-7')}
        {icone('M12 5v14M5 12h14')}
        {icone('M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z')}
      </div>
    </div>
  );
};

/** Selo "1 · Digite o endereço" que flutua na frente do canto do tablet e troca a cada passo. */
const SeloPasso: React.FC<{ numero: number; texto: string; em: number }> = ({ numero, texto, em }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [em - 4, em + 10], [0, 1], { ...limita, easing: saida });
  return (
    <div style={{ position: 'absolute', left: 40, top: CORPO.h - 40, transform: `translateZ(70px) translateY(${(1 - t) * 30}px) scale(${0.9 + t * 0.1})`, transformOrigin: 'left center', opacity: t, display: 'flex', alignItems: 'center', gap: 16, padding: '12px 30px 12px 12px', borderRadius: 999, background: 'linear-gradient(180deg, #1B2340, #0E142B)', border: '2px solid rgba(255,255,255,0.16)', boxShadow: '0 18px 40px rgba(0,0,0,0.45)' }}>
      <span style={{ width: 58, height: 58, borderRadius: 29, background: cor.laranjaVivo, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontSize: 34, fontWeight: 900, boxShadow: 'inset 0 -4px 0 rgba(0,0,0,0.2)' }}>{numero}</span>
      <span style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 34, color: '#fff', whiteSpace: 'nowrap' }}>{texto}</span>
    </div>
  );
};

const Pagina: React.FC<{ passo: PassoSite; ini: number; fim: number; visivel: number }> = ({ passo, ini, fim, visivel }) => {
  const frame = useCurrentFrame();
  if (visivel <= 0) return null;
  const d = fim - ini;
  const rolaAte = passo.rolaTudo ? fim : ini + d * 0.42;
  const y = interpolate(frame, [ini, rolaAte], [passo.de, passo.ate], { ...limita, easing: suave });
  const a = passo.alvo;
  const z = a && !passo.rolaTudo ? interpolate(frame, [ini + d * 0.44, ini + d * 0.64], [1, passo.zoom ?? 1.6], { ...limita, easing: suave }) : 1;
  const toque = toqueDe(ini, fim);
  const brilho = a ? interpolate(frame, [ini + d * 0.5, ini + d * 0.6], [0, 1], limita) : 0;
  const onda = interpolate(frame, [toque, toque + 16], [0, 1], limita);
  const dedo = interpolate(frame, [toque - 14, toque - 2], [0, 1], limita) * interpolate(frame, [toque + 14, toque + 24], [1, 0], limita);
  const aperto = interpolate(frame, [toque - 3, toque, toque + 5], [1, 0.82, 1], limita);
  const [ox, oy] = a ? [(a[0] + a[2] / 2) * ESCALA, (a[1] + a[3] / 2) * ESCALA] : [0, 0];
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: BARRA, bottom: 0, overflow: 'hidden', opacity: visivel }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: LARGURA * ESCALA, transformOrigin: `${ox}px ${oy}px`, transform: `translateY(${-y * ESCALA}px) scale(${z})` }}>
        <Img src={staticFile(`img/fau/${passo.img}.jpg`)} style={{ width: LARGURA * ESCALA, display: 'block' }} />
        {a ? (
          <>
            <div style={{ position: 'absolute', left: a[0] * ESCALA - 8, top: a[1] * ESCALA - 8, width: a[2] * ESCALA + 16, height: a[3] * ESCALA + 16, borderRadius: 18, border: `5px solid ${cor.laranjaVivo}`, boxShadow: `0 0 0 ${7 + Math.sin(frame / 5) * 3}px rgba(255,106,31,0.25)`, opacity: brilho }} />
            <Toque x={ox} y={oy} dedo={dedo} onda={onda} aperto={aperto} />
          </>
        ) : null}
      </div>
    </div>
  );
};

/** Indicador de toque (círculo cinza translúcido, como a gravação de tela do iOS) com a onda laranja. */
const Toque: React.FC<{ x: number; y: number; dedo: number; onda: number; aperto?: number }> = ({ x, y, dedo, onda, aperto = 1 }) => (
  <>
    <div style={{ position: 'absolute', left: x - 60, top: y - 60, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,106,31,0.35)', transform: `scale(${0.3 + onda * 1.6})`, opacity: onda > 0 && onda < 1 ? 1 - onda : 0 }} />
    <div style={{ position: 'absolute', left: x - 34, top: y - 34, width: 68, height: 68, borderRadius: '50%', background: 'rgba(120,124,132,0.45)', border: '3px solid rgba(255,255,255,0.9)', boxShadow: '0 8px 20px rgba(0,0,0,0.3)', opacity: dedo, transform: `translate(${(1 - dedo) * 60}px, ${(1 - dedo) * 80}px) scale(${aperto})` }} />
  </>
);

/**
 * Oferta do v81 em dois tempos: a taxa no boleto (1ª fala) e, antes do fecho, o Encontre o seu cargo do app
 * (2ª fala), com as telas reais de fuseaprova.com.br/descubra-seu-cargo capturadas em 07/12.
 */
export const TaxaECargo: React.FC<PropsMeio & { pontos: { rotulo: string; data: string; nota?: string }[]; palCargo: PropsMeio['pal'] }> = (props) => {
  const { falas, palCargo } = props;
  const frame = useCurrentFrame();
  const troca = falas[1].ini;
  const a = interpolate(frame, [troca - 10, troca], [1, 0], limita);
  return (
    <AbsoluteFill>
      {a > 0 ? (
        <AbsoluteFill style={{ opacity: a }}>
          <MLinha {...props} falas={[falas[0]]} />
        </AbsoluteFill>
      ) : null}
      {a < 1 ? (
        <AbsoluteFill style={{ opacity: 1 - a }}>
          <CargoNoApp ini={troca} fim={falas[1].fim} pal={palCargo} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

const CargoNoApp: React.FC<{ ini: number; fim: number; pal: PropsMeio['pal'] }> = ({ ini, fim, pal }) => {
  const frame = useCurrentFrame();
  const d = fim - ini;
  const e = interpolate(frame, [ini, ini + 24], [0, 1], { ...limita, easing: saida });
  const toque = Math.round(ini + d * 0.42);
  const segunda = interpolate(frame, [toque + 8, toque + 16], [0, 1], limita);
  const dedo = interpolate(frame, [toque - 14, toque - 2], [0, 1], limita) * interpolate(frame, [toque + 10, toque + 18], [1, 0], limita);
  const onda = interpolate(frame, [toque, toque + 16], [0, 1], limita);
  const tela = (n: number, op: number) => (
    <div style={{ position: 'absolute', inset: 0, opacity: op, background: '#FBF8F2', paddingTop: 50 }}>
      <Img src={staticFile(`img/fau/app-cargo-${n}.jpg`)} style={{ width: 390, display: 'block' }} />
    </div>
  );
  return (
    <Fundo p={pal}>
      <Cabeca texto="Na dúvida, / *encontre o seu cargo.*" em={ini} tamanho={92} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 540, display: 'flex', justifyContent: 'center', perspective: 2200 }}>
        <div style={{ opacity: e, transform: `translateY(${(1 - e) * 120}px) rotateY(${10 * (1 - e) + 7 + Math.sin(frame / 70) * 1.5}deg) rotateX(${4 + Math.cos(frame / 90)}deg) rotateZ(1deg)` }}>
          <MolduraCelular largura={460} base={390} fundo="#FBF8F2">
            {tela(1, 1 - segunda)}
            {tela(2, segunda)}
            {/* toque em "Me ajude a descobrir" (px CSS da captura de 390 de largura) */}
            <Toque x={195} y={50 + 442} dedo={dedo} onda={onda} />
          </MolduraCelular>
        </div>
      </div>
      <Efeito nome="pop" em={toque} volume={0.5} />
      <Aviso />
    </Fundo>
  );
};
