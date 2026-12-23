// Motor 3D da Apostila Certa (campanha própria; nada da identidade do Fuse Aprova). Tudo é geometria de verdade no Three.js:
// parede de estúdio que troca de cor, letras com volume, celular com as telas reais do site, apostila que abre e folheia.
// Unidade: 100 px do quadro (1080×1920) = 1. px(x, y) leva um ponto do quadro para o plano z = 0.
import { useThree } from '@react-three/fiber';
import { ThreeCanvas } from '@remotion/three';
import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import glifos from './glifos.json';

export type V3 = [number, number, number];
export const C = { marinho: '#10192D', noite: '#1A2744', laranja: '#FC7319', laranjaEsc: '#D4580A', azul: '#0AB2D0', azulEsc: '#0891A9', amarelo: '#FBCC1A', creme: '#FFF6E9', gelo: '#E2F7FB', branco: '#FFFFFF', verde: '#16A34A', cinza: '#8A94A6', vermelho: '#DC2626' };
export const px = (x: number, y: number, z = 0): V3 => [(x - 540) / 100, (960 - y) / 100, z];
export const CL = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const FPS = 30;
const FOV = 24;
export const DIST = 9.6 / Math.tan((FOV / 2) * (Math.PI / 180));

/* Movimento ------------------------------------------------------------------------------------ */
/** Mola 0→1 a partir de `em` (já com leve ultrapassagem). */
export const mola = (f: number, em: number, damping = 14, stiffness = 130, mass = 0.9) => spring({ frame: f - em, fps: FPS, config: { damping, stiffness, mass } });
/** 0→1 entre dois quadros, com curva de movimento real. */
export const vai = (f: number, a: number, b: number, curva: (t: number) => number = Easing.bezier(0.65, 0, 0.2, 1)) => interpolate(f, [a, b], [0, 1], { ...CL, easing: curva });
export const acelera = Easing.bezier(0.6, 0, 0.9, 0.4);
export const freia = Easing.bezier(0.12, 0.9, 0.25, 1);
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const sorte = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/* Arquivos: tudo carregado antes do 1º quadro ---------------------------------------------------- */
const FONTES: [string, string, string][] = [['Bricolage', '800', 'bricolage-800'], ['Figtree', '600', 'figtree-600'], ['Figtree', '800', 'figtree-800']];
const Imagens = createContext<Record<string, THREE.Texture>>({});
export const useImg = (n: string) => { const t = useContext(Imagens)[n]; if (!t) throw new Error(`imagem não carregada: ${n}`); return t; };
export const useArquivos = (lista: string[]) => {
  const [r, setR] = useState<Record<string, THREE.Texture> | null>(null);
  const [espera] = useState(() => delayRender('fontes e imagens', { timeoutInMilliseconds: 90000 }));
  useEffect(() => {
    void (async () => {
      const [ts] = await Promise.all([
        Promise.all(lista.map(async (n) => {
          const t = await new THREE.TextureLoader().loadAsync(staticFile(n));
          t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
          return [n, t] as const;
        })),
        Promise.all(FONTES.map(async ([f, w, a]) => { const face = new FontFace(f, `url(${staticFile(`fonts/${a}.woff2`)})`, { weight: w }); await face.load(); document.fonts.add(face); })),
      ]);
      setR(Object.fromEntries(ts));
      continueRender(espera);
    })();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return r;
};

/* Palco ---------------------------------------------------------------------------------------- */
const Estudio: React.FC = () => {
  const { gl, scene } = useThree();
  useLayoutEffect(() => {
    const s = new THREE.Scene();
    s.background = new THREE.Color('#3a4152');
    const painel = (cor: string, k: number, w: number, h: number, pos: V3) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(k), side: THREE.DoubleSide }));
      m.position.set(...pos); m.lookAt(0, 0, 0); s.add(m);
    };
    painel('#ffffff', 8, 10, 4, [0, 9, 4]);
    painel('#fff4e6', 6, 2.4, 10, [-9, 2, 4]);
    painel('#dff4ff', 5, 1.6, 10, [9, 1, 5]);
    painel('#ffffff', 1.1, 9, 9, [0, 1, 13]);
    painel('#ffb37a', 1.4, 9, 2.5, [0, -8, 3]);
    const pm = new THREE.PMREMGenerator(gl);
    const alvo = pm.fromScene(s, 0.015);
    scene.environment = alvo.texture;
    scene.environmentIntensity = 0.62;
    return () => { scene.environment = null; alvo.dispose(); pm.dispose(); };
  }, [gl, scene]);
  return null;
};

