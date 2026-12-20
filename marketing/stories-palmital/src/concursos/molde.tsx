// Molde dos 5 vídeos padrão de cada concurso (docs/marketing/MANUAL-CAMPANHAS.md, etapa 1). Os dados vêm de
// dados/concursos-campanha.json e a narração de scripts/molde.py; tudo entra por props, então um bundle serve para todos.
// Identidade de Palmital (v83–v89): selo do concurso + manchete com tarja, cores AMB, Capi, celular com telas reais,
// objetos 3D da marca (public/img/marca3d) e os 3D dourados do Codex (public/img/festas), legenda grande para o mudo.
import React from 'react';
import { AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { TextoSelo } from '../campanha/Cabeca';
import type { PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { Linha, montarLinha, Narracao } from '../linhaDoTempo';
import { fonte, FPS } from '../tema';
import { criarVideo } from '../Video';
import { chave, chicote, glitch, luzQuente } from '../mundos/kit';
import { AMB, BotaoSite, Celular, cortina, Etiqueta, FundoMarca, M, Obj, Titulo } from '../mundos/marca';
import { Logo3D } from '../mundos/v86';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const mola = (f: number, fps: number, em: number, c: { damping?: number; stiffness?: number } = {}) =>
  spring({ frame: f - em, fps, config: { damping: 15, stiffness: 120, ...c } });
type Fala = PropsCena['falas'][number];

/* Dados ------------------------------------------------------------------------------------------ */
export type Destaque = { nome: string; salario: number | null; texto_salario: string | null; escolaridade: string; vagas: number };
export type Dados = {
  slug: string; tipo: string; orgao: string; alvo: string; selo: string; cidade: string; uf: string; banca: string;
  vagas: number; cargos: number; niveis: string[]; destaques: Destaque[]; inscricoes: { inicio: string | null; fim: string | null };
  fala_inscricoes: boolean; prova: string; r197_ate: string;
};
export type Legendas = Record<string, [string, number][]>; // arquivo da fala -> [texto na tela, segundos]
export type PropsMolde = { n: number; dados: Dados; narracao: Narracao; legendas: Legendas };

const DadosCtx = React.createContext<Dados>(null as unknown as Dados);
const useD = () => React.useContext(DadosCtx);
const dm = (iso: string | null) => (iso ? `${iso.slice(8, 10)}/${iso.slice(5, 7)}` : '');
const diaSeguinte = (iso: string) => {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};
const mil = (n: number) => n.toLocaleString('pt-BR');

/** Momento em que a palavra é dita; sem a palavra (ex.: singular), cai numa fração da fala. */
const q = (a: Fala, k: string | string[], frac = 0.5): number => {
  const ps = a.palavras ?? [];
  for (const alvo of (Array.isArray(k) ? k : [k]).map(chave)) {
    const achou = ps.find(([w]) => w === alvo);
    if (achou) return a.ini + Math.round(achou[1] * FPS);
  }
  return Math.round(a.ini + (a.fim - a.ini) * frac);
};

/** Tamanho da manchete para a linha mais longa caber em 1000 px (Baloo 800 ≈ 0,52 em por letra). */
const cabe = (texto: string, base: number) => Math.min(base, Math.floor(1880 / Math.max(...texto.split(' / ').map((l) => l.replace(/\*/g, '').length + 1))));

/** "Curso preparatório / pra você passar no concurso / da *Prefeitura de X.*" (regra de copy do dono). */
const fraseOferta = (d: Dados) => {
  const prep = d.alvo.slice(d.tipo.length + 1, d.tipo.length + 3);
  const o = d.orgao;
  if (o.length <= 24) return `Curso preparatório / pra você passar no ${d.tipo} / ${prep} *${o}.*`;
  const p = o.split(' ');
  const meio = Math.ceil(p.length / 2);
  return `Curso preparatório pra você / passar no ${d.tipo} ${prep} / *${p.slice(0, meio).join(' ')}* / *${p.slice(meio).join(' ')}.*`;
};

/* Peças ------------------------------------------------------------------------------------------ */
/** Objeto 3D dourado do Codex (public/img/festas) com mola, flutuação e brilho. */
const Peca: React.FC<{ src: string; x: number; y: number; tamanho: number; em: number; de?: 'cima' | 'baixo' | 'zoom'; giro?: number; brilho?: string }> = ({ src, x, y, tamanho, em, de = 'zoom', giro = 0, brilho }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em - 1) return null;
  const m = mola(f, fps, em, de === 'cima' ? { damping: 10, stiffness: 130 } : { damping: 13, stiffness: 140 });
  const fase = random(src + x) * 6;
  const boia = Math.sin(f / 26 + fase) * 12;
  const dy = de === 'cima' ? -(1 - m) * 900 : de === 'baixo' ? (1 - m) * 800 : 0;
  return (
    <div style={{ position: 'absolute', left: x - tamanho / 2, top: y - tamanho / 2, width: tamanho, height: tamanho }}>
      {brilho ? <div style={{ position: 'absolute', inset: -tamanho * 0.25, borderRadius: '50%', background: `radial-gradient(circle, ${brilho} 0%, transparent 62%)`, opacity: m }} /> : null}
      <Img src={staticFile(src)} style={{ position: 'absolute', inset: 0, width: tamanho, height: tamanho, objectFit: 'contain', transform: `translateY(${dy + boia}px) rotate(${giro + (1 - m) * 16 + Math.sin(f / 32 + fase) * 2.5}deg) scale(${de === 'zoom' ? m : 1})`, filter: 'drop-shadow(0 26px 30px rgba(0,0,0,0.32))' }} />
    </div>
  );
};

/** Pílula que nasce de um ponto. */
const Pilula: React.FC<{ em: number; texto: string; x: number; y: number; claro?: boolean; tamanho?: number; cor?: string }> = ({ em, texto, x, y, claro, tamanho = 40, cor }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em - 1) return null;
  const m = mola(f, fps, em, { damping: 13, stiffness: 160 });
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, 0) scale(${0.6 + 0.4 * m})`, opacity: Math.min(1, m * 2), padding: '14px 30px', borderRadius: 28, whiteSpace: 'nowrap', background: cor ?? (claro ? '#fff' : 'rgba(255,255,255,0.14)'), border: claro || cor ? 'none' : '1px solid rgba(255,255,255,0.35)', boxShadow: '0 14px 30px rgba(0,0,0,0.18)', fontFamily: fonte.display, fontWeight: 800, fontSize: tamanho, color: cor ? '#fff' : claro ? M.petroleo : '#fff' }}>
      {texto}
    </div>
  );
};

/** Mask reveal: o conteúdo sobe de trás de uma linha. */
const Revela: React.FC<{ em: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ em, children, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 14, stiffness: 120 });
  return (
    <div style={{ overflow: 'hidden', ...style }}>
      <div style={{ transform: `translateY(${(1 - m) * 110}%)`, filter: `blur(${(1 - m) * 8}px)` }}>{children}</div>
    </div>
  );
};

/** Aviso legal: curso independente, sem vínculo com o órgão nem com a banca (nunca parecer comunicado oficial). */
const Aviso: React.FC<{ claro?: boolean }> = ({ claro }) => {
  const d = useD();
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, bottom: 40, textAlign: 'center', fontFamily: fonte.corpo, fontWeight: 700, fontSize: 21, color: claro ? 'rgba(0,69,76,0.62)' : 'rgba(255,255,255,0.72)' }}>
      Curso preparatório independente. O Fuse Aprova não tem vínculo com a {d.orgao.startsWith('Instituto') ? 'o ' : ''}{d.orgao} nem com a banca {d.banca}.
    </div>
  );
};

/** Número que conta até o valor, num cartão de vidro (vagas, cargos). */
const Contador: React.FC<{ valor: number; rotulo: string; em: number; ate: number; x: number; y: number; largura?: number }> = ({ valor, rotulo, em, ate, x, y, largura = 440 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 14, stiffness: 120 });
  const v = Math.round(interpolate(f, [em + 4, Math.max(em + 10, ate)], [0, valor], { ...CLAMP, easing: (t) => 1 - (1 - t) ** 3 }));
  const fim = interpolate(f, [ate, ate + 8], [0, 1], CLAMP);
  if (f < em - 1) return null;
  return (
    <div style={{ position: 'absolute', left: x - largura / 2, top: y, width: largura, padding: '26px 0 30px', borderRadius: 40, background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.3)', backdropFilter: 'blur(20px)', boxShadow: '0 30px 60px rgba(0,0,0,0.3)', textAlign: 'center', opacity: Math.min(1, m * 2), transform: `translateY(${(1 - m) * 160}px) scale(${0.8 + 0.2 * m})` }}>
      <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 170, lineHeight: 1, color: '#FFF4E0', textShadow: `0 0 ${30 * fim}px rgba(255,190,90,0.9), 0 8px 0 ${M.laranja}` }}>{v}</div>
      <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 52, color: '#fff', marginTop: 6 }}>{rotulo}</div>
    </div>
  );
};

/** Preço grande com R$ e um selo de prazo. */
const Preco: React.FC<{ em: number; valor: string; x?: number; y: number; tamanho?: number; cor?: string; sombra?: string; riscado?: number }> = ({ em, valor, x = 540, y, tamanho = 240, cor = '#FFF4E0', sombra = M.laranja, riscado }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em - 1) return null;
  const m = mola(f, fps, em, { damping: 11, stiffness: 140 });
  const r = riscado === undefined ? 0 : interpolate(f, [riscado, riscado + 10], [0, 1], CLAMP);
  return (
    <div style={{ position: 'absolute', left: x - 500, top: y, width: 1000, textAlign: 'center', transform: `scale(${0.6 + 0.4 * m})`, opacity: Math.min(1, m * 2) }}>
      <span style={{ position: 'relative', display: 'inline-block', fontFamily: fonte.display, fontWeight: 800, fontSize: tamanho, lineHeight: 1, color: cor, textShadow: `0 ${tamanho / 28}px 0 ${sombra}, 0 0 40px rgba(255,190,90,0.45)` }}>
        <span style={{ fontSize: tamanho * 0.42, verticalAlign: 'top', marginRight: 8 }}>R$</span>
        {valor}
        <span style={{ position: 'absolute', left: -10, right: -10, top: '52%', height: tamanho * 0.07, borderRadius: 8, background: M.laranjaVivo, transform: `scaleX(${r}) rotate(-8deg)`, transformOrigin: '0 50%' }} />
      </span>
    </div>
  );
};

/** Cartão de cargo: nome, escolaridade, vagas e salário (dados do edital). */
const CartaoCargo: React.FC<{ c: Destaque; em: number; y: number }> = ({ c, em, y }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em - 2) return null;
  const m = mola(f, fps, em, { damping: 15, stiffness: 130 });
  const brilho = interpolate(f, [em + 6, em + 30], [-30, 130], CLAMP);
  const vagas = c.vagas > 0 ? `${c.vagas} ${c.vagas === 1 ? 'vaga' : 'vagas'}` : 'cadastro reserva';
  const sal = (c.texto_salario ?? '').replace(/\s*\+.*$/, '');
  return (
    <div style={{ position: 'absolute', left: 60, top: y, width: 960, height: 220, borderRadius: 40, overflow: 'hidden', background: '#fff', boxShadow: '0 30px 60px rgba(0,69,76,0.22)', display: 'flex', alignItems: 'center', opacity: Math.min(1, m * 2), transform: `translateX(${(1 - m) * 900}px) rotate(${(1 - m) * 6}deg)` }}>
      <div style={{ width: 18, alignSelf: 'stretch', background: `linear-gradient(180deg, ${M.laranjaVivo}, ${M.laranja})` }} />
      <div style={{ flex: 1, padding: '0 20px 0 34px' }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: c.nome.length > 30 ? 38 : 46, lineHeight: 1.05, color: M.petroleo, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{c.nome}</div>
        <div style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 28, color: 'rgba(0,69,76,0.65)', marginTop: 10 }}>{c.escolaridade} · {vagas}</div>
      </div>
      <div style={{ padding: '0 36px', textAlign: 'right', fontFamily: fonte.display, fontWeight: 800, color: M.laranja, whiteSpace: 'nowrap' }}>
        <div style={{ fontSize: 26, color: 'rgba(0,69,76,0.55)' }}>salário</div>
        <div style={{ fontSize: 58, lineHeight: 1 }}>{sal}</div>
      </div>
      <div style={{ position: 'absolute', top: -20, bottom: -20, left: `${brilho}%`, width: 90, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)', transform: 'skewX(-20deg)' }} />
    </div>
  );
};

/** Letreiro de lâmpadas com o preço e o prazo (v1). */
const Letreiro: React.FC<{ em: number; preco: number; ate: string }> = ({ em, preco, ate }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 16, stiffness: 100 });
  const W = 860;
  const Hh = 520;
  const lamp: { x: number; y: number }[] = [];
  for (let i = 0; i < 12; i++) lamp.push({ x: 40 + (i * (W - 80)) / 11, y: 32 }, { x: 40 + (i * (W - 80)) / 11, y: Hh - 32 });
  for (let i = 1; i < 6; i++) lamp.push({ x: W - 32, y: 32 + (i * (Hh - 64)) / 6 }, { x: 32, y: 32 + (i * (Hh - 64)) / 6 });
  const corre = Math.floor(Math.max(0, f - em) / 3);
  const b = interpolate(f, [preco, preco + 10], [0, 1], CLAMP);
  if (f < em - 1) return null; // antes de descer, nada pendurado em cima do selo
  return (
    <div style={{ position: 'absolute', left: 540 - W / 2, top: 760, width: W, height: Hh, transform: `translateY(${(1 - m) * -1000}px) rotate(${(1 - m) * 6 + Math.sin(f / 36) * 0.8}deg)`, transformOrigin: '50% -400px' }}>
      <div style={{ position: 'absolute', left: W * 0.2, top: -400, width: 6, height: 400, background: 'rgba(0,0,0,0.35)' }} />
      <div style={{ position: 'absolute', right: W * 0.2, top: -400, width: 6, height: 400, background: 'rgba(0,0,0,0.35)' }} />
      <div style={{ position: 'absolute', inset: 0, borderRadius: 40, background: `linear-gradient(160deg, ${M.petroleo}, ${M.petroleoEsc})`, boxShadow: '0 50px 90px rgba(0,0,0,0.5), inset 0 0 0 10px rgba(255,255,255,0.06)' }} />
      {lamp.map((p, i) => {
        const on = (i + corre) % 3 === 0 || f >= preco + 20;
        return <div key={i} style={{ position: 'absolute', left: p.x - 11, top: p.y - 11, width: 22, height: 22, borderRadius: 11, background: on ? '#FFE7A8' : '#6B5B3A', boxShadow: on ? '0 0 18px 6px rgba(255,200,90,0.8)' : 'none' }} />;
      })}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 230, lineHeight: 1, color: '#FFF4E0', opacity: b, textShadow: `0 0 ${40 * b}px rgba(255,190,90,0.9), 0 8px 0 ${M.laranja}`, transform: `scale(${0.85 + 0.15 * b})` }}>
        <span style={{ fontSize: 100, verticalAlign: 'top', marginRight: 8 }}>R$</span>197
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 62, color: M.ouro, opacity: interpolate(f, [preco + 8, preco + 16], [0, 1], CLAMP) }}>até {ate}</div>
    </div>
  );
};

/** Etiqueta pendurada que vira: R$ 197 na frente, R$ 297 no verso (v4). */
const EtiquetaVira: React.FC<{ em: number; vira: number; ate: string; apos: string }> = ({ em, vira, ate, apos }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 9, stiffness: 90 });
  const v = mola(f, fps, vira, { damping: 13, stiffness: 90 });
  const balanco = Math.sin((f - em) / 11) * 9 * Math.exp(-Math.max(0, f - em) / 90) + (1 - m) * 40;
  return (
    <div style={{ position: 'absolute', left: 540 - 230, top: 560, width: 460, height: 760, transformOrigin: '50% 0', transform: `rotate(${balanco}deg) translateY(${(1 - m) * -800}px)` }}>
      <div style={{ position: 'absolute', left: 228, top: 0, width: 4, height: 150, background: '#fff', opacity: 0.5 }} />
      <div style={{ position: 'absolute', left: 0, top: 140, width: 460, height: 560, perspective: 1400 }}>
        <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${v * 180}deg)` }}>
          {[0, 1].map((lado) => (
            <div key={lado} style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: lado ? 'rotateY(180deg)' : undefined, clipPath: 'polygon(50% 0, 100% 20%, 100% 100%, 0 100%, 0 20%)', borderRadius: 30, background: lado ? `linear-gradient(160deg, #FF8A4C, ${M.laranja})` : `linear-gradient(160deg, ${M.turquesa}, ${M.petroleo})`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
              <div style={{ position: 'absolute', left: 200, top: 50, width: 60, height: 60, borderRadius: 30, background: 'rgba(255,255,255,0.85)' }} />
              <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 30, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.85)', marginTop: 110 }}>{lado ? `A PARTIR DE ${apos}` : `ATÉ ${ate}`}</div>
              <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 190, lineHeight: 1, color: '#fff' }}>
                <span style={{ fontSize: 70, verticalAlign: 'top' }}>R$</span>
                {lado ? '297' : '197'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/** Carnê: o bloco de R$ 197 se abre em leque de 6 parcelas de R$ 32,83 (v4). */
const Carne: React.FC<{ em: number; abre: number }> = ({ em, abre }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 14, stiffness: 100 });
  const ab = mola(f, fps, abre, { damping: 14, stiffness: 90 });
  if (f < em - 1) return null;
  return (
    <div style={{ position: 'absolute', left: 540, top: 1060, transform: `translateY(${(1 - m) * 900}px)` }}>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} style={{ position: 'absolute', left: -190, top: -300, width: 380, height: 480, transformOrigin: '50% 160%', transform: `rotate(${(i - 2.5) * 7 * ab}deg) translateY(${-i * 4 * (1 - ab)}px)`, borderRadius: 30, background: '#fff', boxShadow: '0 20px 40px rgba(120,50,10,0.22)', border: '3px solid #FFE2CC', overflow: 'hidden' }}>
          <div style={{ height: 86, background: i % 2 ? M.laranjaVivo : M.laranja, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 24, letterSpacing: '0.08em', color: '#fff' }}>{ab > 0.3 ? `PARCELA ${i + 1}/6` : 'CURSO PREPARATÓRIO'}</div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 140, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, color: M.petroleo }}>
            <div style={{ fontSize: ab > 0.3 ? 40 : 60, opacity: 0.6 }}>R$</div>
            <div style={{ fontSize: ab > 0.3 ? 116 : 190, lineHeight: 1 }}>{ab > 0.3 ? '32,83' : '197'}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

