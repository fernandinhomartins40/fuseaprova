// Cenas 3D da campanha "Fuse Aprova · Palmital". Regra de tempo do dono: tudo entra um pouco ANTES da palavra e sai logo.
import React, { useMemo } from 'react';
import { useCurrentFrame as useF } from 'remotion';
import * as THREE from 'three';
import { acelera, C, Capi, Celular, Chapa, Check, freia, Impresso, Laca, letra, Metal, mix, mola, Pastilha, Raio, Recorte, ret, sorte, Texto3D, useImg, useTex, type V3, vai, type Vista, Xis } from './motor';

export type Cena = { nome: string; ini: number; fim: number; w: (palavra: string, n?: number) => number };
const linear = (t: number) => t;
/** Ícone oficial 3D (PNG com transparência) em pé no palco, com sombra. */
const Icone: React.FC<{ n: string; alt: number; pos?: V3; rot?: V3; escala?: number }> = ({ n, alt, pos, rot, escala }) => {
  const t = useImg(`img/${n}.png`); const im = t.image as { width: number; height: number };
  return <mesh position={pos} rotation={rot} scale={escala} castShadow><planeGeometry args={[(alt * im.width) / im.height, alt]} /><meshBasicMaterial map={t} transparent alphaTest={0.12} toneMapped={false} side={THREE.DoubleSide} /></mesh>;
};
/** Bloco grosso com texto impresso (a tecla do app: face clara e base mais escura). */
const Tecla: React.FC<{ w: number; h: number; cor: string; base: string; aperta?: number; r?: number; children?: React.ReactNode }> = ({ w, h, cor, base, aperta = 0, r = 0.42, children }) => (
  <><Chapa w={w} h={h} r={r} esp={0.4} chanfro={0.1} pos={[0, -0.17, -0.42]}><Laca cor={base} /></Chapa><group position={[0, -aperta * 0.12, -aperta * 0.35]}><Chapa w={w} h={h} r={r} esp={0.56} chanfro={0.13}><Laca cor={cor} /></Chapa>{children}</group></>
);
const Escrito: React.FC<{ t: string; w: number; h: number; tam: number; cor: string; z: number; alinha?: CanvasTextAlign; x?: number; fonte?: 'Baloo' | 'Nunito'; peso?: number }> = ({ t, w, h, tam, cor, z, alinha = 'center', x = 0, fonte = 'Baloo', peso = 800 }) => {
  const tex = useTex(w * 100, h * 100, (c, cw, ch) => { const ls = t.split('/'); ls.forEach((l, i) => letra(c, l, alinha === 'left' ? 8 : cw / 2, ch / 2 + (i - (ls.length - 1) / 2) * tam * 0.98 + tam * 0.06, tam, cor, { alinha, fonte, peso, max: cw - 16 })); }, `${t}${tam}${cor}${w}${h}`, 2);
  return <Impresso w={w} h={h} tex={tex} pos={[x, 0, z]} />;
};

/* Celular herói ----------------------------------------------------------------------------------- */
export type Passo = { em: number; tex: string; y0: number; y1?: number; de?: number; ate?: number };
export type Pose = { em: number; pos: V3; rot: V3; escala: number; dur?: number };
export const CelularHeroi: React.FC<{ poses: Pose[]; passos: Passo[]; sai: number; cima?: boolean; children?: React.ReactNode }> = ({ poses, passos, sai, cima, children }) => {
  const f = useF();
  if (f < poses[0].em || f > sai + 16) return null;
  let i = 0; passos.forEach((p, k) => { if (f >= p.em) i = k; });
  const rola = (p: Passo) => (p.y1 === undefined ? p.y0 : mix(p.y0, p.y1, vai(f, p.de ?? p.em + 8, p.ate ?? p.em + 50)));
  const at = passos[i]; const ant = passos[Math.max(0, i - 1)];
  const t = i ? vai(f, at.em, at.em + 11) : 0;
  const a: Vista = { tex: ant.tex, y: rola(ant) }; const b: Vista = { tex: at.tex, y: rola(at) };
  let [pos, rot, escala] = [poses[0].pos, poses[0].rot, poses[0].escala];
  for (const p of poses.slice(1)) { const k = mola(f, p.em, 17, 80, p.dur ?? 1); pos = pos.map((v, j) => mix(v, p.pos[j], k)) as V3; rot = rot.map((v, j) => mix(v, p.rot[j], k)) as V3; escala = mix(escala, p.escala, k); }
  const s = vai(f, sai, sai + 14, acelera);
  return (
    <group position={[pos[0] - (cima ? 0 : s * 13), pos[1] + Math.sin(f / 25) * 0.09 + (cima ? s * 17 : 0), pos[2]]} rotation={[rot[0] + Math.sin(f / 37) * 0.025, rot[1] + Math.sin(f / 29) * 0.045 - s * 0.9, rot[2]]} scale={escala}>
      <Celular a={i ? a : b} b={b} p={t} />{children}
    </group>
  );
};