export type Camera = { x?: number; y?: number; z?: number; ax?: number; ay?: number; rola?: number };
/** Câmera viva: respira em órbita leve, e cada vídeo soma recuos, giros e trancos por cima. */
const Cam: React.FC<{ olho: (f: number) => Camera }> = ({ olho }) => {
  const f = useCurrentFrame();
  const cam = useThree((s) => s.camera);
  const o = olho(f);
  const [x, y] = [(o.x ?? 0) + Math.sin(f / 52) * 1.1, (o.y ?? 0) + Math.cos(f / 67) * 0.7];
  cam.position.set(x, y, DIST + (o.z ?? 0));
  cam.up.set(Math.sin(o.rola ?? 0), Math.cos(o.rola ?? 0), 0);
  cam.lookAt(o.ax ?? 0, o.ay ?? 0, 0);
  cam.updateMatrixWorld();
  return null;
};

export type Parede = { em: number; cor: string; de?: [number, number] };
export const Palco: React.FC<{ imagens: Record<string, THREE.Texture>; paredes: Parede[]; olho: (f: number) => Camera; children: React.ReactNode }> = ({ imagens, paredes, olho, children }) => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: paredes[0].cor }}>
      <ThreeCanvas width={width} height={height} shadows="soft" camera={{ fov: FOV, position: [0, 0, DIST], near: 5, far: 140 }} gl={{ antialias: true, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1.1 } as never}>
        <Imagens.Provider value={imagens}>
          <Estudio />
          <Cam olho={olho} />
          <directionalLight position={[-7, 13, 17]} intensity={2.6} castShadow shadow-intensity={0.62} shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-bias={-0.0005} shadow-normalBias={0.035} shadow-radius={13}>
            <orthographicCamera attach="shadow-camera" args={[-11, 11, 14, -14, 1, 60]} />
          </directionalLight>
          <directionalLight position={[9, -3, 9]} intensity={0.35} color="#bfefff" />
          <Paredes lista={paredes} />
          {children}
        </Imagens.Provider>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

/** A parede troca de cor com um disco de papel grosso que cresce, com sombra na borda. */
const Paredes: React.FC<{ lista: Parede[] }> = ({ lista }) => {
  const f = useCurrentFrame();
  const g = useMemo(() => new THREE.CylinderGeometry(1, 1, 1, 160), []);
  let atual = 0;
  lista.forEach((p, i) => { if (f >= p.em + 20) atual = i; });
  const mat = (cor: string) => <meshStandardMaterial color={cor} roughness={0.9} envMapIntensity={0.7} emissive={cor} emissiveIntensity={0.2} />;
  return (
    <>
      <mesh position={[0, 0, -4.2]} receiveShadow><planeGeometry args={[120, 120]} />{mat(lista[atual].cor)}</mesh>
      {lista.map((p, i) => {
        if (i <= atual || f < p.em) return null;
        const t = vai(f, p.em, p.em + 20, Easing.bezier(0.5, 0, 0.3, 1));
        const r = Math.max(0.01, t * 17);
        return <mesh key={i} geometry={g} position={[...(p.de ?? [0, 0]), -4 + (i - atual) * 0.3] as V3} rotation={[Math.PI / 2, 0, 0]} scale={[r, 0.35, r]} castShadow receiveShadow>{mat(p.cor)}</mesh>;
      })}
    </>
  );
};

