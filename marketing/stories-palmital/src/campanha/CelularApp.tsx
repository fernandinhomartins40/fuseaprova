import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { TELAS_HTML, type TipoTela } from '../venda/telas';

// Celular com a tela do app em HTML de verdade (componentes de apps/web/src/ui), animada quadro a quadro.
// `telas` troca de tela no quadro `em` de cada uma; `fim` diz até quando a última fica no ar.

const CONGELA = '.tela-app *, .tela-app *::before, .tela-app *::after { animation: none !important; transition: none !important; }';

const NAV: [string, string][] = [['inicio', 'Início'], ['revisao', 'Revisar'], ['simulados', 'Simulados'], ['liga', 'Liga'], ['perfil', 'Perfil']];
const ABA: Partial<Record<TipoTela, string>> = { revisao: 'revisao', simulado: 'simulados' };
const CAPI: Partial<Record<TipoTela, string>> = { revisao: 'constancia', simulado: 'incentivando' };

/** Navegação inferior do app (mesmos ícones de NavInferior) e a Capi no espaço livre das telas curtas. */
const Base: React.FC<{ tela: TipoTela; escala: number }> = ({ tela, escala }) => (
  <div style={{ position: 'absolute', left: 0, bottom: 0, width: 390, transform: `scale(${escala})`, transformOrigin: '0 100%' }}>
    {CAPI[tela] ? <Img src={staticFile(`img/capi-${CAPI[tela]}.webp`)} style={{ display: 'block', height: 270, margin: '0 auto 18px' }} /> : null}
    <div style={{ height: 88, paddingBottom: 14, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', alignItems: 'center', background: 'var(--fa-marfim)', borderTop: '1.5px solid var(--fa-line)' }}>
      {NAV.map(([icone, rotulo]) => {
        const ativa = icone === (ABA[tela] ?? 'inicio');
        return (
          <div key={icone} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, fontFamily: 'var(--fa-font-body)', fontWeight: ativa ? 900 : 700, fontSize: 12.5, lineHeight: 1, color: ativa ? 'var(--fa-petroleo)' : 'var(--fa-ink-2)' }}>
            <div style={{ width: 44, height: 34, borderRadius: 12, display: 'grid', placeItems: 'center', background: ativa ? 'var(--fa-turquesa-soft)' : 'none', filter: ativa ? 'none' : 'grayscale(0.55) opacity(0.82)' }}>
              <Img src={staticFile(`img/nav-${icone}.webp`)} style={{ width: 30, height: 30 }} />
            </div>
            {rotulo}
          </div>
        );
      })}
    </div>
  </div>
);

export const CelularApp: React.FC<{
  telas: { tipo: TipoTela; em: number; linhas?: string[]; cor?: string; rodape?: string }[];
  fim: number;
  largura?: number;
  style?: React.CSSProperties;
  comNav?: boolean;
}> = ({ telas, fim, largura = 470, style, comNav }) => {
  const frame = useCurrentFrame();
  const borda = largura * 0.035;
  const dentro = largura - borda * 2;
  const altura = dentro * (2532 / 1170) + borda * 2;
  const escala = dentro / 390;
  let i = 0;
  while (i < telas.length - 1 && frame >= telas[i + 1].em) i++;
  const atual = telas[i];
  const ate = i < telas.length - 1 ? telas[i + 1].em : fim;
  const T = TELAS_HTML[atual.tipo];
  const botao = (lado: 'esq' | 'dir', topo: number, alto: number) => (
    <div style={{ position: 'absolute', [lado === 'esq' ? 'left' : 'right']: -largura * 0.012, top: topo, width: largura * 0.016, height: alto, borderRadius: 4, background: 'linear-gradient(90deg, #5b606b, #2a2d33)' }} />
  );
  return (
    <div
      style={{
        position: 'relative',
        width: largura,
        height: altura,
        borderRadius: largura * 0.13,
        padding: borda,
        background: 'linear-gradient(145deg, #5a5f69 0%, #1d1f24 38%, #0e0f12 62%, #3d414a 100%)',
        boxShadow: `0 0 0 2px rgba(255,255,255,0.18) inset, 0 0 0 ${largura * 0.008}px #08090b inset, 0 ${largura * 0.06}px ${largura * 0.12}px rgba(0,0,0,0.38), 0 ${largura * 0.02}px ${largura * 0.03}px rgba(0,0,0,0.3)`,
        ...style,
      }}
    >
      <style>{CONGELA}</style>
      {botao('esq', altura * 0.18, altura * 0.06)}
      {botao('esq', altura * 0.27, altura * 0.1)}
      {botao('dir', altura * 0.24, altura * 0.14)}
      <div style={{ width: '100%', height: '100%', borderRadius: largura * 0.1, overflow: 'hidden', position: 'relative', background: 'var(--fa-bg)', boxShadow: '0 0 0 3px #000' }}>
        <div
          className="tela-app"
          style={{
            width: 390,
            transform: `scale(${escala})`,
            transformOrigin: '0 0',
            padding: '56px 18px 18px',
            fontFamily: 'var(--fa-font-body)',
            fontWeight: 600,
            color: 'var(--fa-ink)',
            lineHeight: 1.4,
          }}
        >
          <T key={i} t={(comNav ? 14 : 0) + Math.max(0, frame - atual.em) * Math.max(1, 64 / Math.max(1, ate - atual.em))} d={Math.max(64, ate - atual.em)} linhas={atual.linhas} cor={atual.cor} rodape={atual.rodape} />
        </div>
        {comNav ? <Base tela={atual.tipo} escala={escala} /> : null}
        <div style={{ position: 'absolute', top: largura * 0.025, left: '50%', width: largura * 0.28, height: largura * 0.07, marginLeft: -largura * 0.14, borderRadius: 999, background: '#0b0b0d' }} />
        {/* reflexo do vidro: faixa diagonal suave que desliza devagar */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: `linear-gradient(115deg, transparent ${20 + Math.sin(frame / 60) * 6}%, rgba(255,255,255,0.16) ${32 + Math.sin(frame / 60) * 6}%, transparent ${44 + Math.sin(frame / 60) * 6}%)` }} />
      </div>
    </div>
  );
};