/* Calendário da marca: corpo petróleo, argolas laranja -------------------------------------------------- */
const FolhaDia: React.FC<{ n: number; t: number; z: number; forte: boolean; pe?: string }> = ({ n, t, z, forte, pe }) => {
  const x = useTex(660, 560, (c, w, h) => { c.fillStyle = '#FFFDF8'; c.fillRect(0, 0, w, h); letra(c, String(n), w / 2, h / 2 + (forte && pe ? -14 : 24), forte && pe ? 380 : 430, forte ? C.laranja : C.tinta); if (forte && pe) letra(c, pe, w / 2, h - 66, 76, C.tinta, { fonte: 'Nunito', peso: 900 }); }, `d${n}${forte}${pe ?? ''}`, 2);
  if (t >= 1) return null;
  return <group position={[0, 2.55, z]} rotation={[-t * Math.PI * 0.9, 0, 0]}><mesh position={[0, -2.8, 0]} castShadow receiveShadow><planeGeometry args={[6.6, 5.6]} /><meshStandardMaterial map={x} roughness={0.75} side={THREE.FrontSide} shadowSide={THREE.DoubleSide} transparent opacity={t > 0.8 ? (1 - t) * 5 : 1} /></mesh><mesh position={[0, -2.8, -0.004]}><planeGeometry args={[6.6, 5.6]} /><meshStandardMaterial color="#F1EADB" roughness={0.8} side={THREE.BackSide} transparent opacity={t > 0.8 ? (1 - t) * 5 : 1} /></mesh></group>;
};
export const Calendario: React.FC<{ em: number; sai: number; mes: string; dia: number; pe: string; chega: number; passo?: number; escala?: number; pos?: V3; jaCheio?: boolean }> = ({ em, sai, mes, dia, pe, chega, passo = 6, escala = 1.08, pos = [0, -0.95, 0.6], jaCheio }) => {
  const f = useF();
  const topo = useTex(700, 150, (c2, w, h) => letra(c2, mes, w / 2, h / 2 + 8, 76, C.branco), mes, 2);
  if (f < em || f > sai + 14) return null;
  const m = jaCheio ? 1 : mola(f, em, 14, 95); const s = vai(f, sai, sai + 11, acelera); const p = mola(f, chega, 8, 170);
  return (
    <group position={[pos[0] + s * 13, mix(-14, pos[1], m), pos[2]]} rotation={[mix(0.9, 0.02, m), mix(-1.3, -0.2, m) + Math.sin(f / 28) * 0.08 + s, 0]} scale={escala * (1 + 0.05 * (f > chega ? p : 0))}>
      <Chapa w={7.1} h={7.7} r={0.7} esp={0.8} chanfro={0.16} pos={[0, 0.05, -0.42]}><Laca cor={C.turquesa} /></Chapa>
      <Chapa w={7.1} h={1.75} r={0.6} esp={0.9} chanfro={0.16} pos={[0, 3.35, -0.2]}><Laca cor={C.petroleo} /></Chapa>
      <Impresso w={7} h={1.5} tex={topo} pos={[0, 3.24, 0.27]} />
      {[0, 1, 2, 3, 4].map((i) => { const de = chega - 10 - (i - 1) * passo; return <FolhaDia key={i} n={dia - i} forte={!i} pe={pe} z={0.02 + i * 0.02} t={i ? vai(f, de, de + 12, (t) => t * t) : 0} />; })}
      {[-2, 2].map((x) => <mesh key={x} position={[x, 4.2, -0.2]} rotation={[0, Math.PI / 2, 0]} castShadow><torusGeometry args={[0.52, 0.2, 18, 44]} /><Laca cor={C.laranja} /></mesh>)}
    </group>
  );
};

/* F1: vagas, cargos e data em três blocos --------------------------------------------------------------- */
export const Blocos: React.FC<{ c: Cena; itens: { n: string; t: string; em: number; cor: string; base: string; tinta: string; larg: number }[] }> = ({ c, itens }) => {
  const f = useF(); if (f < c.ini - 10 || f > c.fim + 16) return null;
  return <>{itens.map(({ n, t, em, cor, base, tinta, larg }, i) => {
    const m = mola(f, em, 13, 120); if (f < em) return null; const s = vai(f, c.fim - 5 + i * 2, c.fim + 8 + i * 2, acelera); const d = i % 2 ? 1 : -1;
    return (
      <group key={n} position={[d * mix(12, 0, m) - d * s * 13, 2.15 - i * 3.0, mix(4, 0.4, m)]} rotation={[mix(-0.8, 0.03, m), d * mix(1.5, 0.07, m) + Math.sin(f / 26 + i) * 0.05, mix(d * 0.3, 0, m)]}>
        <Tecla w={9.1} h={2.55} cor={cor} base={base} r={0.6}><Texto3D t={n} largura={larg} cor={tinta} esp={0.2} pos={[-4.0 + larg / 2, 0, 0.34]} /><Escrito t={t} w={8.0 - larg} h={2.2} tam={82} cor={tinta} z={0.29} alinha="left" x={(larg + 0.45) / 2} /></Tecla>
      </group>
    );
  })}</>;
};