/* Materiais ------------------------------------------------------------------------------------- */
export const Laca: React.FC<{ cor: string; rugoso?: number; op?: number }> = ({ cor, rugoso = 0.36, op = 1 }) => <meshPhysicalMaterial color={cor} roughness={rugoso} clearcoat={0.7} clearcoatRoughness={0.18} transparent={op < 1} opacity={op} />;
export const Fosco: React.FC<{ cor: string; mapa?: THREE.Texture }> = ({ cor, mapa }) => <meshStandardMaterial color={cor} map={mapa ?? null} roughness={0.72} />;
export const Metal: React.FC<{ cor?: string; rugoso?: number }> = ({ cor = '#D7DBE2', rugoso = 0.22 }) => <meshStandardMaterial color={cor} roughness={rugoso} metalness={1} envMapIntensity={1.7} />;

/* Texturas desenhadas ---------------------------------------------------------------------------- */
export type Pinta = (c: CanvasRenderingContext2D, w: number, h: number) => void;
export const useTex = (w: number, h: number, pinta: Pinta, chave: string, escala = 2) => {
  const t = useMemo(() => {
    const cv = document.createElement('canvas');
    cv.width = Math.round(w * escala); cv.height = Math.round(h * escala);
    const c = cv.getContext('2d') as CanvasRenderingContext2D;
    c.scale(escala, escala); pinta(c, w, h);
    const x = new THREE.CanvasTexture(cv); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 16;
    return x;
  }, [w, h, escala, chave]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => t.dispose(), [t]);
  return t;
};
export const letra = (c: CanvasRenderingContext2D, t: string, x: number, y: number, tam: number, cor: string, o: { fonte?: 'Bricolage' | 'Figtree'; peso?: number; alinha?: CanvasTextAlign; max?: number } = {}) => {
  const def = (k: number) => { c.font = `${o.peso ?? 800} ${k}px ${o.fonte ?? 'Bricolage'}`; };
  def(tam);
  if (o.max) { const l = c.measureText(t).width; if (l > o.max) def((tam * o.max) / l); }
  c.fillStyle = cor; c.textAlign = o.alinha ?? 'center'; c.textBaseline = 'middle'; c.fillText(t, x, y);
};
export const ret = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, cor: string | CanvasGradient) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = cor; c.fill(); };

/* Formas --------------------------------------------------------------------------------------- */
type PM = { pos?: V3; rot?: V3; escala?: number | V3; children?: React.ReactNode };
export const formaRet = (w: number, h: number, r: number) => {
  const s = new THREE.Shape(); const [x, y] = [w / 2, h / 2];
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
};
export const extrude = (forma: THREE.Shape | THREE.Shape[], esp: number, chanfro: number) => {
  const b = Math.min(chanfro, esp / 2.2);
  const g = new THREE.ExtrudeGeometry(forma, { depth: esp - b * 2, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: 6, curveSegments: 32 });
  g.translate(0, 0, -(esp - b * 2) / 2);
  return g;
};
export const Chapa: React.FC<PM & { w: number; h: number; r?: number; esp?: number; chanfro?: number }> = ({ w, h, r = 0.3, esp = 0.3, chanfro = 0.06, pos, rot, escala, children }) => {
  const g = useMemo(() => extrude(formaRet(w, h, Math.min(r, w / 2.01, h / 2.01)), esp, chanfro), [w, h, r, esp, chanfro]);
  return <mesh geometry={g} position={pos} rotation={rot} scale={escala} castShadow receiveShadow>{children}</mesh>;
};
export const Bloco: React.FC<PM & { t: V3; r?: number }> = ({ t, r = 0.08, pos, rot, escala, children }) => {
  const g = useMemo(() => extrude(formaRet(t[0], t[1], Math.min(r, t[1] / 2.01)), t[2], Math.min(r, t[1] / 2.2)), [t[0], t[1], t[2], r]); // eslint-disable-line react-hooks/exhaustive-deps
  return <mesh geometry={g} position={pos} rotation={rot} scale={escala} castShadow receiveShadow>{children}</mesh>;
};
export const Solido: React.FC<PM & { forma: () => THREE.Shape; esp: number; chanfro?: number }> = ({ forma, esp, chanfro = 0.08, pos, rot, escala, children }) => {
  const g = useMemo(() => extrude(forma(), esp, chanfro), []); // eslint-disable-line react-hooks/exhaustive-deps
  return <mesh geometry={g} position={pos} rotation={rot} scale={escala} castShadow receiveShadow>{children}</mesh>;
};
/** Impressão sobre uma face (recebe luz). */
export const Impresso: React.FC<PM & { w: number; h: number; tex: THREE.Texture; op?: number; rugoso?: number }> = ({ w, h, tex, pos, rot, op = 1, rugoso = 0.5 }) => (
  <mesh position={pos} rotation={rot} receiveShadow><planeGeometry args={[w, h]} /><meshStandardMaterial map={tex} transparent opacity={op} roughness={rugoso} polygonOffset polygonOffsetFactor={-2} polygonOffsetUnits={-2} depthWrite={false} /></mesh>
);
const poli = (pts: number[][]) => () => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
export const Check: React.FC<PM & { esp?: number }> = ({ esp = 0.5, ...p }) => <Solido forma={poli([[-1.25, 0.1], [-0.8, 0.55], [-0.3, 0.05], [0.95, 1.3], [1.4, 0.85], [-0.3, -0.85]])} esp={esp} chanfro={0.14} {...p} />;
export const Xis: React.FC<PM & { esp?: number }> = ({ esp = 0.45, ...p }) => <Solido forma={poli([[-1, 0.65], [-0.65, 1], [0, 0.35], [0.65, 1], [1, 0.65], [0.35, 0], [1, -0.65], [0.65, -1], [0, -0.35], [-0.65, -1], [-1, -0.65], [-0.35, 0]])} esp={esp} chanfro={0.12} {...p} />;
export const Raio: React.FC<PM> = (p) => <Solido forma={poli([[0.25, 1.1], [-0.7, -0.12], [-0.08, -0.12], [-0.25, -1.1], [0.7, 0.16], [0.08, 0.16]])} esp={0.3} chanfro={0.08} {...p} />;

