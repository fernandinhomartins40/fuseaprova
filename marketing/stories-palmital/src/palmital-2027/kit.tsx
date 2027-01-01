// Kit dos vídeos diários de Palmital de 2027: o que se repete (peça 3D, celular com etiquetas, oferta e fecho) vira função
// com variantes, para cada vídeo ter o próprio mundo sem reescrever a mecânica. Peças em public/img/palmital27 (Codex).
import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import type { PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { Numero4, Peca, Valor3D } from '../concursos/piloto';
import { fonte } from '../tema';
import { Bokeh, Explosao, Raios } from '../mundos/fimdeano';
import { quando } from '../mundos/kit';
import { AMB, type Ambiente, AvisoMarca, BotaoSite, Celular, Etiqueta, FundoMarca, M, type Modelo, type Nome3D, Obj, Titulo } from '../mundos/marca';
import { Logo3D } from '../mundos/v86';
import { Palco, px } from '../saiu/tres';

export { AbsoluteFill, AMB, AvisoMarca, Bokeh, BotaoSite, Celular, Easing, Efeito, Etiqueta, Explosao, fonte, FundoMarca, Img, interpolate, Logo3D, M, Numero4, Obj, Peca, quando, Raios, React, Sequence, staticFile, Titulo, useCurrentFrame, useVideoConfig };
export type { Ambiente, Nome3D, PropsCena };
export const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const desliza = Easing.bezier(0.45, 0, 0.15, 1);
export const mola = (f: number, fps: number, em: number, c: { damping?: number; stiffness?: number } = {}) => spring({ frame: f - em, fps, config: { damping: 14, stiffness: 120, ...c } });
/** 0→1 entre `de` e `de + dur`, com aceleração e freio. */
export const vai = (f: number, de: number, dur = 11, easing: (t: number) => number = desliza) => interpolate(f, [de, de + dur], [0, 1], { ...CLAMP, easing });

type De = 'baixo' | 'cima' | 'esquerda' | 'direita' | 'zoom' | 'gira';
/** Peça 3D com entrada de mola, flutuação e sombra no chão; (x, y) = centro; filhos em % da peça. */
export const Pc: React.FC<{ n: string; x: number; y: number; w: number; em?: number; de?: De; giro?: number; flutua?: number; sai?: number; chao?: boolean; pasta?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({ n, x, y, w, em = -30, de = 'baixo', giro = 0, flutua = 1, sai, chao = true, pasta = 'palmital27', style, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em || (sai !== undefined && f > sai + 12)) return null;
  const m = mola(f, fps, em, { damping: 12, stiffness: 120 });
  const s = sai === undefined ? 0 : vai(f, sai, 10);
  const r = 1 - m;
  const dx = de === 'esquerda' ? -r * 1000 : de === 'direita' ? r * 1000 : 0;
  const dy = de === 'baixo' ? r * 1200 : de === 'cima' ? -r * 1300 : 0;
  const esc = (de === 'zoom' || de === 'gira' ? m : 1) * (1 - s * 0.5);
  const boia = Math.sin(f / 25 + x) * 9 * flutua;
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top: y - w / 2, width: w, height: w, opacity: 1 - s, ...style }}>
      {chao ? <div style={{ position: 'absolute', left: w * 0.16, right: w * 0.16, bottom: -w * 0.02, height: w * 0.08, borderRadius: '50%', background: 'rgba(0,18,22,0.34)', filter: 'blur(22px)', opacity: Math.max(0, 1 - Math.abs(r) * 1.4) }} /> : null}
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${dx}px, ${dy + boia}px) rotate(${giro + r * (de === 'gira' ? -180 : 12) + Math.sin(f / 31 + y) * 1.2 * flutua}deg) scale(${esc})` }}>
        <Img src={staticFile(`img/${pasta}/${n}.png`)} style={{ position: 'absolute', inset: 0, width: w, height: w, objectFit: 'contain', filter: 'drop-shadow(0 26px 28px rgba(0,18,22,0.28))' }} />
        {children}
      </div>
    </div>
  );
};

/** Texto centrado numa área da peça (frações da largura da peça). */
export const Face: React.FC<{ w: number; t: number; h: number; l?: number; r?: number; tam: number; cor?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ w, t, h, l = 0, r = 0, tam, cor = M.petroleo, style, children }) => (
  <div style={{ position: 'absolute', left: w * l, right: w * r, top: w * t, height: w * h, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: w * tam, lineHeight: 1, color: cor, ...style }}>{children}</div>
);

/** Capi com as poses oficiais. */
export const Capi: React.FC<{ pose: 'boas_vindas' | 'celebrando' | 'constancia' | 'estudando' | 'explicando' | 'incentivando'; x: number; y: number; t: number; em: number; de?: 'cima' | 'baixo' | 'zoom' | 'gira'; sai?: number; flutua?: number }> = ({ pose, x, y, t, em, de = 'baixo', sai, flutua = 0.4 }) => (
  <Obj nome={`mascote_${pose}` as Nome3D} x={x} y={y} tamanho={t} em={em} de={de} sai={sai} flutua={flutua} />
);

/** Número 3D sem "R$", na fonte da marca. */
export const Num3D: React.FC<{ texto: string; x?: number; y: number; largura: number; cor?: string; em?: number; giro?: number }> = ({ texto, x = 540, y, largura, cor = '#FF5A0A', em = 0, giro = 0.16 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em) return null;
  const m = mola(f, fps, em, { damping: 11, stiffness: 150 });
  return (
    <Palco ambiente={0.7} forcaLuz={2.1} luz={[-4, 9, 9]}>
      <pointLight position={[interpolate(f - em, [0, 90], [-7, 7], CLAMP), 1.6, 3.2]} intensity={28} color="#FFA640" />
      <group position={px(x, y)} rotation={[0.12, giro * (1 - m) * 4 + Math.sin(f / 36) * 0.07, 0]} scale={0.4 + 0.6 * m}>
        <Valor3D texto={texto} largura={largura} cor={cor} />
      </group>
    </Palco>
  );
};

/** Cena por cima da anterior, com corte no movimento (cortina ou círculo). */
export const Corte: React.FC<{ em: number; tipo: 'sobe' | 'desce' | 'esquerda' | 'direita' | 'circulo'; x?: number; y?: number; children: React.ReactNode }> = ({ em, tipo, x = 540, y = 1100, children }) => {
  const f = useCurrentFrame();
  if (f < em) return null;
  const a = (1 - vai(f, em)) * 100;
  const clip = { sobe: `inset(${a}% 0 0 0)`, desce: `inset(0 0 ${a}% 0)`, direita: `inset(0 0 0 ${a}%)`, esquerda: `inset(0 ${a}% 0 0)`, circulo: `circle(${(100 - a) * 21}px at ${x}px ${y}px)` }[tipo];
  return <AbsoluteFill style={{ clipPath: a > 0 ? clip : undefined }}>{children}</AbsoluteFill>;
};

/** Ambiente com raios atrás do herói. */
export const Palquinho: React.FC<{ a: Ambiente; raios?: number; yr?: number; em?: number; children: React.ReactNode }> = ({ a, raios, yr = 1120, em = -20, children }) => (
  <FundoMarca a={a}>
    {a.claro ? null : <Bokeh n={9} forca={0.7} />}
    {raios ? <Raios em={em} x={540} y={yr} tamanho={raios} cor={a.claro ? '255,255,255' : '255,214,150'} /> : null}
    {children}
  </FundoMarca>
);

/* App: celular de um lado, etiquetas do outro ------------------------------------------------------ */
type Et = [Nome3D, string, string, number?];
export const app = (c: { titulo: string; tam?: number; a: Ambiente; telas: [string, string | null, number?][]; ets: Et[]; lado?: 'direita' | 'esquerda'; extra?: (f: PropsCena['falas'][number]) => React.ReactNode }): React.FC<PropsCena> =>
  function App({ falas }) {
    const [a] = falas;
    const dir = (c.lado ?? 'direita') === 'direita';
    const modelo: Modelo = dir ? 'cel-esquerda' : 'cel-direita';
    const q = (k: string, n = 0) => quando(a, k, n);
    return (
      <Palquinho a={c.a}>
        <div style={{ position: 'absolute', left: dir ? 60 : -380, top: 500, width: 1400, height: 1400, borderRadius: '50%', background: `radial-gradient(circle, ${c.a.claro ? 'rgba(255,255,255,0.7)' : 'rgba(255,214,150,0.38)'} 0%, transparent 60%)` }} />
        <Titulo texto={c.titulo} em={a.ini - 9} tamanho={c.tam ?? 112} claro={c.a.claro} />
        <Celular modelo={modelo} x={dir ? 750 : 330} y={1180} largura={490} em={a.ini - 10} de={c.lado ?? 'direita'} telas={c.telas.map(([t, k, n]) => ({ em: k ? q(k, n) - 4 : 0, src: `telas/${t}.png` }))} sombra={c.a.claro ? 'rgba(0,60,66,0.3)' : undefined} />
        {c.ets.map(([icone, texto, k, n], i) => <Etiqueta key={texto} icone={icone} texto={texto} em={q(k, n) - 7} x={dir ? 55 : 595} y={1130 - (c.ets.length * 165) / 2 + i * 165} largura={430} letra={texto.length > 20 ? 36 : 42} de={dir ? 'esquerda' : 'direita'} claro={c.a.claro} />)}
        {c.extra?.(a)}
        {c.ets.map(([, t, k, n]) => <Efeito key={t} nome="pop" em={q(k, n) - 7} volume={0.32} />)}
        <AvisoMarca claro={c.a.claro} />
      </Palquinho>
    );
  };

/* A banca: caderno de prova com o nome dela -------------------------------------------------------- */
export const banca = (c: { a: Ambiente; t1?: string; t2: string; k2: string; pose?: 'explicando' | 'incentivando' | 'estudando'; ano?: string }): React.FC<PropsCena> =>
  function Banca({ falas }) {
    const [a] = falas;
    const f = useCurrentFrame();
    const { fps } = useVideoConfig();
    const t2 = quando(a, c.k2) - 7;
    const m = mola(f, fps, a.ini - 10, { damping: 13, stiffness: 105 });
    const v = vai(f, t2, 12);
    return (
      <Palquinho a={c.a} raios={1500}>
        <Titulo texto={c.t1 ?? 'Quem faz a prova / *é a FAU.*'} em={a.ini - 9} sai={t2 - 4} tamanho={(c.t1 ?? '').includes('numa') ? 98 : 112} claro={c.a.claro} />
        <Titulo texto={c.t2} em={t2 + 2} tamanho={c.t2.includes('concurso') ? 94 : 104} claro={c.a.claro} />
        <div style={{ position: 'absolute', inset: 0, transform: `translate(${-v * 110}px, ${(1 - m) * 1300}px) rotate(${(1 - m) * 14 - 3 - v * 4}deg)` }}>
          <Peca nome="prova" x={540} y={1150} largura={920 - v * 70} ry={Math.sin(f / 28) * 5}>
            <div style={{ position: 'absolute', left: 138, top: 138, width: 844, height: 302, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 130, color: '#FBF7EF' }}>Prova</div>
            <div style={{ position: 'absolute', left: 138, top: c.ano ? 500 : 560, width: 844, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 300, lineHeight: 1, color: M.petroleo }}>FAU</div>
            {c.ano ? <div style={{ position: 'absolute', left: 138, top: 815, width: 844, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 84, color: M.laranja }}>{c.ano}</div> : null}
          </Peca>
        </div>
        <Capi pose={c.pose ?? 'explicando'} x={845} y={1500} t={430} em={t2} />
        <Efeito nome="whoosh" em={a.ini - 10} volume={0.3} />
        <Efeito nome="pop" em={t2} volume={0.35} />
        <AvisoMarca claro={c.a.claro} />
      </Palquinho>
    );
  };

/* Oferta em três tempos: o curso, o Pix e o cartão --------------------------------------------------- */
const Parc: React.FC<{ f: number; fps: number; sem: number; esc?: number; cor?: string }> = ({ f, fps, sem, esc = 1, cor = M.petroleo }) => (
  <>
    <div style={{ fontSize: 66 * esc, color: cor }}>10x de</div>
    <div style={{ fontSize: 118 * esc, color: M.laranja, marginTop: 4 * esc, whiteSpace: 'nowrap' }}><span style={{ fontSize: 50 * esc }}>R$ </span>29,70</div>
    <div style={{ marginTop: 14 * esc, padding: `${8 * esc}px ${24 * esc}px`, borderRadius: 40 * esc, background: M.petroleo, color: '#fff', fontSize: 44 * esc, whiteSpace: 'nowrap', transform: `scale(${mola(f, fps, sem, { damping: 11, stiffness: 200 })})` }}>sem juros</div>
  </>
);
const Total: React.FC<{ em: number; claro?: boolean; y?: number }> = ({ em, claro, y = 1640 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em);
  return <div style={{ position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 52, color: claro ? M.petroleo : '#fff', opacity: m, transform: `translateY(${(1 - m) * 30}px)` }}>total de R$ 297 no cartão</div>;
};
export type Pix = 'numero' | 'moeda' | 'letreiro' | 'etiqueta';
export type Cartao = 'maquina' | 'carne' | 'cofrinho' | 'letreiro' | 'moedas';

const PixCena: React.FC<{ v: Pix; em: number; a: Ambiente }> = ({ v, em, a }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em + 3, { damping: 11, stiffness: 160 });
  const t = <Titulo texto="Curso completo / *no Pix*" em={em + 1} tamanho={120} claro={a.claro} />;
  const num = (tam: number, cor: string) => <span style={{ display: 'inline-flex', alignItems: 'flex-start', transform: `scale(${0.6 + 0.4 * m})`, color: cor }}><span style={{ fontSize: tam * 0.4, marginTop: tam * 0.1, marginRight: tam * 0.06 }}>R$</span><span style={{ fontSize: tam }}>247</span></span>;
  if (v === 'numero') return <Palquinho a={a}>{t}<Sequence from={em} layout="none"><Numero4 texto="247" largura={7.6} troca={4} legenda="à vista" /></Sequence><Obj nome="icone_pagamento_pix" x={850} y={1500} tamanho={270} em={em + 14} de="gira" /></Palquinho>;
  if (v === 'moeda') return <Palquinho a={a} raios={1600} em={em}>{t}<Pc n="moeda" x={540} y={1140} w={860} em={em} de="gira"><Face w={860} t={0.3} h={0.4} tam={0.2}>{num(210, '#7A4300')}</Face></Pc><Obj nome="icone_pagamento_pix" x={860} y={1510} tamanho={250} em={em + 14} de="gira" /></Palquinho>;
  if (v === 'letreiro') return <Palquinho a={a}>{t}<Pc n="letreiro" x={540} y={1130} w={1000} em={em} de="cima" chao={false}><Face w={1000} t={0.3} h={0.4} tam={0.2} style={{ textShadow: '0 0 40px rgba(255,190,90,0.8)' }}>{num(250, '#FFF0D2')}</Face></Pc><Obj nome="icone_pagamento_pix" x={540} y={1560} tamanho={240} em={em + 14} de="gira" /></Palquinho>;
  return <Palquinho a={a} raios={1600} em={em}>{t}<Pc n="etiqueta" x={540} y={1150} w={960} em={em} de="cima" chao={false}><Face w={960} t={0.34} h={0.54} tam={0.25} cor="#fff" style={{ textShadow: '0 6px 0 rgba(140,45,5,0.45)' }}><span style={{ fontSize: 115, color: '#FFE9C7' }}>R$</span><span style={{ lineHeight: 0.95, transform: `scale(${0.6 + 0.4 * m})` }}>247</span></Face></Pc><Obj nome="icone_pagamento_pix" x={850} y={1560} tamanho={240} em={em + 14} de="gira" /></Palquinho>;
};

const CartaoCena: React.FC<{ v: Cartao; em: number; sem: number; a: Ambiente }> = ({ v, em, sem, a }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em + 1, { damping: 15, stiffness: 120 });
  const t = <Titulo texto="Ou no cartão, / *em até 10x*" em={em + 1} tamanho={118} claro={a.claro} />;
  if (v === 'maquina')
    return (
      <Palquinho a={a}>{t}
        <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - m) * 1200}px) rotate(${(1 - m) * 9 - 2}deg)` }}>
          <Peca nome="maquina" x={540} y={1150} largura={980} ry={Math.sin(f / 30) * 4}>
            <div style={{ position: 'absolute', left: 368, top: 243, width: 389, height: 359, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, lineHeight: 1, background: 'linear-gradient(180deg, #FFFFFF, #EEF7F6)' }}><Parc f={f} fps={fps} sem={sem} esc={0.92} /></div>
          </Peca>
        </div>
        <Total em={sem + 6} claro={a.claro} y={1690} />
      </Palquinho>
    );
  if (v === 'carne') {
    const ab = mola(f, fps, em + 9, { damping: 13, stiffness: 90 });
    return (
      <Palquinho a={a}>{t}
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} style={{ position: 'absolute', left: 655 - 330, top: 760, width: 660, height: 660, transformOrigin: '50% 145%', transform: `translateY(${(1 - m) * 1200}px) rotate(${(i - 7.6) * 3 * ab}deg)` }}>
            <Img src={staticFile('img/palmital27/folha_carne.png')} style={{ width: 660, height: 660, objectFit: 'contain', filter: 'drop-shadow(0 12px 16px rgba(60,20,0,0.22))' }} />
            {i === 9 ? <Face w={660} t={0.3} h={0.42} tam={0.1}><Parc f={f} fps={fps} sem={sem} esc={0.8} /></Face> : null}
          </div>
        ))}
        <Total em={sem + 6} claro={a.claro} y={1580} />
      </Palquinho>
    );
  }
  if (v === 'letreiro') return <Palquinho a={a}>{t}<Pc n="letreiro" x={540} y={1130} w={1000} em={em} de="cima" chao={false}><Face w={1000} t={0.3} h={0.4} tam={0.07} style={{ textShadow: '0 0 30px rgba(255,190,90,0.6)' }}><span style={{ fontSize: 74, color: '#FFF0D2' }}>10x de</span><span style={{ fontSize: 170, color: '#FFB25E' }}><span style={{ fontSize: 74 }}>R$ </span>29,70</span><span style={{ fontSize: 60, color: '#fff', transform: `scale(${mola(f, fps, sem, { damping: 11, stiffness: 200 })})` }}>sem juros</span></Face></Pc><Total em={sem + 6} claro={a.claro} y={1560} /></Palquinho>;
  if (v === 'moedas')
    return (
      <Palquinho a={a}>{t}
        {Array.from({ length: 10 }, (_, i) => {
          const c = mola(f, fps, em + 3 + i * 3, { damping: 11, stiffness: 160 });
          return <div key={i} style={{ position: 'absolute', left: 540 - 430 + (i % 5) * 174, top: 1290 + Math.floor(i / 5) * 178, width: 166, height: 166, opacity: Math.min(1, c * 3), transform: `translateY(${(1 - c) * -900}px) rotate(${(1 - c) * 160}deg)` }}><Img src={staticFile('img/palmital27/moeda.png')} style={{ width: 166, height: 166, filter: 'drop-shadow(0 14px 14px rgba(0,20,25,0.35))' }} /><Face w={166} t={0.3} h={0.4} tam={0.29} cor="#7A4300">{i + 1}x</Face></div>;
        })}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', transform: `scale(${m})` }}><div style={{ width: 700, height: 500, borderRadius: 60, background: 'linear-gradient(170deg, #fff, #EAF6F4)', boxShadow: '0 16px 0 #9CCFCB, 0 50px 70px rgba(0,20,25,0.35)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, lineHeight: 1 }}><Parc f={f} fps={fps} sem={sem} esc={1.3} /></div></div>
        <Total em={sem + 6} claro={a.claro} y={1690} />
      </Palquinho>
    );
  return (
    <Palquinho a={a}>{t}
      <Pc n="cofrinho" x={540} y={1400} w={640} em={em} />
      {[0, 1, 2, 3, 4].map((i) => { const c = interpolate(f, [em + 10 + i * 9, em + 24 + i * 9], [0, 1], CLAMP); return c > 0 && c < 1 ? <Img key={i} src={staticFile('img/palmital27/moeda.png')} style={{ position: 'absolute', left: 540 - 60 + (i % 2 ? 30 : -30) * (1 - c), top: 620 + c * c * 500, width: 130, height: 130, transform: `rotate(${c * 300}deg) scaleX(${Math.cos(c * 9)})`, opacity: c > 0.92 ? 0 : 1 }} /> : null; })}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 660, display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: fonte.display, fontWeight: 800, lineHeight: 1, transform: `scale(${m})` }}><Parc f={f} fps={fps} sem={sem} esc={1.35} cor={a.claro ? M.petroleo : '#fff'} /></div>
      <Total em={sem + 6} claro={a.claro} y={1700} />
    </Palquinho>
  );
};

