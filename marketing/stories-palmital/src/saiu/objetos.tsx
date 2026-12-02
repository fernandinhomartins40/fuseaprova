import React, { useEffect, useMemo } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import * as THREE from 'three';
import { limita } from '../comum';
import { useMola } from '../componentes';
import { sai } from './base';
import { Bloco, Chapa, Cil, escreve, Folha, Fosco, Impresso, Laca, Metal, Ouro, Pedestal, pintaMadeira, px, sorte, Tubo, useTextura, V3 } from './tres';

// Objetos 3D dos ganchos. Cada um recebe os quadros em que as coisas acontecem e fica dentro de um <Palco>.
const VERMELHO = '#E5262B';
const suave = (x: number) => x * x * (3 - 2 * x);

/* Calendário de mesa: cada folha levanta, solta da espiral e cai rodando para a frente ------------------------ */
const CW = 5.6;
const CH = 5.5;
const FolhaDia: React.FC<{ dia: number; mes: string; semana: string; ang?: number; curva?: number; z?: number }> = ({ dia, mes, semana, ang = 0, curva = 0.05, z = 0 }) => {
  const tex = useTextura(CW * 100, CH * 100, (c, w, h) => {
    c.fillStyle = '#FBF9F4';
    c.fillRect(0, 0, w, h);
    const g = c.createLinearGradient(0, 0, 0, 140);
    g.addColorStop(0, '#F0353B');
    g.addColorStop(1, '#C4141D');
    c.fillStyle = g;
    c.fillRect(0, 0, w, 140);
    for (let i = 0; i < 12; i++) {
      c.beginPath();
      c.arc(50 + (i * (w - 100)) / 11, 24, 8, 0, 7);
      c.fillStyle = '#3A0508';
      c.fill();
    }
    escreve(c, mes, w / 2, 86, { tam: 70, cor: '#fff', espaco: 8 });
    escreve(c, String(dia).padStart(2, '0'), w / 2, 300, { tam: 300, espaco: -4 });
    escreve(c, semana, w / 2, 478, { tam: 38, corpo: true, cor: '#6B7079', espaco: 8 });
  }, `${dia}${mes}`, 2);
  return <Folha w={CW} h={CH} ang={ang} curva={curva} tex={tex} pos={[0, 0, z]} />;
};

