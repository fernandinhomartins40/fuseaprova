import React, { useMemo } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import * as THREE from 'three';
import { limita } from '../comum';
import { useMola } from '../componentes';
import { sai } from './base';
import { Bloco, Chapa, Cil, escreve, Folha, Fosco, Halo, Impresso, Laca, Metal, Ouro, Pedestal, pintaMadeira, pintaPapel, px, sorte, Tubo, useTextura, V3 } from './tres';

// Objetos 3D dos ganchos (continuação): jornal, cortiça, envelope, presente, semáforo e outdoor.
const VERMELHO = '#E5262B';
const suave = (x: number) => x * x * (3 - 2 * x);

/* Jornal impresso: folhas de papel com foto em retícula; entra girando e pousa ------------------------------ */
const JW = 8.1;
const JH = 7.2;
/** Prédio público em tons de cinza, passado para retícula de jornal (pontos maiores onde é mais escuro). */
const fotoReticula = (c: CanvasRenderingContext2D, x0: number, y0: number, w: number, h: number) => {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const k = cv.getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D;
  const ret = (cor: string | CanvasGradient, x: number, y: number, l: number, a: number) => {
    k.fillStyle = cor;
    k.fillRect(x * w, y * h, l * w, a * h);
  };
  const grad = (x: number, l: number, a: string, b: string) => {
    const g = k.createLinearGradient(x * w, 0, (x + l) * w, 0);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    return g;
  };
  const ceu = k.createLinearGradient(0, 0, 0, h);
  ceu.addColorStop(0, '#8f8f8f');
  ceu.addColorStop(1, '#f2f2f2');
  ret(ceu, 0, 0, 1, 1);
  k.filter = 'blur(6px)';
  k.fillStyle = '#ffffff';
  for (const [nx, ny, r] of [[0.15, 0.2, 34], [0.24, 0.24, 26], [0.8, 0.16, 30], [0.88, 0.2, 22]]) {
    k.beginPath();
    k.ellipse(nx * w, ny * h, r * 1.8, r * 0.7, 0, 0, 7);
    k.fill();
  }
  k.filter = 'none';
  ret(grad(0.1, 0.8, '#f4f4f4', '#9a9a9a'), 0.1, 0.42, 0.8, 0.44);
  for (let a = 0; a < 2; a++) for (let i = 0; i < 9; i++) if (i < 3 || i > 5) ret('#5a5a5a', 0.135 + i * 0.085, 0.49 + a * 0.17, 0.045, 0.1);
  ret('#3d3d3d', 0.36, 0.46, 0.28, 0.4);
  for (let i = 0; i < 4; i++) ret(grad(0.365 + i * 0.08, 0.03, '#ffffff', '#8a8a8a'), 0.365 + i * 0.08, 0.44, 0.032, 0.42);
  k.fillStyle = '#d8d8d8';
  k.beginPath();
  k.moveTo(0.33 * w, h * 0.45);
  k.lineTo(0.5 * w, h * 0.25);
  k.lineTo(0.67 * w, h * 0.45);
  k.fill();
  ret('#777', 0.08, 0.4, 0.26, 0.025);
  ret('#777', 0.66, 0.4, 0.26, 0.025);
  ret('#777', 0.498, 0.06, 0.006, 0.2);
  ret('#4a4a4a', 0.504, 0.07, 0.075, 0.09);
  for (let i = 0; i < 3; i++) ret('#c9c9c9', 0.33 - i * 0.015, 0.83 + i * 0.025, 0.34 + i * 0.03, 0.022);
  ret('#6f6f6f', 0, 0.905, 1, 0.1);
  for (const ax of [0.05, 0.95]) {
    k.fillStyle = '#2f2f2f';
    for (let i = 0; i < 16; i++) {
      k.beginPath();
      k.arc((ax + (sorte(i) - 0.5) * 0.12) * w, (0.5 + (sorte(i + 30) - 0.5) * 0.3) * h, 11, 0, 7);
      k.fill();
    }
    k.fillRect(ax * w - 4, h * 0.55, 8, h * 0.36);
  }
  const d = k.getImageData(0, 0, w, h).data;
  c.fillStyle = '#EFE9DB';
  c.fillRect(x0, y0, w, h);
  c.fillStyle = '#24252B';
  const p = 3;
  for (let y = 0; y < h; y += p) {
    for (let x = (Math.floor(y / p) % 2) * (p / 2); x < w; x += p) {
      const v = d[(Math.floor(y) * w + Math.floor(x)) * 4] / 255;
      c.beginPath();
      c.arc(x0 + x, y0 + y, p * 0.72 * Math.sqrt(1 - v * 0.96), 0, 7);
      c.fill();
    }
  }
};
const geoJornal = (w: number, h: number, onda: number) => {
  const g = new THREE.PlaneGeometry(w, h, 40, 30);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) / w;
    const y = p.getY(i) / h;
    p.setZ(i, Math.sin(x * 5 + 0.6) * 0.1 * onda + Math.max(0, x + y - 0.62) ** 2 * 7 * onda + Math.max(0, -x - y - 0.7) ** 2 * 6 * onda - Math.exp(-((y * 26) ** 2)) * 0.05);
  }
  g.computeVertexNormals();
  return g;
};
export const Jornal3D: React.FC<{ chega: number; manchete: string; data: string; chamada: string }> = ({ chega, manchete, data, chamada }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [chega, chega + 26], [0, 1], sai);
  const f = frame - chega - 26;
  const pousa = f > 0 ? Math.sin(f * 0.55) * Math.exp(-f / 7) : 0;
  const tex = useTextura(JW * 100, JH * 100, (c, w, h) => {
    pintaPapel('#F1EBDD', 0.05)(c, w, h);
    escreve(c, 'Notícias da Cidade', 40, 62, { tam: 58, alinha: 'left', cor: '#24252B' });
    c.fillStyle = VERMELHO;
    c.fillRect(w - 244, 34, 204, 50);
    escreve(c, 'EDIÇÃO EXTRA', w - 142, 60, { tam: 27, cor: '#fff' });
    c.fillStyle = '#24252B';
    c.fillRect(40, 102, w - 80, 5);
    escreve(c, data, 40, 128, { tam: 21, corpo: true, alinha: 'left', cor: '#6B6558' });
    c.fillStyle = '#24252B';
    c.fillRect(40, 146, w - 80, 1.5);
    manchete.split('\n').forEach((l, i) => escreve(c, l, 40, 200 + i * 82, { tam: 86, alinha: 'left', cor: '#191A1F', max: w - 80 }));
    fotoReticula(c, 40, 352, 420, 290);
    const linhas: string[] = [''];
    c.font = '800 33px "Baloo 2"';
    (c as unknown as { letterSpacing: string }).letterSpacing = '0px';
    for (const palavra of chamada.split(' ')) {
      const nova = `${linhas[linhas.length - 1]} ${palavra}`.trim();
      if (c.measureText(nova).width > 280) linhas.push(palavra);
      else linhas[linhas.length - 1] = nova;
    }
    linhas.forEach((l, i) => escreve(c, l, 486, 374 + i * 36, { tam: 33, alinha: 'left', cor: '#24252B' }));
    c.fillStyle = '#A39C8C';
    for (let y = 374 + linhas.length * 36 + 8; y < 640; y += 15) c.fillRect(486, y, (sorte(y) > 0.75 ? 0.6 : 0.92 + sorte(y + 1) * 0.08) * 276, 5);
    for (let col = 0; col < 3; col++) for (let l = 0; l < 3; l++) c.fillRect(40 + col * 246, 664 + l * 15, 226 * (0.85 + sorte(col * 9 + l) * 0.15), 5);
    // marca da dobra do meio
    const d = c.createLinearGradient(0, h / 2 - 16, 0, h / 2 + 16);
    d.addColorStop(0, 'rgba(0,0,0,0)');
    d.addColorStop(0.5, 'rgba(60,45,20,0.2)');
    d.addColorStop(0.52, 'rgba(255,255,255,0.3)');
    d.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = d;
    c.fillRect(0, h / 2 - 16, w, 32);
  }, `${manchete}${data}${chamada}`, 2);
  const geos = useMemo(() => [0, 1, 2, 3].map((i) => geoJornal(JW + (i % 2) * 0.08, JH + i * 0.03, 1 - i * 0.16)), []);
  return (
    <group position={px(540, 1040, interpolate(t, [0, 1], [-30, 0]))} rotation={[-0.2 - pousa * 0.05, 0.1 + Math.sin(frame / 50) * 0.05, (1 - t) * 13 + 0.05 + pousa * 0.02]} scale={interpolate(t, [0, 0.15], [0, 1], limita) * (1 + pousa * 0.02)}>
      {geos.map((g, i) => (
        <mesh key={i} geometry={g} position={[(i % 2 ? 0.05 : -0.04) * i, -0.03 * i, -0.075 * i]} rotation={[0, 0, i ? (i % 2 ? 0.012 : -0.015) : 0]} castShadow receiveShadow>
          <meshStandardMaterial map={i ? null : tex} color={i ? '#DDD5C3' : '#ffffff'} roughness={0.92} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
};

/* Quadro de cortiça ------------------------------------------------------------------------------------------ */
const Alfinete: React.FC<{ pos: V3; c: string; k: number }> = ({ pos, c, k }) => {
  const m = <Laca cor={c} rugoso={0.18} />;
  return (
    <group position={[pos[0], pos[1], pos[2] + (1 - k) * 5]} rotation={[1.25, 0, -0.25]} visible={k > 0}>
      <Cil r={0.018} h={0.4} pos={[0, 0.1, 0]} seg={10}><Metal /></Cil>
      <Cil r={0.15} r2={0.1} h={0.1} pos={[0, 0.3, 0]}>{m}</Cil>
      <Cil r={0.085} h={0.2} pos={[0, 0.44, 0]}>{m}</Cil>
      <Cil r={0.13} r2={0.16} h={0.1} pos={[0, 0.58, 0]}>{m}</Cil>
      <mesh position={[0, 0.62, 0]} scale={[1, 0.4, 1]}>
        <sphereGeometry args={[0.16, 24, 12]} />
        {m}
      </mesh>
    </group>
  );
};
const PAPEIS = ['#FFE066', '#FF9EC4', '#8FD3FF', '#A6F0A0'];
const PINOS = ['#1D6FE0', '#15A34A', '#E5262B', '#8B5CF6'];
const PostIt: React.FC<{ texto: string; i: number; pos: V3; giro: number; em: number }> = ({ texto, i, pos, giro, em }) => {
  const frame = useCurrentFrame();
  const voa = interpolate(frame, [em - 12, em], [0, 1], { ...limita, easing: suave });
  const f = frame - em;
  const treme = f > 0 ? Math.sin(f * 0.7) * Math.exp(-f / 8) : 0;
  const tex = useTextura(290, 270, (c, w, h) => {
    pintaPapel(PAPEIS[i % 4], 0.015)(c, w, h);
    const ls = texto.split('\n');
    ls.forEach((l, k) => escreve(c, l, w / 2, h / 2 + 12 + (k - (ls.length - 1) / 2) * 60, { tam: 56, max: w - 36 }));
  }, `${texto}${i}`, 2);
  return (
    <group position={[pos[0], pos[1] - (1 - voa) * 2, pos[2] + (1 - voa) * 9]} rotation={[(1 - voa) * 0.9, (1 - voa) * -0.7, giro + (1 - voa) * 0.8]} visible={voa > 0}>
      <Folha w={2.9} h={2.7} tex={tex} verso={PAPEIS[i % 4]} ang={0.02} curva={0.36 + treme * 0.3 + (1 - voa) * 0.8} pos={[0, 1.35, 0]} />
      <Alfinete pos={[0, 1.12, 0.05]} c={PINOS[i % 4]} k={interpolate(frame, [em, em + 5], [0, 1], limita)} />
    </group>
  );
};
export const Cortica3D: React.FC<{ chega: number; notas: string[]; quando: number[] }> = ({ chega, notas, quando }) => {
  const frame = useCurrentFrame();
  const p = useMola(chega, { damping: 16, stiffness: 95 });
  const madeira = useTextura(512, 512, pintaMadeira('#9A6230', '#472308'), 'moldura', 1);
  const cortica = useTextura(900, 800, (c, w, h) => {
    c.fillStyle = '#C08A50';
    c.fillRect(0, 0, w, h);
    const tons = ['#8F5A2A', '#DDAE74', '#A86F38', '#E9C391', '#74441C'];
    for (let i = 0; i < 16000; i++) {
      c.fillStyle = tons[i % 5];
      c.globalAlpha = 0.16 + sorte(i + 7) * 0.4;
      c.beginPath();
      c.ellipse(sorte(i) * w, sorte(i + 20000) * h, 0.8 + sorte(i + 3) * 3, 0.6 + sorte(i + 4) * 1.8, sorte(i + 5) * 3, 0, 7);
      c.fill();
    }
    c.globalAlpha = 1;
  }, 'cortica', 1);
  const edital = useTextura(400, 470, (c, w, h) => {
    pintaPapel('#FCFBF7', 0.02)(c, w, h);
    escreve(c, 'EDITAL', w / 2, 78, { tam: 62 });
    escreve(c, 'Concurso · Prefeitura de Palmital', w / 2, 122, { tam: 20, corpo: true, cor: '#6B7079' });
    c.fillStyle = '#FFC233';
    c.fillRect(w / 2 - 40, 144, 80, 5);
    c.fillStyle = '#C9C5BB';
    for (let l = 0; l < 13; l++) c.fillRect(34, 172 + l * 21, (w - 68) * (l % 5 === 4 ? 0.6 : 0.9 + sorte(l) * 0.1), 8);
  }, 'edital', 2);
  const ed = interpolate(frame, [chega + 10, chega + 24], [0, 1], { ...limita, easing: suave });
  const lugares: [number, number, number][] = [[1.95, 2.15, 0.08], [2.4, -0.85, -0.07], [-2.35, -2.2, 0.06], [1.7, -2.4, -0.1]];
  const moldura = <meshPhysicalMaterial map={madeira} roughness={0.45} clearcoat={0.5} clearcoatRoughness={0.3} />;
  return (
    <group position={[0, -(1 - p) * 13, 0]}>
      <group position={px(540, 1100)} scale={0.96} rotation={[-0.02, -0.12 + Math.sin(frame / 55) * 0.07, 0]}>
        <Bloco t={[9.0, 8.2, 0.2]} r={0.05} pos={[0, 0, -0.2]}><Fosco cor="#ffffff" mapa={cortica} rugoso={0.95} /></Bloco>
        {[4.1, -4.1].map((y) => <Bloco key={y} t={[9.5, 0.6, 0.65]} r={0.12} pos={[0, y, 0]}>{moldura}</Bloco>)}
        {[-4.5, 4.5].map((x) => <Bloco key={x} t={[8.2, 0.6, 0.64]} r={0.12} pos={[x, 0, 0]} rot={[0, 0, Math.PI / 2]}>{moldura}</Bloco>)}
        <group position={[-1.95, 1.15 + (1 - ed) * 4, 0.02 + (1 - ed) * 7]} rotation={[(1 - ed) * -0.8, 0, 0.06]} visible={ed > 0}>
          <Folha w={4.0} h={4.7} tex={edital} ang={0.015} curva={0.2 + (1 - ed) * 0.6} pos={[0, 2.35, 0]} />
          <Alfinete pos={[0, 2.08, 0.05]} c="#E5262B" k={interpolate(frame, [chega + 24, chega + 29], [0, 1], limita)} />
        </group>
        {notas.map((n, i) => (
          <PostIt key={n} texto={n} i={i} em={quando[i]} giro={lugares[i][2]} pos={[lugares[i][0], lugares[i][1], 0.06 + i * 0.02]} />
        ))}
      </group>
    </group>
  );
};

/* Carta usada no envelope e no presente: as linhas surgem uma a uma --------------------------------------- */
const LinhaCarta: React.FC<{ texto: string; w: number; y: number; k: number }> = ({ texto, w, y, k }) => {
  const tw = w - 1.75;
  const tex = useTextura(tw * 100, 80, (c, cw, ch) => escreve(c, texto, 4, ch / 2, { tam: 46, alinha: 'left', max: cw - 8 }), texto, 2);
  if (k <= 0) return null;
  return (
    <>
      <group position={[-w / 2 + 0.82, y, 0.06]} scale={k} rotation={[0, (1 - k) * 2, 0]}>
        <Chapa w={0.58} h={0.58} r={0.16} esp={0.14}><Laca cor="#16A34A" /></Chapa>
        <Tubo pontos={[[-0.14, 0, 0], [-0.04, -0.12, 0], [0.16, 0.13, 0]]} r={0.042} suave={false} pos={[0, 0, 0.1]}><Fosco cor="#fff" rugoso={0.4} /></Tubo>
      </group>
      <Impresso w={tw} h={0.8} tex={tex} pos={[0.55 + (1 - k) * 0.4, y, 0.034]} opacidade={k} brilho={0.85} ordem={2} />
    </>
  );
};
const Carta3D: React.FC<{ w: number; h: number; cabecalho: string; linhas: string[]; quando: number[] }> = ({ w, h, cabecalho, linhas, quando }) => {
  const frame = useCurrentFrame();
  const base = useTextura(w * 100, h * 100, (c, cw, ch) => {
    pintaPapel('#FFFDF8', 0.015)(c, cw, ch);
    c.strokeStyle = '#F0D9B8';
    c.lineWidth = 3;
    c.strokeRect(18, 18, cw - 36, ch - 36);
    escreve(c, cabecalho, 50, 70, { tam: 31, corpo: true, alinha: 'left', cor: '#D9480F', espaco: 5 });
    c.fillStyle = '#FF6A1F';
    c.fillRect(50, 96, 90, 6);
  }, `${cabecalho}${w}${h}`, 2);
  return (
    <group>
      <Bloco t={[w, h, 0.05]} r={0.02}><Fosco cor="#FFFDF8" rugoso={0.85} /></Bloco>
      <Impresso w={w} h={h} tex={base} pos={[0, 0, 0.03]} brilho={0.85} />
      {linhas.map((l, i) => (
        <LinhaCarta key={l} texto={l} w={w} y={h / 2 - 1.62 - i * 0.88} k={interpolate(frame, [quando[i], quando[i] + 10], [0, 1], sai)} />
      ))}
    </group>
  );
};

/* Envelope: o lacre solta, a aba abre e a carta sobe -------------------------------------------------------- */
const recorte = (pts: [number, number][], esp: number) => {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: esp, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.02, bevelSegments: 3, bevelOffset: -0.025 });
  // a textura do papel usa as medidas da peça
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 8 + 0.5, uv.getY(i) / 8 + 0.5);
  return g;
};
export type PropsCarta = { chega: number; abre: number; cabecalho: string; linhas: string[]; quando: number[] };
export const Envelope3D: React.FC<PropsCarta> = ({ chega, abre, cabecalho, linhas, quando }) => {
  const frame = useCurrentFrame();
  const p = useMola(chega, { damping: 14, stiffness: 85 });
  const aba = useMola(abre, { damping: 14, stiffness: 75 });
  const sobe = useMola(abre + 14, { damping: 15, stiffness: 60 });
  const EW = 7.6;
  const EH = 4.9;
  const papel = useTextura(512, 512, pintaPapel('#FFFFFF', 0.03), 'papel-env', 1);
  const g = useMemo(() => {
    const s = new THREE.Shape();
    for (let i = 0; i <= 60; i++) {
      const a = (i / 60) * Math.PI * 2;
      const r = 0.62 + Math.sin(a * 5 + 1) * 0.05 + Math.sin(a * 9) * 0.03;
      if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      else s.moveTo(r, 0);
    }
    return {
      esq: recorte([[-EW / 2, -EH / 2], [0.1, -0.25], [-EW / 2, EH / 2]], 0.03),
      dir: recorte([[EW / 2, -EH / 2], [EW / 2, EH / 2], [-0.1, -0.25]], 0.03),
      base: recorte([[-EW / 2 + 0.05, -EH / 2], [EW / 2 - 0.05, -EH / 2], [0.35, 0.02], [0, 0.22], [-0.35, 0.02]], 0.04),
      aba: recorte([[-EW / 2 + 0.02, 0], [-0.4, -2.75], [0, -2.95], [0.4, -2.75], [EW / 2 - 0.02, 0]], 0.04),
      selo: new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.07, bevelSegments: 8 }),
    };
  }, []);
  const mat = (c: string) => <meshStandardMaterial map={papel} color={c} roughness={0.88} side={THREE.DoubleSide} />;
  return (
    <group position={[0, -(1 - p) * 13, 0]}>
      <group position={px(540, 1275)} rotation={[-0.06, -0.14 + (1 - p) * 1.2 + Math.sin(frame / 46) * 0.1, Math.sin(frame / 60) * 0.015]}>
        <Bloco t={[EW, EH, 0.06]} r={0.02} pos={[0, 0, -0.16]}>{mat('#DCC89F')}</Bloco>
        <group position={[0, interpolate(sobe, [0, 1], [-0.12, 3.25]), -0.04]}>
          <Carta3D w={6.7} h={4.55} cabecalho={cabecalho} linhas={linhas} quando={quando} />
        </group>
        <mesh geometry={g.esq} position={[0, 0, 0.08]} castShadow receiveShadow>{mat('#EAD9B4')}</mesh>
        <mesh geometry={g.dir} position={[0, 0, 0.1]} castShadow receiveShadow>{mat('#EAD9B4')}</mesh>
        <mesh geometry={g.base} position={[0, 0, 0.16]} castShadow receiveShadow>{mat('#F3E5C8')}</mesh>
        {/* aba com o lacre preso nela: passa pela frente e termina atrás da carta */}
        <group position={[0, EH / 2, interpolate(aba, [0, 0.6, 1], [0.24, 0.12, -0.2], limita)]} rotation={[-aba * Math.PI * 0.985, 0, 0]}>
          <mesh geometry={g.aba} castShadow receiveShadow>{mat('#F9EDD3')}</mesh>
          <group position={[0, -2.5, 0.06]}>
            <mesh geometry={g.selo} castShadow><Laca cor="#B3161C" rugoso={0.3} /></mesh>
            <Tubo pontos={[[-0.23, 0, 0], [-0.06, -0.18, 0], [0.26, 0.2, 0]]} r={0.055} suave={false} pos={[0, 0, 0.16]}><Laca cor="#8F0F15" /></Tubo>
          </group>
        </group>
      </group>
    </group>
  );
};