/** Anel de 6 segmentos (as parcelas) com o preço no centro (v3). */
const AnelParcelas: React.FC<{ em: number; preco: number; seis: number; claro?: boolean }> = ({ em, preco, seis, claro }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 14, stiffness: 100 });
  const R = 330;
  const p = mola(f, fps, preco, { damping: 13, stiffness: 120 });
  const tinta = claro ? M.petroleo : '#fff';
  const arco = (i: number) => {
    const a0 = (i / 6) * Math.PI * 2 - Math.PI / 2 + 0.07;
    const a1 = ((i + 1) / 6) * Math.PI * 2 - Math.PI / 2 - 0.07;
    return `M ${R + Math.cos(a0) * (R - 30)} ${R + Math.sin(a0) * (R - 30)} A ${R - 30} ${R - 30} 0 0 1 ${R + Math.cos(a1) * (R - 30)} ${R + Math.sin(a1) * (R - 30)}`;
  };
  return (
    <div style={{ position: 'absolute', left: 540 - R, top: 1010 - R, width: R * 2, height: R * 2, transform: `scale(${0.6 + 0.4 * m}) rotate(${(1 - m) * -90}deg)`, opacity: Math.min(1, m * 2) }}>
      <svg width={R * 2} height={R * 2} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        {Array.from({ length: 6 }, (_, i) => {
          const k = interpolate(f, [seis + i * 4, seis + i * 4 + 6], [0, 1], CLAMP);
          return <path key={i} d={arco(i)} fill="none" stroke={k > 0.5 ? M.laranjaVivo : claro ? 'rgba(0,84,93,0.15)' : 'rgba(255,255,255,0.18)'} strokeWidth={44} strokeLinecap="round" />;
        })}
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: R - 150, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, color: tinta, opacity: p, transform: `scale(${0.7 + 0.3 * p})` }}>
        <div style={{ fontSize: 210, lineHeight: 1, textShadow: `0 10px 0 ${claro ? 'rgba(217,72,15,0.25)' : M.laranja}` }}>
          <span style={{ fontSize: 86, verticalAlign: 'top', marginRight: 6 }}>R$</span>197
        </div>
        <div style={{ fontSize: 44, marginTop: 18, opacity: interpolate(f, [seis + 24, seis + 32], [0, 1], CLAMP) }}>em até 6x</div>
      </div>
    </div>
  );
};


