import { useThree } from '@react-three/fiber';
import { ThreeCanvas } from '@remotion/three';
import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, useVideoConfig } from 'remotion';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { ICONES } from './base';

// Kit 3D da série "Saiu o concurso": palco com luz de estúdio, materiais, textos em textura e peças de uso comum.
// Unidade do palco: 100 px do quadro = 1. `px(x, y)` leva um ponto do quadro (1080×1920) para o plano z = 0.

export type V3 = [number, number, number];
export const px = (x: number, y: number, z = 0): V3 => [(x - 540) / 100, (960 - y) / 100, z];
const FOV = 24;
const DIST = 9.6 / Math.tan((FOV / 2) * (Math.PI / 180));

/** Estúdio: painéis de luz que aparecem como reflexo nos materiais (sem arquivo de ambiente nem internet). */
const Estudio: React.FC<{ tom: string; forca: number }> = ({ tom, forca }) => {
  const { gl, scene } = useThree();
  useLayoutEffect(() => {
    const s = new THREE.Scene();
    s.background = new THREE.Color('#20242e');
    const painel = (cor: string, k: number, w: number, h: number, pos: V3) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(k), side: THREE.DoubleSide }));
      m.position.set(...pos);
      m.lookAt(0, 0, 0);
      s.add(m);
    };
    painel('#ffffff', 9, 9, 5, [0, 9, 3]);
    painel('#fff8f0', 6, 3, 9, [-9, 2, 4]);
    painel('#dfe9ff', 5, 2, 9, [9, 1, 4]);
    painel(tom, 0.9, 10, 3, [0, -8, 2]);
    painel(tom, 5, 1.2, 8, [7, 2, -8]);
    painel('#ffffff', 5, 1.2, 8, [-7, 2, -8]);
    painel('#ffffff', 1.4, 8, 8, [0, 1, 12]);
    const pmrem = new THREE.PMREMGenerator(gl);
    const alvo = pmrem.fromScene(s, 0.02);
    scene.environment = alvo.texture;
    scene.environmentIntensity = forca;
    return () => {
      scene.environment = null;
      alvo.dispose();
      pmrem.dispose();
    };
  }, [gl, scene, tom, forca]);
  return null;
};

const pesos = ['800 80px "Baloo 2"', '900 40px Nunito', '800 40px Nunito'];
/** As texturas de texto só podem ser desenhadas depois que as fontes chegam. */
export const useFontesProntas = () => {
  const [ok, setOk] = useState(() => document.fonts.size >= 5 && pesos.every((p) => document.fonts.check(p))); // check() também dá true se a fonte nem existe ainda
  useEffect(() => {
    if (ok) return undefined;
    const espera = delayRender('fontes do palco 3D');
    let vivo = true;
    const tenta = async () => {
      const r = await Promise.all(pesos.map((p) => document.fonts.load(p)));
      if (!vivo) return;
      if (r.every((x) => x.length > 0)) {
        setOk(true);
        continueRender(espera);
      } else setTimeout(tenta, 30);
    };
    void tenta();
    return () => {
      vivo = false;
      continueRender(espera);
    };
  }, [ok]);
  return ok;
};

/** Palco transparente sobre o fundo da cena. `parede` recebe a sombra dos objetos atrás deles. */
export const Palco: React.FC<{ children: React.ReactNode; tom?: string; ambiente?: number; parede?: number | null; sombra?: number; luz?: V3; forcaLuz?: number }> = ({
  children,
  tom = '#FF8A4C',
  ambiente = 0.75,
  parede = null,
  sombra = 0.42,
  luz = [-5, 11, 13],
  forcaLuz = 2.6,
}) => {
  const { width, height } = useVideoConfig();
  const pronto = useFontesProntas();
  if (!pronto) return null;
  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} shadows="soft" camera={{ fov: FOV, position: [0, 0, DIST], near: 5, far: 120 }} gl={{ antialias: true, alpha: true, toneMapping: THREE.NeutralToneMapping, localClippingEnabled: true } as never}>
        <Estudio tom={tom} forca={ambiente} />
        <directionalLight position={luz} intensity={forcaLuz} color="#ffffff" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-bias={-0.0006} shadow-normalBias={0.03} shadow-radius={7}>
          <orthographicCamera attach="shadow-camera" args={[-9, 9, 11, -11, 1, 45]} />
        </directionalLight>
        <directionalLight position={[8, -2, 8]} intensity={0.25} color={tom} />
        {parede === null ? null : (
          <mesh position={[0, 0, parede]} receiveShadow>
            <planeGeometry args={[30, 40]} />
            <shadowMaterial opacity={sombra} transparent />
          </mesh>
        )}
        {children}
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