/* Letras com volume ------------------------------------------------------------------------------ */
type Gl = { upm: number; cap: number; g: Record<string, { d: string; a: number }> };
const cache = new Map<string, THREE.ExtrudeGeometry>();
const geoLetra = (ch: string, esp: number) => {
  const k = `${ch}${esp}`; const pronto = cache.get(k); if (pronto) return pronto;
  const { upm, g } = glifos as Gl;
  // glifo com y para cima: contornos externos e furos saem do sentido do traçado pela regra par-ímpar
  const cs = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${g[ch].d}"/></svg>`).paths.flatMap((p) => p.subPaths.map((s) => s.getPoints(16)));
  const dentro = (p: THREE.Vector2, q: THREE.Vector2[]) => { let r = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) if (q[i].y > p.y !== q[j].y > p.y && p.x < ((q[j].x - q[i].x) * (p.y - q[i].y)) / (q[j].y - q[i].y) + q[i].x) r = !r; return r; };
  const nivel = cs.map((c, i) => cs.filter((o, j) => j !== i && dentro(c[0], o)).length);
  const formas = cs.flatMap((c, i) => {
    if (nivel[i] % 2) return [];
    const s = new THREE.Shape(THREE.ShapeUtils.isClockWise(c) ? [...c].reverse() : c);
    cs.forEach((h, j) => { if (nivel[j] === nivel[i] + 1 && dentro(h[0], c)) s.holes.push(new THREE.Path(THREE.ShapeUtils.isClockWise(h) ? h : [...h].reverse())); });
    return [s];
  });
  const geo = new THREE.ExtrudeGeometry(formas, { depth: esp * upm, bevelEnabled: true, bevelSize: upm * 0.012, bevelThickness: upm * 0.018, bevelOffset: -upm * 0.004, bevelSegments: 6, curveSegments: 24 });
  cache.set(k, geo);
  return geo;
};
export const larguraTexto = (t: string, corpo: number) => { const { upm, g } = glifos as Gl; return ([...t].reduce((s, c) => s + g[c].a, 0) / upm) * corpo; };
/** Texto 3D centrado. `corpo` = tamanho da letra em unidades; `cada` anima letra por letra. */
export const Texto3D: React.FC<PM & { t: string; corpo?: number; largura?: number; cor: string; esp?: number; rugoso?: number; cada?: (i: number) => { pos?: V3; rot?: V3; escala?: number } }> = ({ t, corpo, largura, cor, esp = 0.2, rugoso = 0.34, cada, pos, rot, escala }) => {
  const { upm, cap, g } = glifos as Gl;
  const k = largura ? largura / larguraTexto(t, 1) : corpo ?? 1;
  const e = k / upm;
  let x = -larguraTexto(t, k) / 2;
  return (
    <group position={pos} rotation={rot} scale={escala}>
      {[...t].map((ch, i) => {
        const w = g[ch].a * e; const cx = x + w / 2; x += w;
        if (ch === ' ') return null;
        const a = cada?.(i) ?? {}; const ap = a.pos ?? [0, 0, 0];
        return (
          <group key={i} position={[cx + ap[0], ap[1], ap[2]]} rotation={a.rot} scale={a.escala ?? 1}>
            <mesh geometry={geoLetra(ch, esp)} scale={e} position={[-w / 2, (-cap * e) / 2, (-esp * k) / 2]} castShadow receiveShadow><Laca cor={cor} rugoso={rugoso} /></mesh>
          </group>
        );
      })}
    </group>
  );
};

