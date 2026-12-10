// Kit "marca" dos anúncios v83–v85: mantém a identidade do Fuse Aprova (manchete com tarja, selo do concurso, cores do
// app, Capi) e sobe o acabamento: celular realista recortado (a tela real fica por baixo da moldura, cantos redondos de
// verdade), objetos 3D oficiais da marca (Fuse_Aprova_Assets_4K → public/img/marca3d) com física, grão e câmera.
import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Cabeca } from '../campanha/Cabeca';
import { fonte } from '../tema';
import celulares from './celulares.json';
import { homografia, ItemTela, SH, SW, Grao } from './kit';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const mola = (frame: number, fps: number, em: number, c: { damping?: number; stiffness?: number; mass?: number } = {}) =>
  spring({ frame: frame - em, fps, config: { damping: 15, stiffness: 120, mass: 0.9, ...c } });

/* Cores da marca --------------------------------------------------------------------------------- */
export const M = {
  petroleo: '#00545D',
  petroleoEsc: '#003A41',
  turquesa: '#008A92',
  laranja: '#D9480F',
  laranjaVivo: '#FF6A1F',
  marfim: '#FAF8F2',
  creme: '#FFF6EE',
  tinta: '#2D2F36',
  ouro: '#FFC233',
};
export type Ambiente = { fundo: [string, string, string]; luz: string; vinheta: string; claro?: boolean };
export const AMB = {
  petroleo: { fundo: ['#03343A', '#00545D', '#012329'], luz: 'rgba(255,138,76,0.30)', vinheta: 'rgba(0,10,12,0.5)' },
  noite: { fundo: ['#0B1F33', '#123E4E', '#061420'], luz: 'rgba(255,150,70,0.28)', vinheta: 'rgba(0,4,10,0.55)' },
  brasa: { fundo: ['#5A1A06', '#C2410C', '#3A0F02'], luz: 'rgba(255,214,120,0.32)', vinheta: 'rgba(30,6,0,0.5)' },
  turquesa: { fundo: ['#00444B', '#008A92', '#002E33'], luz: 'rgba(255,214,140,0.28)', vinheta: 'rgba(0,16,18,0.5)' },
  marfim: { fundo: ['#FFFDF8', '#FAF8F2', '#EFE8DA'], luz: 'rgba(255,106,31,0.16)', vinheta: 'rgba(120,90,50,0.16)', claro: true },
  // claros com cor da marca (v84): turquesa e laranja suaves, sem cair no branco
  agua: { fundo: ['#E3F6F4', '#B9E6E2', '#7FCFC9'], luz: 'rgba(255,255,255,0.55)', vinheta: 'rgba(0,84,93,0.22)', claro: true },
  pessego: { fundo: ['#FFF1E4', '#FFD9B8', '#FFB98A'], luz: 'rgba(255,255,255,0.55)', vinheta: 'rgba(168,56,11,0.18)', claro: true },
} satisfies Record<string, Ambiente>;

/** Fundo da marca: gradiente do app, luz que deriva, linhas de trilha bem sutis, vinheta e grão. */
export const FundoMarca: React.FC<{ a: Ambiente; children?: React.ReactNode; grao?: number }> = ({ a, children, grao }) => {
  const frame = useCurrentFrame();
  const lx = 540 + Math.sin(frame / 70) * 240;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${a.fundo[0]} 0%, ${a.fundo[1]} 55%, ${a.fundo[2]} 100%)`, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: lx - 760, top: 520, width: 1520, height: 1520, borderRadius: '50%', background: `radial-gradient(circle, ${a.luz} 0%, transparent 62%)` }} />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, opacity: a.claro ? 0.07 : 0.06 }}>
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={540} cy={2300} r={700 + i * 170 + ((frame * 0.6) % 170)} fill="none" stroke={a.claro ? M.petroleo : '#ffffff'} strokeWidth={2} />
        ))}
      </svg>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, transparent 52%, ${a.vinheta} 100%)` }} />
      {children}
      <Grao forca={grao ?? (a.claro ? 0.1 : 0.2)} />
    </AbsoluteFill>
  );
};