/* Texturas -------------------------------------------------------------------------------- */
type Pinta = (c: CanvasRenderingContext2D, w: number, h: number) => void;
const criaTextura = (w: number, h: number, escala: number, pinta: Pinta) => {
  const cv = document.createElement('canvas');
  cv.width = Math.round(w * escala);
  cv.height = Math.round(h * escala);
  const c = cv.getContext('2d') as CanvasRenderingContext2D;
  c.scale(escala, escala);
  pinta(c, w, h);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};
/** Textura desenhada em canvas (w×h em px do quadro, com `escala` de nitidez). Refaz só quando `chave` muda. */
export const useTextura = (w: number, h: number, pinta: Pinta, chave: string, escala = 2) => {
  const t = useMemo(() => criaTextura(w, h, escala, pinta), [w, h, escala, chave]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => t.dispose(), [t]);
  return t;
};

type OpTexto = { tam: number; cor?: string; corpo?: boolean; alinha?: CanvasTextAlign; espaco?: number; max?: number };
/** Escreve uma linha centrada na altura `y`; encolhe se passar de `max`. */
export const escreve = (c: CanvasRenderingContext2D, texto: string, x: number, y: number, { tam, cor = '#2D2F36', corpo, alinha = 'center', espaco = 0, max }: OpTexto) => {
  const usa = (t: number) => {
    c.font = corpo ? `900 ${t}px Nunito` : `800 ${t}px "Baloo 2"`;
  };
  (c as unknown as { letterSpacing: string }).letterSpacing = `${espaco}px`;
  usa(tam);
  let t = tam;
  if (max) {
    const l = c.measureText(texto).width;
    if (l > max) usa((t = (tam * max) / l));
  }
  c.fillStyle = cor;
  c.textAlign = alinha;
  c.textBaseline = 'alphabetic';
  c.fillText(texto, x + (alinha === 'center' ? espaco / 2 : 0), y + t * 0.34);
};
export const caixa = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, cor: string | CanvasGradient) => {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fillStyle = cor;
  c.fill();
};

/** Ruído fixo (sempre igual em todos os quadros). */
export const sorte = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
export const pintaMadeira = (claro: string, escuro: string): Pinta => (c, w, h) => {
  c.fillStyle = claro;
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 130; i++) {
    const y = sorte(i) * h;
    c.strokeStyle = escuro;
    c.globalAlpha = 0.05 + sorte(i + 400) * 0.22;
    c.lineWidth = 0.5 + sorte(i + 90) * 2.6;
    c.beginPath();
    c.moveTo(0, y);
    for (let x = 0; x <= w; x += w / 16) c.lineTo(x, y + Math.sin(x / (w * 0.14) + i * 0.4) * h * 0.012 + Math.sin(x / (w * 0.31) + i) * h * 0.018);
    c.stroke();
  }
  c.globalAlpha = 1;
};
export const pintaPapel = (base: string, forca = 0.05): Pinta => (c, w, h) => {
  c.fillStyle = base;
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1500; i++) {
    c.fillStyle = i % 2 ? `rgba(0,0,0,${forca})` : `rgba(255,255,255,${forca * 1.6})`;
    c.fillRect(sorte(i) * w, sorte(i + 5000) * h, 1 + sorte(i + 99) * 2.5, 1);
  }
};

/* Formas ----------------------------------------------------------------------------------- */
export const formaRet = (w: number, h: number, r: number) => {
  const s = new THREE.Shape();
  const x = w / 2;
  const y = h / 2;
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y);
  s.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x, y - r);
  s.absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  s.lineTo(-x + r, y);
  s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-x, -y + r);
  s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
};
/** Extrusão com chanfro, centrada em z (frente em +esp/2). */
export const extrude = (forma: THREE.Shape, esp: number, chanfro = 0.06) => {
  const b = Math.min(chanfro, esp / 2.2);
  const g = new THREE.ExtrudeGeometry(forma, { depth: esp - b * 2, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: 5, curveSegments: 28 });
  g.translate(0, 0, -(esp - b * 2) / 2);
  return g;
};

