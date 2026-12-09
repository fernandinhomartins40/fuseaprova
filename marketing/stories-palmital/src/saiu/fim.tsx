import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { AcaoBio, Aviso, Em, limita, PropsCena } from '../comum';
import { Efeito, useMola } from '../componentes';
import { Cabeca, em, FechoPalmital } from '../campanha/Cabeca';
import { CelularApp } from '../campanha/CelularApp';
import { PlacasPalavra, cores } from '../contagem';
import type { TipoTela } from '../venda/telas';
import { cor, fonte } from '../tema';
import { FundoVivo } from '../vivo';
import { Fundo, Icone, ICONES, Item, Marca, marcas, Paleta, Pilula, sai } from './base';

// App, oferta e fecho do kit "Saiu o concurso".
// Até 21/12 (prorrogado em 06/12): R$ 197 em até 6x sem juros no cartão (ou Pix). De 22/12 em diante: R$ 297 no Pix (o cartão sai do ar, CARTAO_ATE).

type PropsBase = PropsCena & { pal: Paleta; titulo: string };
export type Preco = { valor: string; detalhe: string; depois?: string };
export const P197: Preco = { valor: 'R$ 197', detalhe: 'em até 6x de R$\u00a032,83 sem juros', depois: 'Depois de 21/12: R$ 297' };
export const P297: Preco = { valor: 'R$ 297', detalhe: 'à vista no Pix' };

/* App: celular com as telas reais e itens ao lado (coluna) ou em volta (centro) ------- */
export const AApp: React.FC<PropsBase & { itens: { t: string; icone?: string }[]; telas: TipoTela[]; modo?: 'coluna' | 'direita' }> = ({ falas, duracao, pal, titulo, itens, telas, modo = 'coluna' }) => {
  const frame = useCurrentFrame();
  const [a] = falas;
  const cel = useMola(a.ini - 6, { damping: 14, stiffness: 110 });
  const qs = marcas(falas, itens.length, 0.18, 0.6);
  const trocas = [a.ini, ...qs.slice(1)];
  const direita = modo === 'direita';
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={110} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <div style={{ position: 'absolute', left: direita ? 570 : 110, top: 680, transform: `translateY(${(1 - cel) * 1100 + Math.sin(frame / 22) * 8}px) perspective(1600px) rotateY(${(1 - cel) * 70 + ((direita ? -10 : 10) + Math.sin(frame / 30) * 6)}deg) rotateX(4deg)` }}>
        <CelularApp comNav largura={400} fim={duracao} telas={telas.map((tipo, i) => ({ tipo, em: trocas[Math.min(i, trocas.length - 1)] }))} />
      </div>
      {itens.map((it, i) =>
        direita ? (
          <Item key={it.t} texto={it.t} icone={it.icone} n={it.icone ? undefined : i + 1} em={qs[i]} x={60} y={830 + i * 170} largura={450} de="esquerda" />
        ) : (
          <Item key={it.t} texto={it.t} icone={it.icone} n={it.icone ? undefined : i + 1} em={qs[i]} x={560} y={830 + i * 170} largura={450} />
        ),
      )}
      <Efeito nome="whoosh" em={a.ini - 6} volume={0.35} />
      {qs.map((q) => (
        <Efeito key={q} nome="pop" em={q} volume={0.35} />
      ))}
      <Aviso />
    </Fundo>
  );
};