/* Telas reais sem Palmital/FAU ------------------------------------------------------------------- */
// As telas reais do app foram capturadas no concurso de Palmital (banca FAU). Nos outros concursos, os trechos que citam
// Palmital, a FAU, os cargos e o formato da prova são cobertos e reescritos com os dados do concurso (medidas em 390×844).
const T = { fontFamily: fonte.corpo, position: 'absolute' } as const;
const Cobre: React.FC<{ x: number; y: number; w: number; h: number; cor: string; children?: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, w, h, cor, children, style }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, background: cor, ...style }}>{children}</div>
);
const TelaConcurso: React.FC<{ src: string }> = ({ src }) => {
  const d = useD();
  const nome = src.replace(/^telas\//, '').replace(/\.png$/, '');
  const chip = (
    <div style={{ position: 'absolute', left: 18, top: 103, height: 28, padding: '0 10px', borderRadius: 14, background: '#fff', border: '1.5px solid #E5E7EB', display: 'flex', alignItems: 'center', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 12, color: M.petroleo, whiteSpace: 'nowrap' }}>
      {d.uf} · {d.banca}
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Img src={staticFile(src)} style={{ width: 390, height: 844, display: 'block' }} />
      {nome === 'real-inicio' ? (
        <>
          <Cobre x={14} y={100} w={104} h={34} cor="#faf8f2" />
          {chip}
        </>
      ) : null}
      {nome === 'real-edital' ? (
        <>
          <Cobre x={16} y={100} w={128} h={34} cor="#8ea2a1" />
          <Cobre x={28} y={350} w={334} h={262} cor="#faf8f2">
            <div style={{ ...T, left: 8, right: 8, top: 6, textAlign: 'center', fontSize: 13.5, lineHeight: 1.4, color: '#4A4F57', fontWeight: 600 }}>
              Escolha o cargo do edital. A trilha e os simulados passam a seguir o conteúdo dele, sem custo extra.
            </div>
            {d.destaques.slice(0, 3).map((c, i) => (
              <div key={c.nome} style={{ position: 'absolute', left: 7, width: 320, top: 92 + i * 58, height: 46, borderRadius: 10, background: '#fff', border: '1.5px solid #E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', boxSizing: 'border-box' }}>
                <span style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 13.5, color: '#2D2F36', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 230 }}>{c.nome}</span>
                <span style={{ fontFamily: fonte.corpo, fontWeight: 700, fontSize: 10.5, color: '#6B7079', whiteSpace: 'nowrap' }}>{c.vagas > 0 ? `${c.vagas} ${c.vagas === 1 ? 'vaga' : 'vagas'}` : 'cadastro reserva'}</span>
              </div>
            ))}
          </Cobre>
        </>
      ) : null}
      {nome === 'real-simulado' ? (
        <Cobre x={19} y={140} w={352} h={244} cor="#6d3fe0" style={{ borderRadius: 22 }}>
          <div style={{ ...T, left: 16, top: 18, fontWeight: 900, fontSize: 11.5, letterSpacing: 1, color: 'rgba(255,255,255,0.85)' }}>PROVA COMPLETA NO PADRÃO DA BANCA</div>
          <div style={{ ...T, left: 16, right: 16, top: 42, fontFamily: fonte.display, fontWeight: 800, fontSize: 24, lineHeight: 1.1, color: '#fff' }}>Simulado no formato da sua prova</div>
          <div style={{ ...T, left: 16, right: 16, top: 120, fontWeight: 700, fontSize: 13, lineHeight: 1.45, color: 'rgba(255,255,255,0.9)' }}>
            Mesmas matérias, número de questões e tempo do edital do {d.alvo}.
          </div>
          <div style={{ ...T, left: 16, top: 196, padding: '6px 12px', borderRadius: 10, background: 'rgba(255,255,255,0.16)', fontWeight: 900, fontSize: 12, color: '#fff' }}>Banca {d.banca}</div>
        </Cobre>
      ) : null}
      {nome === 'real-acerto' ? (
        <Cobre x={74} y={102} w={150} h={22} cor="#faf8f2">
          <div style={{ ...T, left: 2, top: 3, fontSize: 11, fontWeight: 600, color: '#6B7079', whiteSpace: 'nowrap' }}>Questão Fuse Aprova</div>
        </Cobre>
      ) : null}
      {nome === '05-Pergunta' ? (
        <Cobre x={18} y={64} w={240} h={24} cor="#ffffff">
          <div style={{ ...T, left: 0, top: 1, padding: '3px 10px', borderRadius: 8, background: '#f3eeff', fontSize: 11.5, fontWeight: 800, color: '#6D3FE0', whiteSpace: 'nowrap' }}>Banca {d.banca}</div>
        </Cobre>
      ) : null}
      {nome === '07-Erro' ? (
        <Cobre x={14} y={62} w={250} h={20} cor="#ffffff">
          <div style={{ ...T, left: 2, top: 2, fontSize: 11.5, fontWeight: 600, color: '#6B7079', whiteSpace: 'nowrap' }}>Banca {d.banca} · Português</div>
        </Cobre>
      ) : null}
    </div>
  );
};
/** Item de tela do celular com as correções do concurso. */
const tl = (src: string, em: number) => ({ em, conteudo: <TelaConcurso src={src} /> });

