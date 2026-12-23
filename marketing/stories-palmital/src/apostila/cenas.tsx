// Cenas 3D da campanha "Apostila Certa · Palmital". Regra de tempo do dono: tudo entra um pouco ANTES da palavra e sai logo.
import React, { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';
import * as THREE from 'three';
import { acelera, Apostila, Bloco, C, Celular, Chapa, Check, extrude, Fosco, freia, Impresso, Laca, letra, Metal, mix, mola, Notebook, Pastilha, Raio, Raposa, Recorte, ret, sorte, Tela, Texto3D, useImg, useTex, type V3, vai, type Vista, Xis } from './motor';
import cargos from './cargos.json';

export type Cena = { nome: string; ini: number; fim: number; w: (palavra: string, n?: number) => number };
const useF = useCurrentFrame;

/* Preço ------------------------------------------------------------------------------------------ */
const Estrela: React.FC<{ cor: string; r: number }> = ({ cor, r }) => {
  const g = useMemo(() => { const s = new THREE.Shape(); for (let i = 0; i <= 120; i++) { const a = (i / 120) * Math.PI * 2; const k = r * (1 + 0.055 * Math.cos(a * 16)); i ? s.lineTo(Math.cos(a) * k, Math.sin(a) * k) : s.moveTo(k, 0); } return extrude(s, 0.4, 0.1); }, [r]);
  return <mesh geometry={g} castShadow receiveShadow><Laca cor={cor} /></mesh>;
};
/** V1: "97" enorme já no 1º quadro; a câmera recua; depois ele encolhe e vira o selo da apostila. */
export const PrecoVira: React.FC<{ preco: Cena; produto: Cena }> = ({ preco, produto }) => {
  const f = useF();
  const fim = produto.fim + 4;
  if (f > fim + 12) return null;
  const v = vai(f, produto.ini - 10, produto.ini + 14);
  const s = mola(f, produto.ini - 2, 11, 170);
  const fora = vai(f, produto.w('palmital') - 6, produto.w('palmital') + 8, acelera);
  const bate = (i: number) => mola(f, -16 + i * 3, 12, 150);
  return (
    <group position={[mix(0, 3.4, v), mix(-0.2, -5.05, v) - fora * 9, mix(0.4, 2.3, v)]} rotation={[mix(0.05, 0, v), mix(-0.3 + Math.min(f, 60) * 0.009, 0, v) + Math.sin(v * Math.PI) * 1.2, mix(0, -0.16, v)]} scale={mix(1, 0.27, v)}>
      <group position={[0, 0.5, -1.1]} scale={Math.max(0.001, s)}><Estrela cor={C.amarelo} r={5.6} /></group>
      <Texto3D t="R$" largura={2} cor={v > 0.5 ? C.laranja : C.marinho} esp={0.24} pos={[-3.2, 3.75, 0]} />
      <Texto3D t="97" largura={8.7} cor={v > 0.5 ? C.marinho : C.creme} esp={0.2} pos={[0, 0, 0]} cada={(i) => ({ pos: [0, (1 - bate(i)) * 6, (1 - bate(i)) * 7], rot: [(1 - bate(i)) * -0.9, 0, (1 - bate(i)) * (i ? -0.4 : 0.4)] })} />
    </group>
  );
};

/** A apostila cai girando, encara a câmera, abre e folheia: é dela que o celular sai. */
export const ApostilaEntra: React.FC<{ c: Cena; abreEm: number }> = ({ c, abreEm }) => {
  const f = useF();
  if (f < c.ini - 8 || f > c.fim + 24) return null;
  const m = mola(f, c.ini - 6, 13, 85, 1.1);
  const a = vai(f, abreEm, abreEm + 20);
  const sai = vai(f, c.fim - 2, c.fim + 18, acelera);
  return (
    <Apostila pos={[mix(-0.1, 2.1, a), mix(12, -1.35, m) - sai * 15, mix(0, -1.5, a) - sai * 3]} rot={[mix(1.4, 0.05, m) + Math.sin(f / 23) * 0.03, mix(-3.4, -0.32, m) + Math.sin(f / 31) * 0.07 + a * 0.3, mix(0.7, 0.05, m)]} escala={mix(1.2, 1.02, a)} abre={a} folhas={[0, 1, 2, 3].map((i) => vai(f, abreEm + 7 + i * 4, abreEm + 25 + i * 4) * (i < 3 ? 1 : 0.0))} />
  );
};

/* Celular herói ----------------------------------------------------------------------------------- */
export type Passo = { em: number; tex: string; y0: number; y1?: number; de?: number; ate?: number };
export type Pose = { em: number; pos: V3; rot: V3; escala: number; dur?: number };
const kpx = 3.78 / 390;
export const CelularHeroi: React.FC<{ poses: Pose[]; passos: Passo[]; sai: number; children?: React.ReactNode }> = ({ poses, passos, sai, children }) => {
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
    <group position={[pos[0] - s * 13, pos[1] + Math.sin(f / 25) * 0.09, pos[2]]} rotation={[rot[0] + Math.sin(f / 37) * 0.025, rot[1] + Math.sin(f / 29) * 0.045 - s * 0.9, rot[2]]} scale={escala}>
      <Celular a={i ? a : b} b={b} p={t} />
      {children}
    </group>
  );
};