/* Presente: a tampa com o laço salta, voam confetes e o cartão sobe ------------------------------------- */
const Laco: React.FC = () => {
  const fita = (pontos: V3[], k: number, escala: V3) => <Tubo key={k} pontos={pontos} r={0.17} seg={80} escala={escala}><Ouro rugoso={0.3} /></Tubo>;
  return (
    <group>
      {[-1, 1].map((l) => fita([[0, 0, 0], [l * 0.7, 0.55, 0], [l * 1.5, 0.95, 0], [l * 1.85, 0.5, 0], [l * 1.2, 0.08, 0], [0, 0, 0]], l, [1, 1, 2.1]))}
      {[-1, 1].map((l) => fita([[0, 0, 0.15], [l * 0.5, 0.1, 0.5], [l * 0.95, -0.08, 0.95]], l + 5, [1, 1, 1.4]))}
      <mesh position={[0, 0.16, 0.08]} scale={[1, 0.85, 1.2]} castShadow>
        <sphereGeometry args={[0.37, 32, 24]} />
        <Ouro rugoso={0.26} />
      </mesh>
    </group>
  );
};
export const Presente3D: React.FC<PropsCarta> = ({ chega, abre, cabecalho, linhas, quando }) => {
  const frame = useCurrentFrame();
  const p = useMola(chega, { damping: 12, stiffness: 85 });
  const sobe = useMola(abre + 10, { damping: 14, stiffness: 60 });
  const f = Math.max(0, frame - abre);
  const antes = frame > abre - 10 && frame < abre ? Math.sin((frame - abre) * 2.4) * 0.03 : 0;
  const L = 5.8;
  const A = 3.1;
  const Pr = 3.6;
  const laca = <Laca cor="#D91F27" rugoso={0.28} />;
  const fita = <Ouro rugoso={0.3} />;
  return (
    <group position={[0, -(1 - p) * 13, 0]}>
      <group position={px(540, 1330)} scale={0.92} rotation={[0.24, -0.32 + (1 - p) * 1.5 + Math.sin(frame / 48) * 0.05, antes]}>
        <Pedestal r={4.2} y={-A / 2 - 0.02} cor="#123B29" friso="#FFC233" />
        {[1, -1].map((l) => <Bloco key={l} t={[L, A, 0.16]} r={0.05} pos={[0, 0, (l * Pr) / 2]}>{laca}</Bloco>)}
        {[-1, 1].map((l) => <Bloco key={l} t={[0.16, A, Pr]} r={0.05} pos={[(l * L) / 2, 0, 0]}>{laca}</Bloco>)}
        <Bloco t={[L, 0.1, Pr]} pos={[0, -A / 2 + 0.06, 0]}><Fosco cor="#6E0D12" /></Bloco>
        <Bloco t={[0.85, A + 0.02, 0.06]} r={0.02} pos={[0, 0, Pr / 2 + 0.1]}>{fita}</Bloco>
        {[-1, 1].map((l) => <Bloco key={l} t={[0.06, A + 0.02, 0.85]} r={0.02} pos={[l * (L / 2 + 0.1), 0, 0]}>{fita}</Bloco>)}
        {frame > abre ? (
          <group position={[0, interpolate(sobe, [0, 1], [-0.1, 4.0]), interpolate(sobe, [0, 1], [0, 0.3])]} rotation={[-0.2, 0.3 * sobe, 0]} scale={interpolate(sobe, [0, 1], [0.62, 1])}>
            <Carta3D w={5.9} h={4.5} cabecalho={cabecalho} linhas={linhas} quando={quando} />
          </group>
        ) : null}
        {f > 0 && f < 24 ? <Halo pos={[0, A / 2, 0]} r={5} cor="#FFD98A" opacidade={interpolate(f, [0, 4, 24], [0, 0.9, 0])} /> : null}
        {/* tampa: salta para cima e cai para o lado */}
        {f < 36 ? (
          <group position={[f * 0.36, A / 2 + 0.2 + f * 0.11 - f * f * 0.0095, f * 0.12]} rotation={[f * 0.02, f * 0.03, f * -0.062]}>
            <Bloco t={[L + 0.5, 0.85, Pr + 0.5]} r={0.12}><Laca cor="#E5262B" rugoso={0.25} /></Bloco>
            <Bloco t={[0.85, 0.89, Pr + 0.56]} r={0.04}>{fita}</Bloco>
            <Bloco t={[L + 0.56, 0.885, 0.85]} r={0.04}>{fita}</Bloco>
            <group position={[0, 0.5, 0.2]}><Laco /></group>
          </group>
        ) : null}
        {f > 0
          ? Array.from({ length: 46 }, (_, i) => {
              const a = sorte(i) * 6.28;
              const v = 0.05 + sorte(i + 60) * 0.14;
              const y = A / 2 + (0.14 + sorte(i + 9) * 0.14) * f - 0.0046 * f * f;
              return y < -5 ? null : (
                <mesh key={i} position={[Math.cos(a) * v * f, y, Math.sin(a) * v * f + 1]} rotation={[f * 0.2 * (1 + sorte(i + 2)), f * 0.15, i]}>
                  <boxGeometry args={[0.2, 0.12, 0.015]} />
                  <meshStandardMaterial color={['#FFC233', '#FFFFFF', '#E5262B', '#22C3B5'][i % 4]} roughness={0.35} />
                </mesh>
              );
            })
          : null}
      </group>
    </group>
  );
};

