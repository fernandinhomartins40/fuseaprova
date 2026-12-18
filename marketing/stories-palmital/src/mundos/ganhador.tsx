// v95 · Ganhador do sorteio (Lucas Burgo): tema do sorteio (pêssego, laranja e turquesa da marca), urna e bilhete 3D,
// o depoimento gravado por ele num cartão com legenda palavra por palavra, e o convite. App, oferta e fecho são os do v88.
import React from 'react';
import { AbsoluteFill, Img, interpolate, OffthreadVideo, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { type PropsCena } from '../comum';
import { Confetes, Efeito } from '../componentes';
import { fonte } from '../tema';
import { chicote, luzQuente, quando } from './kit';
import { AMB, AvisoMarca, FundoMarca, M, Obj, Titulo } from './marca';
import { V88 } from './impulsionar';
import narracao from '../v95/narracao.json';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const mola = (f: number, fps: number, em: number, c: { damping?: number; stiffness?: number } = {}) =>
  spring({ frame: f - em, fps, config: { damping: 15, stiffness: 120, ...c } });
const OFERTA = 'Curso preparatório / pra você passar no concurso / da *Prefeitura de Palmital.*';

/** Objeto 3D do pacote do Codex (public/img/festas), com mola, flutuação e saída desfocando. */
const Peca: React.FC<{ src: string; x: number; y: number; tamanho: number; em: number; sai?: number; de?: 'zoom' | 'baixo' | 'cima'; giro?: number; brilho?: string }> = ({ src, x, y, tamanho, em, sai, de = 'zoom', giro = 0, brilho }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em - 1) return null;
  const m = mola(f, fps, em, { damping: 12, stiffness: 110 });
  const s = sai === undefined ? 0 : interpolate(f, [sai, sai + 10], [0, 1], CLAMP);
  if (s >= 1) return null;
  const fase = random(src + x) * 6;
  const boia = Math.sin(f / 26 + fase) * 12;
  const dy = de === 'baixo' ? (1 - m) * 900 : de === 'cima' ? -(1 - m) * 1000 : 0;
  return (
    <div style={{ position: 'absolute', left: x - tamanho / 2, top: y - tamanho / 2, width: tamanho, height: tamanho, opacity: Math.min(1, m * 1.6) * (1 - s), filter: s > 0 ? `blur(${s * 10}px)` : undefined }}>
      {brilho ? <div style={{ position: 'absolute', inset: -tamanho * 0.22, borderRadius: '50%', background: `radial-gradient(circle, ${brilho} 0%, transparent 62%)`, opacity: m }} /> : null}
      <Img src={staticFile(`img/festas/${src}.png`)} style={{ position: 'absolute', inset: 0, width: tamanho, height: tamanho, objectFit: 'contain', transform: `translateY(${dy + boia}px) rotate(${giro + (1 - m) * -16 + Math.sin(f / 34 + fase) * 2.5}deg) scale(${de === 'zoom' ? 0.4 + 0.6 * m : 1})`, filter: 'drop-shadow(0 28px 30px rgba(120,50,10,0.3))' }} />
    </div>
  );
};

/** Pílula do sorteio (laranja ou turquesa) que nasce em mola. */
const Selo: React.FC<{ texto: string; em: number; y: number; cor?: string; tamanho?: number }> = ({ texto, em, y, cor = M.laranjaVivo, tamanho = 40 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em - 1) return null;
  const m = mola(f, fps, em, { damping: 12, stiffness: 170 });
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center' }}>
      <div style={{ padding: '16px 38px', borderRadius: 999, background: cor, color: '#fff', fontFamily: fonte.display, fontWeight: 800, fontSize: tamanho, letterSpacing: '0.06em', boxShadow: '0 16px 30px rgba(168,56,11,0.3), inset 0 -5px 0 rgba(0,0,0,0.15)', transform: `scale(${0.5 + 0.5 * m})`, opacity: Math.min(1, m * 2) }}>{texto}</div>
    </div>
  );
};

/** Bilhetes dourados que saem voando da urna. */
const Bilhetes: React.FC<{ em: number; x: number; y: number }> = ({ em, x, y }) => {
  const f = useCurrentFrame();
  const t = f - em;
  if (t < 0 || t > 90) return null;
  return (
    <>
      {Array.from({ length: 7 }, (_, i) => {
        const a = -Math.PI / 2 + (random(`ba${i}`) - 0.5) * 2.2;
        const v = 0.6 + random(`bv${i}`) * 0.6;
        const p = 1 - (1 - Math.min(1, t / 45)) ** 3;
        const px = x + Math.cos(a) * 620 * v * p;
        const py = y + Math.sin(a) * 700 * v * p + t * t * 0.06;
        const s = 150 + random(`bs${i}`) * 90;
        return <Img key={i} src={staticFile('img/festas/bilhete_premiado.png')} style={{ position: 'absolute', left: px - s / 2, top: py - s / 3, width: s, height: (s * 2) / 3, transform: `rotate(${(random(`br${i}`) - 0.5) * 80 + t * (random(`bw${i}`) - 0.5) * 6}deg)`, opacity: interpolate(t, [0, 4, 70, 90], [0, 1, 1, 0], CLAMP), filter: 'drop-shadow(0 12px 14px rgba(120,60,10,0.3))' }} />;
      })}
    </>
  );
};