/* Cenas comuns ----------------------------------------------------------------------------------- */
const Fecho: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const f = useCurrentFrame();
  return (
    <FundoMarca a={AMB.petroleo}>
      <div style={{ position: 'absolute', left: 540 - 380, top: 0, width: 760, height: 1500, background: 'linear-gradient(180deg, rgba(255,226,180,0.0), rgba(255,226,180,0.22) 60%, rgba(255,226,180,0))', clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)', opacity: interpolate(f, [a.ini, a.ini + 12], [0, 1], CLAMP) }} />
      <Titulo texto="Garanta o seu / *acesso agora.*" em={a.ini - 4} tamanho={110} />
      <Logo3D src="img/app/icone.png" raio={0.225} x={540} y={980} tamanho={380} em={a.ini} />
      <BotaoSite em={q(a, 'fuzi', 0.3)} y={1290} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1470, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 46, color: 'rgba(255,255,255,0.95)' }}>R$ 197 até {dm(d.r197_ate)} · depois R$ 297</div>
      <Efeito nome="ding" em={a.ini + 6} volume={0.4} />
      <Aviso />
    </FundoMarca>
  );
};

/** Quadro final da marca, com a frase do preparatório do concurso. */
const Marca: React.FC<PropsCena> = () => {
  const d = useD();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, 4, { damping: 12, stiffness: 150 });
  const t = mola(f, fps, 12, { damping: 15, stiffness: 140 });
  return (
    <FundoMarca a={AMB.marfim}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 120 }}>
        <Img src={staticFile('img/logo-completa.webp')} style={{ width: 820, transform: `scale(${0.7 + 0.3 * m})`, opacity: Math.min(1, m * 2) }} />
        <div style={{ height: 40 }} />
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 44, lineHeight: 1.15, color: M.petroleo, textAlign: 'center', padding: '0 90px', opacity: t, transform: `translateY(${(1 - t) * 30}px)` }}>
          Curso preparatório pra você passar no {d.alvo}
        </div>
        <div style={{ height: 34 }} />
        <div style={{ padding: '16px 40px', borderRadius: 999, background: M.laranja, color: '#fff', fontFamily: fonte.display, fontWeight: 800, fontSize: 40, opacity: t }}>fuseaprova.com.br</div>
      </AbsoluteFill>
      <Efeito nome="ding" em={6} volume={0.3} />
    </FundoMarca>
  );
};