/** Roda de cargos: os nomes reais do edital giram na frente do celular e param no escolhido. */
export const RodaCargos: React.FC<{ em: number; para: number; volta: number }> = ({ em, para, volta }) => {
  const f = useF();
  const nomes = ['Auxiliar Administrativo', 'Enfermeiro', 'Motorista', 'Assistente Social', 'Vigia', 'Psicólogo', 'Técnico de Enfermagem', 'Pedreiro', 'Nutricionista', 'Agente Comunitário de Saúde', 'Eletricista', 'Farmacêutico'];
  if (f < em || f > volta + 14) return null;
  const e = mola(f, em, 14, 110); const v = vai(f, volta, volta + 13, acelera);
  const giro = -vai(f, em, para, (t) => 1 - (1 - t) ** 3) * Math.PI * 2 * 1.5 + Math.PI * 3;
  const escolhido = mola(f, para - 3, 9, 190);
  return (
    <group position={[0, mix(-1.3, 1.1, v), mix(3.4, 0.4, v)]} scale={Math.max(0.001, e * (1 - v * 0.93))} rotation={[0, (1 - e) * 1.2, 0]}>
      {nomes.map((n, i) => {
        const a = (i / 12) * Math.PI * 2 - giro;
        const c = Math.cos(a); if (c < 0.12) return null;
        const sel = i === 0 && f >= para - 3;
        return <group key={n} position={[0, Math.sin(a) * 2.75, (c - 1) * 2.75]} rotation={[-a, 0, 0]} scale={sel ? 1 + 0.13 * escolhido : 1}><PlacaCargo n={n} sel={sel} /></group>;
      })}
    </group>
  );
};
const PlacaCargo: React.FC<{ n: string; sel: boolean }> = ({ n, sel }) => {
  const t = useTex(740, 124, (c, w, h) => letra(c, n, w / 2, h / 2 + 2, 56, C.marinho, { max: w - 70 }), n, 2);
  return <><Chapa w={7.6} h={1.28} r={0.34} esp={0.36} chanfro={0.09}><Laca cor={sel ? C.amarelo : C.branco} /></Chapa><Impresso w={7.4} h={1.24} tex={t} pos={[0, 0, 0.187]} /></>;
};

/** A alternativa salta da tela, é apertada, fica verde e a explicação real sobe logo abaixo. */
export const SaltaQuestao: React.FC<{ em: number; aperta: number; explica: number; sai: number }> = ({ em, aperta, explica, sai }) => {
  const f = useF();
  if (f < em || f > sai + 14) return null;
  const e = mola(f, em, 15, 115); const x = mola(f, explica, 14, 120);
  const ap = Math.sin(vai(f, aperta - 4, aperta + 6, (t) => t) * Math.PI);
  const s = vai(f, sai, sai + 12, acelera);
  const certo = f >= aperta;
  return (
    <group position={[s * 13, 0, 0]} rotation={[0, s * 0.7, 0]}>
      <Recorte v={{ tex: certo ? 'telas/resposta.png' : 'telas/questao.png', x: 38.8, y: 761, w: 312.4 }} alt={79.6} w={8.2} raio={0.36} esp={0.42} cor={certo ? '#22A35A' : C.azul} pos={[0, mix(0.2, 1.75, e), mix(0.5, 3.6, e) - ap * 0.9]} rot={[mix(0.3, -0.04, e), mix(-0.35, 0.05, e) + Math.sin(f / 21) * 0.03, 0]} escala={mix(0.4, 1, e) * (1 - ap * 0.05)} />
      {f >= explica ? <Recorte v={{ tex: 'telas/resposta.png', x: 38.8, y: 1127.5, w: 312.4 }} alt={209} w={8.2} raio={0.4} esp={0.42} cor="#86E5A9" pos={[0, mix(-9, -2.65, x), 3.3]} rot={[mix(-0.8, -0.02, x), mix(0.4, -0.05, x) + Math.sin(f / 24) * 0.03, 0]} /> : null}
      {certo ? <Check pos={[3.55, 3.0, 4.6]} rot={[0, (1 - mola(f, aperta, 10, 150)) * 5, 0.05]} escala={0.72 * mola(f, aperta, 9, 190)} esp={0.6}><Laca cor={C.laranja} /></Check> : null}
    </group>
  );
};