type PropsMesh = { pos?: V3; rot?: V3; escala?: number | V3; children?: React.ReactNode };
/** Bloco de cantos arredondados (largura, altura, profundidade, raio). */
export const Bloco: React.FC<PropsMesh & { t: V3; r?: number }> = ({ t, r = 0.1, pos, rot, escala, children }) => {
  const g = useMemo(() => new RoundedBoxGeometry(t[0], t[1], t[2], 5, Math.min(r, t[0] / 2.01, t[1] / 2.01, t[2] / 2.01)), [t[0], t[1], t[2], r]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <mesh geometry={g} position={pos} rotation={rot} scale={escala} castShadow receiveShadow>
      {children}
    </mesh>
  );
};
/** Placa com contorno arredondado e chanfro, de frente para a câmera. */
export const Chapa: React.FC<PropsMesh & { w: number; h: number; r?: number; esp?: number; chanfro?: number }> = ({ w, h, r = 0.3, esp = 0.3, chanfro = 0.06, pos, rot, escala, children }) => {
  const g = useMemo(() => extrude(formaRet(w, h, Math.min(r, w / 2.01, h / 2.01)), esp, chanfro), [w, h, r, esp, chanfro]);
  return (
    <mesh geometry={g} position={pos} rotation={rot} scale={escala} castShadow receiveShadow>
      {children}
    </mesh>
  );
};
export const Cil: React.FC<PropsMesh & { r: number; h: number; r2?: number; seg?: number }> = ({ r, h, r2, seg = 48, pos, rot, escala, children }) => (
  <mesh position={pos} rotation={rot} scale={escala} castShadow receiveShadow>
    <cylinderGeometry args={[r2 ?? r, r, h, seg]} />
    {children}
  </mesh>
);
/** Impressão sobre uma face: plano com textura transparente que recebe luz e sombra. */
export const Impresso: React.FC<PropsMesh & { w: number; h: number; tex: THREE.Texture; opacidade?: number; brilho?: number; ordem?: number }> = ({ w, h, tex, pos, rot, opacidade = 1, brilho = 0.55, escala, ordem }) => (
  <mesh position={pos} rotation={rot} scale={escala} receiveShadow renderOrder={ordem}>
    <planeGeometry args={[w, h]} />
    <meshStandardMaterial map={tex} transparent opacity={opacidade} roughness={brilho} metalness={0} polygonOffset polygonOffsetFactor={-2} polygonOffsetUnits={-2} depthWrite={false} />
  </mesh>
);