/* A trilha do app em 3D ------------------------------------------------------------------------------------ */
/** Degrau redondo da trilha, deitado: `acende` 0–1 passa do cinza ao colorido. */
const Degrau: React.FC<{ cor: string; base: string; acende: number; afunda?: number }> = ({ cor, base, acende, afunda = 0 }) => {
  const mistura = (a: string, b: string) => `#${new THREE.Color(a).lerp(new THREE.Color(b), acende).getHexString()}`;
  return <group rotation={[0.42, 0, 0]}><mesh position={[0, -0.42, 0]} castShadow receiveShadow><cylinderGeometry args={[1.75, 1.75, 0.5, 80]} /><Laca cor={mistura('#8FB5B1', base)} /></mesh><group position={[0, -afunda * 0.16, 0]}><mesh position={[0, 0, 0]} castShadow receiveShadow><cylinderGeometry args={[1.66, 1.75, 0.44, 80]} /><Laca cor={mistura('#B7D4D0', cor)} /></mesh><mesh position={[0, 0.215, 0]} receiveShadow><cylinderGeometry args={[1.28, 1.28, 0.05, 80]} /><Laca cor={mistura('#C9E0DD', cor)} rugoso={0.24} /></mesh></group></group>;
};
export type No = { t: string; icone: string; cor: string; base: string; chega: number; diz?: number };
const ALT = 5.1; const lado = (i: number) => (i ? (i % 2 ? 1 : -1) * 2.35 : 0);
/** A Capi pula de degrau em degrau; a câmera sobe junto. */
export const TrilhaCapi: React.FC<{ em: number; sai: number; nos: No[]; pose: string }> = ({ em, sai, nos, pose }) => {
  const f = useF(); if (f < em || f > sai + 16) return null;
  const DUR = 13; let i = 0; nos.forEach((n, k) => { if (k && f >= n.chega - DUR) i = k; });
  const t = i ? vai(f, nos[i].chega - DUR, nos[i].chega, linear) : 1; const de = Math.max(0, i - 1);
  const px = mix(lado(de), lado(i), t); const py = mix(de, i, t) * ALT + Math.sin(t * Math.PI) * 1.9;
  let sobe = 0; nos.forEach((n, k) => { if (k) sobe += vai(f, n.chega - DUR, n.chega + 5) * ALT; });
  const e = mola(f, em, 15, 95); const s = vai(f, sai, sai + 15, acelera);
  const chao = mix(-16, -3.55, e) - sobe; const cabe = (y: number) => Math.max(0.001, Math.min(1, (3.9 - (chao + y)) / 1.2)) * Math.max(0.001, Math.min(1, (chao + y + 7.4) / 1.6));
  const pousa = i && f >= nos[i].chega ? Math.sin(vai(f, nos[i].chega, nos[i].chega + 9, linear) * Math.PI) : 0; const agacha = i && t < 0.2 ? 0 : pousa;
  return (
    <group position={[0, chao - s * 17, 0]}>
      {Array.from({ length: (nos.length - 1) * 6 }, (_, k) => { const a = Math.floor(k / 6); const q = ((k % 6) + 0.5) / 6; if (q < 0.2 || q > 0.8 || cabe((a + q) * ALT) < 0.05) return null; const on = vai(f, nos[a + 1].chega - DUR + q * DUR - 2, nos[a + 1].chega - DUR + q * DUR + 3); return <mesh key={k} position={[mix(lado(a), lado(a + 1), q), (a + q) * ALT - 0.2, -2.3]} scale={(0.24 + on * 0.1) * cabe((a + q) * ALT)} castShadow><sphereGeometry args={[1, 28, 20]} /><Laca cor={on > 0.5 ? C.laranja : '#9FC9C4'} /></mesh>; })}
      {nos.map((n, k) => {
        const on = k ? vai(f, n.chega - 1, n.chega + 5) : 1; const diz = (n.diz ?? n.chega) - 3; const l = mola(f, diz, 12, 160); const d = lado(k) > 0 ? -1 : 1;
        return (
          <group key={n.t} position={[lado(k), k * ALT, 0]} scale={cabe(k * ALT)}>
            <Degrau cor={n.cor} base={n.base} acende={on} afunda={k === i ? pousa : 0} />
            {f < n.chega + 4 && k ? <Icone n={n.icone} alt={1.9} pos={[0, 1.15 + Math.sin(f / 9 + k) * 0.08, 0.5]} escala={1 - vai(f, n.chega - 6, n.chega + 2)} /> : null}
            {k && f >= diz ? <group position={[d * mix(1.5, 4.1, l), 1.35, 1]} rotation={[0, d * (1 - l) * 1.2, 0]} scale={Math.max(0.001, l)}><Tecla w={4.7} h={2.3} cor={C.branco} base="#CFE3E0" r={0.5}><Icone n={n.icone} alt={n.icone.includes("portugues") ? 0.88 : 1.12} pos={[-1.58, 0, 0.42]} /><Escrito t={n.t} w={3.05} h={2.1} tam={n.t.length > 14 ? 42 : 54} cor={C.tinta} z={0.29} alinha="left" x={0.7} /></Tecla></group> : null}
          </group>
        );
      })}
      <group position={[px, py + 0.35, 0.35]} rotation={[0, 0, Math.sin(t * Math.PI) * (lado(i) > lado(de) ? -0.12 : 0.12)]} scale={[1 + agacha * 0.07, 1 - agacha * 0.09, 1]}><Capi pose={pose} alt={4.1} pos={[0, 2.0, 0]} /></group>
    </group>
  );
};