/** O macete da aula salta para a frente enquanto a voz fala da aula. */
export const SaltaMacete: React.FC<{ em: number; sai: number }> = ({ em, sai }) => {
  const f = useF(); if (f < em || f > sai + 12) return null;
  const e = mola(f, em, 13, 130); const s = vai(f, sai, sai + 11, acelera);
  return <Recorte v={{ tex: 'telas/aula.png', x: 38.8, y: 944, w: 312.4 }} alt={76.4} w={8.4} raio={0.34} esp={0.4} cor={C.laranja} pos={[-s * 13, mix(-2.5, -4.55, e), mix(0.5, 3.4, e)]} rot={[mix(0.4, -0.03, e), mix(0.5, -0.09, e) + Math.sin(f / 22) * 0.03, 0.025]} escala={mix(0.4, 1, e)} />;
};

/* V1: celular e computador ------------------------------------------------------------------------- */
export const Aparelhos: React.FC<{ c: Cena }> = ({ c }) => {
  const f = useF();
  if (f < c.ini - 10 || f > c.fim + 14) return null;
  const n = mola(f, c.w('computador') - 16, 15, 90); const cel = mola(f, c.ini - 8, 14, 100);
  const s = vai(f, c.fim - 5, c.fim + 6, acelera);
  const junto = mola(f, c.w('computador') - 14, 17, 90);
  return (
    <group position={[0, s * -14, 0]}>
      <Notebook pos={[mix(11, -0.35, n), -1.75, 0.3]} rot={[0.2, mix(-1.1, 0.1, n) + Math.sin(f / 33) * 0.03, 0]} escala={0.98} abre={vai(f, c.w('computador') - 12, c.w('computador') + 10, freia)} tela="telas/computador.png" />
      <group position={[mix(0, 3.25, junto), mix(-13, mix(-0.9, -1.75, junto), cel), mix(1, 4.2, junto)]} rotation={[0.03, mix(2.6, mix(-0.28, -0.42, junto), cel) + Math.sin(f / 27) * 0.05, mix(0, -0.03, junto)]} scale={mix(1.14, 0.5, junto)}><Celular a={{ tex: 'telas/aula.png', y: mix(-40, 300, vai(f, c.ini + 6, c.fim)) }} /></group>
      {[['Sem mensalidade', 'mensalidade', -4.7], ['Sem baixar nada', 'baixar', -5.95]].map(([t, w, y], i) => { const em = c.w(w as string) - 9; const m = mola(f, em, 13, 150); return f < em ? null : <Pastilha key={i} t={t as string} w={6.6} h={1.12} tam={56} pos={[(i ? 1 : -1) * mix(9, 0.55, m), (y as number) + 0.25, 3.1]} rot={[0, (1 - m) * (i ? -1 : 1), 0]} />; })}
    </group>
  );
};

