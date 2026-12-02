import React from 'react';
import { Img, interpolate, random, staticFile, useCurrentFrame } from 'remotion';
import { Aviso, limita, PropsCena } from '../comum';
import { Efeito, useMola } from '../componentes';
import { Cabeca } from '../campanha/Cabeca';
import { cor, fonte } from '../tema';
import { Fundo, Icone, ICONES, Paleta, sai } from './base';

// Cenas da campanha de dezembro (D51): "estude grátis" e o concurso cultural do Instagram.
// Motion (pedido do dono, 01/12): pullback, track matte, glitch na virada, split text no tempo da voz,
// parallax entre camadas, rastro (blur) nos movimentos rápidos, glow no que importa e som em cada movimento.

type Props = PropsCena & { pal: Paleta; titulo: string };

/** Glitch da virada: fatias deslocadas com separação de cor nos primeiros quadros da cena. */
export const Glitch: React.FC<{ ini?: number; dur?: number }> = ({ ini = 0, dur = 9 }) => {
  const frame = useCurrentFrame();
  const f = frame - ini;
  if (f < 0 || f > dur) return null;
  const k = 1 - f / dur;
  return (
    <>
      {Array.from({ length: 7 }, (_, i) => {
        const y = random(`gy${i}-${f}`) * 1920;
        const h = 20 + random(`gh${i}-${f}`) * 120;
        const dx = (random(`gx${i}-${f}`) - 0.5) * 220 * k;
        return (
          <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: y, height: h, transform: `translateX(${dx}px)`, background: i % 2 ? 'rgba(255,0,80,0.22)' : 'rgba(0,229,255,0.22)', mixBlendMode: 'screen' }} />
        );
      })}
      <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: f < 2 ? 0.35 * k : 0 }} />
    </>
  );
};