/** F3: "5" gigante com as cinco bolinhas da lição, que se juntam e viram o primeiro degrau. */
export const Cinco: React.FC<{ c: Cena; vira: number }> = ({ c, vira }) => {
  const f = useF(); if (f > vira + 12) return null;
  const v = vai(f, vira - 8, vira + 4, acelera); const b = mola(f, -14, 12, 130); const q = mola(f, c.w('questoes') - 9, 13, 130);
  const lic = c.w('licao') - 4;
  return (
    <group position={[0, mix(0, -4, v), 0]} scale={Math.max(0.001, 1 - v)}>
      <Texto3D t="5" corpo={mix(10.8, 8.8, q)} cor={C.laranja} esp={0.2} pos={[mix(0, -2.35, q), mix(-1.0, 0.85, q), 0]} rot={[0, mix(-0.7, 0.14, vai(f, -6, 50, freia)) + Math.sin(f / 30) * 0.05 + (1 - b) * 2, 0]} />
      <Capi pose="incentivando" alt={5.8} pos={[mix(11, 2.35, q), 0.55 + Math.abs(Math.sin(f / 12)) * 0.07, 0.4]} rot={[0, 0, Math.sin(f / 16) * 0.02]} />
      {[0, 1, 2, 3, 4].map((i) => { const em = c.w('questoes') - 4 + i * 4; const m = mola(f, em, 11, 170); const on = vai(f, lic + i * 5, lic + i * 5 + 5); if (f < em) return null;
        return <group key={i} position={[(i - 2) * 1.92, mix(-12, -4.35, m) + Math.sin(on * Math.PI) * 0.7, 1]} rotation={[0, on * Math.PI * 2 + Math.sin(f / 20 + i) * 0.12, 0]}><mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow><cylinderGeometry args={[0.84, 0.9, 0.46, 72]} /><Laca cor={on > 0.5 ? C.verde : C.turquesa} /></mesh>{on > 0.5 ? <Check pos={[0, -0.12, 0.33]} escala={0.42} esp={0.5}><Laca cor={C.branco} /></Check> : <Texto3D t={String(i + 1)} corpo={1.15} cor={C.branco} esp={0.14} pos={[0, 0, 0.3]} />}</group>; })}
    </group>
  );
};

/* Recortes que saltam do celular ---------------------------------------------------------------------------- */
export const Salta: React.FC<{ em: number; sai: number; v: { tex: string; x: number; y: number; w: number }; alt: number; w: number; y: number; cor: string; de?: number; giro?: number; raio?: number }> = ({ em, sai, v, alt, w, y, cor, de = -2, giro = 0.05, raio = 0.36 }) => {
  const f = useF(); if (f < em || f > sai + 12) return null; const e = mola(f, em, 14, 125); const s = vai(f, sai, sai + 11, acelera);
  return <Recorte v={v} alt={alt} w={w} raio={raio} esp={0.42} cor={cor} pos={[-s * 13, mix(y + de, y, e), mix(0.5, 3.4, e)]} rot={[mix(0.4, -0.03, e), mix(-giro * 9, giro, e) + Math.sin(f / 22) * 0.03 - s * 0.6, 0]} escala={mix(0.4, 1, e)} />;
};
/** A alternativa real salta, é apertada e a explicação do app sobe embaixo. */
export const Responde: React.FC<{ em: number; aperta: number; sai: number }> = ({ em, aperta, sai }) => {
  const f = useF(); if (f < em || f > sai + 12) return null;
  const e = mola(f, em, 15, 120); const ap = Math.sin(vai(f, aperta - 4, aperta + 6, linear) * Math.PI); const x = mola(f, aperta + 3, 14, 115); const s = vai(f, sai, sai + 11, acelera); const certo = f >= aperta;
  return (
    <group position={[-s * 13, 0, 0]} rotation={[0, -s * 0.6, 0]}>
      <Recorte v={{ tex: certo ? 'telas/marcada.png' : 'telas/questao.png', x: 18, y: 612, w: 354 }} alt={58} w={8.2} raio={0.32} esp={0.46} cor={certo ? C.verde : C.turquesa} pos={[0, mix(-3, 1.55, e), mix(0.5, 3.6, e) - ap * 0.9]} rot={[mix(0.3, -0.03, e), mix(-0.4, 0.05, e) + Math.sin(f / 21) * 0.03, 0]} escala={mix(0.4, 1, e)} />
      {certo ? <Recorte v={{ tex: 'telas/acerto.png', x: 6, y: 478, w: 378 }} alt={230} w={8.3} raio={0.42} esp={0.46} cor="#4CBF73" pos={[0, mix(-10, -2.55, x), 3.4]} rot={[mix(-0.8, -0.02, x), mix(0.4, -0.05, x) + Math.sin(f / 24) * 0.03, 0]} /> : null}
      {certo ? <Check pos={[3.5, 1.85, 4.7]} rot={[0, (1 - mola(f, aperta, 10, 150)) * 5, 0.05]} escala={0.68 * mola(f, aperta, 9, 190)} esp={0.6}><Laca cor={C.verde} /></Check> : null}
    </group>
  );
};