/* Manchete da marca que sai --------------------------------------------------------------------- */
/** Manchete com selo e tarja (identidade das campanhas); `sai` apaga com desfoque para a próxima entrar. */
export const Titulo: React.FC<{ texto: string; em: number; sai?: number; tamanho?: number; claro?: boolean; faixa?: string; corFaixa?: string; y?: number }> = ({ texto, em, sai, tamanho = 112, claro, faixa = M.laranjaVivo, corFaixa = '#fff', y = 0 }) => {
  const frame = useCurrentFrame();
  if (sai !== undefined && frame > sai + 12) return null;
  if (frame < em - 12) return null;
  const s = sai === undefined ? 0 : interpolate(frame, [sai, sai + 10], [0, 1], { ...CLAMP, easing: Easing.bezier(0.45, 0, 0.2, 1) });
  return (
    <AbsoluteFill style={{ opacity: 1 - s, filter: s > 0 ? `blur(${s * 14}px)` : undefined, transform: `translateY(${y - s * 50}px)` }}>
      <Cabeca texto={texto} em={em} tamanho={tamanho} corTexto={claro ? M.petroleo : '#FFFFFF'} faixa={faixa} corFaixa={corFaixa} />
    </AbsoluteFill>
  );
};

/* Celular realista ------------------------------------------------------------------------------- */
type InfoCel = { w: number; h: number; quad: number[][]; raio: number };
export type Modelo = 'cel-frente' | 'cel-esquerda' | 'cel-direita';