/* Vídeo 1 · Saiu o edital ------------------------------------------------------------------------ */
const Gancho1: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const fim = q(a, ['cargos', 'cargo', 'reserva'], 0.85);
  const titulo = d.fala_inscricoes ? 'Saiu o edital!' : `Prova dia / *${dm(d.prova)}.*`;
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto={titulo} em={a.ini} tamanho={d.fala_inscricoes ? 140 : 130} />
      {d.vagas > 0 ? (
        <>
          <Contador valor={d.vagas} rotulo={d.vagas === 1 ? 'vaga' : 'vagas'} em={a.ini + 8} ate={fim - 8} x={300} y={700} largura={420} />
          <Contador valor={d.cargos} rotulo={d.cargos === 1 ? 'cargo' : 'cargos'} em={a.ini + 14} ate={fim} x={780} y={700} largura={420} />
        </>
      ) : (
        <>
          <Contador valor={d.cargos} rotulo={d.cargos === 1 ? 'cargo' : 'cargos'} em={a.ini + 10} ate={fim} x={540} y={680} largura={520} />
          <Pilula em={fim} texto="cadastro reserva" x={540} y={1010} />
        </>
      )}
      <Peca src="img/festas/cracha_servidor.png" x={330} y={1200} tamanho={380} em={a.ini + 14} de="baixo" giro={-8} brilho="rgba(255,194,51,0.35)" />
      <Obj nome="mascote_celebrando" x={770} y={1190} tamanho={400} em={a.ini + 20} de="baixo" />
      <Obj nome="elemento_faisca" x={930} y={980} tamanho={110} em={fim + 8} />
      <Efeito nome="whoosh" em={a.ini} volume={0.35} />
      <Efeito nome="pop" em={a.ini + 8} volume={0.35} />
      <Efeito nome="ding" em={fim} volume={0.45} />
      <Aviso />
    </FundoMarca>
  );
};

const Datas1: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  if (!d.fala_inscricoes) {
    const cada = q(a, 'cada', 0.6);
    return (
      <FundoMarca a={AMB.marfim}>
        <Titulo texto="Cada dia / *de estudo conta.*" em={a.ini} tamanho={116} claro />
        <Peca src="img/festas/ampulheta_dourada.png" x={540} y={1000} tamanho={560} em={a.ini + 2} de="cima" brilho="rgba(255,170,90,0.35)" />
        <Pilula em={cada} texto={`Prova em ${dm(d.prova)}`} x={540} y={1290} cor={M.laranja} tamanho={50} />
        <Efeito nome="whoosh" em={a.ini + 2} volume={0.35} />
        <Efeito nome="pop" em={cada} volume={0.4} />
        <Aviso claro />
      </FundoMarca>
    );
  }
  const prova = q(a, 'prova', 0.5);
  const comecar = q(a, ['comecar', 'agora'], 0.85);
  return (
    <FundoMarca a={AMB.marfim}>
      <Titulo texto="Anote / *as datas.*" em={a.ini - 4} sai={comecar - 10} tamanho={130} claro />
      <Titulo texto="Comece / *agora.*" em={comecar} tamanho={130} claro />
      <Peca src="img/festas/agenda_2027.png" x={840} y={1130} tamanho={400} em={a.ini + 2} de="cima" giro={6} />
      <Etiqueta icone="icone_calendario" texto={`Inscrições até ${dm(d.inscricoes.fim)}`} em={a.ini + 6} x={50} y={820} largura={560} letra={40} claro de="esquerda" />
      <Etiqueta icone="icone_alvo" texto={`Prova em ${dm(d.prova)}`} em={prova} x={50} y={980} largura={560} letra={40} claro de="esquerda" />
      <Obj nome="mascote_incentivando" x={250} y={1310} tamanho={280} em={comecar} de="baixo" />
      <Efeito nome="pop" em={a.ini + 6} volume={0.35} />
      <Efeito nome="pop" em={prova} volume={0.35} />
      <Efeito nome="whoosh" em={comecar} volume={0.35} />
      <Aviso claro />
    </FundoMarca>
  );
};

const App1: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const t = { que: q(a, 'questoes', 0.45), sim: q(a, 'simulados', 0.6), con: q(a, 'conteudo', 0.75) };
  const itens = [
    { icone: 'icone_acerto' as const, texto: 'Questões da banca explicadas', em: t.que },
    { icone: 'icone_simulados' as const, texto: 'Simulados', em: t.sim },
    { icone: 'icone_especificos_cargo' as const, texto: 'Conteúdo do seu cargo', em: t.con },
  ];
  return (
    <FundoMarca a={AMB.turquesa}>
      <Titulo texto="Estude pelo / *celular.*" em={a.ini} tamanho={116} />
      <Celular modelo="cel-esquerda" x={760} y={1180} largura={460} em={a.ini - 6} de="direita" telas={[tl('telas/real-inicio.png', 0), tl('telas/real-acerto.png', t.que), tl('telas/real-simulado.png', t.sim), tl('telas/real-edital.png', t.con)]} />
      {itens.map((it, i) => (
        <Etiqueta key={it.texto} {...it} x={40} y={760 + i * 160} largura={480} letra={34} de="esquerda" />
      ))}
      {itens.map((it) => <Efeito key={it.texto} nome="pop" em={it.em} volume={0.3} />)}
      <Aviso />
    </FundoMarca>
  );
};

const Oferta1: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const cento = q(a, 'cento', 0.5);
  const depois = q(a, 'depois', 0.85);
  const frase = fraseOferta(d);
  return (
    <FundoMarca a={AMB.brasa}>
      <Titulo texto={frase} tamanho={cabe(frase, 74)} em={a.ini} faixa={M.petroleo} />
      <Letreiro em={Math.max(a.ini + 4, cento - 16)} preco={cento} ate={dm(d.r197_ate)} />
      <Revela em={depois} style={{ position: 'absolute', left: 0, right: 0, top: 1310, textAlign: 'center' }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 60, color: '#fff' }}>depois, R$ 297</div>
      </Revela>
      <Obj nome="mascote_explicando" x={540} y={1060} tamanho={520} em={a.ini + 4} sai={cento - 18} de="baixo" />
      <Obj nome="icone_coroa_acesso" x={900} y={760} tamanho={180} em={cento} de="cima" giro={14} />
      <Efeito nome="whoosh" em={Math.max(a.ini + 4, cento - 16)} volume={0.35} />
      <Efeito nome="ding" em={cento} volume={0.45} />
      <Efeito nome="pop" em={depois} volume={0.35} />
      <Aviso />
    </FundoMarca>
  );
};

/* Vídeo 2 · Descubra seu cargo ------------------------------------------------------------------- */
const Gancho2: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const paga = q(a, 'pagam', 0.7);
  return (
    <FundoMarca a={AMB.noite}>
      <Titulo texto="Quanto paga / *o seu cargo?*" em={a.ini} tamanho={124} />
      <Peca src="img/festas/pilha_dinheiro.png" x={540} y={1080} tamanho={560} em={a.ini + 4} de="baixo" brilho="rgba(255,194,51,0.35)" />
      {[0, 1, 2].map((i) => (
        <Peca key={i} src="img/festas/moeda_dourada.png" x={[210, 860, 760][i]} y={[880, 820, 1300][i]} tamanho={[170, 140, 120][i]} em={paga + i * 5} de="cima" giro={[-14, 18, 6][i]} />
      ))}
      <Efeito nome="whoosh" em={a.ini + 4} volume={0.35} />
      {[0, 1, 2].map((i) => <Efeito key={i} nome="pop" em={paga + i * 5} volume={0.3} />)}
      <Aviso />
    </FundoMarca>
  );
};