/* F2: a questão em cinco teclas -------------------------------------------------------------------------------- */
const ALTS = ['Cúpula', 'Logísticas', 'Intercâmbio', 'Paraná', 'Polícia'];
const TeclaAlt: React.FC<{ l: string; t: string; certo: boolean; aperta: number }> = ({ l, t, certo, aperta }) => <Tecla w={8.9} h={1.52} cor={certo ? C.verde : C.branco} base={certo ? '#0B4D25' : '#BFD8D5'} aperta={aperta}><mesh position={[-3.62, 0, 0.32]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.52, 0.52, 0.16, 48]} /><Laca cor={certo ? C.branco : C.turquesa} /></mesh><Escrito t={l} w={1} h={1} tam={64} cor={certo ? C.verde : C.branco} z={0.41} x={-3.62} /><Escrito t={t} w={6.6} h={1.4} tam={84} cor={certo ? C.branco : C.tinta} z={0.29} x={0.6} alinha="left" /></Tecla>;
export const Pergunta: React.FC<{ p: Cena; r: Cena }> = ({ p, r }) => {
  const f = useF(); if (f > r.fim + 12) return null;
  const ap = r.w('parana') + 1; const a = Math.sin(vai(f, ap - 5, ap + 5, linear) * Math.PI); const certo = f >= ap; const sep = r.w('forca') - 6; const s = vai(f, r.fim - 5, r.fim + 7, acelera);
  const onda = p.w('destas') - 6;
  return (
    <group position={[-s * 13, 0, 0]} rotation={[0, -s * 0.7, 0]}>
      {ALTS.map((t, i) => {
        const m = mola(f, -15 + i * 3, 13, 120); const cai = vai(f, ap + 1 + i, ap + 19 + i, (k) => k * k); const o = Math.sin(vai(f, onda + i * 4, onda + i * 4 + 11, linear) * Math.PI);
        if (i === 3) { const v = vai(f, sep, sep + 7); return v >= 1 ? null : <group key={t} position={[0, 2.6 - i * 1.93, m * 0.4 + o * 0.7]} rotation={[mix(-1, 0.02, m), Math.sin(f / 24) * 0.05, 0]} scale={(1 + o * 0.04 + (certo ? 0.06 : 0)) * (1 - v * 0.9)}><TeclaAlt l="D" t={t} certo={certo} aperta={a} /></group>; }
        return cai < 1 ? <group key={t} position={[(sorte(i) - 0.5) * cai * 5, 2.6 - i * 1.93 - cai * 15, m * 0.4 + o * 0.7 + cai * 3]} rotation={[mix(-1, 0.02, m) + cai, Math.sin(f / 24) * 0.05, (sorte(i + 4) - 0.5) * cai * 2.4]} scale={1 + o * 0.04}><TeclaAlt l={'ABCDE'[i]} t={t} certo={false} aperta={0} /></group> : null;
      })}
      {f >= sep ? ['Pa', 'ra', 'ná'].map((t, i) => { const m = mola(f, sep + i * 3, 12, 150); const ult = r.w('ultima') - 5; const g = i === 2 ? mola(f, ult, 9, 150) : 0; const cinza = f >= ult && i < 2;
        return <group key={t} position={[[-3.15, -0.15, 3.0][i] * (0.4 + 0.6 * m), 0.75 + g * 0.45, mix(-1, 0.6, m) + g * 1.3]} rotation={[0, (1 - m) * 2 + Math.sin(f / 22 + i) * 0.06, 0]} scale={Math.max(0.001, m) * (1 + g * 0.16)}><Tecla w={2.75} h={3} cor={i === 2 && f >= ult ? C.laranja : cinza ? '#DCE9E7' : C.branco} base={i === 2 && f >= ult ? C.laranjaEsc : '#A9C9C5'} r={0.55}><Texto3D t={t} corpo={1.75} cor={i === 2 && f >= ult ? C.branco : cinza ? '#8FA9A6' : C.tinta} esp={0.14} pos={[0, 0, 0.32]} /></Tecla></group>; }) : null}
      {f >= r.w('ultima') - 5 ? <Capi pose="explicando" alt={5} pos={[mix(-9, -2.05, mola(f, r.w('ultima') - 6, 14, 110)), -3.75, 1.2]} /> : null}
      {f >= r.w('silaba') - 8 ? <Pastilha t="última sílaba" w={5.4} h={1.2} tam={62} pos={[mix(10, 2.2, mola(f, r.w('silaba') - 8, 13, 140)), -3.4, 1.6]} rot={[0, -0.08, 0]} /> : null}
    </group>
  );
};