/** Folha presa por cima (y = 0) que pende para -y. `ang`: 0 pendurada, π para cima; `curva`: quanto a ponta atrasa ou enrola. */
export const geoFolha = (w: number, h: number, ang: number, curva: number, seg = 28) => {
  const g = new THREE.PlaneGeometry(w, h, 1, seg);
  const p = g.attributes.position;
  let y = 0;
  let z = 0;
  const ds = h / seg;
  for (let i = 0; i <= seg; i++) {
    if (i > 0) {
      const t = ang + curva * ((i - 0.5) / seg) ** 1.5;
      y -= Math.cos(t) * ds;
      z += Math.sin(t) * ds;
    }
    for (const j of [0, 1]) p.setXYZ(i * 2 + j, j ? w / 2 : -w / 2, y, z);
  }
  g.computeVertexNormals();
  return g;
};
export const Folha: React.FC<PropsMesh & { w: number; h: number; ang?: number; curva?: number; tex?: THREE.Texture; cor?: string; verso?: string }> = ({ w, h, ang = 0, curva = 0, tex, cor = '#ffffff', verso = '#E9E4D8', pos, rot, escala }) => {
  const g = useMemo(() => geoFolha(w, h, ang, curva), [w, h, ang, curva]);
  useEffect(() => () => g.dispose(), [g]);
  return (
    <group position={pos} rotation={rot} scale={escala}>
      <mesh geometry={g} castShadow receiveShadow>
        <meshStandardMaterial map={tex ?? null} color={cor} roughness={0.82} side={THREE.FrontSide} shadowSide={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={g}>
        <meshStandardMaterial color={verso} roughness={0.9} side={THREE.BackSide} />
      </mesh>
    </group>
  );
};

/** Tubo por uma lista de pontos; `ate` (0–1) desenha só o começo dele. */
export const Tubo: React.FC<PropsMesh & { pontos: V3[]; r: number; ate?: number; seg?: number; fechado?: boolean; suave?: boolean }> = ({ pontos, r, ate = 1, seg = 96, fechado = false, suave = true, pos, rot, escala, children }) => {
  const chave = JSON.stringify(pontos);
  const g = useMemo(() => {
    const vs = pontos.map((p) => new THREE.Vector3(...p));
    let curva: THREE.Curve<THREE.Vector3> = new THREE.CatmullRomCurve3(vs, fechado, 'centripetal');
    if (!suave) {
      const cp = new THREE.CurvePath<THREE.Vector3>();
      vs.slice(1).forEach((v, i) => cp.add(new THREE.LineCurve3(vs[i], v)));
      curva = cp;
    }
    return new THREE.TubeGeometry(curva, seg, r, 12, fechado);
  }, [chave, r, seg, fechado, suave]); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    g.setDrawRange(0, Math.floor(seg * Math.max(0, Math.min(1, ate))) * 12 * 6);
  }, [g, ate, seg]);
  if (ate <= 0) return null;
  return (
    <mesh geometry={g} position={pos} rotation={rot} scale={escala} castShadow>
      {children}
    </mesh>
  );
};

/** Ícone do kit em relevo: cada traço vira um tubo com pontas redondas. Cabe num quadrado de lado `tam`. */
export const Icone3D: React.FC<PropsMesh & { nome: string; tam: number; traco?: number }> = ({ nome, tam, traco = 1.15, pos, rot, escala, children }) => {
  const partes = useMemo(() => {
    const { paths } = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${ICONES[nome] ?? nome}"/></svg>`);
    return paths.flatMap((p) => p.subPaths.map((s) => s.getPoints(10))).map((pts) => pts.map((q) => new THREE.Vector3(((q.x - 12) / 24) * tam, (-(q.y - 12) / 24) * tam, 0)));
  }, [nome, tam]);
  const r = (traco / 24) * tam;
  const geos = useMemo(
    () =>
      partes.map((pts) => {
        const limpos = pts.filter((q, i) => i === 0 || q.distanceTo(pts[i - 1]) > 1e-4);
        if (limpos.length < 2) return { tubo: null, pontas: limpos };
        const cp = new THREE.CurvePath<THREE.Vector3>();
        limpos.slice(1).forEach((q, i) => cp.add(new THREE.LineCurve3(limpos[i], q)));
        return { tubo: new THREE.TubeGeometry(cp, Math.max(24, limpos.length * 6), r, 10, false), pontas: limpos };
      }),
    [partes, r],
  );
  return (
    <group position={pos} rotation={rot} scale={escala}>
      {geos.map((g, i) => (
        <React.Fragment key={i}>
          {g.tubo ? (
            <mesh geometry={g.tubo} castShadow>
              {children}
            </mesh>
          ) : null}
          {g.pontas.map((q, k) => (
            <mesh key={k} position={q}>
              <sphereGeometry args={[r * 1.001, 12, 10]} />
              {children}
            </mesh>
          ))}
        </React.Fragment>
      ))}
    </group>
  );
};