const Cargos2: React.FC<PropsCena> = ({ falas }) => {
  const d = useD();
  return (
    <FundoMarca a={AMB.agua}>
      <Titulo texto={`${d.destaques.length === 1 ? 'O cargo' : 'Alguns cargos'} / *e salários.*`} em={falas[0].ini - 4} tamanho={112} claro />
      {d.destaques.map((c, i) => (falas[i] ? <CartaoCargo key={c.nome} c={c} em={falas[i].ini} y={650 + i * 250} /> : null))}
      {falas.map((fa) => <Efeito key={fa.arquivo} nome="whoosh" em={fa.ini} volume={0.3} />)}
      <Aviso claro />
    </FundoMarca>
  );
};

const Total2: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const icones = { 'Ensino fundamental': 'icone_livro_portugues', 'Ensino médio': 'icone_conhecimentos_gerais', 'Ensino técnico': 'icone_especificos_cargo', 'Ensino superior': 'icone_medalha' } as const;
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo texto={`${d.cargos} ${d.cargos === 1 ? 'cargo' : 'cargos'} / *no edital.*`} em={a.ini} tamanho={124} claro />
      {d.niveis.map((n, i) => (
        <Etiqueta key={n} icone={(icones as Record<string, (typeof icones)[keyof typeof icones]>)[n] ?? 'icone_especificos_cargo'} texto={n} em={a.ini + 8 + i * 7} x={i % 2 ? 470 : 60} y={740 + i * 150} largura={540} letra={40} claro de={i % 2 ? 'direita' : 'esquerda'} />
      ))}
      <Peca src="img/festas/livros_estudo.png" x={d.niveis.length % 2 ? 800 : 280} y={740 + d.niveis.length * 150 + 60} tamanho={300} em={a.ini + 8 + d.niveis.length * 7} de="cima" />
      {d.niveis.map((n, i) => <Efeito key={n} nome="pop" em={a.ini + 8 + i * 7} volume={0.3} />)}
      <Aviso claro />
    </FundoMarca>
  );
};

const Oferta2: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const cento = q(a, 'cento', 0.8);
  const frase = fraseOferta(d);
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto={frase} tamanho={cabe(frase, 74)} em={a.ini} />
      <Celular modelo="cel-direita" x={330} y={1250} largura={440} em={a.ini - 4} de="esquerda" telas={[tl('telas/real-edital.png', 0), tl('telas/real-acerto.png', q(a, 'questoes', 0.5))]} />
      <Preco em={cento} valor="197" x={780} y={880} tamanho={170} />
      <Pilula em={cento + 8} texto={`até ${dm(d.r197_ate)}`} x={780} y={1080} cor={M.laranja} tamanho={46} />
      <Efeito nome="ding" em={cento} volume={0.45} />
      <Aviso />
    </FundoMarca>
  );
};

/* Vídeo 3 · Como funciona ------------------------------------------------------------------------ */
const Gancho3: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const frase = fraseOferta(d);
  const veja = q(a, 'veja', 0.75);
  return (
    <FundoMarca a={AMB.turquesa}>
      <Titulo texto={frase} tamanho={cabe(frase, 76)} em={a.ini} />
      <Celular modelo="cel-frente" x={540} y={1270} largura={430} em={a.ini + 4} de="zoom" telas={[tl('telas/real-inicio.png', 0)]} />
      <Obj nome="mascote_explicando" x={870} y={1220} tamanho={340} em={veja} de="baixo" />
      <Obj nome="icone_play" x={200} y={1000} tamanho={180} em={veja + 4} de="gira" />
      <Efeito nome="whoosh" em={a.ini + 4} volume={0.35} />
      <Efeito nome="pop" em={veja} volume={0.35} />
      <Aviso />
    </FundoMarca>
  );
};

const Trilha3: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const escolhe = q(a, 'escolhe', 0.2);
  const trilha = q(a, 'trilha', 0.6);
  return (
    <FundoMarca a={AMB.marfim}>
      <Titulo texto="O app monta / *a sua trilha.*" em={a.ini - 4} tamanho={112} claro />
      <Celular modelo="cel-direita" x={360} y={1220} largura={460} em={a.ini - 6} de="esquerda" telas={[tl('telas/edital-perfil.png', 0), tl('telas/real-trilha.png', trilha)]} />
      <Etiqueta icone="icone_perfil" texto="Escolha o seu cargo" em={escolhe} x={580} y={760} largura={460} letra={36} claro />
      <Etiqueta icone="icone_progresso" texto="Trilha do edital" em={trilha} x={580} y={910} largura={460} letra={36} claro />
      <Obj nome="mascote_estudando" x={830} y={1250} tamanho={360} em={trilha + 6} de="baixo" />
      <Efeito nome="pop" em={escolhe} volume={0.3} />
      <Efeito nome="pop" em={trilha} volume={0.3} />
      <Aviso claro />
    </FundoMarca>
  );
};

const Questoes3: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const errou = q(a, 'errou', 0.5);
  const explica = q(a, 'explicacao', 0.7);
  return (
    <FundoMarca a={AMB.agua}>
      <Titulo texto="Questões da banca, / *explicadas na hora.*" em={a.ini - 4} tamanho={92} claro />
      <Celular modelo="cel-frente" x={540} y={1250} largura={450} em={a.ini - 6} de="baixo" telas={[tl('telas/05-Pergunta.png', 0), tl('telas/07-Erro.png', errou)]} />
      <Obj nome="icone_erro" x={190} y={900} tamanho={190} em={errou} de="gira" />
      <Obj nome="icone_dica" x={890} y={1000} tamanho={220} em={explica} de="cima" brilho="rgba(255,194,51,0.5)" />
      <Efeito nome="pop" em={errou} volume={0.35} />
      <Efeito nome="ding" em={explica} volume={0.4} />
      <Aviso claro />
    </FundoMarca>
  );
};

const Simulado3: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const tempo = q(a, 'tempo', 0.7);
  return (
    <FundoMarca a={AMB.noite}>
      <Titulo texto="Simulado no / *formato da prova.*" em={a.ini - 4} tamanho={100} />
      <Celular modelo="cel-esquerda" x={690} y={1230} largura={460} em={a.ini - 6} de="direita" telas={[tl('telas/real-simulado.png', 0)]} />
      <Peca src="img/festas/relogio_dourado.png" x={260} y={1050} tamanho={360} em={tempo} de="cima" brilho="rgba(255,190,90,0.35)" />
      <Obj nome="icone_simulados" x={240} y={760} tamanho={170} em={a.ini + 8} de="gira" />
      <Efeito nome="whoosh" em={a.ini} volume={0.3} />
      <Efeito nome="ding" em={tempo} volume={0.4} />
      <Aviso />
    </FundoMarca>
  );
};