const Abre95: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const gan = quando(a, 'ganhadores');
  const recado = quando(a, 'recado');
  return (
    <FundoMarca a={AMB.pessego}>
      <Selo texto="SORTEIO OFICIAL · FUSE APROVA" em={a.ini - 2} y={1760} cor="#00545D" tamanho={34} />
      <Titulo texto="Lembra do / *sorteio?*" em={a.ini} sai={gan - 8} tamanho={140} claro y={400} />
      <Titulo texto="Um dos ganhadores / *mandou um recado.*" em={gan} tamanho={100} claro y={400} />
      <Peca src="caixa_sorteio" x={540} y={1340} tamanho={700} em={a.ini + 2} de="baixo" brilho="rgba(255,255,255,0.75)" />
      <Bilhetes em={gan - 2} x={540} y={1150} />
      <Peca src="bilhete_premiado" x={540} y={1320} tamanho={600} em={recado - 2} de="zoom" giro={-8} brilho="rgba(255,214,120,0.8)" />
      <Confetes inicio={gan} quantidade={70} />
      <Efeito nome="whoosh" em={a.ini} volume={0.35} />
      <Efeito nome="pop" em={gan} volume={0.45} />
      <Efeito nome="ding" em={recado} volume={0.45} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

type Legenda = [string, number][];

/** Legenda em blocos de até 5 palavras; a palavra falada acende em laranja. */
const Legendas: React.FC<{ ini: number; palavras: Legenda; y: number }> = ({ ini, palavras, y }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = (f - ini) / fps;
  const blocos: Legenda[] = [];
  for (const p of palavras) {
    const ult = blocos[blocos.length - 1];
    if (!ult || ult.length >= 5 || /[.,]$/.test(ult[ult.length - 1][0])) blocos.push([p]);
    else ult.push(p);
  }
  const atual = [...blocos].reverse().find((b) => s >= b[0][1] - 0.1);
  if (!atual) return null;
  const entrou = mola(f, fps, ini + Math.round((atual[0][1] - 0.1) * fps), { damping: 14, stiffness: 220 });
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: y, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 16px', transform: `translateY(${(1 - entrou) * 30}px)`, opacity: entrou }}>
      {atual.map(([t, em], i) => {
        const falada = s >= em;
        return (
          <span key={i} style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 64, color: falada ? '#fff' : 'rgba(255,255,255,0.8)', padding: '2px 14px', borderRadius: 16, background: falada ? M.laranjaVivo : 'rgba(0,69,76,0.78)', boxShadow: '0 8px 18px rgba(0,0,0,0.2)' }}>
            {t.replace(/[.,]$/, '')}
          </span>
        );
      })}
    </div>
  );
};