/* Oferta 1: etiqueta de preço pendurada que balança ----------------------------------- */
export const OEtiqueta: React.FC<PropsBase & { preco: Preco; pilula?: string; tomPilula?: 'vermelho' | 'verde' | 'branco' }> = ({ falas, pal, titulo, preco, pilula, tomPilula = 'vermelho' }) => {
  const frame = useCurrentFrame();
  const [a, b] = falas;
  const cai = useMola(a.ini - 4, { damping: 7, stiffness: 90 });
  const balanco = Math.sin((frame - a.ini) / 9) * 7 * Math.exp(-Math.max(0, frame - a.ini) / 50) + (1 - cai) * 30;
  const det = interpolate(frame, [em(a, 0.4), em(a, 0.4) + 12], [0, 1], sai);
  const brilho = interpolate(frame, [em(a, 0.2), em(a, 0.2) + 26], [-40, 140], limita);
  const quandoPilula = b ? b.ini + 2 : em(a, 0.8);
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={116} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <div style={{ position: 'absolute', left: 540, top: 600, width: 0, height: 0, transform: `rotate(${balanco}deg)`, transformOrigin: '0 0' }}>
        <div style={{ position: 'absolute', left: -3, top: 0, width: 6, height: 150, background: 'linear-gradient(180deg, rgba(255,255,255,0.2), rgba(255,255,255,0.8))' }} />
        <div style={{ position: 'absolute', left: -380, top: 140, width: 760, height: 640, transform: `translateY(${(1 - cai) * -900}px)` }}>
          <svg width="760" height="640" viewBox="0 0 760 640" style={{ position: 'absolute', inset: 0, filter: 'drop-shadow(0 50px 60px rgba(0,0,0,0.5))' }}>
            <defs>
              <linearGradient id="etq" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#FFFFFF" />
                <stop offset="1" stopColor="#F2EEE6" />
              </linearGradient>
            </defs>
            <path d="M380 0 L760 150 V610 Q760 640 730 640 H30 Q0 640 0 610 V150Z" fill="url(#etq)" />
            <circle cx="380" cy="100" r="30" fill={pal.fundo[1]} stroke="#D9D3C5" strokeWidth="8" />
          </svg>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 170, display: 'flex', flexDirection: 'column', alignItems: 'center', overflow: 'hidden' }}>
            <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 30, letterSpacing: 5, color: cor.muted }}>PREPARATÓRIO COMPLETO</div>
            <div style={{ position: 'relative', fontFamily: fonte.display, fontWeight: 800, fontSize: 210, lineHeight: 1, color: cor.laranja, paddingTop: 24, whiteSpace: 'nowrap' }}>
              {preco.valor}
              <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${brilho}%`, width: 90, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)', transform: 'skewX(-20deg)' }} />
            </div>
            <div style={{ marginTop: 10, padding: '12px 30px 8px', borderRadius: 999, background: preco.valor === 'R$ 197' ? '#E9F8EE' : '#EAF2FF', fontFamily: fonte.display, fontWeight: 800, fontSize: 42, color: preco.valor === 'R$ 197' ? cor.verde : cor.azul, whiteSpace: 'nowrap', opacity: det, transform: `scale(${interpolate(det, [0, 1], [0.6, 1])})` }}>
              {preco.detalhe}
            </div>
          </div>
        </div>
      </div>
      {pilula ? <Pilula texto={pilula} em={quandoPilula} y={1470} tom={tomPilula} /> : null}
      <Efeito nome="whoosh" em={a.ini - 4} volume={0.35} />
      <Efeito nome="ding" em={em(a, 0.2)} volume={0.45} />
      <Efeito nome="pop" em={em(a, 0.4)} volume={0.4} />
      {pilula ? <Efeito nome="whoosh" em={quandoPilula} volume={0.3} /> : null}
      <Aviso />
    </Fundo>
  );
};

/* Oferta 2: o recibo sai da impressora com o que vem no preparo ---------------------- */
export const ORecibo: React.FC<PropsBase & { preco: Preco; itens: string[]; pilula?: string }> = ({ falas, pal, titulo, preco, itens, pilula }) => {
  const frame = useCurrentFrame();
  const [a, b] = falas;
  const imp = useMola(a.ini - 8, { damping: 15, stiffness: 120 });
  const sai1 = interpolate(frame, [a.ini + 4, em(a, 0.75)], [0, 1], limita);
  const ALT = 255 + itens.length * 66 + 200;
  const quandoPilula = b ? b.ini + 2 : em(a, 0.85);
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={116} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <div style={{ position: 'absolute', left: 540 - 360, top: 640, width: 720, transform: `translateY(${(1 - imp) * 60}px)`, opacity: Math.min(1, imp * 2) }}>
        {/* impressora */}
        <div style={{ position: 'relative', zIndex: 2, height: 120, borderRadius: 34, background: 'linear-gradient(180deg, #3A3F48, #1B1D22)', boxShadow: 'inset 0 3px 0 rgba(255,255,255,0.2), 0 30px 50px rgba(0,0,0,0.5)' }}>
          <div style={{ position: 'absolute', left: 80, right: 80, bottom: 26, height: 14, borderRadius: 7, background: '#08090B' }} />
          <div style={{ position: 'absolute', right: 40, top: 30, width: 18, height: 18, borderRadius: '50%', background: '#4ADE80', boxShadow: '0 0 14px #4ADE80', opacity: Math.floor(frame / 8) % 2 ? 0.4 : 1 }} />
        </div>
        {/* papel */}
        <div style={{ position: 'relative', margin: '-30px auto 0', width: 560, height: ALT * sai1, overflow: 'hidden' }}>
          <div style={{ position: 'absolute', left: 0, bottom: 0, width: 560, height: ALT, padding: '56px 44px 30px', background: 'linear-gradient(180deg, #F4F1EA, #FFFFFF 12%)', boxShadow: '0 30px 50px rgba(0,0,0,0.4)', fontFamily: fonte.corpo, color: cor.tinta, WebkitMaskImage: 'linear-gradient(180deg, #000 96%, transparent)' }}>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 46, textAlign: 'center' }}>FUSE APROVA</div>
            <div style={{ fontWeight: 800, fontSize: 24, textAlign: 'center', color: cor.muted }}>Preparatório · Prefeitura de Palmital</div>
            <div style={{ borderTop: '3px dashed #C9C4B8', margin: '18px 0' }} />
            {itens.map((it) => (
              <div key={it} style={{ display: 'flex', alignItems: 'center', gap: 14, fontWeight: 900, fontSize: 34, height: 66 }}>
                <Icone d={ICONES.check} cor={cor.verde} tamanho={34} traco={3.4} />
                {it}
              </div>
            ))}
            <div style={{ borderTop: '3px dashed #C9C4B8', margin: '14px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontWeight: 900, fontSize: 36 }}>TOTAL</span>
              <span style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 84, color: cor.laranja }}>{preco.valor}</span>
            </div>
            <div style={{ textAlign: 'right', fontWeight: 900, fontSize: 30, color: preco.valor === 'R$ 197' ? cor.verde : cor.azul }}>{preco.detalhe}</div>
          </div>
        </div>
      </div>
      {pilula ? <Pilula texto={pilula} em={quandoPilula} y={1500} /> : null}
      <Efeito nome="whoosh" em={a.ini - 8} volume={0.3} />
      <Efeito nome="ding" em={em(a, 0.75)} volume={0.45} />
      {pilula ? <Efeito nome="whoosh" em={quandoPilula} volume={0.3} /> : null}
      <Aviso />
    </Fundo>
  );
};

/* Oferta 3: tela de Pagamento via Pix no celular, com o QR desenhando e o acesso liberado */
// QR ilustrativo (os três quadros de canto e um miolo fixo; não lê como código de verdade).
const QR = Array.from({ length: 21 * 21 }, (_, i) => {
  const x = i % 21;
  const y = Math.floor(i / 21);
  for (const [cx, cy] of [[0, 0], [14, 0], [0, 14]]) {
    if (x >= cx && x < cx + 7 && y >= cy && y < cy + 7) {
      const bx = x - cx;
      const by = y - cy;
      return bx === 0 || bx === 6 || by === 0 || by === 6 || (bx >= 2 && bx <= 4 && by >= 2 && by <= 4);
    }
  }
  if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) return false;
  return (x * 7 + y * 13 + x * y) % 5 < 2;
});

export const OPix: React.FC<PropsBase & { preco: Preco }> = ({ falas, pal, titulo, preco }) => {
  const frame = useCurrentFrame();
  const [a, b] = falas;
  const cel = useMola(a.ini - 8, { damping: 14, stiffness: 120 });
  const desenha = interpolate(frame, [a.ini + 6, em(a, 0.5)], [0, 1], limita);
  const pago = (b ? b.ini : em(a, 0.8)) + 2;
  const ok = useMola(pago, { damping: 10, stiffness: 200 });
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={116} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <div style={{ position: 'absolute', left: 540 - 280, top: 635, transformOrigin: '50% 0', transform: `translateY(${(1 - cel) * 1000}px) perspective(1600px) rotateY(${Math.sin(frame / 34) * 5}deg) scale(0.97)` }}>
        <div style={{ width: 560, height: 1000, borderRadius: 86, padding: 16, background: 'linear-gradient(145deg, #6B6F7A 0%, #1D1F24 38%, #0E0F12 62%, #454953 100%)', boxShadow: '0 0 0 2px rgba(255,255,255,0.18) inset, 0 60px 100px rgba(0,0,0,0.55)' }}>
          <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 72, overflow: 'hidden', background: '#F6F7FB', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 90 }}>
            <div style={{ position: 'absolute', left: 206, top: 24, width: 116, height: 34, borderRadius: 17, background: '#000' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Img src={staticFile('img/icone-pix.webp')} style={{ width: 56, height: 56 }} />
              <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 44, color: cor.tinta, paddingTop: 6 }}>Pagar com Pix</div>
            </div>
            <div style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 24, color: cor.muted, marginTop: 4 }}>Fuse Aprova · Preparatório Palmital</div>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 96, color: cor.tinta, marginTop: 18, lineHeight: 1 }}>{preco.valor},00</div>
            <div style={{ position: 'relative', marginTop: 30, width: 380, height: 380, padding: 22, borderRadius: 30, background: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.12)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(21, 1fr)', width: '100%', height: '100%' }}>
                {QR.map((v, i) => (
                  <div key={i} style={{ background: v && i / QR.length <= desenha ? '#1E1F25' : 'transparent' }} />
                ))}
              </div>
              {/* pago: o QR some e entra o selo */}
              <div style={{ position: 'absolute', inset: 0, borderRadius: 30, background: `rgba(255,255,255,${ok * 0.96})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
                <div style={{ width: 170, height: 170, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #4ADE80, #15803D)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ok})` }}>
                  <Icone d={ICONES.check} tamanho={100} traco={3.4} />
                </div>
                <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 42, color: cor.verde, opacity: ok }}>Acesso liberado</div>
              </div>
            </div>
            <div style={{ marginTop: 34, padding: '18px 0 14px', width: 440, borderRadius: 24, background: `linear-gradient(180deg, ${cor.laranjaVivo}, ${cor.laranja})`, boxShadow: `0 8px 0 ${cor.laranjaSombra}`, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 38, color: '#fff' }}>{frame >= pago ? 'Começar a estudar' : 'Copiar código Pix'}</div>
          </div>
        </div>
      </div>
      <Efeito nome="whoosh" em={a.ini - 8} volume={0.3} />
      <Efeito nome="ding" em={pago} volume={0.55} />
      <Aviso />
    </Fundo>
  );
};