/**
 * Moldura de celular com a proporção real (19,5:9), aro de titânio, botões, ilha, barra de status e reflexo
 * do vidro. O conteúdo é desenhado em `base` px de largura e escala para caber na tela.
 */
export const MolduraCelular: React.FC<{ largura: number; base: number; fundo: string; claro?: boolean; hora?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ largura, base, fundo, claro = true, hora = '12:00', style, children }) => {
  const frame = useCurrentFrame();
  const borda = largura * 0.032;
  const dentro = largura - borda * 2;
  const alturaTela = dentro * (2532 / 1170);
  const escala = dentro / base;
  const tinta = claro ? '#fff' : '#111';
  const botao = (lado: 'esq' | 'dir', topo: number, alto: number) => (
    <div style={{ position: 'absolute', [lado === 'esq' ? 'left' : 'right']: -largura * 0.011, top: topo, width: largura * 0.014, height: alto, borderRadius: 4, background: 'linear-gradient(90deg, #6a6f7a, #2a2d33 60%, #4a4e57)' }} />
  );
  return (
    <div style={{ position: 'relative', width: largura, height: alturaTela + borda * 2, borderRadius: largura * 0.15, padding: borda, background: 'linear-gradient(145deg, #8a8f99 0%, #2a2c31 22%, #121317 50%, #2a2c31 78%, #6f747e 100%)', boxShadow: `0 0 0 1.5px rgba(255,255,255,0.22) inset, 0 0 0 ${largura * 0.009}px #050506 inset, 0 ${largura * 0.07}px ${largura * 0.14}px rgba(0,0,0,0.45), 0 ${largura * 0.02}px ${largura * 0.035}px rgba(0,0,0,0.35)`, ...style }}>
      {botao('esq', alturaTela * 0.15, alturaTela * 0.045)}
      {botao('esq', alturaTela * 0.23, alturaTela * 0.085)}
      {botao('esq', alturaTela * 0.33, alturaTela * 0.085)}
      {botao('dir', alturaTela * 0.25, alturaTela * 0.13)}
      <div style={{ position: 'relative', width: dentro, height: alturaTela, borderRadius: largura * 0.12, overflow: 'hidden', background: fundo }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: base, height: alturaTela / escala, transform: `scale(${escala})`, transformOrigin: '0 0' }}>{children}</div>
        {/* barra de status e ilha */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: largura * 0.1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `0 ${largura * 0.085}px`, fontFamily: 'system-ui, sans-serif', fontWeight: 700, fontSize: largura * 0.036, color: tinta }}>
          <span>{hora}</span>
          <span style={{ display: 'flex', gap: largura * 0.012, alignItems: 'center' }}>
            {[0.35, 0.55, 0.75, 1].map((h) => (
              <span key={h} style={{ width: largura * 0.008, height: largura * 0.026 * h, borderRadius: 2, background: tinta, alignSelf: 'flex-end' }} />
            ))}
            <span style={{ marginLeft: largura * 0.012, width: largura * 0.05, height: largura * 0.024, borderRadius: largura * 0.007, border: `${largura * 0.003}px solid ${tinta}`, padding: largura * 0.003, opacity: 0.95 }}>
              <span style={{ display: 'block', width: '78%', height: '100%', borderRadius: 2, background: tinta }} />
            </span>
          </span>
        </div>
        <div style={{ position: 'absolute', top: largura * 0.025, left: '50%', width: largura * 0.3, height: largura * 0.075, marginLeft: -largura * 0.15, borderRadius: 999, background: '#050506' }} />
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: `linear-gradient(115deg, transparent ${18 + Math.sin(frame / 60) * 6}%, rgba(255,255,255,0.13) ${30 + Math.sin(frame / 60) * 6}%, transparent ${42 + Math.sin(frame / 60) * 6}%)` }} />
        <div style={{ position: 'absolute', left: '50%', bottom: largura * 0.018, width: largura * 0.3, height: largura * 0.011, marginLeft: -largura * 0.15, borderRadius: 99, background: claro ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.75)' }} />
      </div>
    </div>
  );
};