/* V2: muro dos 49 cargos --------------------------------------------------------------------------- */
const Ladrilho: React.FC<{ nome: string; cor: string }> = ({ nome, cor }) => {
  const t = useTex(128, 128, (c, w, h) => {
    const ls: string[] = []; for (const p of nome.split(' ')) { const u = ls[ls.length - 1]; if (u && `${u} ${p}`.length <= 11) ls[ls.length - 1] = `${u} ${p}`; else ls.push(p); }
    const k = Math.min(23, 112 / Math.max(...ls.map((l) => l.length)) / 0.56, 98 / ls.length);
    ls.forEach((l, i) => letra(c, l, w / 2, h / 2 + (i - (ls.length - 1) / 2) * k * 1.08 + 1, k, C.marinho, { fonte: 'Figtree', max: 116 }));
  }, nome, 4);
  return <><Chapa w={1.28} h={1.28} r={0.2} esp={0.3} chanfro={0.07}><Laca cor={cor} /></Chapa><Impresso w={1.28} h={1.28} tex={t} pos={[0, 0, 0.158]} /></>;
};
export const Muro: React.FC<{ c: Cena }> = ({ c }) => {
  const f = useF();
  const lista = useMemo(() => { const l = (cargos as string[]).filter((n) => n !== 'Auxiliar Administrativo'); l.splice(24, 0, 'Auxiliar Administrativo'); return l; }, []);
  if (f > c.fim + 16) return null;
  const cores = [C.branco, C.creme, C.azul, C.amarelo, C.laranja, C.gelo];
  const des = c.w('cada') - 8;  // um cargo sai do muro
  const d = mola(f, des, 16, 90); const l = mola(f, c.w('lista') - 14, 14, 120);
  const s = vai(f, c.fim - 2, c.fim + 14, acelera);
  return (
    <group position={[0, -1.05, 0]} rotation={[-0.1 * (1 - vai(f, 0, 50)), 0, 0]}>
      {lista.map((n, i) => {
        const [col, lin] = [i % 7, Math.floor(i / 7)]; const dist = Math.hypot(col - 3, lin - 3);
        const v = mola(f, -12 + dist * 7, 13, 110); const onda = Math.sin(f / 7 - dist * 1.1) * 0.3;
        const [x, y] = [(col - 3) * 1.43, (3 - lin) * 1.43];
        const cai = s * (1 + sorte(i) * 0.8);
        if (i === 24) return null;
        return <group key={n} position={[x * (1 + d * 0.12), y * (1 + d * 0.12) - cai * 15, onda - d * 3 + sorte(i + 9) * cai * 4]} rotation={[(1 - v) * Math.PI + cai * 2 * (sorte(i) - 0.5), (1 - v) * 0.6 + cai * 2, cai]}><Ladrilho nome={n} cor={cores[(i * 5 + lin) % 6]} /></group>;
      })}
      <group position={[0, mix(0, 2.55, d), mix(0, 3.2, d) + s * 10]} rotation={[0, mix(0, Math.PI * 2, vai(f, des, des + 20)), 0]} scale={mix(1, 0.001, s)}>
        <group scale={mix(1, 0.001, vai(f, des + 6, des + 12))}><Ladrilho nome="Auxiliar Administrativo" cor={C.amarelo} /></group>
        {f > des + 5 ? <group scale={mola(f, des + 6, 13, 140)}><Cabecalho /></group> : null}
        {f > c.w('lista') - 14 ? <group position={[0, mix(-1, -4.05, l), mix(-0.6, 0, l)]} scale={[1, Math.max(0.01, l), 1]}><ListaMaterias em={c.w('lista') - 8} /></group> : null}
      </group>
    </group>
  );
};
const Cabecalho: React.FC = () => {
  const t = useTex(780, 170, (c, w, h) => { letra(c, 'Auxiliar Administrativo', w / 2, h / 2 + 3, 66, C.marinho, { max: w - 70 }); }, 'cab', 2);
  return <><Chapa w={8} h={1.8} r={0.4} esp={0.44} chanfro={0.1}><Laca cor={C.amarelo} /></Chapa><Impresso w={7.8} h={1.7} tex={t} pos={[0, 0, 0.23]} /></>;
};
const ListaMaterias: React.FC<{ em: number }> = ({ em }) => {
  const f = useF();
  const t = useTex(800, 580, (c, w) => {
    [['Língua Portuguesa', C.azul], ['Matemática', C.laranja], ['Conhecimentos Gerais', C.amarelo], ['Específicos do cargo', C.marinho]].forEach(([n, cor], i) => { ret(c, 50, 40 + i * 130, w - 100, 106, 26, '#F1F5FA'); ret(c, 50, 40 + i * 130, 18, 106, 9, cor); letra(c, n, 112, 95 + i * 130, 46, C.marinho, { alinha: 'left' }); });
  }, 'lista', 2);
  return <><Chapa w={8} h={5.8} r={0.4} esp={0.36} chanfro={0.08}><Laca cor={C.branco} /></Chapa><Impresso w={8} h={5.8} tex={t} pos={[0, 0, 0.19]} />{[0, 1, 2, 3].map((i) => <Check key={i} pos={[3.05, 1.92 - i * 1.3, 0.42]} escala={0.3 * mola(f, em + i * 4, 10, 180)} esp={0.5}><Laca cor={C.verde} /></Check>)}</>;
};