/* Semáforo ----------------------------------------------------------------------------------------------------- */
const Viseira: React.FC = () => {
  // meia aba curva por cima da lente
  const g = useMemo(() => {
    const q = new THREE.CylinderGeometry(1.0, 1.04, 1.1, 48, 1, true, Math.PI / 2 - 0.3, Math.PI + 0.6);
    q.rotateX(Math.PI / 2);
    return q;
  }, []);
  return (
    <mesh geometry={g} position={[0, 0, 0.6]} castShadow>
      <meshStandardMaterial color="#171A20" roughness={0.45} side={THREE.DoubleSide} />
    </mesh>
  );
};
export const Semaforo3D: React.FC<{ chega: number; luzes: number[] }> = ({ chega, luzes }) => {
  const frame = useCurrentFrame();
  const p = useMola(chega, { damping: 9, stiffness: 60 });
  const verde = frame >= luzes[2];
  const grade = useTextura(256, 256, (c, w, h) => {
    c.fillStyle = '#fff';
    c.fillRect(0, 0, w, h);
    for (let y = 0; y < 18; y++) {
      for (let x = 0; x < 18; x++) {
        const g = c.createRadialGradient(x * 14.4 + 7, y * 14.4 + 5, 0, x * 14.4 + 7, y * 14.4 + 7, 8);
        g.addColorStop(0, '#ffffff');
        g.addColorStop(1, '#8c8c8c');
        c.fillStyle = g;
        c.fillRect(x * 14.4, y * 14.4, 14.4, 14.4);
      }
    }
  }, 'lente', 1);
  const poste = <Metal cor="#596070" rugoso={0.4} />;
  return (
    <group position={[0, (1 - p) * 12, 0]}>
      <group position={px(540, 955)} scale={0.88} rotation={[0.05 + (1 - p) * 0.3, -0.42 + Math.sin(frame / 44) * 0.13, (1 - p) * 0.2]}>
        <Bloco t={[1.4, 0.4, 1.0]} r={0.12} pos={[0, 3.45, -0.3]}>{poste}</Bloco>
        <Bloco t={[3.6, 7.4, 0.14]} r={0.07} pos={[0, 0, -0.65]}><Fosco cor="#0E1014" /></Bloco>
        <Bloco t={[2.75, 6.6, 1.25]} r={0.42}><Laca cor="#20242D" rugoso={0.34} /></Bloco>
        {['#FF2D20', '#FFB800', '#1FD65F'].map((c, i) => {
          const acesa = verde ? i === 2 : frame >= luzes[i];
          const k = acesa ? interpolate(frame - luzes[i], [0, 2, 4, 7], [0.2, 1.6, 0.8, 1], limita) : 0;
          return (
            <group key={c} position={[0, 2.1 - i * 2.1, 0.6]}>
              <mesh>
                <torusGeometry args={[0.94, 0.09, 16, 64]} />
                <Metal cor="#3B414D" rugoso={0.4} />
              </mesh>
              <mesh scale={[1, 1, 0.36]} rotation={[0, -Math.PI / 2, 0]}>
                <sphereGeometry args={[0.92, 48, 24]} />
                <meshPhysicalMaterial color={acesa ? c : new THREE.Color(c).multiplyScalar(0.22)} emissive={c} emissiveIntensity={k * 1.5} roughness={0.14} clearcoat={1} envMapIntensity={0.8} />
              </mesh>
              <Viseira />
              {acesa ? (
                <>
                  <pointLight position={[0, 0, 1.6]} color={c} intensity={k * 16} distance={7} />
                  <Halo pos={[0, 0, 1.5]} r={2.7} cor={c} opacidade={0.5 * k} />
                </>
              ) : null}
            </group>
          );
        })}
      </group>
    </group>
  );
};