/* F2: 14 mil questões ---------------------------------------------------------------------------------------------- */
const CartaoQ: React.FC<{ k: number }> = ({ k }) => {
  const cor = [C.turquesa, C.laranja, '#6D3FE0', C.ouro][k % 4];
  const t = useTex(200, 250, (c, w) => { ret(c, 18, 18, 74, 24, 12, cor); [0, 1].forEach((i) => ret(c, 18, 56 + i * 16, i ? w * 0.55 : w - 40, 8, 4, '#7E989A')); for (let i = 0; i < 5; i++) { const ok = i === k % 5; ret(c, 18, 96 + i * 29, w - 36, 22, 8, ok ? '#CDEFD8' : '#EEF3F2'); ret(c, 24, 101 + i * 29, 12, 12, 6, ok ? C.verde : '#B8C9C8'); ret(c, 44, 104 + i * 29, 50 + sorte(k * 7 + i) * 74, 6, 3, '#93A9AA'); } }, `q${k % 20}`, 2);
  return <><Chapa w={2} h={2.5} r={0.22} esp={0.14} chanfro={0.04}><Laca cor="#2C7B82" /></Chapa><Impresso w={2} h={2.5} tex={t} pos={[0, 0, 0.075]} op={0.42} /></>;
};
/** FAU em letras grandes; depois elas sobem e um redemoinho de questões forma o "14 mil". */
export const Banca: React.FC<{ b: Cena; n: Cena }> = ({ b, n }) => {
  const f = useF(); if (f < b.ini - 10 || f > n.fim + 14) return null;
  const e = (i: number) => mola(f, b.ini - 8 + i * 4, 12, 130); const v = vai(f, n.ini - 6, n.ini + 9, acelera); const num = n.w('catorze') - 9; const m = mola(f, num, 12, 120); const s = vai(f, n.fim - 5, n.fim + 7, acelera);
  return (
    <group position={[0, s * 17, 0]}>
      {v < 1 ? <group position={[0, 0.4 + v * 12, -v * 3]}><Texto3D t="FAU" largura={8.7} cor={C.branco} esp={0.26} rot={[0.02, mix(-0.4, 0.2, vai(f, b.ini - 8, n.ini)), 0]} cada={(i) => ({ pos: [0, (1 - e(i)) * 9, (1 - e(i)) * 5], rot: [(1 - e(i)) * -1.4, 0, 0] })} />{f > b.w('fazer') - 8 ? <Pastilha t="faz a prova de Palmital" w={8.6} h={1.3} tam={64} pos={[mix(11, 0, mola(f, b.w('fazer') - 8, 14, 130)), -3.7, 0.8]} /> : null}</group> : null}
      {f > n.ini - 6 ? <group rotation={[0, 0, -0.1]} position={[0, 0, -2.4]}>{Array.from({ length: 35 }, (_, i) => { const [col, lin] = [i % 5, Math.floor(i / 5)]; const y = (((lin * 2.05 + (col % 2 ? 1 : -1) * f * 0.028) % 14.35) + 14.35) % 14.35 - 10.3; const q = mola(f, n.ini - 4 + col * 2 + ((y + 10.3) / 2) * 1.2, 14, 110); const bord = Math.max(0.001, Math.min(1, (3.0 - y) / 1.3)) * Math.max(0.001, Math.min(1, (y + 10.3) / 1.3)); return bord < 0.06 || q < 0.03 ? null : <group key={i} position={[(col - 2) * 2.55, y, (1 - q) * 6]} rotation={[0, (1 - q) * 2, 0]} scale={0.8 * bord * Math.max(0.001, Math.min(1, q))}><CartaoQ k={i % 20} /></group>; })}</group> : null}
      {f > num ? <group position={[0, mix(-1.4, -0.3, m), mix(-4, 2.6, m)]} scale={Math.max(0.001, m)} rotation={[0, (1 - m) * -1.6 + Math.sin(f / 26) * 0.07, 0]}><Texto3D t="14 mil" largura={8.3} cor={C.ouro} esp={0.26} rugoso={0.26} /></group> : null}
      {f > n.w('questoes') - 8 ? <Pastilha t="questões da FAU" w={7} h={1.3} tam={68} pos={[mix(-11, 0, mola(f, n.w('questoes') - 8, 14, 130)), -2.75, 3]} /> : null}
      {f > n.w('todas') - 8 ? <Pastilha t="todas com explicação" w={7.9} h={1.3} tam={64} cor={C.laranja} tinta={C.branco} pos={[mix(11, 0, mola(f, n.w('todas') - 8, 14, 130)), -4.4, 3]} /> : null}
    </group>
  );
};