/* V2: pilha de apostila genérica --------------------------------------------------------------------- */
const LIVROS: [string, string, boolean][] = [['Língua Portuguesa', '#5E7394', true], ['Farmacologia', '#8C6A5C', false], ['Código de Trânsito', '#6E7F6A', false], ['Matemática', '#4F6B86', true], ['Topografia', '#87795A', false], ['Contabilidade', '#76628A', false], ['Enfermagem', '#5F8584', false]];
const Livro: React.FC<{ t: string; cor: string }> = ({ t, cor }) => {
  const x = useTex(640, 118, (c, w, h) => { ret(c, 26, 14, 12, h - 28, 4, 'rgba(255,255,255,.55)'); ret(c, w - 38, 14, 12, h - 28, 4, 'rgba(255,255,255,.55)'); letra(c, t, w / 2, h / 2 + 2, 58, '#FFFFFF', { max: w - 130 }); }, t, 2);
  return <><Bloco t={[6.6, 0.1, 4.6]} r={0.04} pos={[0, 0.54, 0]}><Laca cor={cor} rugoso={0.5} /></Bloco><Bloco t={[6.6, 0.1, 4.6]} r={0.04} pos={[0, -0.54, 0]}><Laca cor={cor} rugoso={0.5} /></Bloco><Bloco t={[6.4, 1, 4.4]} r={0.02} pos={[0, 0, -0.08]}><Fosco cor="#EFE6D3" /></Bloco><Bloco t={[6.6, 1.16, 0.12]} r={0.05} pos={[0, 0, 2.3]}><Laca cor={cor} rugoso={0.5} /></Bloco><Impresso w={6.4} h={1.18} tex={x} pos={[0, 0, 2.366]} /></>;
};
export const Pilha: React.FC<{ c: Cena }> = ({ c }) => {
  const f = useF();
  if (f < c.ini - 12 || f > c.fim + 22) return null;
  const nao = c.w('ate') - 4;
  const treme = LIVROS.reduce((s, _, i) => { const t = f - (c.ini - 6 + i * 6 + 9); return s + (t >= 0 && t < 9 ? Math.sin(t * 2.3) * (1 - t / 9) * 0.07 : 0); }, 0);
  let k = 0;
  return (
    <group position={[-0.95, treme, 0]}>
      {LIVROS.map(([t, cor, cai], i) => {
        const em = c.ini - 10 + i * 6; if (f < em) return null;
        const y = -6 + i * 1.2; const q = Math.min(1, ((f - em) / 9) ** 2); const pulo = f > em + 9 ? Math.abs(Math.sin((f - em - 9) / 3.2)) * 0.28 * Math.exp(-(f - em - 9) / 5) : 0;
        const xis = cai ? 0 : mola(f, nao + k++ * 5, 9, 200);
        const s = vai(f, c.fim - 2 + (6 - i) * 1.5, c.fim + 13 + (6 - i) * 1.5, acelera);
        return <group key={t} position={[(sorte(i + 3) - 0.5) * 0.9 - s * 15, mix(y + 15, y, q) + pulo, -1.4]} rotation={[(1 - q) * 0.4 + pulo * 0.2, (sorte(i) - 0.5) * 0.42 + (1 - q) * 0.8 - s, (1 - q) * 0.3 + pulo * 0.12 + s * 0.6]}><Livro t={t} cor={cor} />{xis ? <Xis pos={[-3.2, 0, 2.75]} rot={[0, 0, (1 - xis) * 2]} escala={Math.max(0.001, xis * 0.46)}><Laca cor="#E5322D" /></Xis> : null}</group>;
      })}
      <Raposa pose="surpresa" alt={4.9} pos={[mix(9, 4.35, mola(f, c.w('misturado') - 12, 14, 110)) + vai(f, c.fim - 5, c.fim + 6, acelera) * 8, -4.3, 2.6]} rot={[0, 0, Math.sin(f / 5) * 0.015]} />
    </group>
  );
};

/* V2: calendário ------------------------------------------------------------------------------------- */
const FolhaDia: React.FC<{ n: number; t: number; z: number }> = ({ n, t, z }) => {
  const x = useTex(660, 560, (c, w, h) => { c.fillStyle = '#FFFDF8'; c.fillRect(0, 0, w, h); letra(c, String(n), w / 2, h / 2 + 14, 430, n === 21 ? C.laranja : C.marinho); }, `d${n}`, 2);
  if (t >= 1) return null;
  return <group position={[0, 2.55, z]} rotation={[-t * Math.PI * 0.9, 0, 0]}><mesh position={[0, -2.8, 0]} castShadow receiveShadow><planeGeometry args={[6.6, 5.6]} /><meshStandardMaterial map={x} roughness={0.75} side={THREE.DoubleSide} transparent opacity={t > 0.8 ? (1 - t) * 5 : 1} /></mesh></group>;
};
export const Calendario: React.FC<{ c: Cena }> = ({ c }) => {
  const f = useF();
  const topo = useTex(700, 150, (c2, w, h) => letra(c2, 'FEVEREIRO 2027', w / 2, h / 2 + 6, 70, C.branco), 'topo', 2);
  if (f < c.ini - 10 || f > c.fim + 14) return null;
  const m = mola(f, c.ini - 8, 14, 95); const chega = c.w('vinte') + 4;
  const s = vai(f, c.fim - 5, c.fim + 6, acelera); const p = mola(f, chega, 8, 170);
  return (
    <group position={[s * 13, mix(-14, -0.95, m), 0.6]} rotation={[mix(0.9, 0.02, m), mix(-1.3, -0.2, m) + Math.sin(f / 28) * 0.07 + s, 0]} scale={1.05 + 0.05 * (f > chega ? p : 0)}>
      <Chapa w={7.1} h={7.7} r={0.5} esp={0.8} chanfro={0.14} pos={[0, 0.05, -0.42]}><Laca cor={C.marinho} /></Chapa>
      <Chapa w={7.1} h={1.75} r={0.45} esp={0.9} chanfro={0.14} pos={[0, 3.35, -0.2]}><Laca cor={C.laranja} /></Chapa>
      <Impresso w={7} h={1.5} tex={topo} pos={[0, 3.28, 0.27]} />
      {[21, 20, 19, 18, 17].map((n, i) => <FolhaDia key={n} n={n} z={0.02 + i * 0.02} t={n === 21 ? 0 : vai(f, c.ini - 4 + (n - 17) * 6, c.ini + 9 + (n - 17) * 6, (t) => t * t)} />)}
      {[-2.4, -0.8, 0.8, 2.4].map((x) => <mesh key={x} position={[x, 4.15, -0.2]} rotation={[0, Math.PI / 2, 0]} castShadow><torusGeometry args={[0.45, 0.1, 14, 40]} /><Metal cor="#EDF1F7" /></mesh>)}
      {f > chega ? <Check pos={[2.75, -2.75, 0.9]} rot={[0, (1 - p) * 4, 0.06]} escala={1.0 * p} esp={0.6}><Laca cor={C.verde} /></Check> : null}
    </group>
  );
};