const Oferta3: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const cento = q(a, 'cento', 0.5);
  const seis = q(a, 'seis', 0.8);
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo texto="Tudo isso / *no Fuse Aprova.*" em={a.ini} tamanho={110} claro />
      <AnelParcelas em={cento - 14} preco={cento} seis={seis} claro />
      <Pilula em={seis + 26} texto={`até ${dm(d.r197_ate)}`} x={540} y={1380} cor={M.laranja} tamanho={46} />
      <Efeito nome="whoosh" em={cento - 14} volume={0.35} />
      <Efeito nome="ding" em={cento} volume={0.4} />
      <Efeito nome="pop" em={seis} volume={0.35} />
      <Aviso claro />
    </FundoMarca>
  );
};

/* Vídeo 4 · Oferta com prazo --------------------------------------------------------------------- */
const Gancho4: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const frase = fraseOferta(d);
  // o preço é a mensagem: entra logo (3 primeiros segundos), sem esperar a frase longa chegar no "cento"
  const cento = Math.min(q(a, 'cento', 0.6), a.ini + 20);
  return (
    <FundoMarca a={AMB.brasa}>
      <Titulo texto={frase} tamanho={cabe(frase, 76)} em={a.ini} faixa={M.petroleo} />
      <Preco em={cento} valor="197" y={780} tamanho={250} />
      <Pilula em={cento + 12} texto={`só até ${dm(d.r197_ate)}`} x={540} y={1060} cor={M.petroleo} tamanho={56} />
      <Peca src="img/festas/relogio_dourado.png" x={820} y={1260} tamanho={300} em={cento + 6} de="cima" giro={10} />
      <Obj nome="mascote_incentivando" x={260} y={1260} tamanho={320} em={cento + 10} de="baixo" />
      <Efeito nome="ding" em={cento} volume={0.45} />
      <Efeito nome="pop" em={cento + 6} volume={0.3} />
      <Aviso />
    </FundoMarca>
  );
};

const Depois4: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const vira = q(a, 'duzentos', 0.5);
  const sem = q(a, 'sem', 0.85);
  return (
    <FundoMarca a={AMB.noite}>
      <Titulo texto="Depois do prazo, / *o preço sobe.*" em={a.ini - 4} tamanho={100} />
      <EtiquetaVira em={a.ini} vira={vira} ate={dm(d.r197_ate)} apos={dm(diaSeguinte(d.r197_ate))} />
      <Revela em={sem} style={{ position: 'absolute', left: 0, right: 0, top: 1330, textAlign: 'center' }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 64, color: M.ouro }}>Sem prorrogação.</div>
      </Revela>
      <Efeito nome="whoosh" em={vira} volume={0.4} />
      <Efeito nome="pop" em={sem} volume={0.35} />
      <Aviso />
    </FundoMarca>
  );
};

const Inclui4: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const itens = [
    { k: 'trilha', t: 'Trilha do seu cargo', tela: 'telas/real-trilha.png' },
    { k: 'questoes', t: 'Questões da banca com explicação', tela: 'telas/real-acerto.png' },
    { k: 'simulados', t: 'Simulados no formato da prova', tela: 'telas/real-simulado.png' },
  ].map((it, i) => ({ ...it, em: q(a, it.k, 0.25 + i * 0.25) }));
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <FundoMarca a={AMB.marfim}>
      <Titulo texto="O que você / *leva no app.*" em={a.ini - 4} tamanho={112} claro />
      <Celular modelo="cel-direita" x={300} y={1260} largura={440} em={a.ini - 6} de="esquerda" telas={itens.map((it, i) => tl(it.tela, i ? it.em : 0))} />
      {itens.map((it, i) => {
        const m = mola(f, fps, it.em, { damping: 14, stiffness: 140 });
        return f < it.em - 1 ? null : (
          <div key={it.k} style={{ position: 'absolute', left: 540, top: 760 + i * 190, width: 500, display: 'flex', alignItems: 'center', gap: 14, opacity: Math.min(1, m * 2), transform: `translateX(${(1 - m) * 200}px)` }}>
            <Img src={staticFile('img/festas/check_dourado.png')} style={{ width: 110, height: 110, objectFit: 'contain', transform: `scale(${m}) rotate(${(1 - m) * -40}deg)` }} />
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 40, lineHeight: 1.05, color: M.petroleo }}>{it.t}</div>
          </div>
        );
      })}
      {itens.map((it) => <Efeito key={it.k} nome="pop" em={it.em} volume={0.3} />)}
      <Aviso claro />
    </FundoMarca>
  );
};

const Parcelas4: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const seis = q(a, 'seis', 0.15);
  const pix = q(a, 'pix', 0.85);
  return (
    <FundoMarca a={AMB.pessego}>
      <Titulo texto="6x de / *R$ 32,83.*" em={a.ini} tamanho={130} claro />
      <Carne em={a.ini + 2} abre={seis + 4} />
      <Etiqueta icone="icone_pagamento_pix" texto="ou à vista no Pix" em={pix} x={290} y={1290} largura={500} letra={40} claro />
      <Efeito nome="whoosh" em={seis + 4} volume={0.35} />
      <Efeito nome="pop" em={pix} volume={0.35} />
      <Aviso claro />
    </FundoMarca>
  );
};

/* Vídeo 5 · Última chance ------------------------------------------------------------------------ */
const Gancho5: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const acaba = q(a, 'acaba', 0.75);
  return (
    <FundoMarca a={AMB.brasa}>
      <Titulo texto="Últimos dias / *do R$ 197.*" em={a.ini} tamanho={124} faixa={M.petroleo} />
      <Peca src="img/festas/ampulheta_dourada.png" x={540} y={1000} tamanho={560} em={a.ini + 2} de="cima" brilho="rgba(255,214,120,0.45)" />
      <Pilula em={acaba} texto={`acaba em ${dm(d.r197_ate)}`} x={540} y={1290} cor={M.petroleo} tamanho={56} />
      <Efeito nome="whoosh" em={a.ini + 2} volume={0.35} />
      <Efeito nome="ding" em={acaba} volume={0.45} />
      <Aviso />
    </FundoMarca>
  );
};

const Prova5: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const agora = q(a, 'agora', 0.7);
  return (
    <FundoMarca a={AMB.petroleo}>
      <Titulo texto={`Prova dia / *${dm(d.prova)}.*`} em={a.ini - 4} tamanho={130} />
      <Peca src="img/festas/agenda_2027.png" x={350} y={1020} tamanho={480} em={a.ini + 2} de="cima" giro={-6} />
      <Obj nome="mascote_constancia" x={790} y={1120} tamanho={420} em={agora} de="baixo" brilho="rgba(255,170,90,0.4)" />
      <Efeito nome="whoosh" em={a.ini + 2} volume={0.3} />
      <Efeito nome="pop" em={agora} volume={0.35} />
      <Aviso />
    </FundoMarca>
  );
};