/* F2: a questão errada volta --------------------------------------------------------------------------------------------- */
export const Volta: React.FC<{ c: Cena }> = ({ c }) => {
  const f = useF(); if (f < c.ini - 10 || f > c.fim + 14) return null;
  const m = mola(f, c.ini - 8, 14, 110); const s = vai(f, c.fim - 5, c.fim + 6, acelera);
  const dias = ['1', '3', '7', '15']; const de = c.w('volta') - 8; const ate = c.w('acertar') - 2; const passo = (ate - de) / 4;
  const k = Math.max(-1, Math.min(3, Math.floor((f - de) / passo))); const t = k < 0 ? 0 : vai(f, de + k * passo, de + (k + 0.85) * passo, linear);
  const X = (i: number) => (i < 0 ? -3.3 : (i - 1.5) * 2.45); const cx = k < 0 ? X(-1) : mix(k ? X(k - 1) : -3.68, X(k), t); const fim = f >= ate - 2; const v = mola(f, ate - 2, 10, 150); const e = mola(f, c.w('errou') - 8, 12, 140);
  return (
    <group position={[-s * 13, mix(-14, 0, m), 0]} rotation={[0, -s * 0.7, 0]}>
      {dias.map((d, i) => { const on = k >= i && t > (k === i ? 0.9 : 0); return <group key={d} position={[X(i), -0.7 - (on && k === i && !fim ? 0.12 : 0), 0.4]} rotation={[0.42, 0, 0]}><mesh position={[0, -0.36, 0]} castShadow receiveShadow><cylinderGeometry args={[1.08, 1.08, 0.5, 72]} /><Laca cor={on ? C.laranjaEsc : '#7FB1AC'} /></mesh><mesh castShadow receiveShadow><cylinderGeometry args={[1.02, 1.08, 0.4, 72]} /><Laca cor={on ? C.laranja : C.branco} /></mesh></group>; })}
      {dias.map((d, i) => <group key={`n${d}`} position={[X(i), -2.6, 0.9]}><Texto3D t={d} corpo={1.45} cor={C.tinta} esp={0.16} /><group position={[0, -1.12, 0]}><Escrito t={i ? 'dias' : 'dia'} w={2} h={0.7} tam={54} cor={C.tinta} z={0.1} fonte="Nunito" peso={900} /></group></group>)}
      {f > c.w('ate') - 6 ? <Pastilha t="até você acertar" w={7} h={1.3} tam={68} pos={[mix(11, 0, mola(f, c.w('ate') - 6, 14, 130)), -5.35, 1.4]} /> : null}
      <group position={[fim ? mix(X(3), 0, v) : cx, fim ? mix(1.4, 1.9, v) : (k < 0 ? 1.4 : 1.4 + Math.sin(t * Math.PI) * 1.5), 1.3 + (fim ? v * 1.2 : 0)]} rotation={[0, fim ? v * Math.PI * 2 : (1 - e) * 2 + Math.sin(f / 18) * 0.12, k < 0 ? 0 : Math.sin(t * Math.PI) * -0.2]} scale={(fim ? mix(1, 1.45, v) : 1) * Math.max(0.001, e)}>
        <Tecla w={2.4} h={2.4} cor={fim ? C.verde : C.vermelho} base={fim ? '#0B4D25' : '#8E1515'} r={0.55}>{fim ? <Check pos={[0, -0.18, 0.42]} escala={0.72} esp={0.5}><Laca cor={C.branco} /></Check> : <Xis pos={[0, 0, 0.42]} escala={0.66}><Laca cor={C.branco} /></Xis>}</Tecla>
      </group>
    </group>
  );
};