/* Tela real em shader: rola, desliza para a próxima e arredonda os cantos --------------------------- */
const VS = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }';
const FS = `varying vec2 vUv; uniform sampler2D a; uniform sampler2D b; uniform vec4 ra; uniform vec4 rb; uniform float p; uniform float raio; uniform vec2 tam; uniform float op; uniform float brilho;
vec4 le(sampler2D t, vec4 r, vec2 uv){ vec2 q=vec2(r.x+uv.x*r.z, 1.0-(r.y+(1.0-uv.y)*r.w)); if(q.y>1.0||q.y<0.0) return vec4(1.0); return texture2D(t,q); }
void main(){ vec2 d=abs((vUv-0.5)*tam)-tam*0.5+raio; float dist=length(max(d,0.0))+min(max(d.x,d.y),0.0)-raio; float aa=fwidth(dist); float m=1.0-smoothstep(-aa,aa,dist); if(m<0.01) discard;
vec4 c; if(vUv.x<1.0-p) c=vec4(le(a,ra,vec2(vUv.x+p*0.35,vUv.y)).rgb*(1.0-p*0.35),1.0); else c=le(b,rb,vec2(vUv.x-(1.0-p),vUv.y));
float l=smoothstep(0.22,0.0,abs(vUv.x*0.6+vUv.y-brilho)); c.rgb+=l*0.07; gl_FragColor=vec4(c.rgb,m*op);
#include <colorspace_fragment>
}`;
export type Vista = { tex: string; y?: number; x?: number; w?: number };
/** Um retângulo de tela real. As medidas da vista são em px do site (390 de largura no celular). */
export const Tela: React.FC<PM & { w: number; h: number; a: Vista; b?: Vista; p?: number; raio?: number; op?: number; base?: number; brilho?: number }> = ({ w, h, a, b, p = 0, raio = 0.3, op = 1, base = 390, brilho = -1, pos, rot }) => {
  const [ta, tb] = [useImg(a.tex), useImg((b ?? a).tex)];
  const mat = useMemo(() => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, uniforms: { a: { value: null }, b: { value: null }, ra: { value: new THREE.Vector4() }, rb: { value: new THREE.Vector4() }, p: { value: 0 }, raio: { value: 0 }, tam: { value: new THREE.Vector2() }, op: { value: 1 }, brilho: { value: -1 } } }), []);
  const vista = (v: Vista, t: THREE.Texture) => { const im = t.image as { width: number; height: number }; const lw = v.w ?? base; const altPx = (im.height * base) / im.width; return new THREE.Vector4((v.x ?? 0) / base, (v.y ?? 0) / altPx, lw / base, (lw * h) / w / altPx); };
  Object.assign(mat.uniforms.a, { value: ta }); Object.assign(mat.uniforms.b, { value: tb });
  mat.uniforms.ra.value = vista(a, ta); mat.uniforms.rb.value = vista(b ?? a, tb);
  mat.uniforms.p.value = p; mat.uniforms.raio.value = raio; mat.uniforms.tam.value.set(w, h); mat.uniforms.op.value = op; mat.uniforms.brilho.value = brilho;
  return <mesh position={pos} rotation={rot} material={mat}><planeGeometry args={[w, h]} /></mesh>;
};
/** Pedaço da tela que salta para a frente, como uma placa grossa. */
export const Recorte: React.FC<PM & { v: Required<Pick<Vista, 'tex' | 'x' | 'y' | 'w'>>; alt: number; w: number; raio?: number; esp?: number; cor?: string }> = ({ v, alt, w, raio = 0.22, esp = 0.26, cor = '#ffffff', pos, rot, escala }) => {
  const h = (alt / v.w) * w;
  return <group position={pos} rotation={rot} scale={escala}><Chapa w={w + 0.1} h={h + 0.1} r={raio + 0.05} esp={esp} chanfro={0.05}><Laca cor={cor} /></Chapa><Tela w={w} h={h} a={v} raio={raio} pos={[0, 0, esp / 2 + 0.006]} /></group>;
};