/* V3: a pergunta ---------------------------------------------------------------------------------------- */
const Tecla: React.FC<{ t: string; cor: string; aperta: number; tinta: string }> = ({ t, cor, aperta, tinta }) => <><Chapa w={9} h={2.5} r={0.6} esp={0.5} chanfro={0.12} pos={[0, -0.12, -0.55]}><Laca cor={C.marinho} /></Chapa><group position={[0, 0, 0.12 - aperta * 0.42]}><Chapa w={8.7} h={2.25} r={0.52} esp={0.95} chanfro={0.18}><Laca cor={cor} /></Chapa><Texto3D t={t} largura={7.3} cor={tinta} esp={0.16} pos={[0, 0, 0.53]} /></group></>;
export const Pergunta: React.FC<{ p: Cena; r: Cena; vira: number }> = ({ p, r, vira }) => {
  const f = useF();
  if (f > vira + 16) return null;
  const [e1, e2] = [mola(f, p.w('falta') - 14, 12, 130), mola(f, p.ini + 10, 12, 130)];
  const ap = r.w('faltam') + 1; const a = Math.sin(vai(f, ap - 5, ap + 5, (t) => t) * Math.PI); const certo = f >= ap;
  const cai = vai(f, ap + 2, ap + 22, (t) => t * t); const sobe = mola(f, r.w('sao') - 6, 15, 100);
  const j = vai(f, vira - 2, vira + 13);
  const pulsa = (em: number) => Math.sin(vai(f, em - 3, em + 9, (t) => t) * Math.PI) * 0.06;
  return (
    <group position={[0, mix(0, -1, j), -j * 4]} scale={1 - j * 0.97}>
      {cai < 1 ? <group position={[cai * -2, mix(-13, 1.05, e1) - cai * 15, cai * 3]} rotation={[mix(-1, 0.03, e1), Math.sin(f / 23) * 0.05, cai * 1.1]} scale={1 + pulsa(p.w('falta'))}><Tecla t="Falta dois dias" cor={certo ? '#9AA5B8' : C.branco} tinta={C.marinho} aperta={0} /></group> : null}
      {f > p.ini + 9 ? <group position={[0, mix(-14, mix(-2.25, 1.35, sobe), e2), mix(4, 0, e2)]} rotation={[mix(-1, 0.03, e2), Math.sin(f / 26) * 0.05, 0]} scale={1 + pulsa(p.w('faltam'))}><Tecla t="Faltam dois dias" cor={certo ? C.verde : C.branco} tinta={certo ? C.branco : C.marinho} aperta={a} />{certo ? <Check pos={[3.9, 1.45, 1.1]} rot={[0, (1 - mola(f, ap + 1, 10, 140)) * 5, 0]} escala={0.8 * mola(f, ap + 1, 9, 180)} esp={0.6}><Laca cor={C.amarelo} /></Check> : null}</group> : null}
      <Regra em={r.w('dois')} y={-1.75} a="dois dias" b="sujeito no plural" cor={C.azul} />
      <Regra em={r.w('verbo') - 10} y={-4.15} a="faltam" b="verbo no plural" cor={C.amarelo} dir />
    </group>
  );
};
const Regra: React.FC<{ em: number; y: number; a: string; b: string; cor: string; dir?: boolean }> = ({ em, y, a, b, cor, dir }) => {
  const f = useF();
  const t = useTex(860, 200, (c, _w, h) => { ret(c, 26, 26, 330, h - 52, 36, cor); letra(c, a, 191, h / 2 + 2, 66, C.marinho, { max: 290 }); letra(c, b, 392, h / 2 + 2, 52, C.marinho, { alinha: 'left', max: 440 }); }, a + b, 2);
  if (f < em) return null; const m = mola(f, em, 13, 130);
  return <group position={[(dir ? 1 : -1) * mix(12, 0, m), y, 0.8]} rotation={[0, (1 - m) * (dir ? -1.2 : 1.2) + Math.sin(f / 25) * 0.03, 0]}><Chapa w={8.7} h={2.05} r={0.5} esp={0.4} chanfro={0.1}><Laca cor={C.branco} /></Chapa><Impresso w={8.6} h={2} tex={t} pos={[0, 0, 0.21]} /></group>;
};

/** V3: a apostila fechada encosta atrás do celular. */
export const ApostilaAtras: React.FC<{ em: number; sai: number }> = ({ em, sai }) => {
  const f = useF(); if (f < em || f > sai + 14) return null;
  const m = mola(f, em, 14, 90); const s = vai(f, sai, sai + 13, acelera);
  return <Apostila pos={[mix(-12, -1.95, m) - s * 12, -0.75, -1.2]} rot={[0.03, mix(2.4, 0.34, m) + Math.sin(f / 30) * 0.05, 0.07]} escala={1.02} />;
};