/* Oferta ---------------------------------------------------------------------------------------------------------------------- */
const Parcela: React.FC<{ n: number; cor: string; tinta: string }> = ({ n, cor, tinta }) => {
  const t = useTex(270, 380, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, 'rgba(255,255,255,.3)'); g.addColorStop(0.55, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.roundRect(0, 0, w, h, 34); c.fill(); if (n < 6) letra(c, `${n}x`, 20, 226, 100, tinta, { alinha: 'left' }); else { letra(c, '6x', w / 2, 218, 150, tinta); letra(c, 'sem juros', w / 2, h - 58, 42, tinta, { fonte: 'Nunito', peso: 900 }); } }, `${n}${cor}`, 2);
  return <><Chapa w={2.7} h={3.8} r={0.34} esp={0.14} chanfro={0.045}><Laca cor={cor} rugoso={0.24} /></Chapa><Impresso w={2.7} h={3.8} tex={t} pos={[0, 0, 0.076]} rugoso={0.3} /><Chapa w={0.66} h={0.5} r={0.1} esp={0.06} chanfro={0.02} pos={[-0.72, 1.32, 0.09]}><Metal cor="#F2C24B" /></Chapa></>;
};
/** O preço entra quando a voz diz "cento e noventa e sete"; antes, o app e a Capi seguram a frase do curso. */
export const Oferta: React.FC<{ c: Cena; em: number; numero: string }> = ({ c, em, numero }) => {
  const f = useF(); if (f < em || f > c.fim + 14) return null;
  const e = (i: number) => mola(f, em + 2 + i * 3, 12, 140); const cart = c.w('ou') - 4; const sobe = mola(f, cart, 17, 95); const pix = mola(f, c.w('pix') - 10, 11, 130); const s = vai(f, c.fim - 5, c.fim + 6, acelera);
  const cores: [string, string][] = [[C.turquesa, C.branco], [C.branco, C.tinta], [C.ouro, C.tinta], [C.branco, C.tinta], [C.turquesa, C.branco], [C.laranja, C.branco]];
  return (
    <group position={[0, s * 16, 0]}>
      <group position={[mix(0, -0.3, pix), mix(-0.7, 1.45, sobe), 0]} rotation={[0.02, mix(-0.5, 0.1, vai(f, em, em + 60, freia)) + Math.sin(f / 31) * 0.05, 0]} scale={mix(1, 0.68, sobe)}>
        <Texto3D t="R$" largura={1.75} cor={C.branco} esp={0.24} pos={[-3.3, 2.95, 0]} escala={Math.max(0.001, e(1))} />
        <Texto3D t="197" largura={8.7} cor={numero} esp={0.22} cada={(i) => ({ pos: [0, (1 - e(i)) * -9, (1 - e(i)) * 4], rot: [(1 - e(i)) * 1.6, 0, 0] })} />
      </group>
      <group position={[mix(3.55, 3.7, sobe), mix(2.7, 3.0, sobe), 1]} rotation={[0, (1 - pix) * 6 + Math.sin(f / 24) * 0.22, Math.PI / 4]} scale={Math.max(0.001, pix * mix(0.95, 0.72, sobe))}><Chapa w={2.1} h={2.1} r={0.5} esp={0.6} chanfro={0.16}><Laca cor={C.turquesa} /></Chapa><group rotation={[0, 0, -Math.PI / 4]}><Raio pos={[0, 0, 0.4]} escala={0.82}><Laca cor={C.ouro} /></Raio></group></group>
      {f > c.w('pix') - 10 ? <Pastilha t="no Pix" w={4.5} h={1.25} tam={72} pos={[mix(-10, 0, mola(f, c.w('pix') - 9, 14, 130)), mix(-3.9, -0.62, sobe), 1.2]} /> : null}
      {f > cart ? cores.map(([cor, tinta], i) => { const m = mola(f, cart + 1 + i * 3, 13, 120); const a = (i - 2.5) / 2.5; const ult = i === 5 ? mola(f, c.w('seis') - 2, 10, 150) : 0; return <group key={i} position={[mix(10, a * 3.25, m), mix(-9, -3.3 - a * a * 0.4, m) + ult * 0.35, -0.3 + i * 0.3 + ult * 0.7]} rotation={[-0.08, mix(-2, 0.1, m) + Math.sin(f / 27 + i) * 0.03, mix(1, -a * 0.17, m)]} scale={0.8 + ult * 0.12}><Parcela n={i + 1} cor={cor} tinta={tinta} /></group>; }) : null}
      {f > c.w('vezes') - 7 ? <Pastilha t="até 6x sem juros no cartão" w={8.6} h={1.25} tam={58} cor={C.ouro} pos={[mix(11, 0, mola(f, c.w('vezes') - 6, 14, 130)), -5.75, 3]} /> : null}
    </group>
  );
};
/** Capi ao lado do celular enquanto a voz apresenta o curso. */
export const CapiAoLado: React.FC<{ em: number; sai: number; pose: string; x?: number }> = ({ em, sai, pose, x = -2.55 }) => {
  const f = useF(); if (f < em || f > sai + 12) return null; const m = mola(f, em, 13, 115); const s = vai(f, sai, sai + 10, acelera);
  return <Capi pose={pose} alt={5.9} pos={[mix(x < 0 ? -10 : 10, x, m) + (x < 0 ? -1 : 1) * s * 9, -2.55 + Math.abs(Math.sin(f / 12)) * 0.08, 2.4]} rot={[0, 0, Math.sin(f / 17) * 0.02]} />;
};

/* Fecho --------------------------------------------------------------------------------------------------------------------------- */
export const Fecho: React.FC<{ c: Cena; pose: string; botao: string; base: string; tinta: string }> = ({ c, pose, botao, base, tinta }) => {
  const f = useF(); const logo = useImg('img/logo.png'); if (f < c.ini - 12) return null;
  const l = mola(f, c.ini - 9, 12, 110); const r = mola(f, c.ini - 3, 12, 100); const b = mola(f, c.ini + 8, 12, 130);
  const ap = Math.sin(vai(f, c.w('tocar') - 3, c.w('tocar') + 7, linear) * Math.PI) + Math.sin(vai(f, c.w('botao') + 4, c.w('botao') + 14, linear) * Math.PI) * 0.7;
  return (
    <>
      <group position={[0, mix(12, 5.35, l), 0.5]} rotation={[mix(-1.2, 0, l), Math.sin(f / 29) * 0.07, 0]}><Chapa w={8.4} h={3.5} r={0.8} esp={0.6} chanfro={0.14}><Laca cor={C.branco} /></Chapa><Impresso w={7.2} h={2.93} tex={logo} pos={[0, 0, 0.31]} /></group>
      <Capi pose={pose} alt={5.6} pos={[0, mix(-14, -2.15, r) + Math.abs(Math.sin(f / 13)) * 0.08, -0.4]} rot={[0, Math.sin(f / 22) * 0.1, Math.sin(f / 17) * 0.02]} />
      <group position={[0, mix(-12, -5.5, b), 2]} rotation={[mix(1, -0.03, b), Math.sin(f / 33) * 0.05, 0]}><Tecla w={8.3} h={1.85} cor={botao} base={base} r={0.7} aperta={ap}><Escrito t="Começar hoje" w={7.6} h={1.8} tam={92} cor={tinta} z={0.29} /></Tecla></group>
    </>
  );
};