export const Calendario3D: React.FC<{ chega: number; t0: number; passo: number; voltas: number; dia: number; mes: string; semana: (d: number) => string }> = ({ chega, t0, passo, voltas, dia, mes, semana }) => {
  const frame = useCurrentFrame();
  const p = useMola(chega, { damping: 15, stiffness: 95 });
  const fim = t0 + (voltas - 1) * passo + 6;
  const circulo = interpolate(frame, [fim + 4, fim + 22], [0, 1], { ...limita, easing: suave });
  const bate = frame >= fim ? Math.sin((frame - fim) * 0.9) * Math.exp(-(frame - fim) / 7) : 0;
  const elipse = useMemo<V3[]>(() => Array.from({ length: 44 }, (_, i) => {
    const a = -2.2 + (i / 43) * Math.PI * 2.12;
    const k = 1 + (i / 43) * 0.06;
    return [Math.cos(a) * 2.3 * k, Math.sin(a) * 1.42 * k, 0] as V3;
  }), []);
  // cada folha começa `passo` quadros depois da anterior: levanta em 6 quadros e cai
  const folhas = Array.from({ length: voltas }, (_, i) => {
    const f = frame - t0 - i * passo;
    return { d: dia - voltas + i, f, ergue: interpolate(f, [0, 6], [0, 1], { ...limita, easing: suave }), cai: Math.max(0, f - 5) };
  });
  return (
    <group position={[0, 0.0 - (1 - p) * 11, 0]}>
      <group position={px(540, 1010)} rotation={[0.16, -0.3 + (1 - p) * 1.4 + Math.sin(frame / 46) * 0.06, bate * 0.012]}>
        <Pedestal r={4.0} y={-3.2} cor="#262A38" friso="#FF8A4C" />
        {/* cavalete */}
        <Chapa w={6.3} h={6.5} r={0.28} esp={0.16} pos={[0, 0.02, -0.16]} rot={[-0.13, 0, 0]}>
          <Laca cor="#23262F" />
        </Chapa>
        <Chapa w={6.3} h={6.5} r={0.28} esp={0.16} pos={[0, 0.02, -1.5]} rot={[0.3, 0, 0]}>
          <Laca cor="#1B1D24" />
        </Chapa>
        <group position={[0, 2.95, -0.3]} rotation={[-0.13, 0, 0]}>
          {/* bloco de folhas de baixo */}
          {[0, 1, 2, 3, 4].map((i) => (
            <Folha key={i} w={CW + 0.02 * i} h={CH + 0.03 * i} pos={[0, 0, 0.3 - i * 0.025]} cor={i % 2 ? '#E7E1D3' : '#F5F1E8'} curva={0.03} />
          ))}
          <FolhaDia dia={dia} mes={mes} semana={semana(dia)} z={0.32} curva={0.04} />
          {folhas.map(({ d, f, ergue, cai }, i) => {
            // a folha levanta pouco e cai de frente para a câmera, acelerando, até sair de cena (de lado parecia um pau)
            if (f > 22) return null;
            const l = i % 2 ? 1 : -1;
            return (
              <group key={d} position={[l * cai * 0.08, cai * 0.05 - cai * cai * 0.05, 0.34 + (voltas - i) * 0.012 + cai * 0.12]} rotation={[cai * 0.012, 0, l * cai * -0.02]}>
                <FolhaDia dia={d} mes={mes} semana={semana(d)} ang={ergue * 0.2} curva={0.04 + ergue * 0.3} />
              </group>
            );
          })}
          {/* círculo de caneta */}
          <Tubo pontos={elipse} r={0.062} ate={circulo} seg={120} pos={[0, -2.98, 0.47]} escala={[1, 1, 0.25]}>
            <meshStandardMaterial color={VERMELHO} roughness={0.45} />
          </Tubo>
          {/* espiral de metal */}
          {Array.from({ length: 12 }, (_, i) => (
            <mesh key={i} position={[-CW / 2 + 0.5 + (i * (CW - 1)) / 11, 0.02, 0.1]} rotation={[0, Math.PI / 2, 0]} castShadow>
              <torusGeometry args={[0.31, 0.04, 12, 36]} />
              <Metal cor="#E7EAF0" rugoso={0.16} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
};

/* Ampulheta: vidro, madeira torneada, latão e areia que escorre ------------------------------------------ */
const AH = 2.75; // meia altura do vidro
const raioVidro = (y: number) => {
  const t = Math.min(1, Math.abs(y) / AH);
  return 0.1 + 1.62 * Math.sin(Math.min(1, t * 1.25) * (Math.PI / 2)) ** 1.5 * (t > 0.86 ? 1 - (t - 0.86) * 0.9 : 1);
};
const geoAreia = (perfil: [number, number][]) => new THREE.LatheGeometry(perfil.map(([x, y]) => new THREE.Vector2(Math.max(0.0005, x), y)), 64);

export const Ampulheta3D: React.FC<{ chega: number; vira: number; fim: number }> = ({ chega, vira, fim }) => {
  const frame = useCurrentFrame();
  const p = useMola(chega, { damping: 15, stiffness: 95 });
  const giro = useMola(vira, { damping: 12, stiffness: 70 });
  const corre = interpolate(frame, [vira + 14, fim], [0, 0.62], limita);
  const madeira = useTextura(512, 512, pintaMadeira('#8A4F26', '#3B1B08'), 'madeira-amp', 1);
  const vidro = useMemo(() => new THREE.LatheGeometry(Array.from({ length: 81 }, (_, i) => {
    const y = -AH + (i / 80) * 2 * AH;
    return new THREE.Vector2(raioVidro(y), y);
  }), 96), []);
  const areias = useMemo(() => {
    const dentro = (y: number) => raioVidro(y) - 0.07;
    // em cima: do gargalo até o nível, com um funil no meio
    const nivel = AH * (0.8 - corre * 0.62);
    const cima: [number, number][] = [[0.0005, 0.03]];
    for (let i = 0; i <= 24; i++) cima.push([dentro(0.03 + (nivel - 0.03) * (i / 24)), 0.03 + (nivel - 0.03) * (i / 24)]);
    for (let i = 1; i <= 12; i++) cima.push([dentro(nivel) * (1 - i / 12), nivel - corre * 0.9 * (i / 12) ** 1.6]);
    // embaixo: monte que cresce
    const alto = 0.12 + corre * 3.4;
    const baixo: [number, number][] = [[0.0005, -AH + 0.02]];
    for (let i = 0; i <= 30; i++) {
      const r = (1 - i / 30) * 1.62;
      const y = -AH + 0.02 + Math.max(0, alto * 0.42 + (1 - r / 1.45) * alto * 0.42 - (r > 1.2 ? (r - 1.2) * 0.3 : 0));
      baixo.push([Math.min(r, dentro(y)), y]);
    }
    return [geoAreia(cima), geoAreia(baixo)] as const;
  }, [corre]);
  useEffect(() => () => areias.forEach((g) => g.dispose()), [areias]);
  const topoMonte = -AH + 0.02 + (0.12 + corre * 3.4) * 0.84;
  const areia = <meshStandardMaterial color="#EBB04A" roughness={0.95} side={THREE.DoubleSide} />;
  const corpo = (
    <>
      <mesh geometry={areias[0]} castShadow>{areia}</mesh>
      <mesh geometry={areias[1]} castShadow>{areia}</mesh>
      {frame > vira + 14 ? (
        <>
          <Cil r={0.035} h={Math.abs(topoMonte)} pos={[0, topoMonte / 2, 0]} seg={10}>{areia}</Cil>
          {Array.from({ length: 26 }, (_, i) => {
            const t = ((frame * (0.05 + sorte(i) * 0.03) + sorte(i + 50)) % 1 + 1) % 1;
            const a = sorte(i + 9) * 6.28;
            const salta = t > 0.8 ? (t - 0.8) * 2.2 : 0;
            return (
              <mesh key={i} position={[Math.cos(a) * (0.03 + salta), interpolate(t, [0, 0.8, 0.9, 1], [0, topoMonte, topoMonte + 0.12, topoMonte - 0.06]), Math.sin(a) * (0.03 + salta)]}>
                <sphereGeometry args={[0.022, 6, 6]} />
                {areia}
              </mesh>
            );
          })}
        </>
      ) : null}
      <mesh geometry={vidro} renderOrder={3}>
        <meshPhysicalMaterial color="#EAF6FF" transparent opacity={0.2} roughness={0.03} metalness={0.1} envMapIntensity={3.2} side={THREE.BackSide} depthWrite={false} />
      </mesh>
      <mesh geometry={vidro} renderOrder={4}>
        <meshPhysicalMaterial color="#F4FBFF" transparent opacity={0.26} roughness={0.02} metalness={0.15} clearcoat={1} envMapIntensity={3.6} depthWrite={false} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.17, 0.07, 14, 48]} />
        <Ouro />
      </mesh>
      {[-1, 1].map((l) => (
        <group key={l} scale={[1, l, 1]}>
          <Cil r={1.75} h={0.14} pos={[0, AH + 0.02, 0]} seg={72}><Ouro /></Cil>
          <Cil r={2.3} h={0.34} pos={[0, AH + 0.25, 0]} seg={72}>
            <meshPhysicalMaterial map={madeira} roughness={0.42} clearcoat={0.6} clearcoatRoughness={0.25} />
          </Cil>
          <Cil r={2.0} h={0.2} pos={[0, AH + 0.5, 0]} seg={72}>
            <meshPhysicalMaterial map={madeira} roughness={0.42} clearcoat={0.6} clearcoatRoughness={0.25} />
          </Cil>
        </group>
      ))}
      {[0.5, 2.6, 4.7].map((a) => (
        <group key={a} position={[Math.cos(a) * 2.02, 0, Math.sin(a) * 2.02]}>
          <Torneado mapa={madeira} />
        </group>
      ))}
    </>
  );
  return (
    <group position={[0, -(1 - p) * 12, 0]}>
      <group position={px(540, 1015)} rotation={[0.13, 0.25 + Math.sin(frame / 50) * 0.12, 0]}>
        <Pedestal r={3.1} y={-3.36} cor="#2B2430" friso="#FFC233" />
        <group position={[0, Math.sin(Math.min(1, giro) * Math.PI) * 0.5, 0]} rotation={[0, 0, Math.PI * (1 - giro)]}>
          {corpo}
        </group>
      </group>
    </group>
  );
};
const Torneado: React.FC<{ mapa: THREE.Texture }> = ({ mapa }) => {
  const g = useMemo(() => new THREE.LatheGeometry(Array.from({ length: 61 }, (_, i) => {
    const t = (i / 60) * 2 - 1;
    return new THREE.Vector2(0.11 + 0.07 * Math.cos(t * Math.PI * 3) ** 2 + (Math.abs(t) > 0.9 ? 0.06 : 0), t * (AH + 0.08));
  }), 24), []);
  return (
    <mesh geometry={g} castShadow receiveShadow>
      <meshPhysicalMaterial map={mapa} roughness={0.4} clearcoat={0.6} clearcoatRoughness={0.2} />
    </mesh>
  );
};

/* Placas que viram (split-flap) ----------------------------------------------------------------------------- */
const Aba: React.FC<{ texto: string; cima: boolean; w: number; h: number; verso?: boolean }> = ({ texto, cima, w, h, verso }) => {
  const tex = useTextura(w * 100, h * 50, (c, cw, ch) => {
    const g = c.createLinearGradient(0, 0, 0, ch);
    g.addColorStop(0, cima ? '#3B404C' : '#272A33');
    g.addColorStop(1, cima ? '#2B2F39' : '#343945');
    caixaAba(c, cw, ch, cima, g);
    c.save();
    caixaAba(c, cw, ch, cima, g);
    c.clip();
    escreve(c, texto, cw / 2, cima ? ch : 0, { tam: h * 78, cor: '#FFFFFF' });
    c.restore();
  }, `${texto}${cima}${w}${h}`, 2);
  return (
    <group rotation={[verso ? Math.PI : 0, 0, 0]} position={[0, (cima !== !!verso ? 1 : -1) * (h / 4), 0]}>
      <Chapa w={w} h={h / 2 - 0.03} r={0.16} esp={0.09} chanfro={0.025}>
        <Laca cor="#262932" rugoso={0.4} />
      </Chapa>
      <Impresso w={w - 0.05} h={h / 2 - 0.07} tex={tex} pos={[0, 0, 0.052]} brilho={0.38} />
    </group>
  );
};
const caixaAba = (c: CanvasRenderingContext2D, w: number, h: number, cima: boolean, cor: CanvasGradient) => {
  c.beginPath();
  c.roundRect(0, 0, w, h, cima ? [14, 14, 3, 3] : [3, 3, 14, 14]);
  c.fillStyle = cor;
  c.fill();
};
/** Uma placa: cai pela dobradiça com aceleração e quica de leve ao bater. */
export const Placa3D: React.FC<{ de: string; para: string; em: number; w: number; h: number; pos: V3 }> = ({ de, para, em: t0, w, h, pos }) => {
  const frame = useCurrentFrame();
  const f = frame - t0;
  const DUR = 11;
  const queda = Math.min(1, Math.max(0, f / DUR)) ** 1.9;
  const quica = f > DUR ? Math.abs(Math.sin((f - DUR) * 0.55)) * Math.exp(-(f - DUR) / 4) * 0.22 : 0;
  const ang = f <= 0 ? 0 : Math.PI * queda - quica;
  const virando = f > 0 && (f < DUR || quica > 0.004);
  const chegou = f >= DUR;
  return (
    <group position={pos}>
      <Aba texto={f > 0 ? para : de} cima w={w} h={h} />
      <Aba texto={chegou && !virando ? para : de} cima={false} w={w} h={h} />
      {virando ? (
        <group rotation={[ang, 0, 0]} position={[0, 0, 0.1]}>
          {ang < Math.PI / 2 ? <Aba texto={de} cima w={w} h={h} /> : <Aba texto={para} cima={false} w={w} h={h} verso />}
        </group>
      ) : null}
      {[-1, 1].map((l) => (
        <Cil key={l} r={0.13} h={0.24} pos={[l * (w / 2 - 0.12), 0, 0.12]} rot={[0, 0, Math.PI / 2]}><Metal cor="#AEB4C0" /></Cil>
      ))}
      <Cil r={0.02} h={w - 0.4} pos={[0, 0, 0.12]} rot={[0, 0, Math.PI / 2]} seg={12}><Fosco cor="#15171D" /></Cil>
    </group>
  );
};

/** Relógio de placas dos ganchos de contagem: gabinete, dois números e os textos FALTAM / DIAS. */
export const RelogioPlacas3D: React.FC<{ chega: number; vira: number; de: string; para: string; rotulo: string; topo?: string }> = ({ chega, vira, de, para, rotulo, topo = 'FALTAM' }) => {
  const frame = useCurrentFrame();
  const p = useMola(chega, { damping: 15, stiffness: 95 });
  const bate = frame > vira + 14 ? Math.sin((frame - vira - 14) * 1.1) * Math.exp(-(frame - vira - 14) / 6) : 0;
  const falta = useTextura(520, 80, (c, w, h) => escreve(c, topo, w / 2, h / 2, { tam: 46, corpo: true, cor: '#FFC233', espaco: 16 }), topo, 2);
  const dias = useTextura(520, 110, (c, w, h) => escreve(c, rotulo, w / 2, h / 2, { tam: 86, cor: '#fff', espaco: 12 }), rotulo, 2);
  return (
    <group position={[0, -(1 - p) * 12, 0]}>
      <group position={px(540, 1010)} scale={0.9} rotation={[0.1 + bate * 0.012, -0.24 + (1 - p) * 1.2 + Math.sin(frame / 48) * 0.09, 0]}>
        <Pedestal r={4.2} y={-3.85} cor="#20273F" friso="#E5262B" />
        <Bloco t={[7.7, 7.5, 1.5]} r={0.6} pos={[0, -0.08, -0.85]}><Laca cor="#15171E" rugoso={0.28} /></Bloco>
        <Chapa w={7.2} h={7.0} r={0.5} esp={0.1} pos={[0, -0.08, -0.1]}><Metal cor="#8D93A1" rugoso={0.32} /></Chapa>
        <Chapa w={7.04} h={6.84} r={0.44} esp={0.1} pos={[0, -0.08, -0.07]}><Fosco cor="#101218" rugoso={0.6} /></Chapa>
        <Impresso w={5.2} h={0.8} tex={falta} pos={[0, 2.78, 0.01]} />
        {[0, 1].map((k) => (
          <Placa3D key={k} de={de[k]} para={para[k]} em={vira + k * 4} w={3.05} h={4.5} pos={[(k - 0.5) * 3.3, 0.02, 0.12]} />
        ))}
        <Impresso w={5.2} h={1.1} tex={dias} pos={[0, -2.88, 0.01]} />
        {[-1, 1].map((l) => (
          <Bloco key={l} t={[0.9, 0.3, 1.5]} r={0.1} pos={[l * 2.6, -3.83, -0.7]}><Metal cor="#6E7482" rugoso={0.35} /></Bloco>
        ))}
      </group>
    </group>
  );
};