/* V3: errou, fica marcado ---------------------------------------------------------------------------------- */
const Bolinha: React.FC<{ n: number; cor: string; tinta: string }> = ({ n, cor, tinta }) => <><mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow><cylinderGeometry args={[1, 1.06, 0.5, 72]} /><Laca cor={cor} /></mesh><Texto3D t={String(n)} corpo={1.25} cor={tinta} esp={0.14} pos={[0, 0, 0.33]} /></>;
export const Revisa: React.FC<{ c: Cena }> = ({ c }) => {
  const f = useF(); if (f < c.ini - 10 || f > c.fim + 14) return null;
  const m = mola(f, c.ini - 8, 14, 100); const s = vai(f, c.fim - 5, c.fim + 6, acelera);
  return (
    <group position={[-s * 13, mix(13, 0.35, m), 0]} rotation={[mix(1, 0.02, m), Math.sin(f / 30) * 0.06 - s * 0.8, 0]}>
      <Chapa w={9.5} h={5.6} r={0.7} esp={0.5} chanfro={0.12} pos={[0, 0, -0.6]}><Laca cor={C.branco} /></Chapa>
      {Array.from({ length: 8 }, (_, i) => {
        const errada = i === 2 || i === 5; const k = i === 2 ? 0 : 1; const viraEm = c.w('revisar') - 2 + k * 6; const v = vai(f, viraEm, viraEm + 14);
        const e = mola(f, c.ini - 4 + i * 2, 11, 170); const alerta = errada ? Math.sin(vai(f, c.w('marcado') - 5 + k * 4, c.w('marcado') + 13 + k * 4, (t) => t) * Math.PI) : 0;
        const cor = errada ? (v > 0.5 ? C.verde : f >= c.w('errou') - 3 ? C.vermelho : '#D5DDE9') : C.verde;
        return <group key={i} position={[(i % 4) * 2.2 - 3.3, i < 4 ? 1.2 : -1.2, alerta * 2.2 + Math.sin(v * Math.PI) * 1.6]} rotation={[0, v * Math.PI * 2, 0]} scale={Math.max(0.001, e) * (1 + alerta * 0.18)}><Bolinha n={i + 1} cor={cor} tinta={C.branco} /></group>;
      })}
      <Raposa pose="pensando" alt={4.3} pos={[mix(-8, -2.9, mola(f, c.ini, 14, 100)), -4.35, 1.6]} />
      {f > c.w('voltar') - 12 ? <Pastilha t="Revisou, acertou" w={5.9} h={1.2} tam={54} pos={[mix(9, 1.5, mola(f, c.w("voltar") - 11, 13, 140)), -4.35, 1.8]} rot={[0, -0.1, 0.02]} /> : null}
    </group>
  );
};