/* Oferta 4: passe de acesso ao preparatório, com canhoto (destaca no fim) ------------------------------------ */
export const OIngresso: React.FC<PropsBase & { preco: Preco; pilula?: string }> = ({ falas, pal, titulo, preco, pilula }) => {
  const frame = useCurrentFrame();
  const [a, b] = falas;
  const entra = useMola(a.ini - 6, { damping: 13, stiffness: 110 });
  const destaca = interpolate(frame, [em(a, 0.7), em(a, 0.7) + 16], [0, 1], sai);
  const brilho = interpolate(frame, [em(a, 0.25), em(a, 0.25) + 26], [-40, 140], limita);
  const quandoPilula = b ? b.ini + 2 : em(a, 0.88);
  const furos = Array.from({ length: 11 });
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={116} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <div style={{ position: 'absolute', left: 540 - 470, top: 760, width: 940, height: 520, transform: `perspective(1800px) translateY(${(1 - entra) * 900}px) rotateX(${(1 - entra) * 40 + 8}deg) rotate(${-3 + Math.sin(frame / 36) * 1}deg) scale(0.92)`, filter: 'drop-shadow(0 50px 60px rgba(0,0,0,0.5))' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 680, height: 520, borderRadius: '36px 0 0 36px', overflow: 'hidden', background: `linear-gradient(135deg, ${cor.laranjaVivo}, ${cor.laranja} 60%, #8A2E07)`, padding: '50px 54px' }}>
          <div style={{ position: 'absolute', right: -140, top: -140, width: 420, height: 420, borderRadius: '50%', border: '3px solid rgba(255,255,255,0.15)' }} />
          <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.8)' }}>ACESSO COMPLETO</div>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 84, lineHeight: 1, color: '#fff', marginTop: 18, whiteSpace: 'nowrap' }}>
            Fuse Aprova
            <br />
            <span style={{ color: '#FFE08A', fontSize: 58 }}>Preparatório Palmital</span>
          </div>
          <div style={{ display: 'flex', gap: 30, marginTop: 36 }}>
            {[['PROVA', '21/02'], ['BANCA', 'FAU'], ['CARGOS', '49']].map(([r, v]) => (
              <div key={r}>
                <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 22, letterSpacing: 3, color: 'rgba(255,255,255,0.7)' }}>{r}</div>
                <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 52, color: '#fff', lineHeight: 1.1 }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${brilho}%`, width: 90, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)', transform: 'skewX(-20deg)' }} />
        </div>
        {/* canhoto */}
        <div style={{ position: 'absolute', left: 680, top: 0, width: 260, height: 520, borderRadius: '0 36px 36px 0', background: 'linear-gradient(180deg, #FFFFFF, #F1EEE6)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `translate(${destaca * 16}px, ${destaca * 6}px) rotate(${destaca * 3}deg)`, transformOrigin: '0% 100%' }}>
          <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 24, letterSpacing: 3, color: cor.muted }}>VALOR</div>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 82, color: cor.laranja, lineHeight: 1.05 }}>{preco.valor.replace('R$ ', '')}</div>
          <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 26, color: cor.muted }}>reais</div>
          <div style={{ marginTop: 16, fontFamily: fonte.display, fontWeight: 800, fontSize: 30, color: preco.valor === 'R$ 197' ? cor.verde : cor.azul, textAlign: 'center', lineHeight: 1.05, padding: '0 18px' }}>{preco.valor === 'R$ 197' ? 'até 6x sem juros' : 'no Pix'}</div>
        </div>
        {furos.map((_, i) => (
          <div key={i} style={{ position: 'absolute', left: 680 - 9, top: 24 + i * 44, width: 18, height: 18, borderRadius: '50%', background: pal.fundo[1] }} />
        ))}
      </div>
      <Em y={1360}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 46, color: '#fff', whiteSpace: 'nowrap', opacity: interpolate(frame, [em(a, 0.45), em(a, 0.45) + 10], [0, 1], limita) }}>{preco.detalhe}</div>
      </Em>
      {pilula ? <Pilula texto={pilula} em={quandoPilula} y={1470} /> : null}
      <Efeito nome="whoosh" em={a.ini - 6} volume={0.3} />
      <Efeito nome="ding" em={em(a, 0.25)} volume={0.45} />
      <Efeito nome="pop" em={em(a, 0.7)} volume={0.4} />
      <Aviso />
    </Fundo>
  );
};

/* Oferta 5: último dia — placas viram "HOJE" e o preço entra embaixo ---------------- */
export const OHoje: React.FC<PropsBase & { preco: Preco; palavra?: string; pilula?: string }> = ({ falas, pal, titulo, preco, palavra = 'HOJE', pilula }) => {
  const frame = useCurrentFrame();
  const [a, b] = falas;
  const painel = useMola(em(a, 0.35), { damping: 13, stiffness: 140 });
  const quandoPilula = b ? b.ini + 2 : em(a, 0.85);
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={116} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Em y={660}>
        <PlacasPalavra palavra={palavra} em={a.ini + 2} largura={palavra.length > 4 ? 170 : 200} altura={290} />
      </Em>
      <Em y={1020}>
        <div style={{ width: 880, padding: '30px 40px 34px', borderRadius: 44, background: 'linear-gradient(180deg, #FFFFFF, #FFF5EC)', boxShadow: 'inset 0 -8px 0 rgba(0,0,0,0.06), 0 40px 70px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', gap: 34, transform: `translateY(${(1 - painel) * 400}px) scale(${interpolate(painel, [0, 1], [0.7, 1])})`, opacity: Math.min(1, painel * 2) }}>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 150, lineHeight: 1, color: cor.laranja, paddingTop: 14, whiteSpace: 'nowrap' }}>{preco.valor}</div>
          <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: cor.tinta }}>{preco.detalhe}</div>
        </div>
      </Em>
      {pilula ? <Pilula texto={pilula} em={quandoPilula} y={1400} /> : null}
      <Efeito nome="ding" em={em(a, 0.35)} volume={0.45} />
      {pilula ? <Efeito nome="whoosh" em={quandoPilula} volume={0.3} /> : null}
      <Aviso />
    </Fundo>
  );
};

/* Fecho padrão: logo, frase do preparatório e o botão do link na bio ---------------- */
export const FPadrao: React.FC<PropsCena & { manchete: string; acao: string; paleta?: keyof typeof cores; semBio?: boolean }> = ({ falas, duracao, manchete, acao, paleta = 'coral', semBio }) => {
  const [a] = falas;
  return (
    <FundoVivo paleta={cores[paleta]} duracao={duracao}>
      <FechoPalmital manchete={manchete} em={a.ini} len={a.fim - a.ini} acao={acao} semBio={semBio} />
    </FundoVivo>
  );
};

/* Fecho do último dia de inscrição: dois passos (inscrição + preparatório) ----------- */
export const FDoisPassos: React.FC<PropsCena & { pal: Paleta }> = ({ falas, pal }) => {
  const frame = useCurrentFrame();
  const qs = marcas(falas, 2, 0.12, 0.5);
  const fim = falas[falas.length - 1];
  const passos = [
    { t: 'Faça a sua inscrição', s: 'no site da FAU, até hoje', icone: 'cargo' },
    { t: 'Garanta o preparatório', s: 'Fuse Aprova · link na bio', icone: 'livro' },
  ];
  return (
    <Fundo p={pal}>
      <Cabeca texto="Último dia: / *dois passos.*" em={falas[0].ini} tamanho={116} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      {passos.map((p, i) => {
        const m = useMola(qs[i], { damping: 13, stiffness: 150 }); // eslint-disable-line react-hooks/rules-of-hooks
        return (
          <div key={p.t} style={{ position: 'absolute', left: 90, top: 700 + i * 250, width: 900, display: 'flex', alignItems: 'center', gap: 28, padding: '30px 34px', borderRadius: 40, background: 'linear-gradient(180deg, #FFFFFF, #EEF1F7)', boxShadow: '0 30px 60px rgba(0,0,0,0.45)', transform: `translateX(${(1 - m) * (i ? 900 : -900)}px) rotate(${Math.sin(frame / 30 + i) * 0.5}deg)` }}>
            <div style={{ flex: 'none', width: 110, height: 110, borderRadius: 34, background: `linear-gradient(180deg, ${i ? cor.laranjaVivo : '#4D8DFF'}, ${i ? cor.laranja : cor.azul})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 70, color: '#fff', paddingTop: 8 }}>{i + 1}</div>
            <div>
              <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 56, lineHeight: 1.02, color: cor.tinta }}>{p.t}</div>
              <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 32, color: cor.muted, marginTop: 6 }}>{p.s}</div>
            </div>
            <div style={{ marginLeft: 'auto' }}>
              <Marca icone={p.icone} tamanho={70} de={i ? cor.laranjaVivo : '#4D8DFF'} para={i ? cor.laranja : cor.azul} />
            </div>
          </div>
        );
      })}
      <AcaoBio em={em(fim, 0.55)} y={1290} texto="Garantir o preparatório" fundo={cor.laranjaVivo} sombra={cor.laranjaSombra} corBio={cor.tealSombra} />
      {qs.map((q) => (
        <Efeito key={q} nome="whoosh" em={q} volume={0.35} />
      ))}
      <Efeito nome="ding" em={em(fim, 0.55)} volume={0.45} />
      <Aviso />
    </Fundo>
  );
};