/** Celular recortado com as telas reais por baixo da moldura. `largura` em px do vídeo; (x, y) = centro. */
export const Celular: React.FC<{ modelo: Modelo; telas: ItemTela[]; x: number; y: number; largura: number; em?: number; de?: 'baixo' | 'direita' | 'esquerda' | 'zoom'; giro?: number; flutua?: boolean; acende?: number; sombra?: string }> = ({ modelo, telas, x, y, largura, em = 0, de = 'baixo', giro = 0, flutua = true, acende, sombra = 'rgba(0,0,0,0.45)' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = (celulares as Record<string, InfoCel>)[modelo];
  const k = largura / c.w;
  const altura = c.h * k;
  const m = mola(frame, fps, em, { damping: 16, stiffness: 95 });
  const dx = de === 'direita' ? (1 - m) * 900 : de === 'esquerda' ? -(1 - m) * 900 : 0;
  const dy = de === 'baixo' ? (1 - m) * 1300 : 0;
  const esc = de === 'zoom' ? 0.6 + 0.4 * m : 1;
  const rot = (1 - m) * (de === 'esquerda' ? -24 : 24) + giro + (flutua ? Math.sin(frame / 34) * 1.4 : 0);
  const boia = flutua ? Math.sin(frame / 26) * 10 : 0;
  return (
    <div style={{ position: 'absolute', left: x - largura / 2, top: y - altura / 2, width: largura, height: altura, transform: `translate(${dx}px, ${dy + boia}px) rotate(${rot}deg) scale(${esc})`, opacity: de === 'zoom' ? Math.min(1, m * 2) : 1 }}>
      <div style={{ position: 'absolute', left: largura * 0.08, right: largura * 0.08, bottom: -altura * 0.04, height: altura * 0.06, borderRadius: '50%', background: sombra, filter: 'blur(26px)', transform: `scale(${1 - boia / 200})` }} />
      <div style={{ position: 'absolute', left: 0, top: 0, width: c.w, height: c.h, transform: `scale(${k})`, transformOrigin: '0 0' }}>
        <TelaQuad quad={c.quad} raio={c.raio} telas={telas} acende={acende} />
        <Img src={staticFile(`img/celular/${modelo}.png`)} style={{ position: 'absolute', left: 0, top: 0, width: c.w, height: c.h, filter: `drop-shadow(0 40px 60px ${sombra})` }} />
      </div>
    </div>
  );
};

/** Telas projetadas no quad (sem máscara: a moldura por cima recorta). */
const TelaQuad: React.FC<{ quad: number[][]; raio: number; telas: ItemTela[]; acende?: number }> = ({ quad, raio, telas, acende }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cen = quad.reduce((s, p) => [s[0] + p[0] / 4, s[1] + p[1] / 4], [0, 0]);
  // 1 px por baixo da moldura em cada lado; os cantos seguem o raio medido do furo da tela (scripts: celulares.json)
  const q = quad.map(([x, y]) => [cen[0] + (x - cen[0]) * 1.006, cen[1] + (y - cen[1]) * 1.004]);
  const liga = acende === undefined ? 1 : interpolate(frame, [acende, acende + 10], [0, 1], CLAMP);
  const reflexo = ((frame % 240) / 240) * 1.6 - 0.3;
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: SW, height: SH, transformOrigin: '0 0', transform: homografia(SW, SH, q), background: '#05070a', overflow: 'hidden', borderRadius: raio }}>
      <div style={{ position: 'absolute', inset: 0, opacity: liga }}>
        {telas.map((t, i) => {
          if (frame < t.em - 2 && i > 0) return null;
          const prox = telas[i + 1];
          const ent = i === 0 ? 1 : mola(frame, fps, t.em, { damping: 22, stiffness: 120 });
          const saida = prox ? mola(frame, fps, prox.em, { damping: 22, stiffness: 120 }) : 0;
          if (saida > 0.999) return null;
          return (
            <div key={i} style={{ position: 'absolute', inset: 0, transform: `translateX(${(1 - ent) * SW - saida * SW * 0.28}px)`, filter: saida > 0 ? `brightness(${1 - saida * 0.5})` : undefined }}>
              {t.src ? <Img src={staticFile(t.src)} style={{ width: SW, height: SH, display: 'block' }} /> : t.conteudo}
              {t.toque ? <Dedo em={(prox?.em ?? t.em + 60) - 16} x={t.toque[0]} y={t.toque[1]} /> : null}
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(115deg, transparent ${reflexo * 100 - 16}%, rgba(255,255,255,0.13) ${reflexo * 100}%, transparent ${reflexo * 100 + 16}%)` }} />
    </div>
  );
};

const Dedo: React.FC<{ em: number; x: number; y: number }> = ({ em, x, y }) => {
  const t = useCurrentFrame() - em;
  if (t < 0 || t > 18) return null;
  const a = interpolate(t, [0, 4, 18], [0, 0.5, 0], CLAMP);
  const s = interpolate(t, [0, 18], [0.6, 1.8], CLAMP);
  return <div style={{ position: 'absolute', left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: 30, background: 'rgba(255,255,255,0.9)', opacity: a, transform: `scale(${s})` }} />;
};

/* Objetos 3D da marca ---------------------------------------------------------------------------- */
export type Nome3D =
  | 'icone_acerto' | 'icone_alvo' | 'icone_cadeado' | 'icone_calendario' | 'icone_conhecimentos_gerais' | 'icone_coroa_acesso' | 'icone_dica'
  | 'icone_erro' | 'icone_especificos_cargo' | 'icone_inicio' | 'icone_liga' | 'icone_livro_portugues' | 'icone_localizacao' | 'icone_matematica'
  | 'icone_medalha' | 'icone_pagamento_pix' | 'icone_perfil' | 'icone_play' | 'icone_progresso' | 'icone_relogio' | 'icone_revisao' | 'icone_simulados' | 'icone_xp'
  | 'elemento_faisca' | 'elemento_confetes'
  | 'mascote_boas_vindas' | 'mascote_celebrando' | 'mascote_constancia' | 'mascote_estudando' | 'mascote_explicando' | 'mascote_incentivando';

/** Objeto 3D oficial com entrada de mola (cai, sobe ou cresce), flutuação e sombra de contato. (x, y) = centro. */
export const Obj: React.FC<{ nome: Nome3D; x: number; y: number; tamanho: number; em: number; de?: 'cima' | 'baixo' | 'zoom' | 'gira'; sai?: number; flutua?: number; giro?: number; sombra?: boolean; brilho?: string; style?: React.CSSProperties }> = ({ nome, x, y, tamanho, em, de = 'zoom', sai, flutua = 1, giro = 0, sombra = true, brilho, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < em - 1) return null;
  const m = mola(frame, fps, em, de === 'cima' ? { damping: 9, stiffness: 140 } : { damping: 12, stiffness: 150 });
  const s = sai === undefined ? 0 : interpolate(frame, [sai, sai + 9], [0, 1], CLAMP);
  if (s >= 1) return null;
  const semente = nome + x;
  const fase = random(semente) * 6;
  const boia = Math.sin(frame / 24 + fase) * 12 * flutua;
  const dy = de === 'cima' ? -(1 - m) * 900 : de === 'baixo' ? (1 - m) * 700 : 0;
  const esc = (de === 'zoom' || de === 'gira' ? m : 1) * (1 - s * 0.6);
  const rot = giro + (de === 'gira' ? (1 - m) * -200 : (1 - m) * 18) + Math.sin(frame / 30 + fase) * 3 * flutua;
  return (
    <div style={{ position: 'absolute', left: x - tamanho / 2, top: y - tamanho / 2, width: tamanho, height: tamanho, opacity: 1 - s, ...style }}>
      {sombra ? <div style={{ position: 'absolute', left: tamanho * 0.2, right: tamanho * 0.2, bottom: -tamanho * 0.06, height: tamanho * 0.1, borderRadius: '50%', background: 'rgba(0,0,0,0.35)', filter: 'blur(14px)', transform: `scale(${(0.7 + 0.3 * m) * (1 - boia / 120)})`, opacity: m }} /> : null}
      {brilho ? <div style={{ position: 'absolute', inset: -tamanho * 0.2, borderRadius: '50%', background: `radial-gradient(circle, ${brilho} 0%, transparent 65%)`, opacity: m }} /> : null}
      <Img src={staticFile(`img/marca3d/${nome}.png`)} style={{ position: 'absolute', inset: 0, width: tamanho, height: tamanho, objectFit: 'contain', transform: `translateY(${dy + boia}px) rotate(${rot}deg) scale(${esc})`, filter: 'drop-shadow(0 18px 24px rgba(0,0,0,0.28))' }} />
    </div>
  );
};

/** Etiqueta de vidro com objeto 3D e texto (substitui as pílulas chapadas). */
export const Etiqueta: React.FC<{ icone: Nome3D; texto: string; em: number; x: number; y: number; largura?: number; claro?: boolean; de?: 'esquerda' | 'direita'; ativo?: boolean; letra?: number }> = ({ letra = 40, icone, texto, em, x, y, largura = 440, claro, de = 'direita', ativo = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(frame, fps, em, { damping: 16, stiffness: 140 });
  if (frame < em - 1) return null;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: largura, minHeight: 112, display: 'flex', alignItems: 'center', gap: 18, padding: '8px 26px 8px 14px', boxSizing: 'border-box', borderRadius: 30, background: claro ? 'rgba(255,255,255,0.86)' : 'rgba(255,255,255,0.13)', border: `2px solid ${claro ? 'rgba(0,84,93,0.12)' : 'rgba(255,255,255,0.3)'}`, backdropFilter: 'blur(22px)', boxShadow: '0 24px 50px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.5)', opacity: Math.min(1, m * 1.6) * (ativo ? 1 : 0.45), transform: `translateX(${(1 - m) * (de === 'direita' ? 160 : -160)}px) scale(${0.85 + 0.15 * m})` }}>
      <Img src={staticFile(`img/marca3d/${icone}.png`)} style={{ width: 92, height: 92, objectFit: 'contain', transform: `rotate(${(1 - m) * -30}deg) scale(${0.5 + 0.5 * m})`, filter: 'drop-shadow(0 8px 10px rgba(0,0,0,0.25))' }} />
      <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: letra, lineHeight: 1.05, color: claro ? M.petroleo : '#fff' }}>{texto}</div>
    </div>
  );
};

/** Botão do site (fecho), no estilo dos botões 3D do app. */
export const BotaoSite: React.FC<{ em: number; y: number; cor?: string; sombra?: string }> = ({ em, y, cor = M.laranjaVivo, sombra = '#A8380B' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(frame, fps, em, { damping: 12, stiffness: 160 });
  const brilho = interpolate(frame, [em + 12, em + 40], [-30, 130], CLAMP);
  return (
    <div style={{ position: 'absolute', top: y, width: '100%', display: 'flex', justifyContent: 'center', opacity: Math.min(1, m * 2), transform: `scale(${0.7 + 0.3 * m})` }}>
      <div style={{ position: 'relative', overflow: 'hidden', padding: '26px 70px 30px', borderRadius: 34, background: cor, boxShadow: `0 10px 0 ${sombra}, 0 30px 60px rgba(0,0,0,0.3)`, fontFamily: fonte.display, fontWeight: 800, fontSize: 64, color: '#fff', letterSpacing: '0.01em' }}>
        fuseaprova.com.br
        <div style={{ position: 'absolute', top: -20, bottom: -20, left: `${brilho}%`, width: 80, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)', transform: 'skewX(-20deg)' }} />
      </div>
    </div>
  );
};

/** Aviso legal (rodapé). */
export const AvisoMarca: React.FC<{ claro?: boolean }> = ({ claro }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, bottom: 46, textAlign: 'center', fontFamily: fonte.corpo, fontWeight: 700, fontSize: 21, color: claro ? 'rgba(0,69,76,0.6)' : 'rgba(255,255,255,0.7)' }}>Fuse Aprova não tem vínculo com a FAU-Unicentro nem com a Prefeitura de Palmital.</div>
);

/* Transição da marca: cortina diagonal laranja + petróleo ---------------------------------------- */
type SP = Record<string, never>;
const Cortina: React.FC<TransitionPresentationComponentProps<SP>> = ({ children, presentationDirection, presentationProgress: p }) => {
  const e = Easing.bezier(0.7, 0, 0.25, 1)(p);
  const ent = presentationDirection === 'entering';
  // duas faixas diagonais atravessam; a cena nova aparece depois que elas cobrem o quadro
  const faixa = (atraso: number, cor: string) => {
    const t = interpolate(e, [atraso, atraso + 0.75], [0, 1], CLAMP);
    return <div style={{ position: 'absolute', left: -600, top: -400, width: 2400, height: 1100, background: cor, transform: `rotate(-24deg) translateY(${interpolate(t, [0, 1], [-1200, 2600])}px)`, boxShadow: '0 0 80px rgba(0,0,0,0.35)' }} />;
  };
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: ent ? (e > 0.45 ? 1 : 0) : e > 0.45 ? 0 : 1, transform: ent ? `scale(${1.06 - 0.06 * e})` : `scale(${1 + 0.04 * e})` }}>{children}</AbsoluteFill>
      {ent ? (
        <>
          {faixa(0, M.laranjaVivo)}
          {faixa(0.12, M.petroleo)}
        </>
      ) : null}
    </AbsoluteFill>
  );
};
export const cortina = (): TransitionPresentation<SP> => ({ component: Cortina, props: {} });