/* Oferta ----------------------------------------------------------------------------------------------------- */
const Cartao: React.FC<{ n: number; cor: string }> = ({ n, cor }) => {
  const claro = cor !== C.marinho;
  const t = useTex(540, 340, (c, w, h) => { const tinta = claro ? C.marinho : C.branco; const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, 'rgba(255,255,255,.28)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.roundRect(0, 0, w, h, 34); c.fill(); letra(c, `${n}ª parcela`, 34, 52, 35, tinta, { alinha: 'left' }); letra(c, 'sem juros', 34, h - 48, 34, tinta, { alinha: 'left', fonte: 'Figtree' }); letra(c, '••••  ••••  ••••', 40, h - 104, 34, tinta, { alinha: 'left', fonte: 'Figtree' }); }, `${n}${cor}`, 2);
  return <><Chapa w={5.4} h={3.4} r={0.34} esp={0.12} chanfro={0.04}><Laca cor={cor} rugoso={0.24} /></Chapa><Impresso w={5.4} h={3.4} tex={t} pos={[0, 0, 0.066]} rugoso={0.3} /><Chapa w={0.8} h={0.62} r={0.12} esp={0.06} chanfro={0.02} pos={[-1.9, 0.42, 0.08]}><Metal cor="#F2C24B" /></Chapa></>;
};
export const Oferta: React.FC<{ c: Cena; numero: string }> = ({ c, numero }) => {
  const f = useF(); if (f < c.ini - 12 || f > c.fim + 14) return null;
  const e = (i: number) => mola(f, c.ini - 6 + i * 3, 12, 140);
  const cart = c.w('ou') - 2; const sobe = mola(f, cart, 17, 95); const pix = mola(f, c.w('vista') - 8, 11, 130);
  const s = vai(f, c.fim - 5, c.fim + 6, acelera);
  return (
    <group position={[0, s * 16, 0]}>
      <group position={[mix(0, -0.95, pix), mix(0.1, 1.7, sobe), 0]} rotation={[0.02, mix(-0.5, 0.12, vai(f, c.ini - 10, c.ini + 60, freia)) + Math.sin(f / 31) * 0.05, 0]} scale={mix(1, 0.7, sobe)}>
        <Texto3D t="R$" largura={1.7} cor={C.creme} esp={0.24} pos={[-2.75, 3.0, 0]} escala={Math.max(0.001, e(1))} />
        <Texto3D t="97" largura={7.3} cor={numero} esp={0.22} pos={[0, 0, 0]} cada={(i) => ({ pos: [0, (1 - e(i)) * -9, (1 - e(i)) * 4], rot: [(1 - e(i)) * 1.6, 0, 0] })} />
      </group>
      <group position={[mix(3.7, 3.3, sobe), mix(3.2, 1.75, sobe), 1]} rotation={[0, (1 - pix) * 6 + Math.sin(f / 24) * 0.22, Math.PI / 4]} scale={Math.max(0.001, pix * mix(1.05, 0.86, sobe))}><Chapa w={2.1} h={2.1} r={0.5} esp={0.6} chanfro={0.16}><Laca cor={C.azul} /></Chapa><group rotation={[0, 0, -Math.PI / 4]}><Raio pos={[0, 0, 0.4]} escala={0.82}><Laca cor={C.amarelo} /></Raio></group></group>
      {f > c.w('vista') - 9 ? <Pastilha t="à vista no Pix" w={6.4} h={1.2} tam={62} pos={[mix(-10, 0, mola(f, c.w('vista') - 8, 14, 130)), mix(-3.6, -0.55, sobe), 1.2]} /> : null}
      {f > cart ? [0, 1, 2].map((i) => { const m = mola(f, cart + 1 + i * 4, 13, 120); return <group key={i} position={[mix(9, (i - 1) * 2.15, m), mix(-9, -3.05 - Math.abs(i - 1) * 0.22, m), -0.4 + i * 0.5]} rotation={[-0.1, mix(-2, 0.14, m) + Math.sin(f / 27 + i) * 0.04, mix(1, (1 - i) * 0.16, m)]} scale={0.88}><Cartao n={i + 1} cor={[C.marinho === numero ? C.laranja : C.azul, C.branco, C.laranja][i]} /></group>; }) : null}
      {f > c.w('tres') - 7 ? <Pastilha t="até 3x sem juros no cartão" w={9.2} h={1.25} tam={58} cor={C.amarelo} pos={[mix(11, 0, mola(f, c.w('tres') - 6, 14, 130)), -5.55, 2.2]} /> : null}
    </group>
  );
};

/* Fecho ------------------------------------------------------------------------------------------------------- */
export const Fecho: React.FC<{ c: Cena; pose: string; botao: string; tinta: string }> = ({ c, pose, botao, tinta }) => {
  const f = useF(); const logo = useImg('img/logo_texto_escuro.png');
  const t = useTex(820, 190, (x, w, h) => letra(x, 'Começar hoje', w / 2, h / 2 + 4, 88, tinta), `b${tinta}`, 2);
  if (f < c.ini - 12) return null;
  const l = mola(f, c.ini - 9, 12, 110); const r = mola(f, c.ini - 3, 12, 100); const b = mola(f, c.ini + 12, 12, 130);
  const ap = Math.sin(vai(f, c.w('botao') - 3, c.w('botao') + 7, (k) => k) * Math.PI) + Math.sin(vai(f, c.w('hoje') + 2, c.w('hoje') + 12, (k) => k) * Math.PI) * 0.7;
  return (
    <>
      <group position={[0, mix(12, 5.6, l), 0.5]} rotation={[mix(-1.2, 0, l), Math.sin(f / 29) * 0.07, 0]}><Chapa w={8.6} h={2.5} r={0.6} esp={0.6} chanfro={0.14}><Laca cor={C.branco} /></Chapa><Impresso w={7.4} h={1.68} tex={logo} pos={[0, 0, 0.31]} /></group>
      <Raposa pose={pose} alt={6.7} pos={[0, mix(-14, -1.75, r) + Math.abs(Math.sin(f / 13)) * 0.08, -0.6]} rot={[0, Math.sin(f / 22) * 0.12, Math.sin(f / 17) * 0.02]} />
      <group position={[0, mix(-12, -5.35, b), 2]} rotation={[mix(1, -0.03, b), Math.sin(f / 33) * 0.05, 0]}>
        <Chapa w={8.4} h={1.95} r={0.7} esp={0.5} chanfro={0.12} pos={[0, -0.16, -0.5]}><Laca cor={C.laranjaEsc === botao ? C.marinho : botao === C.amarelo ? '#C99B00' : C.marinho} /></Chapa>
        <group position={[0, 0, 0.1 - ap * 0.4]}><Chapa w={8.2} h={1.85} r={0.68} esp={0.7} chanfro={0.16}><Laca cor={botao} /></Chapa><Impresso w={8.2} h={1.9} tex={t} pos={[0, 0, 0.36]} /></group>
      </group>
    </>
  );
};
export { kpx, Tela };