/* Outdoor à beira da estrada, à noite ---------------------------------------------------------------------- */
export const Outdoor3D: React.FC<{ chega: number; fim: number; acende: number; sobre: string; linha1: string; linha2: string; rodape: string; natal?: boolean }> = ({ chega, fim, acende, sobre, linha1, linha2, rodape, natal }) => {
  const frame = useCurrentFrame();
  const luz = interpolate(frame, [acende, acende + 2, acende + 4, acende + 7, acende + 9, acende + 14], [0, 0.8, 0.15, 1.1, 0.7, 1], limita);
  const cam = interpolate(frame, [chega, fim], [0, 1], { ...limita, easing: (x) => 1 - (1 - x) ** 2 });
  const arte = useTextura(905, 465, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, natal ? '#E5262B' : '#FF7A2E');
    g.addColorStop(1, natal ? '#8E0F18' : '#C93F08');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,0.1)';
    for (const [r, d] of [[260, 60], [170, 20]]) {
      c.beginPath();
      c.arc(w - d, 30, r, 0, 7);
      c.fill();
    }
    escreve(c, sobre, 54, 60, { tam: 32, corpo: true, alinha: 'left', cor: '#fff', espaco: 5 });
    escreve(c, linha1, 52, 160, { tam: 130, alinha: 'left', cor: '#fff', max: w - 100 });
    escreve(c, linha2, 52, 280, { tam: 130, alinha: 'left', cor: '#FFE08A', max: w - 100 });
    c.beginPath();
    c.roundRect(52, 370, 400, 62, 31);
    c.fillStyle = '#fff';
    c.fill();
    escreve(c, rodape, 252, 402, { tam: 37, cor: natal ? '#B3161C' : '#D9480F', max: 350 });
  }, `${sobre}${linha1}${linha2}${rodape}`, 2);
  const asfalto = useTextura(512, 512, pintaPapel('#4A4F5C', 0.16), 'asfalto', 1);
  const aco = <Metal cor="#6D7585" rugoso={0.42} />;
  const chao = (w: number, h: number, pos: V3, mat: React.ReactNode, k?: number) => (
    <mesh key={k} position={pos} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[w, h]} />
      {mat}
    </mesh>
  );
  const carro = (k: number, sentido: 1 | -1, z: number) => {
    const t = ((frame + k) % 62) / 62;
    const cor = sentido > 0 ? '#FFEBB4' : '#FF3B30';
    return (
      <group key={k} position={[sentido * interpolate(t, [0, 1], [-17, 17]), 0.3, z]}>
        <Halo pos={[0.4, 0, 0.1]} r={sentido > 0 ? 0.9 : 0.55} cor={cor} opacidade={0.95} />
        <mesh position={[-sentido * 1.5, 0, 0]}>
          <planeGeometry args={[3, 0.07]} />
          <meshBasicMaterial color={cor} transparent opacity={0.5} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
        </mesh>
      </group>
    );
  };
  return (
    <group position={px(540, 1500, -2 + cam * 1.6)} rotation={[0.13, interpolate(cam, [0, 1], [0.42, -0.16]), 0]}>
      {chao(60, 26, [0, 0, -2], <Fosco cor="#0C1420" rugoso={1} />)}
      {chao(60, 5, [0, 0.02, 3.6], <meshStandardMaterial map={asfalto} color="#9AA0AE" roughness={0.6} metalness={0.15} />)}
      {Array.from({ length: 13 }, (_, i) => chao(1.5, 0.12, [-18 + i * 3, 0.035, 3.6], <meshStandardMaterial color="#FFD54A" emissive="#8A6A10" emissiveIntensity={0.5} />, i))}
      {[1.2, 6].map((z) => chao(60, 0.09, [0, 0.035, z], <meshStandardMaterial color="#D9DEE8" />, z))}
      <Bloco t={[40, 0.28, 0.08]} r={0.04} pos={[0, 0.62, 0.7]}>{aco}</Bloco>
      {Array.from({ length: 14 }, (_, i) => <Bloco key={i} t={[0.12, 0.75, 0.12]} r={0.03} pos={[-18 + i * 2.8, 0.36, 0.62]}>{aco}</Bloco>)}
      {/* árvores ao fundo */}
      {Array.from({ length: 16 }, (_, i) => {
        const a = 0.9 + sorte(i + 20) * 1.2;
        return (
          <group key={i} position={[-15 + i * 2 + sorte(i) * 1.2, 0, -5.5 - sorte(i + 5) * 2]}>
            {[0, 1, 2].map((j) => (
              <mesh key={j} position={[(sorte(i * 3 + j) - 0.5) * a, a * (0.5 + j * 0.28), 0]}>
                <sphereGeometry args={[a * (0.75 - j * 0.12), 18, 14]} />
                <Fosco cor="#0D2A22" rugoso={1} />
              </mesh>
            ))}
          </group>
        );
      })}
      {/* colunas treliçadas */}
      {[-2.9, 2.9].map((x) => (
        <group key={x}>
          {[-0.35, 0.35].map((dx) => <Cil key={dx} r={0.11} h={3.6} pos={[x + dx, 1.8, -0.3]}>{aco}</Cil>)}
          {Array.from({ length: 4 }, (_, i) => <Cil key={i} r={0.045} h={1.12} pos={[x, 0.5 + i * 0.85, -0.3]} rot={[0, 0, (i % 2 ? 1 : -1) * 0.75]} seg={10}>{aco}</Cil>)}
        </group>
      ))}
      <group position={[0, 5.7, 0]}>
        <Bloco t={[9.5, 5.1, 0.55]} r={0.1} pos={[0, 0, -0.25]}><Metal cor="#4A5160" rugoso={0.45} /></Bloco>
        <mesh position={[0, 0.03, 0.05]} receiveShadow>
          <planeGeometry args={[9.05, 4.65]} />
          <meshStandardMaterial map={arte} emissive="#ffffff" emissiveMap={arte} emissiveIntensity={0.08 + luz * 0.6} roughness={0.6} color={new THREE.Color().setScalar(0.25 + luz * 0.4)} />
        </mesh>
        <Bloco t={[9.5, 0.08, 0.9]} r={0.03} pos={[0, -2.72, 0.45]}>{aco}</Bloco>
        {/* braços, refletores e fachos */}
        {[-3, 0, 3].map((x) => (
          <group key={x}>
            <Tubo pontos={[[x, 2.5, -0.2], [x, 3.0, 0.2], [x, 3.1, 1.1]]} r={0.06}>{aco}</Tubo>
            <group position={[x, 2.98, 1.25]} rotation={[0.75, 0, 0]}>
              <Bloco t={[0.95, 0.24, 0.5]} r={0.08}><Fosco cor="#1B1E26" rugoso={0.4} /></Bloco>
              <mesh position={[0, -0.13, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <planeGeometry args={[0.8, 0.36]} />
                <meshBasicMaterial color={new THREE.Color('#FFF3CF').multiplyScalar(0.15 + luz * 2)} toneMapped={false} />
              </mesh>
            </group>
            <Halo pos={[x, 2.9, 1.5]} r={0.9} cor="#FFEFC0" opacidade={luz * 0.85} />
            <mesh position={[x, 1.0, 0.72]} rotation={[0.2, 0, 0]}>
              <cylinderGeometry args={[0.28, 1.5, 3.7, 40, 1, true]} />
              <meshBasicMaterial color="#FFE9B0" transparent opacity={luz * 0.06} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
            </mesh>
          </group>
        ))}
        <pointLight position={[0, 0, 4]} intensity={luz * 26} distance={14} color="#FFD9A0" />
      </group>
      {carro(0, 1, 4.8)}
      {carro(26, -1, 2.4)}
      {carro(44, 1, 4.8)}
    </group>
  );
};
