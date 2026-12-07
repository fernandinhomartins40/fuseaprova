import React from 'react';
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Aviso, limita } from '../comum';
import { Efeito } from '../componentes';
import { Cabeca } from '../campanha/Cabeca';
import { cor, fonte } from '../tema';
import { Fundo } from './base';
import type { PropsMeio } from './meios';

// v81: o site real da FAU (capturas de 07/12/2026 num tablet, 820 px de largura) dentro de um tablet, com
// rolagem, zoom no botão, destaque e toque. Um passo por fala; as coordenadas são em px CSS da página capturada.

export type PassoSite = {
  img: 'home' | 'concurso' | 'inscricao' | 'cadastro';
  url: string;
  de: number;
  ate: number;
  /** [x, y, largura, altura] do botão a destacar e tocar */
  alvo?: [number, number, number, number];
  zoom?: number;
  digita?: boolean;
  /** rola durante a fala inteira (formulário), sem zoom nem toque */
  rolaTudo?: boolean;
};

const LARGURA = 820; // px CSS da página capturada
const TELA = { x: 64, y: 590, w: 952, h: 1020 }; // termina acima do Aviso (SEGURO_BASE - 110)
const ESCALA = TELA.w / LARGURA; // px do vídeo por px CSS
const BARRA = 92;
const suave = Easing.bezier(0.45, 0, 0.2, 1);

export const SiteReal: React.FC<PropsMeio & { passos: PassoSite[] }> = ({ falas, pal, titulo, passos }) => {
  const frame = useCurrentFrame();
  const atual = Math.max(0, passos.findIndex((_, i) => i === passos.length - 1 || frame < falas[i + 1].ini - 6));
  const p = passos[atual];
  const url = p.digita ? p.url.slice(0, Math.round(interpolate(frame, [falas[atual].ini + 6, falas[atual].ini + 40], [0, p.url.length], limita))) : p.url;
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={falas[0].ini} tamanho={110} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      {/* corpo do tablet, com a câmera na borda de cima */}
      <div style={{ position: 'absolute', left: TELA.x - 30, top: TELA.y - 30, width: TELA.w + 60, height: TELA.h + 60, borderRadius: 60, background: 'linear-gradient(160deg, #3A3F4B, #14161C)', boxShadow: '0 50px 90px rgba(0,0,0,0.55), inset 0 0 0 3px rgba(255,255,255,0.12)' }} />
      <div style={{ position: 'absolute', left: TELA.x + TELA.w / 2 - 7, top: TELA.y - 20, width: 14, height: 14, borderRadius: 7, background: '#0B0D12', boxShadow: 'inset 0 0 0 3px #262A33' }} />
      <div style={{ position: 'absolute', left: TELA.x, top: TELA.y, width: TELA.w, height: TELA.h, borderRadius: 32, overflow: 'hidden', background: '#fff' }}>
        {/* barra de endereço do navegador */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: BARRA, background: '#F1F3F6', borderBottom: '2px solid #E1E4EA', display: 'flex', alignItems: 'center', padding: '0 26px', zIndex: 3 }}>
          <div style={{ flex: 1, height: 60, borderRadius: 30, background: '#fff', border: '2px solid #D9DDE4', display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px', fontFamily: fonte.corpo, fontWeight: 800, fontSize: 30, color: '#30343B', whiteSpace: 'nowrap', overflow: 'hidden' }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5F6672" strokeWidth="2.6" strokeLinecap="round"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
            {url}
            {p.digita && url.length < p.url.length ? <span style={{ width: 3, height: 34, background: cor.laranja }} /> : null}
          </div>
        </div>
        {passos.map((ps, i) => (
          <Pagina key={i} passo={ps} ini={falas[i].ini} fim={falas[i].fim} visivel={interpolate(frame, [falas[i].ini - 8, falas[i].ini], [0, 1], limita) * (i < passos.length - 1 ? interpolate(frame, [falas[i + 1].ini - 8, falas[i + 1].ini], [1, 0], limita) : 1)} />
        ))}
      </div>
      {passos.map((ps, i) => (ps.alvo && !ps.rolaTudo ? <Efeito key={i} nome="pop" em={toqueDe(falas[i].ini, falas[i].fim)} volume={0.5} /> : null))}
      <Aviso />
    </Fundo>
  );
};

const toqueDe = (ini: number, fim: number) => Math.round(ini + (fim - ini) * 0.74);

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
            <div style={{ position: 'absolute', left: a[0] * ESCALA - 10, top: a[1] * ESCALA - 10, width: a[2] * ESCALA + 20, height: a[3] * ESCALA + 20, borderRadius: 26, border: `7px solid ${cor.laranjaVivo}`, boxShadow: `0 0 0 ${8 + Math.sin(frame / 5) * 4}px rgba(255,106,31,0.25)`, opacity: brilho }} />
            <div style={{ position: 'absolute', left: ox - 70, top: oy - 70, width: 140, height: 140, borderRadius: '50%', background: 'rgba(255,106,31,0.35)', transform: `scale(${0.3 + onda * 1.6})`, opacity: onda > 0 && onda < 1 ? 1 - onda : 0 }} />
            <div style={{ position: 'absolute', left: ox - 38, top: oy - 38, width: 76, height: 76, borderRadius: '50%', background: 'rgba(255,255,255,0.85)', border: '4px solid rgba(48,52,59,0.55)', boxShadow: '0 10px 24px rgba(0,0,0,0.35)', opacity: dedo, transform: `translate(${(1 - dedo) * 60}px, ${(1 - dedo) * 80}px) scale(${aperto})` }} />
          </>
        ) : null}
      </div>
    </div>
  );
};