/** Celular modelado: corpo de metal, vidro, ilha e botões. */
export const Celular: React.FC<PM & { a: Vista; b?: Vista; p?: number; brilho?: number }> = ({ a, b, p, brilho, pos, rot, escala }) => {
  const f = useCurrentFrame();
  return (
    <group position={pos} rotation={rot} scale={escala}>
      <Chapa w={4.12} h={8.58} r={0.66} esp={0.42} chanfro={0.11}><Metal cor="#33405F" rugoso={0.26} /></Chapa>
      <Chapa w={3.98} h={8.44} r={0.6} esp={0.44} chanfro={0.02}><meshPhysicalMaterial color="#05070C" roughness={0.12} clearcoat={1} /></Chapa>
      <Tela w={3.78} h={8.24} a={a} b={b} p={p} raio={0.5} pos={[0, 0, 0.226]} brilho={brilho ?? ((f % 150) / 150) * 3 - 0.7} />
      <Chapa w={1.02} h={0.27} r={0.13} esp={0.02} chanfro={0.004} pos={[0, 3.87, 0.236]}><meshBasicMaterial color="#05070C" /></Chapa>
      {([[2.08, 1.6, 0.95], [-2.08, 2, 0.55], [-2.08, 1.2, 0.55]] as V3[]).map(([x, y, h], i) => <Bloco key={i} t={[0.1, h, 0.16]} r={0.04} pos={[x, y, 0]}><Metal cor="#4A5878" /></Bloco>)}
      {/* verso: câmera, para quando ele gira */}
      <Chapa w={1.5} h={1.5} r={0.4} esp={0.12} pos={[1, 3.2, -0.24]}><Laca cor="#223050" /></Chapa>
      {[[0.68, 3.5], [1.32, 2.9]].map(([x, y], i) => <mesh key={i} position={[x, y, -0.32]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.27, 0.27, 0.1, 40]} /><meshPhysicalMaterial color="#0A0F1C" roughness={0.05} clearcoat={1} /></mesh>)}
      <mesh position={[0, 0, -0.215]} rotation={[0, Math.PI, 0]}><planeGeometry args={[1.5, 1.4]} /><meshStandardMaterial map={useImg('img/simbolo.png')} transparent roughness={0.4} /></mesh>
    </group>
  );
};