const Oferta5: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const frase = fraseOferta(d);
  const cento = Math.min(q(a, 'cento', 0.45), a.ini + 24); // não deixa a cena vazia durante a frase longa
  const partir = q(a, 'partir', 0.8);
  return (
    <FundoMarca a={AMB.turquesa}>
      <Titulo texto={frase} tamanho={cabe(frase, 74)} em={a.ini} />
      <Preco em={cento} valor="197" y={820} tamanho={240} />
      <Revela em={partir} style={{ position: 'absolute', left: 0, right: 0, top: 1110, textAlign: 'center' }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 56, color: '#fff' }}>a partir de {dm(diaSeguinte(d.r197_ate))}: <span style={{ color: M.ouro }}>R$ 297</span></div>
      </Revela>
      <Obj nome="icone_coroa_acesso" x={880} y={1280} tamanho={200} em={partir + 6} de="cima" giro={12} />
      <Efeito nome="ding" em={cento} volume={0.45} />
      <Efeito nome="pop" em={partir} volume={0.35} />
      <Aviso />
    </FundoMarca>
  );
};

/* Legenda grande (funciona no mudo) -------------------------------------------------------------- */
/** Palavras da fala em blocos de até ~24 letras; cada palavra acende quando é dita. Fora do fecho e da marca. */
/** `frases`: cada bloco é uma frase inteira (quebra em . ! ?), em até 2 linhas a partir de baixo; frase longa vira 2 ou mais partes. */
const parteFrase = (b: [string, number][]): [string, number][][] => {
  const tam = (x: [string, number][]) => x.reduce((n, [w]) => n + w.length + 1, 0);
  if (tam(b) <= 66 || b.length < 2) return [b];
  // corta na vírgula mais perto do meio; sem vírgula, na palavra do meio
  const dist = (i: number) => Math.abs(tam(b.slice(0, i)) - tam(b) / 2);
  const meios = b.map((_, i) => i).slice(1).sort((x, y) => dist(x) - dist(y));
  const i = meios.find((k) => /,$/.test(b[k - 1][0]) && dist(k) < tam(b) * 0.3) ?? meios[0];
  return [...parteFrase(b.slice(0, i)), ...parteFrase(b.slice(i))];
};
export const Legenda: React.FC<{ linha: Linha; legendas: Legendas; max?: number; tam?: number; y?: number; pula?: string[]; frases?: boolean }> = ({ linha, legendas, max = 24, tam = 58, y = 1440, pula = [], frases = false }) => {
  const f = useCurrentFrame();
  for (const c of linha.cenas) {
    if (c.nome === 'fecho' || c.nome === 'marca' || pula.includes(c.nome)) continue;
    for (const fa of c.falas) {
      const ini = c.inicio + fa.ini;
      const fim = c.inicio + fa.fim + 8;
      if (f < ini - 2 || f > fim) continue;
      const ps = legendas[fa.arquivo] ?? [];
      const blocos: [string, number][][] = [];
      let atual: [string, number][] = [];
      for (const p of ps) {
        const usado = atual.reduce((s, [w]) => s + w.length + 1, 0);
        if (frases ? atual.length && /[.!?]$/.test(atual[atual.length - 1][0]) : atual.length && usado + p[0].length > max) {
          blocos.push(atual);
          atual = [];
        }
        atual.push(p);
      }
      if (atual.length) blocos.push(atual);
      if (frases) blocos.splice(0, blocos.length, ...blocos.flatMap(parteFrase));
      const t = (f - ini) / FPS;
      let b = 0;
      while (b + 1 < blocos.length && blocos[b + 1][0][1] <= t) b++;
      const bloco = blocos[b];
      if (!bloco) return null;
      const ultima = bloco.reduce((u, [, s2], i) => (s2 <= t ? i : u), -1);
      const letras = bloco.reduce((n, [w]) => n + w.length + 1, 0);
      const tamF = frases ? (letras > 30 ? Math.round(tam * 0.8) : tam) : tam;
      return (
        <div style={{ position: 'absolute', left: 0, right: 0, ...(frases ? { bottom: 1920 - y } : { top: y }), display: 'flex', justifyContent: 'center' }}>
          <div style={{ padding: '12px 30px 16px', borderRadius: 26, background: 'rgba(8,24,28,0.72)', fontFamily: fonte.display, fontWeight: 800, fontSize: tamF, lineHeight: 1.1, color: '#fff', whiteSpace: frases ? 'normal' : 'nowrap', maxWidth: frases ? 960 : undefined, textAlign: 'center' }}>
            {bloco.map(([w, s], i) => (
              <span key={i} style={{ color: s <= t ? (i === ultima ? M.ouro : '#fff') : 'rgba(255,255,255,0.35)' }}>
                {i ? ' ' : ''}
                {w}
              </span>
            ))}
          </div>
        </div>
      );
    }
  }
  return null;
};

/* Montagem -------------------------------------------------------------------------------------- */
export const MOLDES: Record<number, { nome: string; ordem: string[]; cenas: Record<string, React.FC<PropsCena>>; transicoes: ReturnType<typeof cortina>[] }> = {
  1: { nome: 'saiu-o-edital', ordem: ['gancho', 'datas', 'app', 'oferta', 'fecho'], cenas: { gancho: Gancho1, datas: Datas1, app: App1, oferta: Oferta1, fecho: Fecho }, transicoes: [cortina(), luzQuente()] },
  2: { nome: 'descubra-seu-cargo', ordem: ['gancho', 'cargos', 'total', 'oferta', 'fecho'], cenas: { gancho: Gancho2, cargos: Cargos2, total: Total2, oferta: Oferta2, fecho: Fecho }, transicoes: [chicote()] },
  3: { nome: 'como-funciona', ordem: ['gancho', 'trilha', 'questoes', 'simulado', 'oferta', 'fecho'], cenas: { gancho: Gancho3, trilha: Trilha3, questoes: Questoes3, simulado: Simulado3, oferta: Oferta3, fecho: Fecho }, transicoes: [luzQuente(), chicote()] },
  4: { nome: 'oferta-com-prazo', ordem: ['gancho', 'depois', 'inclui', 'parcelas', 'fecho'], cenas: { gancho: Gancho4, depois: Depois4, inclui: Inclui4, parcelas: Parcelas4, fecho: Fecho }, transicoes: [glitch(), cortina()] },
  5: { nome: 'ultima-chance', ordem: ['gancho', 'prova', 'oferta', 'fecho'], cenas: { gancho: Gancho5, prova: Prova5, oferta: Oferta5, fecho: Fecho }, transicoes: [glitch(), luzQuente()] },
};

export const linhaMolde = (p: PropsMolde): Linha => montarLinha(p.narracao, MOLDES[p.n].ordem, {}, true, { gancho: 10, oferta: 24, parcelas: 20, fecho: 40 });

export const VideoMolde: React.FC<PropsMolde> = (p) => {
  const V = React.useMemo(() => {
    const linha = linhaMolde(p);
    const m = MOLDES[p.n];
    return criarVideo({ linha, componentes: { ...m.cenas, marca: Marca }, transicoes: m.transicoes, trilha: `audio/concursos/_trilha/${p.n}.wav`, sobreposicao: () => <Legenda linha={linha} legendas={p.legendas} /> });
  }, [p]);
  return (
    <DadosCtx.Provider value={p.dados}>
      <TextoSelo.Provider value={p.dados.selo}>
        <V />
      </TextoSelo.Provider>
    </DadosCtx.Provider>
  );
};

// Reaproveitado nos anúncios de 12 s e no vídeo da Mega (src/concursos/anuncio.tsx).
export { Aviso, Cobre, DadosCtx, cabe, dm, fraseOferta, q, TelaConcurso, tl, useD };