/** Palavra gigante que vira janela (track matte) para as telas do app; a câmera recua (pullback) até mostrar tudo. */
export const GMatte: React.FC<Props & { palavra: string; legenda: string }> = ({ falas, pal, titulo, palavra, legenda }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  // pullback: começa colado numa letra e recua com freio
  const recua = interpolate(frame, [0, a.ini + 26], [0, 1], { ...limita, easing: (x) => 1 - (1 - x) ** 4 });
  const escala = interpolate(recua, [0, 1], [5.2, 1]);
  const rastro = Math.abs(escala - interpolate(Math.max(0, frame - 1), [0, a.ini + 26], [5.2, 1], { ...limita, easing: (x) => 1 - (1 - x) ** 4 })) * 30;
  const desliza = frame * 1.6;
  const telas = ['real-trilha', 'real-acerto', 'real-revisao', 'real-simulado', 'real-inicio', 'real-liga'];
  const leg = useMola(a.ini + 30, { damping: 14, stiffness: 150 });
  const brilho = interpolate(frame, [a.ini + 26, a.ini + 56], [-30, 130], limita);
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini + 20} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <div style={{ position: 'absolute', left: 0, top: 640, width: 1080, height: 620, transform: `scale(${escala})`, transformOrigin: '50% 48%', filter: `blur(${Math.min(10, rastro)}px)` }}>
        {/* glow atrás das letras */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 290, letterSpacing: -4, lineHeight: 1, paddingTop: 40, color: pal.destaque, filter: 'blur(40px)', opacity: 0.55 }}>{palavra}</div>
        {/* janela (track matte): a palavra recorta as telas do app, que correm por dentro em parallax */}
        {[0, 1].map((faixa) => (
          <div
            key={faixa}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: fonte.display,
              fontWeight: 800,
              fontSize: 290,
              letterSpacing: -4,
              lineHeight: 1,
              paddingTop: 40,
              color: 'transparent',
              backgroundImage: telas.map((t) => `url(${staticFile(`telas/${t}.png`)})`).join(', '),
              backgroundSize: '200px auto',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: telas.map((_, i) => `${((i * 210 + desliza * (faixa ? 1.5 : 1)) % 1260) - 180}px ${faixa ? 330 : 60}px`).join(', '),
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              clipPath: faixa ? 'inset(50% 0 0 0)' : 'inset(0 0 50% 0)',
            }}
          >
            {palavra}
          </div>
        ))}
        {/* contorno das letras e reflexo que passa */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 290, letterSpacing: -4, lineHeight: 1, paddingTop: 40, color: 'transparent', WebkitTextStroke: '5px #fff', backgroundImage: `linear-gradient(105deg, transparent ${brilho - 10}%, rgba(255,255,255,0.85) ${brilho}%, transparent ${brilho + 10}%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>
          {palavra}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center' }}>
        <div style={{ padding: '20px 40px 16px', borderRadius: 999, background: 'linear-gradient(180deg, #FFFFFF, #EEF1F7)', boxShadow: `0 24px 44px rgba(0,0,0,0.45), 0 0 60px ${pal.destaque}66`, fontFamily: fonte.display, fontWeight: 800, fontSize: 52, color: cor.tinta, whiteSpace: 'nowrap', transform: `translateY(${(1 - leg) * 160}px) scale(${interpolate(leg, [0, 1], [0.8, 1])})`, opacity: Math.min(1, leg * 2) }}>
          {legenda}
        </div>
      </div>
      <Glitch ini={a.ini + 24} dur={8} />
      <Efeito nome="whoosh" em={0} volume={0.45} />
      <Efeito nome="pop" em={a.ini + 24} volume={0.5} />
      <Efeito nome="ding" em={a.ini + 30} volume={0.45} />
      <Aviso />
    </Fundo>
  );
};

/* Post numa rede social genérica: o comentário é digitado palavra por palavra no tempo da voz ---------------- */
const Coracao = 'M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3.2 4.5 6.9 4.5c2 0 3.5 1.1 5.1 3 1.6-1.9 3.1-3 5.1-3 3.7 0 6 3.7 4.5 7.2C19.5 16.4 12 21 12 21z';
const Balao = 'M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5.1A8 8 0 1 1 21 12z';
const Aviao = 'M22 3L11 13M22 3l-7 18-4-8-8-4z';

export const MSocial: React.FC<Props & { passos: { t: string; icone: string }[]; comentario: string }> = ({ falas, pal, titulo, passos, comentario }) => {
  const frame = useCurrentFrame();
  const ini = falas[0].ini;
  const fim = falas[falas.length - 1].fim;
  const cel = useMola(ini - 8, { damping: 15, stiffness: 110 });
  const qs = passos.map((_, i) => Math.round(ini + 6 + ((fim - ini - 20) * i) / passos.length));
  // split text: as palavras do comentário entram no ritmo da fala
  const palavras = comentario.split(' ');
  const digita = interpolate(frame, [qs[1] ?? ini, (qs[3] ?? fim) - 6], [0, palavras.length], limita);
  const curtiu = frame >= (qs[0] ?? ini) + 6;
  const pulsa = useMola((qs[0] ?? ini) + 6, { damping: 7, stiffness: 260 });
  const story = useMola(qs[3] ?? fim, { damping: 13, stiffness: 120 });
  const tilt = Math.sin(frame / 40) * 3;
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={ini} tamanho={110} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      {/* celular (camada do fundo, mais lenta) */}
      <div style={{ position: 'absolute', left: 80, top: 650, transform: `translateY(${(1 - cel) * 1100 + Math.sin(frame / 26) * 6}px) perspective(1600px) rotateY(${12 + tilt}deg)` }}>
        <div style={{ width: 470, height: 960, borderRadius: 72, padding: 14, background: 'linear-gradient(145deg, #6B6F7A 0%, #1D1F24 38%, #0E0F12 62%, #454953 100%)', boxShadow: '0 0 0 2px rgba(255,255,255,0.18) inset, 0 60px 100px rgba(0,0,0,0.55)' }}>
          <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 60, overflow: 'hidden', background: '#fff' }}>
            <div style={{ position: 'absolute', left: 165, top: 18, width: 112, height: 32, borderRadius: 16, background: '#000', zIndex: 3 }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '70px 22px 14px' }}>
              <div style={{ width: 62, height: 62, borderRadius: '50%', padding: 4, background: `conic-gradient(${cor.laranjaVivo}, #E5262B, #8B5CF6, ${cor.laranjaVivo})` }}>
                <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <Img src={staticFile('img/capi-acenando.webp')} style={{ height: 50 }} />
                </div>
              </div>
              <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 25, color: cor.tinta }}>fuseaprova</div>
              <div style={{ marginLeft: 'auto', padding: '8px 18px', borderRadius: 12, background: frame >= (qs[0] ?? ini) ? '#EEF1F7' : cor.azul, color: frame >= (qs[0] ?? ini) ? cor.tinta : '#fff', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 20 }}>{frame >= (qs[0] ?? ini) ? 'Seguindo' : 'Seguir'}</div>
            </div>
            {/* o post: arte do concurso */}
            <div style={{ position: 'relative', height: 440, background: `linear-gradient(160deg, ${pal.fundo[1]}, ${pal.fundo[0]})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 22, letterSpacing: 4, color: pal.destaque }}>CONCURSO CULTURAL</div>
              <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 70, lineHeight: 1, color: '#fff', textAlign: 'center' }}>
                3 acessos
                <br />
                <span style={{ color: pal.destaque }}>grátis</span>
              </div>
              <Img src={staticFile('img/capi-celebrando.webp')} style={{ height: 150, marginTop: 6 }} />
              {curtiu ? (
                <svg width="150" height="150" viewBox="0 0 24 24" style={{ position: 'absolute', left: 160, top: 140, transform: `scale(${pulsa})`, opacity: interpolate(frame, [(qs[0] ?? ini) + 6, (qs[0] ?? ini) + 26], [1, 0], limita), filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.4))' }}>
                  <path d={Coracao} fill="#fff" />
                </svg>
              ) : null}
            </div>
            <div style={{ display: 'flex', gap: 18, padding: '14px 22px 6px' }}>
              <svg width="38" height="38" viewBox="0 0 24 24" style={{ transform: `scale(${curtiu ? 1 + (1 - pulsa) * 0.4 : 1})` }}>
                <path d={Coracao} fill={curtiu ? '#E5262B' : 'none'} stroke={curtiu ? '#E5262B' : cor.tinta} strokeWidth="2" />
              </svg>
              <Icone d={Balao} tamanho={38} cor={cor.tinta} traco={2} />
              <Icone d={Aviao} tamanho={38} cor={cor.tinta} traco={2} />
            </div>
            {/* comentário digitado */}
            <div style={{ margin: '10px 18px 0', padding: '14px 16px', borderRadius: 18, background: '#F4F5F8', fontFamily: fonte.corpo, fontWeight: 800, fontSize: 21, lineHeight: 1.35, color: cor.tinta, minHeight: 150 }}>
              <span style={{ fontWeight: 900 }}>voce </span>
              {palavras.map((w, i) => {
                const k = Math.max(0, Math.min(1, digita - i));
                return k > 0 ? (
                  <span key={i} style={{ display: 'inline-block', marginRight: 6, opacity: k, transform: `translateY(${(1 - k) * 10}px)`, color: w.startsWith('@') ? cor.azul : cor.tinta, fontWeight: w.startsWith('@') ? 900 : 800 }}>
                    {w}
                  </span>
                ) : null;
              })}
              {digita < palavras.length && Math.floor(frame / 8) % 2 ? <span style={{ color: cor.azul }}>|</span> : null}
            </div>
            {/* repost nos Stories: a miniatura sobe e o botão acende */}
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, background: 'linear-gradient(180deg, transparent, rgba(0,0,0,0.06))', transform: `translateY(${(1 - story) * 160}px)` }}>
              <div style={{ width: 70, height: 110, borderRadius: 14, background: `linear-gradient(160deg, ${pal.fundo[1]}, ${pal.fundo[0]})`, border: `4px solid ${cor.laranjaVivo}`, boxShadow: `0 0 24px ${cor.laranjaVivo}88` }} />
              <div style={{ padding: '14px 22px', borderRadius: 16, background: `linear-gradient(90deg, ${cor.laranjaVivo}, #E5262B, #8B5CF6)`, color: '#fff', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 22 }}>Adicionado aos Stories</div>
            </div>
          </div>
        </div>
      </div>
      {/* passos (camada da frente, mais rápida): cada um entra com rastro e acende quando é a vez dele */}
      {passos.map((p, i) => {
        const m = useMola(qs[i]!, { damping: 13, stiffness: 160 }); // eslint-disable-line react-hooks/rules-of-hooks
        const ativo = frame >= qs[i]! && (i === passos.length - 1 || frame < qs[i + 1]!);
        return (
          <div key={p.t} style={{ position: 'absolute', left: 590, top: 760 + i * 182, width: 440, display: 'flex', alignItems: 'center', gap: 16, padding: '18px 20px', borderRadius: 28, background: 'linear-gradient(180deg, #FFFFFF, #EEF1F7)', boxShadow: ativo ? `0 0 0 5px ${pal.destaque}, 0 0 50px ${pal.destaque}88, 0 20px 40px rgba(0,0,0,0.4)` : '0 20px 40px rgba(0,0,0,0.4)', transform: `translateX(${(1 - m) * 420}px) translateY(${Math.sin(frame / 22 + i) * 4}px) scale(${ativo ? 1.04 : 1})`, opacity: Math.min(1, m * 2), filter: `blur(${(1 - m) * 6}px)` }}>
            <div style={{ flex: 'none', width: 62, height: 62, borderRadius: 20, background: `linear-gradient(180deg, ${cor.laranjaVivo}, ${cor.laranja})`, boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 36, color: '#fff', paddingTop: 4 }}>{i + 1}</div>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 38, lineHeight: 1.02, color: cor.tinta }}>{p.t}</div>
            <div style={{ marginLeft: 'auto' }}>
              <Icone d={ICONES[p.icone] ?? p.icone} tamanho={38} cor={cor.laranja} traco={2.6} />
            </div>
          </div>
        );
      })}
      {qs.map((q) => (
        <Efeito key={q} nome="pop" em={q} volume={0.42} />
      ))}
      <Efeito nome="whoosh" em={ini - 8} volume={0.35} />
      <Efeito nome="ding" em={qs[3] ?? fim} volume={0.45} />
      <Aviso />
    </Fundo>
  );
};

export { sai };