export const oferta = (c: { a: [Ambiente, Ambiente, Ambiente]; pix: Pix; cartao: Cartao; corte?: ['sobe' | 'desce' | 'esquerda' | 'direita' | 'circulo', 'sobe' | 'desce' | 'esquerda' | 'direita' | 'circulo']; Heroi: React.FC<{ em: number; passar: number; concurso: number }> }): React.FC<PropsCena> =>
  function Oferta({ falas }) {
    const [a] = falas;
    const f = useCurrentFrame();
    const pix = quando(a, 'sao') - 8;
    const car = quando(a, 'ou') - 4;
    const sem = quando(a, 'sem') - 6;
    return (
      <Palquinho a={c.a[0]} raios={1500}>
        <Titulo texto="Curso preparatório / pra você passar no concurso / da *Prefeitura de Palmital.*" em={a.ini - 9} tamanho={76} claro={c.a[0].claro} faixa={c.a[0] === AMB.brasa ? M.petroleo : undefined} />
        <c.Heroi em={a.ini - 9} passar={quando(a, 'passar') - 6} concurso={quando(a, 'concurso') - 4} />
        <Corte em={pix} tipo={c.corte?.[0] ?? 'sobe'}><PixCena v={c.pix} em={pix} a={c.a[1]} /></Corte>
        <Corte em={car} tipo={c.corte?.[1] ?? 'direita'}><CartaoCena v={c.cartao} em={car} sem={sem} a={c.a[2]} /></Corte>
        <Efeito nome="whoosh" em={pix} volume={0.35} />
        <Efeito nome="ding" em={pix + 9} volume={0.45} />
        <Efeito nome="whoosh" em={car} volume={0.35} />
        <Efeito nome="pop" em={sem} volume={0.4} />
        <AvisoMarca claro={f >= car + 6 ? c.a[2].claro : f >= pix + 6 ? c.a[1].claro : c.a[0].claro} />
      </Palquinho>
    );
  };

/** Fecho: a chamada, a Capi com o objeto do vídeo e o botão do site. */
export const fecho = (c: { titulo: string; a: Ambiente; Heroi: React.FC<{ em: number }>; tam?: number; botao?: number }): React.FC<PropsCena> =>
  function Fecho({ falas }) {
    const [a] = falas;
    const b = quando(a, 'fuzi');
    return (
      <Palquinho a={c.a} raios={1500} yr={1000}>
        <Titulo texto={c.titulo} em={a.ini - 9} tamanho={c.tam ?? 104} claro={c.a.claro} />
        <c.Heroi em={a.ini - 9} />
        <BotaoSite em={b} y={c.botao ?? 1570} />
        <Efeito nome="ding" em={a.ini} volume={0.35} />
        <Efeito nome="pop" em={b} volume={0.4} />
        <AvisoMarca claro={c.a.claro} />
      </Palquinho>
    );
  };