/** Texto com espessura: camadas recortadas empilhadas (lateral escura, frente clara). */
export const Texto3D: React.FC<PropsMesh & { texto: string; w: number; h: number; tam: number; frente: string; lado: string; esp?: number; espaco?: number; camadas?: number; corpo?: boolean }> = ({ texto, w, h, tam, frente, lado, esp = 0.3, espaco = 0, camadas = 16, corpo, pos, rot, escala }) => {
  const pinta = (cor: string): Pinta => (c, cw, ch) => escreve(c, texto, cw / 2, ch / 2, { tam, cor, espaco, corpo, max: cw - 12 });
  const tf = useTextura(w * 100, h * 100, pinta(frente), `${texto}${frente}${tam}${espaco}${corpo}`, 2);
  const tl = useTextura(w * 100, h * 100, pinta(lado), `${texto}${lado}${tam}${espaco}${corpo}`, 2);
  return (
    <group position={pos} rotation={rot} scale={escala}>
      {Array.from({ length: camadas }, (_, i) => (
        <mesh key={i} position={[0, 0, (esp * i) / camadas]} castShadow={i % 5 === 0}>
          <planeGeometry args={[w, h]} />
          <meshStandardMaterial map={tl} alphaTest={0.5} roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, 0, esp]}>
        <planeGeometry args={[w, h]} />
        <meshPhysicalMaterial map={tf} transparent alphaTest={0.02} roughness={0.28} clearcoat={0.6} clearcoatRoughness={0.2} />
      </mesh>
    </group>
  );
};

/* Materiais ---------------------------------------------------------------------------------- */
export const Laca: React.FC<{ cor: string; rugoso?: number; lado?: THREE.Side }> = ({ cor, rugoso = 0.32, lado = THREE.FrontSide }) => <meshPhysicalMaterial color={cor} roughness={rugoso} clearcoat={0.85} clearcoatRoughness={0.16} side={lado} />;
export const Fosco: React.FC<{ cor: string; rugoso?: number; mapa?: THREE.Texture; lado?: THREE.Side }> = ({ cor, rugoso = 0.7, mapa, lado = THREE.FrontSide }) => <meshStandardMaterial color={cor} roughness={rugoso} map={mapa ?? null} side={lado} />;
export const Metal: React.FC<{ cor?: string; rugoso?: number }> = ({ cor = '#D7DBE2', rugoso = 0.24 }) => <meshStandardMaterial color={cor} roughness={rugoso} metalness={1} envMapIntensity={1.5} />;
export const Ouro: React.FC<{ rugoso?: number }> = ({ rugoso = 0.22 }) => <meshStandardMaterial color="#F4B63A" roughness={rugoso} metalness={1} envMapIntensity={1.6} />;

/** Pedestal redondo com friso de luz: dá chão aos objetos que ficam em pé. `y` é o topo. */
export const Pedestal: React.FC<{ r: number; y: number; cor: string; friso: string; h?: number; z?: number }> = ({ r, y, cor, friso, h = 0.55, z = 0 }) => {
  const g = useMemo(() => {
    const b = 0.09;
    const pts = [new THREE.Vector2(0.001, 0), new THREE.Vector2(r - b, 0)];
    for (let i = 1; i <= 8; i++) pts.push(new THREE.Vector2(r - b + Math.sin((i / 8) * (Math.PI / 2)) * b, -b + Math.cos((i / 8) * (Math.PI / 2)) * b));
    pts.push(new THREE.Vector2(r, -h), new THREE.Vector2(0.001, -h));
    return new THREE.LatheGeometry(pts.reverse(), 96);
  }, [r, h]);
  return (
    <group position={[0, y, z]}>
      <mesh geometry={g} receiveShadow>
        <meshPhysicalMaterial color={cor} roughness={0.38} clearcoat={0.5} clearcoatRoughness={0.3} />
      </mesh>
      <mesh position={[0, -h * 0.62, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[r + 0.005, 0.035, 10, 120]} />
        <meshBasicMaterial color={friso} toneMapped={false} />
      </mesh>
      {/* luz do friso espalhada embaixo */}
      <group position={[0, -h - 0.25, 0]} scale={[1, 0.22, 1]}>
        <Halo pos={[0, 0, 0]} r={r * 1.5} cor={friso} opacidade={0.38} />
      </group>
    </group>
  );
};

/** Halo de luz (soma com o que está atrás). */
export const Halo: React.FC<{ pos: V3; r: number; cor: string; opacidade?: number }> = ({ pos, r, cor, opacidade = 0.6 }) => {
  const t = useTextura(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.32)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  }, 'halo', 1);
  return (
    <mesh position={pos}>
      <planeGeometry args={[r * 2, r * 2]} />
      <meshBasicMaterial map={t} color={cor} transparent opacity={opacidade} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
    </mesh>
  );
};