/** Notebook que abre: `abre` 0–1. */
export const Notebook: React.FC<PM & { abre: number; tela: string }> = ({ abre, tela, pos, rot, escala }) => (
  <group position={pos} rotation={rot} scale={escala}>
    <Bloco t={[8, 0.24, 5.2]} r={0.1}><Laca cor="#C3CDDD" /></Bloco>
    <Bloco t={[6.9, 0.04, 2.3]} r={0.015} pos={[0, 0.12, -0.75]}><Fosco cor="#18213A" /></Bloco>
    {Array.from({ length: 48 }, (_, i) => <Bloco key={i} t={[0.46, 0.06, 0.42]} r={0.025} pos={[-3.13 + (i % 12) * 0.57, 0.15, -1.6 + Math.floor(i / 12) * 0.56]}><Fosco cor="#2B3657" /></Bloco>)}
    <Bloco t={[2.3, 0.03, 1.4]} r={0.01} pos={[0, 0.12, 1.5]}><Laca cor="#AEBACD" /></Bloco>
    <group position={[0, 0.12, -2.6]} rotation={[mix(Math.PI / 2, -0.24, abre), 0, 0]}>
      <Chapa w={8} h={5.25} r={0.25} esp={0.16} chanfro={0.05} pos={[0, 2.62, 0]}><Laca cor="#C3CDDD" /></Chapa>
      <Chapa w={7.86} h={5.1} r={0.2} esp={0.17} chanfro={0.01} pos={[0, 2.62, 0.01]}><Laca cor="#05070C" rugoso={0.1} /></Chapa>
      <Tela w={7.55} h={4.72} a={{ tex: tela }} base={1280} raio={0.08} pos={[0, 2.66, 0.105]} />
    </group>
  </group>
);

/* Apostila de espiral ---------------------------------------------------------------------------- */
const AW = 5.2; const AH = 7;
/** Página que dobra ao virar: `t` 0 = fechada à direita, 1 = virada à esquerda. */
const Pagina: React.FC<{ t: number; z: number; frente: THREE.Texture; verso: THREE.Texture; dura?: boolean }> = ({ t, z, frente, verso, dura }) => {
  const [g, gv] = useMemo(() => {
    const n = 26; const g1 = new THREE.PlaneGeometry(AW, AH, n, 1); const p = g1.attributes.position;
    const ang = t * Math.PI; const dobra = dura ? 0 : Math.sin(ang) * 1.15;
    let [x, y] = [0, 0]; const ds = AW / n;
    for (let i = 0; i <= n; i++) {
      if (i) { const a = ang - dobra * (1 - (i - 0.5) / n) + dobra * 0.35; x += Math.cos(a) * ds; y += Math.sin(a) * ds; }
      for (const j of [0, 1]) p.setXYZ(j * (n + 1) + i, x, (j ? -1 : 1) * (AH / 2), y);
    }
    g1.computeVertexNormals();
    const g2 = g1.clone(); const uv = g2.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
    return [g1, g2];
  }, [t, dura]);
  useEffect(() => () => { g.dispose(); gv.dispose(); }, [g, gv]);
  const zz = mix(z, -z * 0.4, t);
  return (
    <group position={[0.12, 0, zz]}>
      <mesh geometry={g} castShadow receiveShadow><meshStandardMaterial map={frente} roughness={dura ? 0.4 : 0.8} side={THREE.FrontSide} shadowSide={THREE.DoubleSide} /></mesh>
      <mesh geometry={gv} receiveShadow><meshStandardMaterial map={verso} roughness={0.8} side={THREE.BackSide} /></mesh>
    </group>
  );
};
const pagina = (n: number): Pinta => (c, w, h) => {
  c.fillStyle = '#FFFBF2'; c.fillRect(0, 0, w, h);
  const cor = [C.azul, C.laranja, C.amarelo][n % 3];
  ret(c, 56, 50, 150, 36, 18, cor); letra(c, ['Aula', 'Questão', 'Revisão'][n % 3], 131, 69, 22, C.marinho, { fonte: 'Figtree' });
  letra(c, ['Concordância verbal', 'Atos administrativos', 'Porcentagem', 'Redação oficial', 'Arquivologia'][n % 5], 56, 130, 40, C.marinho, { alinha: 'left', max: w - 110 });
  for (let i = 0; i < 13; i++) { const l = 0.62 + sorte(n * 31 + i) * 0.36; if (i === 3 || i === 8) ret(c, 50, 190 + i * 36, (w - 110) * l + 12, 26, 6, i === 3 ? 'rgba(251,204,26,.75)' : 'rgba(10,178,208,.28)'); ret(c, 56, 198 + i * 36, (w - 110) * l, 9, 4.5, '#AEB7C6'); }
};
export const Apostila: React.FC<PM & { abre?: number; folhas?: number[] }> = ({ abre = 0, folhas = [], pos, rot, escala }) => {
  const logo = useImg('img/simbolo.png');
  const capa = useTex(520, 700, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#1E2D52'); g.addColorStop(1, C.marinho); c.fillStyle = g; c.fillRect(0, 0, w, h);
    ret(c, 0, 520, w, 180, 0, C.laranja); ret(c, 0, 508, w, 12, 0, C.amarelo);
    ret(c, 118, 62, 300, 280, 40, '#FFFFFF'); c.drawImage(logo.image as CanvasImageSource, 143, 88, 250, 232);
    letra(c, 'Apostila', 268, 398, 74, '#FFFFFF'); letra(c, 'Certa', 268, 463, 74, C.laranja);
    letra(c, 'Concurso de', 268, 582, 40, C.marinho, { fonte: 'Figtree' }); letra(c, 'Palmital', 268, 640, 68, C.marinho);
  }, 'capa', 3);
  const forro = useTex(520, 700, (c, w, h) => { c.fillStyle = C.azul; c.fillRect(0, 0, w, h); }, 'forro', 1);
  const p0 = useTex(520, 700, pagina(0), 'p0', 2); const p1 = useTex(520, 700, pagina(1), 'p1', 2); const p2 = useTex(520, 700, pagina(2), 'p2', 2);
  const ps = [p0, p1, p2];
  return (
    <group position={pos} rotation={rot} scale={escala}>
      <group position={[-AW / 2, 0, 0]}>
        <Chapa w={AW + 0.16} h={AH + 0.16} r={0.16} esp={0.09} chanfro={0.03} pos={[AW / 2 + 0.1, 0, -0.42]}><Laca cor={C.marinho} /></Chapa>
        <Bloco t={[AW - 0.06, AH - 0.08, 0.62]} r={0.03} pos={[AW / 2 + 0.1, 0, -0.06]}><Fosco cor="#F3EAD8" /></Bloco>
        <Impresso w={AW} h={AH} tex={ps[folhas.length % 3]} pos={[AW / 2 + 0.12, 0, 0.262]} />
        {folhas.map((t, i) => <Pagina key={i} t={t} z={0.3 + (folhas.length - i) * 0.012} frente={ps[i % 3]} verso={ps[(i + 1) % 3]} />)}
        <Pagina t={abre} z={0.38} frente={capa} verso={forro} dura />
        {Array.from({ length: 13 }, (_, i) => <mesh key={i} position={[0, -3.1 + i * 0.517, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[0.47, 0.055, 12, 40]} /><Metal cor="#E9EDF4" /></mesh>)}
      </group>
    </group>
  );
};