const Lucas95: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, a.ini - 8, { damping: 16, stiffness: 90 });
  const abre = interpolate(f, [a.ini - 10, a.ini + 12], [0, 75], CLAMP);
  const nome = mola(f, fps, a.ini + 30, { damping: 13, stiffness: 140 });
  const legenda = narracao.lucas[0].legenda as Legenda;
  const W = 780;
  const H = Math.round((W * 1248) / 704);
  const top = 150;
  return (
    <FundoMarca a={AMB.pessego}>
      
      <div style={{ position: 'absolute', left: 540 - W / 2, top, width: W, height: H, transform: `scale(${0.8 + 0.2 * m}) rotate(${(1 - m) * -5 + Math.sin(f / 60) * 0.6}deg)`, opacity: Math.min(1, m * 2) }}>
        <div style={{ position: 'absolute', inset: -10, borderRadius: 58, background: `linear-gradient(135deg, ${M.laranjaVivo}, #FFC233 50%, #22C3B5)`, boxShadow: '0 50px 90px rgba(140,50,10,0.35)' }} />
        <div style={{ position: 'absolute', inset: 0, borderRadius: 50, overflow: 'hidden', clipPath: `circle(${abre}% at 50% 45%)`, background: '#000' }}>
          <Sequence from={a.ini} layout="none">
            <OffthreadVideo src={staticFile('video/lucas/lucas.mp4')} muted style={{ width: W, height: H, objectFit: 'cover' }} />
          </Sequence>
          <AbsoluteFill style={{ background: 'linear-gradient(180deg, transparent 55%, rgba(0,30,34,0.55) 100%)' }} />
        </div>
        <div style={{ position: 'absolute', left: 36, top: 36, display: 'flex', flexDirection: 'column', gap: 10, transform: `translateX(${(1 - nome) * -500}px)`, opacity: nome }}>
          <div style={{ alignSelf: 'flex-start', padding: '12px 26px', borderRadius: 999, background: M.laranjaVivo, color: '#fff', fontFamily: fonte.display, fontWeight: 800, fontSize: 30, letterSpacing: '0.08em' }}>GANHADOR DO SORTEIO</div>
          <div style={{ alignSelf: 'flex-start', padding: '10px 26px', borderRadius: 22, background: '#fff', color: M.petroleo, fontFamily: fonte.display, fontWeight: 800, fontSize: 52, boxShadow: '0 12px 24px rgba(0,0,0,0.25)' }}>Lucas Burgo</div>
        </div>
      </div>
      <Peca src="trofeu_marca" x={170} y={1690} tamanho={280} em={a.ini + 16} de="baixo" giro={-8} brilho="rgba(255,214,120,0.7)" />
      <Peca src="bilhete_premiado" x={900} y={1700} tamanho={300} em={a.ini + 22} de="baixo" giro={10} />
      <Legendas ini={a.ini} palavras={legenda} y={top + H - 260} />
      <Confetes inicio={a.ini - 6} quantidade={60} />
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.4} />
      <Efeito nome="pop" em={a.ini + 30} volume={0.35} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

const Convite95: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const voce = quando(a, 'voce');
  const curso = quando(a, 'curso');
  const foto = mola(f, fps, a.ini, { damping: 14, stiffness: 110 });
  const someFoto = interpolate(f, [curso - 8, curso + 4], [0, 1], CLAMP);
  const check = mola(f, fps, a.ini + 14, { damping: 10, stiffness: 180 });
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo texto="O Lucas / *já começou.*" em={a.ini - 4} sai={voce - 8} tamanho={130} claro />
      <Titulo texto="E você também / *pode começar hoje.*" em={voce} sai={curso - 8} tamanho={104} claro />
      <Titulo texto={OFERTA} em={curso} tamanho={76} claro />
      {someFoto < 1 ? (
        <div style={{ position: 'absolute', left: 290, top: 700, width: 500, height: 640, opacity: Math.min(1, foto * 2) * (1 - someFoto), transform: `translateY(${(1 - foto) * 600 - someFoto * 80}px) rotate(${-6 + (1 - foto) * 12}deg) scale(${1 - someFoto * 0.2})`, filter: someFoto > 0 ? `blur(${someFoto * 10}px)` : undefined }}>
          <div style={{ position: 'absolute', inset: 0, background: '#fff', borderRadius: 18, boxShadow: '0 40px 70px rgba(120,50,10,0.35)' }} />
          <Img src={staticFile('video/lucas/foto.jpg')} style={{ position: 'absolute', left: 22, top: 22, width: 456, height: 520, objectFit: 'cover', borderRadius: 8 }} />
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 26, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 40, color: M.petroleo }}>Lucas · estudando</div>
          <Img src={staticFile('img/marca3d/icone_acerto.png')} style={{ position: 'absolute', right: -70, top: -60, width: 190, height: 190, transform: `scale(${check}) rotate(${(1 - check) * -60}deg)`, filter: 'drop-shadow(0 12px 16px rgba(0,0,0,0.3))' }} />
        </div>
      ) : null}
      <Peca src="trofeu_marca" x={220} y={1450} tamanho={300} em={voce} sai={curso - 6} de="baixo" giro={-8} />
      <Obj nome="mascote_celebrando" x={540} y={1180} tamanho={640} em={curso + 2} de="baixo" brilho="rgba(255,255,255,0.7)" />
      <Peca src="bilhete_premiado" x={860} y={1480} tamanho={320} em={curso + 8} de="zoom" giro={12} />
      <Confetes inicio={curso + 2} quantidade={50} />
      <Efeito nome="whoosh" em={a.ini} volume={0.35} />
      <Efeito nome="pop" em={voce} volume={0.35} />
      <Efeito nome="ding" em={curso} volume={0.45} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

export const V95 = { cenas: { abre: Abre95, lucas: Lucas95, convite: Convite95, app: V88.cenas.app, oferta: V88.cenas.oferta, fecho: V88.cenas.fecho, marca: V88.cenas.marca }, transicoes: [luzQuente(), chicote()] };