/** Personagem oficial recortado, em pé no palco e com sombra de verdade. */
export const Raposa: React.FC<PM & { pose: string; alt: number }> = ({ pose, alt, pos, rot, escala }) => {
  const t = useImg(`img/raposa_${pose}.png`); const im = t.image as { width: number; height: number };
  return <mesh position={pos} rotation={rot} scale={escala} castShadow><planeGeometry args={[(alt * im.width) / im.height, alt]} /><meshBasicMaterial map={t} transparent alphaTest={0.12} toneMapped={false} side={THREE.DoubleSide} /></mesh>;
};
/** Pastilha 3D com ícone de check e frase. */
export const Pastilha: React.FC<PM & { t: string; w: number; h?: number; cor?: string; tinta?: string; tam?: number }> = ({ t, w, h = 1.15, cor = C.branco, tinta = C.marinho, tam = 50, pos, rot, escala }) => {
  const tex = useTex(w * 100, h * 100, (c, cw, ch) => letra(c, t, cw / 2 + 42, ch / 2 + 3, tam, tinta, { max: cw - 178 }), `${t}${tinta}${tam}${w}`, 2);
  return <group position={pos} rotation={rot} scale={escala}><Chapa w={w} h={h} r={h / 2} esp={0.34} chanfro={0.09}><Laca cor={cor} /></Chapa><Impresso w={w} h={h} tex={tex} pos={[0, 0, 0.176]} /><Check pos={[-w / 2 + 0.72, -0.06, 0.24]} escala={0.27} esp={0.6}><Laca cor={C.laranja} /></Check></group>;
};
