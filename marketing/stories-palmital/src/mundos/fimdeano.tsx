// v90–v93: Natal e Ano Novo. A identidade fica (selo do concurso, manchete com tarja, celular realista com telas reais,
// Capi), mas a paleta é da data: Natal em vermelho profundo e dourado; Ano Novo em branco perolado e dourado (prosperidade).
// Objetos 3D de render (public/img/festas, gerados pelo Codex no estilo do catálogo da marca), com profundidade de campo,
// parallax, bokeh dourado e animações em mola.
// v90 "O presente que dura" · v91 "Carta ao Papai Noel" · v92 "Contagem regressiva" · v93 "A meta que muda a vida".
import React from 'react';
import { AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CenaMarcaSite, type PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { fonte } from '../tema';
import { chicote, luzQuente, quando } from './kit';
import { AvisoMarca, BotaoSite, Celular, Etiqueta, FundoMarca, type Ambiente, type Nome3D, Titulo } from './marca';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const mola = (f: number, fps: number, em: number, c: { damping?: number; stiffness?: number; mass?: number } = {}) =>
  spring({ frame: f - em, fps, config: { damping: 16, stiffness: 100, mass: 1, ...c } });
const suave = (t: number) => 1 - (1 - t) ** 3;

/* Paletas da data -------------------------------------------------------------------------------- */
const NATAL: Ambiente = { fundo: ['#4A0812', '#8E1226', '#2A040A'], luz: 'rgba(255,196,110,0.34)', vinheta: 'rgba(20,0,4,0.6)' };
const NATAL_CLARO: Ambiente = { fundo: ['#7A0C1F', '#B3122E', '#4A0812'], luz: 'rgba(255,214,140,0.36)', vinheta: 'rgba(30,0,6,0.5)' };
const ANO: Ambiente = { fundo: ['#FFFDF8', '#F8F0E1', '#E9D8B2'], luz: 'rgba(212,166,74,0.30)', vinheta: 'rgba(150,110,40,0.22)', claro: true };
const CHAMPANHE: Ambiente = { fundo: ['#FFF8EC', '#F1DFB8', '#CFAE6A'], luz: 'rgba(255,255,255,0.5)', vinheta: 'rgba(120,85,25,0.25)', claro: true };
const OURO = '#E2B04A';
const OURO_ESC = '#9C6A16';
const VINHO = '#5C0A16';
const DOURADO_TEXTO: React.CSSProperties = { background: 'linear-gradient(180deg, #FFF3C9 0%, #F3D27A 35%, #C99432 55%, #8F5E12 62%, #E9BD5A 85%, #FFF0BE 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' };
const OFERTA = 'Curso preparatório / pra você passar no concurso / da *Prefeitura de Palmital.*';
const MAO = '"Segoe Print", "Bradley Hand", cursive';

/** Manchete de Natal: tarja dourada com texto vinho. */
const TituloNatal: React.FC<{ texto: string; em: number; sai?: number; tamanho?: number }> = (p) => <Titulo {...p} faixa={OURO} corFaixa={VINHO} />;
/** Manchete de Ano Novo: texto petróleo e tarja dourada. */
const TituloAno: React.FC<{ texto: string; em: number; sai?: number; tamanho?: number }> = (p) => <Titulo {...p} claro faixa="#C9972E" corFaixa="#FFFFFF" />;

/* Atmosfera -------------------------------------------------------------------------------------- */
/** Bokeh dourado: luzes grandes e desfocadas em três profundidades, derivando devagar. */
const Bokeh: React.FC<{ n?: number; cor?: string; forca?: number }> = ({ n = 16, cor = '255,200,110', forca = 1 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {Array.from({ length: n }, (_, i) => {
        const prof = i % 3;
        const r = [40, 70, 120][prof] + random(`br${i}`) * 40;
        const x = random(`bx${i}`) * 1080 + Math.sin(f / (90 + i * 7)) * (20 + prof * 25);
        const y = random(`by${i}`) * 1920 - f * (0.15 + prof * 0.2);
        const yy = ((y % 2100) + 2100) % 2100 - 100;
        const pisca = 0.55 + 0.45 * Math.sin(f / (25 + i * 3) + i);
        return <div key={i} style={{ position: 'absolute', left: x - r, top: yy - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, rgba(${cor},${0.35 * forca}) 0%, rgba(${cor},${0.12 * forca}) 45%, transparent 70%)`, opacity: pisca, filter: `blur(${[2, 6, 12][prof]}px)` }} />;
      })}
    </AbsoluteFill>
  );
};

/** Poeira dourada: pontinhos que cintilam. */
const Poeira: React.FC<{ n?: number }> = ({ n = 50 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {Array.from({ length: n }, (_, i) => {
        const x = random(`px${i}`) * 1080;
        const y = (random(`py${i}`) * 1920 - f * (0.3 + random(`pv${i}`) * 0.6) + 1920 * 4) % 1920;
        const s = 2 + random(`ps${i}`) * 4;
        const a = Math.max(0, Math.sin(f / (8 + random(`pf${i}`) * 14) + i * 2));
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: s, background: '#FFE7A8', boxShadow: `0 0 ${s * 3}px #FFD36B`, opacity: a }} />;
      })}
    </AbsoluteFill>
  );
};

/** Neve fina em três camadas (parallax). */
const Neve: React.FC<{ n?: number }> = ({ n = 46 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {Array.from({ length: n }, (_, i) => {
        const c = i % 3;
        const r = [2.5, 4, 6.5][c];
        const y = ((random(`ny${i}`) * 2100 + f * [0.8, 1.5, 2.4][c]) % 2100) - 90;
        const x = random(`nx${i}`) * 1080 + Math.sin(f / (46 - c * 9) + i) * (10 + c * 10);
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: r * 2, height: r * 2, borderRadius: r, background: '#fff', opacity: [0.3, 0.5, 0.75][c], filter: c === 2 ? 'blur(1.5px)' : undefined }} />;
      })}
    </AbsoluteFill>
  );
};

/* Peça 3D ---------------------------------------------------------------------------------------- */
type Entrada = 'cima' | 'baixo' | 'zoom' | 'esquerda' | 'direita';
/** Objeto 3D de render: entra em mola, flutua, gira de leve; `desfoque` simula profundidade de campo. */
const Peca: React.FC<{ src: string; x: number; y: number; tamanho: number; em: number; de?: Entrada; giro?: number; flutua?: number; desfoque?: number; sai?: number; brilho?: string; sombra?: boolean; style?: React.CSSProperties }> = ({ src, x, y, tamanho, em, de = 'zoom', giro = 0, flutua = 1, desfoque = 0, sai, brilho, sombra = true, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em - 1) return null;
  const m = mola(f, fps, em, { damping: 14, stiffness: 90 });
  const s = sai === undefined ? 0 : interpolate(f, [sai, sai + 12], [0, 1], { ...CLAMP, easing: suave });
  if (s >= 1) return null;
  const fase = random(src + x) * 6;
  const boia = Math.sin(f / 28 + fase) * 14 * flutua;
  const dx = de === 'esquerda' ? -(1 - m) * 700 : de === 'direita' ? (1 - m) * 700 : 0;
  const dy = de === 'cima' ? -(1 - m) * 1100 : de === 'baixo' ? (1 - m) * 900 : 0;
  const esc = (de === 'zoom' ? 0.4 + 0.6 * m : 1) * (1 - s * 0.3);
  const rot = giro + (1 - m) * (de === 'zoom' ? -14 : 10) + Math.sin(f / 40 + fase) * 2.5 * flutua;
  return (
    <div style={{ position: 'absolute', left: x - tamanho / 2, top: y - tamanho / 2, width: tamanho, height: tamanho, opacity: Math.min(1, m * 1.6) * (1 - s), filter: desfoque + s > 0 ? `blur(${desfoque + s * 10}px)` : undefined, ...style }}>
      {brilho ? <div style={{ position: 'absolute', inset: -tamanho * 0.25, borderRadius: '50%', background: `radial-gradient(circle, ${brilho} 0%, transparent 62%)`, opacity: m }} /> : null}
      <Img src={staticFile(`img/festas/${src}.png`)} style={{ position: 'absolute', inset: 0, width: tamanho, height: tamanho, objectFit: 'contain', transform: `translate(${dx}px, ${dy + boia}px) rotate(${rot}deg) scale(${esc})`, filter: sombra ? 'drop-shadow(0 30px 34px rgba(0,0,0,0.35))' : undefined }} />
    </div>
  );
};

/** Enfeite pendurado por um fio dourado, balançando como pêndulo. */
const Pendente: React.FC<{ src: string; x: number; fio: number; tamanho: number; em: number; desfoque?: number }> = ({ src, x, fio, tamanho, em, desfoque = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 8, stiffness: 60 });
  const ang = Math.sin((f - em) / 18 + x) * 6 * (0.4 + 0.6 * Math.exp(-Math.max(0, f - em) / 80)) + (1 - m) * 25;
  return (
    <div style={{ position: 'absolute', left: x, top: -20 - (1 - m) * 700, width: 0, height: fio, transformOrigin: '0 0', transform: `rotate(${ang}deg)`, filter: desfoque ? `blur(${desfoque}px)` : undefined }}>
      <div style={{ position: 'absolute', left: -1.5, top: 0, width: 3, height: fio, background: `linear-gradient(180deg, transparent, ${OURO})` }} />
      <Img src={staticFile(`img/festas/${src}.png`)} style={{ position: 'absolute', left: -tamanho / 2, top: fio - tamanho * 0.12, width: tamanho, height: tamanho, objectFit: 'contain', filter: 'drop-shadow(0 24px 26px rgba(0,0,0,0.4))' }} />
    </div>
  );
};

/** Explosão de brilhos dourados num ponto (abrir o presente, revelar o preço). */
const Explosao: React.FC<{ em: number; x: number; y: number; n?: number; raio?: number }> = ({ em, x, y, n = 28, raio = 420 }) => {
  const f = useCurrentFrame();
  const t = f - em;
  if (t < 0 || t > 60) return null;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const a = random(`ea${i}`) * Math.PI * 2;
        const v = 0.4 + random(`ev${i}`) * 0.6;
        const p = suave(Math.min(1, t / 40));
        const px = x + Math.cos(a) * raio * v * p;
        const py = y + Math.sin(a) * raio * v * p + t * t * 0.05;
        const s = 6 + random(`es${i}`) * 10;
        return <div key={i} style={{ position: 'absolute', left: px - s / 2, top: py - s / 2, width: s, height: s, borderRadius: s, background: '#FFE7A8', boxShadow: `0 0 ${s * 2.5}px #FFC94D`, opacity: interpolate(t, [0, 6, 60], [0, 1, 0], CLAMP) }} />;
      })}
    </>
  );
};

/** Raios de luz que giram atrás do que é revelado. */
const Raios: React.FC<{ em: number; x: number; y: number; tamanho?: number; cor?: string }> = ({ em, x, y, tamanho = 1300, cor = '255,214,140' }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [em, em + 18], [0, 1], { ...CLAMP, easing: suave });
  if (a <= 0) return null;
  const masc = 'radial-gradient(circle, black 0%, black 25%, transparent 68%)';
  return (
    <div style={{ position: 'absolute', left: x - tamanho / 2, top: y - tamanho / 2, width: tamanho, height: tamanho, borderRadius: '50%', opacity: a * 0.8, transform: `rotate(${f * 0.4}deg) scale(${0.5 + 0.5 * a})`, background: `repeating-conic-gradient(rgba(${cor},0.28) 0deg 7deg, transparent 7deg 22deg)`, WebkitMaskImage: masc, maskImage: masc }} />
  );
};

/** Presente 3D: entra, treme e, em `abre`, a tampa salta girando, a luz sai da caixa e `dentro` sobe. */
const Presente: React.FC<{ em: number; abre: number; x: number; y: number; tamanho?: number; dentro?: React.ReactNode; sobe?: number }> = ({ em, abre, x, y, tamanho = 640, dentro, sobe = 460 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em - 1) return null;
  const m = mola(f, fps, em, { damping: 12, stiffness: 90 });
  const aberto = f >= abre;
  const t = mola(f, fps, abre, { damping: 13, stiffness: 70 });
  const conteudo = mola(f, fps, abre + 6, { damping: 13, stiffness: 80 });
  const treme = f > abre - 22 && f < abre ? Math.sin(f * 1.7) * interpolate(f, [abre - 22, abre], [0, 5], CLAMP) : 0;
  const pulo = f < abre ? 0 : Math.sin(Math.min(1, (f - abre) / 8) * Math.PI) * -18;
  const clarao = interpolate(f, [abre - 2, abre + 3, abre + 20], [0, 1, 0.35], CLAMP);
  const boia = Math.sin(f / 30) * 8;
  return (
    <div style={{ position: 'absolute', left: x - tamanho / 2, top: y - tamanho / 2, width: tamanho, height: tamanho, transform: `translateY(${(1 - m) * 900 + boia}px) scale(${0.7 + 0.3 * m}) rotate(${treme}deg)` }}>
      <div style={{ position: 'absolute', left: tamanho * 0.12, right: tamanho * 0.12, bottom: tamanho * 0.02, height: tamanho * 0.1, borderRadius: '50%', background: 'rgba(0,0,0,0.45)', filter: 'blur(22px)' }} />
      {aberto ? <Raios em={abre} x={tamanho / 2} y={tamanho * 0.32} tamanho={tamanho * 2.2} /> : null}
      {aberto ? <div style={{ position: 'absolute', left: tamanho * 0.1, right: tamanho * 0.1, top: -tamanho * 0.2, height: tamanho * 0.7, borderRadius: '50%', background: 'radial-gradient(ellipse at 50% 80%, rgba(255,226,150,0.95) 0%, rgba(255,200,90,0.45) 35%, transparent 70%)', opacity: clarao, filter: 'blur(10px)' }} /> : null}
      {aberto && dentro ? <div style={{ position: 'absolute', left: -200, right: -200, top: tamanho * 0.18 - conteudo * sobe, display: 'flex', justifyContent: 'center', transform: `scale(${0.5 + 0.5 * conteudo})`, opacity: Math.min(1, conteudo * 2) }}>{dentro}</div> : null}
      <Img src={staticFile(`img/festas/${aberto ? 'presente_aberto' : 'presente_fechado'}.png`)} style={{ position: 'absolute', inset: 0, width: tamanho, height: tamanho, objectFit: 'contain', transform: `translateY(${pulo}px)`, filter: 'drop-shadow(0 30px 30px rgba(0,0,0,0.35))' }} />
      {aberto ? (
        <Img src={staticFile('img/festas/presente_tampa.png')} style={{ position: 'absolute', left: tamanho * 0.02, top: -tamanho * 0.08, width: tamanho, height: tamanho, objectFit: 'contain', transform: `translate(${t * tamanho * 0.75}px, ${-t * tamanho * 0.75}px) rotate(${t * 38}deg) scale(${1 - t * 0.25})`, opacity: Math.max(0, 1 - Math.max(0, t - 0.7) * 3), filter: 'drop-shadow(0 30px 30px rgba(0,0,0,0.35))' }} />
      ) : null}
      {aberto ? <Explosao em={abre} x={tamanho / 2} y={tamanho * 0.3} /> : null}
    </div>
  );
};

/** Cartão de preço premium (creme ou preto, com filete dourado). */
const CartaoPreco: React.FC<{ seis: number; escuro?: boolean }> = ({ seis, escuro }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = mola(f, fps, seis, { damping: 14, stiffness: 120 });
  return (
    <div style={{ width: 600, padding: '40px 30px 44px', borderRadius: 40, background: escuro ? 'linear-gradient(160deg, #2B2416, #16120A)' : 'linear-gradient(160deg, #FFFDF6, #F6EBD3)', border: `5px solid ${OURO}`, boxShadow: '0 40px 80px rgba(0,0,0,0.35), inset 0 0 0 10px rgba(226,176,74,0.18)', textAlign: 'center', fontFamily: fonte.display, fontWeight: 800 }}>
      <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 28, letterSpacing: '0.18em', color: escuro ? OURO : '#8E1226' }}>CURSO PREPARATÓRIO</div>
      <div style={{ fontSize: 200, lineHeight: 1.05, ...DOURADO_TEXTO, filter: 'drop-shadow(0 6px 0 rgba(120,70,10,0.35))' }}>
        <span style={{ fontSize: 84, verticalAlign: 'top' }}>R$</span>197
      </div>
      <div style={{ fontSize: 52, color: escuro ? '#FFF4DA' : VINHO, opacity: p, transform: `translateY(${(1 - p) * 20}px)` }}>em até 6x sem juros</div>
    </div>
  );
};

const Rodape: React.FC<{ claro?: boolean }> = ({ claro }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: 1610, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 46, color: claro ? '#5A4210' : '#FFF1DA' }}>R$ 197 em até 6x sem juros</div>
);

/* ================================================================================================
   v90 · O presente que dura (Natal)
   ================================================================================================ */
const Gancho90: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const abre = quando(a, 'janeiro');
  const chega = quando(a, 'presente') - 8;
  return (
    <FundoMarca a={NATAL}>
      <Bokeh />
      <Neve />
      <Pendente src="bola_vermelha" x={150} fio={420} tamanho={200} em={a.ini} desfoque={2} />
      <Pendente src="estrela_dourada" x={930} fio={330} tamanho={170} em={a.ini + 6} desfoque={1} />
      <Pendente src="bola_dourada" x={820} fio={560} tamanho={150} em={a.ini + 10} desfoque={4} />
      <TituloNatal texto="Esse Natal, um presente / *que não acaba em janeiro.*" em={a.ini} tamanho={84} />
      <Presente em={chega} abre={abre} x={540} y={1300} tamanho={680} dentro={<Img src={staticFile('img/app/icone.png')} style={{ width: 300, height: 300, borderRadius: 68, boxShadow: '0 30px 70px rgba(0,0,0,0.5), 0 0 80px rgba(255,210,120,0.6)' }} />} />
      <Peca src="ramo_pinheiro" x={120} y={1800} tamanho={420} em={a.ini} de="baixo" giro={20} desfoque={5} flutua={0.3} />
      <Peca src="ramo_pinheiro" x={980} y={1760} tamanho={380} em={a.ini + 4} de="baixo" giro={-150} desfoque={6} flutua={0.3} />
      <Poeira />
      <Efeito nome="whoosh" em={chega} volume={0.3} />
      <Efeito nome="ding" em={abre} volume={0.5} />
      <AvisoMarca />
    </FundoMarca>
  );
};

/** Presente pequeno que vira poeira dourada (o que passa). */
const Desfaz: React.FC<{ em: number; some: number; x: number; y: number; texto: string }> = ({ em, some, x, y, texto }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < em - 1) return null;
  const m = mola(f, fps, em, { damping: 13, stiffness: 110 });
  const fim = Math.max(some, em + 22);
  const s = interpolate(f, [fim, fim + 22], [0, 1], { ...CLAMP, easing: suave });
  return (
    <>
      <div style={{ position: 'absolute', left: x - 190, top: y - 190, width: 380, height: 460, opacity: Math.min(1, m * 2) * (1 - s), transform: `scale(${(0.6 + 0.4 * m) * (1 + s * 0.25)}) translateY(${-s * 60}px)`, filter: s > 0 ? `blur(${s * 18}px) saturate(${1 - s})` : undefined }}>
        <Img src={staticFile('img/festas/presente_fechado.png')} style={{ width: 380, height: 380, objectFit: 'contain', filter: 'drop-shadow(0 24px 24px rgba(0,0,0,0.35))' }} />
        <div style={{ textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 52, color: '#FFF1DA', marginTop: 4 }}>{texto}</div>
      </div>
      <Explosao em={fim + 2} x={x} y={y} n={22} raio={260} />
    </>
  );
};

const Presente90: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const vaga = quando(a, 'vaga');
  return (
    <FundoMarca a={NATAL}>
      <Bokeh />
      <Neve n={30} />
      <TituloNatal texto="Roupa nova passa. / *Perfume acaba.*" em={a.ini - 4} sai={vaga - 10} tamanho={100} />
      <TituloNatal texto="A vaga na Prefeitura / *fica.*" em={vaga} tamanho={108} />
      <Desfaz em={quando(a, 'roupa')} some={quando(a, 'passa')} x={300} y={1050} texto="Roupa nova" />
      <Desfaz em={quando(a, 'perfume')} some={quando(a, 'acaba')} x={780} y={1050} texto="Perfume" />
      <Peca src="capi_gorro" x={540} y={1150} tamanho={640} em={vaga + 2} de="baixo" brilho="rgba(255,210,130,0.5)" />
      <Etiqueta icone="icone_cadeado" texto="Estabilidade" letra={40} em={quando(a, 'estabilidade')} x={80} y={1500} largura={440} de="esquerda" />
      <Etiqueta icone="icone_calendario" texto="Salário em dia" letra={40} em={quando(a, 'salario')} x={560} y={1500} largura={440} />
      <Poeira n={30} />
      <Efeito nome="pop" em={quando(a, 'roupa')} volume={0.3} />
      <Efeito nome="pop" em={quando(a, 'perfume')} volume={0.3} />
      <Efeito nome="whoosh" em={quando(a, 'acaba')} volume={0.3} />
      <Efeito nome="ding" em={vaga + 2} volume={0.45} />
      <AvisoMarca />
    </FundoMarca>
  );
};

const App90: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const t = { cel: quando(a, 'celular'), cai: quando(a, 'cai'), que: quando(a, 'questoes'), sim: quando(a, 'simulados') };
  const itens: { icone: Nome3D; texto: string; em: number }[] = [
    { icone: 'icone_play', texto: 'Estuda pelo celular', em: t.cel },
    { icone: 'icone_especificos_cargo', texto: 'Só o que cai no seu cargo', em: t.cai },
    { icone: 'icone_acerto', texto: 'Questões da FAU explicadas', em: t.que },
    { icone: 'icone_simulados', texto: 'Simulados como a prova', em: t.sim },
  ];
  return (
    <FundoMarca a={NATAL_CLARO}>
      <Bokeh n={12} />
      <TituloNatal texto="O presente: / *o app do Fuse Aprova.*" em={a.ini} tamanho={96} />
      <Celular
        modelo="cel-direita"
        x={330}
        y={1230}
        largura={470}
        em={a.ini - 6}
        de="esquerda"
        telas={[
          { em: 0, src: 'telas/real-inicio.png' },
          { em: t.cai, src: 'telas/real-trilha.png' },
          { em: t.que, src: 'telas/real-acerto.png' },
          { em: t.sim, src: 'telas/real-simulado.png' },
        ]}
      />
      {itens.map((it, i) => (
        <Etiqueta key={it.texto} {...it} x={590} y={880 + i * 160} largura={440} letra={34} />
      ))}
      <Peca src="sino_dourado" x={900} y={1630} tamanho={260} em={a.ini + 10} de="baixo" giro={-8} />
      <Peca src="ramo_pinheiro" x={90} y={760} tamanho={300} em={a.ini} de="esquerda" giro={40} desfoque={4} flutua={0.4} />
      <Poeira n={30} />
      {itens.map((it) => <Efeito key={it.texto} nome="pop" em={it.em} volume={0.3} />)}
      <AvisoMarca />
    </FundoMarca>
  );
};

/** Oferta: o presente volta (match cut com o gancho) e o cartão do preço sobe de dentro dele. */
const Oferta90: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const cento = quando(a, 'cento');
  return (
    <FundoMarca a={NATAL}>
      <Bokeh />
      <Neve n={30} />
      <TituloNatal texto={OFERTA} tamanho={76} em={a.ini} />
      <Presente em={a.ini + 2} abre={cento - 8} x={540} y={1440} tamanho={620} sobe={620} dentro={<CartaoPreco seis={quando(a, 'seis')} />} />
      <Pendente src="estrela_dourada" x={120} fio={640} tamanho={150} em={a.ini + 4} desfoque={2} />
      <Pendente src="bola_vermelha" x={960} fio={700} tamanho={170} em={a.ini + 8} desfoque={2} />
      <Poeira />
      <Efeito nome="whoosh" em={a.ini + 2} volume={0.3} />
      <Efeito nome="ding" em={cento - 8} volume={0.5} />
      <AvisoMarca />
    </FundoMarca>
  );
};

const Fecho90: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  return (
    <FundoMarca a={NATAL}>
      <Bokeh />
      <Neve />
      <TituloNatal texto="Feliz Natal. / *Feliz aprovação.*" em={a.ini - 4} tamanho={110} />
      <Raios em={a.ini} x={540} y={1060} />
      <Peca src="capi_gorro" x={540} y={1060} tamanho={620} em={a.ini} de="baixo" brilho="rgba(255,210,130,0.5)" />
      <Peca src="presente_fechado" x={210} y={1290} tamanho={260} em={a.ini + 6} de="baixo" giro={-8} />
      <Peca src="sino_dourado" x={880} y={1270} tamanho={240} em={a.ini + 10} de="baixo" giro={8} />
      <BotaoSite em={quando(a, 'fuzi')} y={1440} cor={OURO} sombra={OURO_ESC} />
      <Rodape />
      <Poeira />
      <AvisoMarca />
    </FundoMarca>
  );
};

/* ================================================================================================
   v91 · Carta ao Papai Noel (Natal)
   ================================================================================================ */
/** Carta de papel creme com filete dourado; cada linha é escrita à mão no tempo da voz, com check dourado desenhado. */
const Carta: React.FC<{ em: number; linhas: { em: number; t: string; d?: boolean; check?: boolean }[]; sai?: number; x?: number; y?: number; w?: number; h?: number; giro?: number; letra?: number }> = ({ em, linhas, sai, x = 120, y = 660, w = 840, h = 920, giro = -2, letra = 56 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 16, stiffness: 80 });
  const s = sai === undefined ? 0 : mola(f, fps, sai, { damping: 18, stiffness: 90 });
  const passo = letra * 1.75;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, perspective: 1800, transform: `translateY(${(1 - m) * 1300 + s * 1500}px) rotate(${giro + (1 - m) * 8 + s * 16}deg)` }}>
      <div style={{ position: 'absolute', inset: 0, transform: `rotateX(${(1 - m) * 50}deg)`, transformOrigin: '50% 100%' }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: 14, background: 'linear-gradient(160deg, #FFFCF3, #F5E9D0)', boxShadow: '0 50px 90px rgba(20,0,4,0.5)' }} />
        <div style={{ position: 'absolute', inset: 0, borderRadius: 14, backgroundImage: `repeating-linear-gradient(transparent 0 ${passo - 2}px, rgba(156,106,22,0.18) ${passo - 2}px ${passo}px)`, backgroundPosition: `0 ${passo * 0.6}px` }} />
        <div style={{ position: 'absolute', inset: 22, borderRadius: 8, border: `3px solid ${OURO}`, opacity: 0.7 }} />
        <Img src={staticFile('img/festas/ramo_pinheiro.png')} style={{ position: 'absolute', right: -60, top: -70, width: 260, height: 260, objectFit: 'contain', transform: 'rotate(160deg)', filter: 'drop-shadow(0 14px 14px rgba(0,0,0,0.3))' }} />
        <div style={{ position: 'absolute', left: 70, right: 60, top: passo * 0.6 }}>
          {linhas.map((l, i) => {
            const wv = interpolate(f, [l.em, l.em + 16], [0, 100], CLAMP);
            const ck = interpolate(f, [l.em + 10, l.em + 20], [1, 0], CLAMP);
            return (
              <div key={i} style={{ height: passo, display: 'flex', alignItems: 'flex-end', gap: 18, paddingBottom: letra * 0.22, boxSizing: 'border-box', fontFamily: MAO, fontWeight: 700, fontSize: l.d ? letra * 1.02 : letra * 0.88, color: l.d ? '#A3122A' : '#3B2A1A', whiteSpace: 'nowrap' }}>
                {l.check ? (
                  <svg width={letra} height={letra} viewBox="0 0 50 50" style={{ flex: 'none' }}>
                    <path d="M8 26 L21 38 L43 12" fill="none" stroke={OURO_ESC} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={ck} />
                  </svg>
                ) : null}
                <span style={{ clipPath: `inset(-20px ${100 - wv}% -20px 0)` }}>{l.t}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const Gancho91: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  // o envelope chega, o selo de cera brilha e ele desce de cena revelando a carta
  const sai = a.ini + 16;
  const env = interpolate(f, [sai, sai + 16], [0, 1], { ...CLAMP, easing: suave });
  return (
    <FundoMarca a={NATAL}>
      <Bokeh />
      <Neve />
      <TituloNatal texto="Carta ao / *Papai Noel*" em={a.ini - 4} tamanho={120} />
      <Carta
        em={sai}
        linhas={[
          { em: quando(a, 'querido'), t: 'Querido Papai Noel,' },
          { em: quando(a, 'esse'), t: 'esse ano eu só quero' },
          { em: quando(a, 'coisa'), t: 'uma coisa:' },
          { em: quando(a, 'passar'), t: 'passar no concurso da', d: true },
          { em: quando(a, 'prefeitura'), t: 'Prefeitura de Palmital!', d: true },
        ]}
      />
      {env < 1 ? <Peca src="envelope_natal" x={540} y={1130} tamanho={720} em={a.ini - 10} de="zoom" style={{ opacity: 1 - env, transform: `translateY(${env * 900}px) rotate(${env * 12}deg)` }} /> : null}
      <Peca src="capi_gorro" x={890} y={1640} tamanho={320} em={quando(a, 'passar')} de="baixo" />
      <Poeira n={30} />
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.35} />
      <Efeito nome="whoosh" em={sai} volume={0.3} />
      <Efeito nome="ding" em={quando(a, 'passar')} volume={0.35} />
      <AvisoMarca />
    </FundoMarca>
  );
};

const Pedido91: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const item = (k: string, t: string) => ({ em: quando(a, k), t, check: true });
  return (
    <FundoMarca a={NATAL}>
      <Bokeh />
      <Neve n={30} />
      <TituloNatal texto="O que eu *peço:*" em={a.ini - 4} tamanho={120} />
      <Carta em={a.ini - 40} giro={2} linhas={[item('estabilidade', 'Estabilidade'), item('salario', 'Salário em dia'), item('familia', 'Tempo com a família'), item('cidade', 'Trabalhar na minha cidade')]} />
      <Peca src="bola_dourada" x={110} y={1620} tamanho={200} em={a.ini} de="baixo" desfoque={3} />
      <Peca src="bola_vermelha" x={980} y={700} tamanho={180} em={a.ini + 4} de="cima" desfoque={3} />
      <Poeira n={30} />
      {['estabilidade', 'salario', 'familia', 'cidade'].map((k) => <Efeito key={k} nome="pop" em={quando(a, k) + 10} volume={0.3} />)}
      <AvisoMarca />
    </FundoMarca>
  );
};

const Virada91: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const ela = quando(a, 'ela');
  return (
    <FundoMarca a={NATAL_CLARO}>
      <Bokeh />
      <TituloNatal texto="Essa vaga não vem / *no saco do Papai Noel.*" em={a.ini - 4} sai={ela - 8} tamanho={88} />
      <TituloNatal texto="Ela vem / *do estudo.*" em={ela} tamanho={140} />
      <Carta em={a.ini - 40} sai={ela - 6} giro={2} linhas={[{ em: 0, t: 'Querido Papai Noel,' }, { em: 0, t: 'passar no concurso!', d: true }]} />
      <Raios em={ela + 2} x={540} y={1200} />
      <Peca src="capi_gorro" x={540} y={1200} tamanho={640} em={ela + 2} de="baixo" brilho="rgba(255,210,130,0.5)" />
      <Peca src="estrela_dourada" x={200} y={1000} tamanho={180} em={ela + 8} de="zoom" />
      <Peca src="estrela_dourada" x={890} y={960} tamanho={130} em={ela + 12} de="zoom" desfoque={2} />
      <Explosao em={ela + 4} x={540} y={1100} />
      <Poeira />
      <Efeito nome="whoosh" em={ela - 6} volume={0.4} />
      <Efeito nome="ding" em={ela + 4} volume={0.45} />
      <AvisoMarca />
    </FundoMarca>
  );
};

/** A carta virou a lista do app: cada recurso é escrito e ticado ao lado do celular. */
const App91: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const t = { tri: quando(a, 'trilha'), que: quando(a, 'questoes'), rev: quando(a, 'revisao'), sim: quando(a, 'simulados') };
  return (
    <FundoMarca a={NATAL}>
      <Bokeh n={12} />
      <TituloNatal texto="No app do / *Fuse Aprova:*" em={a.ini} tamanho={110} />
      <Carta x={40} y={800} w={560} h={640} giro={-3} letra={44} em={a.ini - 4} linhas={[{ em: t.tri, t: 'Trilha do cargo', check: true }, { em: t.que, t: 'Questões da FAU', check: true }, { em: t.rev, t: 'Revisão do erro', check: true }, { em: t.sim, t: 'Simulados', check: true }]} />
      <Celular
        modelo="cel-esquerda"
        x={800}
        y={1230}
        largura={430}
        em={a.ini - 6}
        de="direita"
        telas={[
          { em: 0, src: 'telas/real-trilha.png' },
          { em: t.que, src: 'telas/real-acerto.png' },
          { em: t.rev, src: 'telas/real-revisao.png' },
          { em: t.sim, src: 'telas/real-simulado.png' },
        ]}
      />
      <Peca src="sino_dourado" x={180} y={1620} tamanho={240} em={a.ini + 8} de="baixo" giro={-10} />
      <Poeira n={24} />
      {[t.tri, t.que, t.rev, t.sim].map((e) => <Efeito key={e} nome="pop" em={e + 10} volume={0.3} />)}
      <AvisoMarca />
    </FundoMarca>
  );
};

/** Oferta: o envelope 3D chega e o cartão do preço sobe de dentro dele (por trás da frente do envelope). */
const Oferta91: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cento = quando(a, 'cento');
  const m = mola(f, fps, a.ini + 2, { damping: 14, stiffness: 80 });
  const sobe = mola(f, fps, cento - 8, { damping: 14, stiffness: 70 });
  return (
    <FundoMarca a={NATAL}>
      <Bokeh />
      <Neve n={30} />
      <TituloNatal texto={OFERTA} tamanho={76} em={a.ini} />
      <AbsoluteFill style={{ transform: `translateY(${(1 - m) * 1000}px)` }}>
        <Raios em={cento - 4} x={540} y={1000} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1180 - sobe * 420, display: 'flex', justifyContent: 'center', opacity: f >= cento - 8 ? 1 : 0 }}>
          <CartaoPreco seis={quando(a, 'seis')} />
        </div>
        <Img src={staticFile('img/festas/envelope_natal.png')} style={{ position: 'absolute', left: 540 - 400, top: 1080, width: 800, height: 800, objectFit: 'contain', filter: 'drop-shadow(0 40px 40px rgba(0,0,0,0.4))' }} />
        <Explosao em={cento - 6} x={540} y={1150} />
      </AbsoluteFill>
      <Poeira />
      <Efeito nome="whoosh" em={a.ini + 2} volume={0.3} />
      <Efeito nome="ding" em={cento - 6} volume={0.5} />
      <AvisoMarca />
    </FundoMarca>
  );
};

const Fecho91: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  return (
    <FundoMarca a={NATAL}>
      <Bokeh />
      <Neve />
      <TituloNatal texto="O seu pedido / *começa hoje.*" em={a.ini - 4} tamanho={110} />
      <Raios em={a.ini} x={540} y={1060} />
      <Peca src="capi_gorro" x={540} y={1060} tamanho={620} em={a.ini} de="baixo" brilho="rgba(255,210,130,0.5)" />
      <Peca src="envelope_natal" x={200} y={1300} tamanho={280} em={a.ini + 6} de="baixo" giro={-10} />
      <Peca src="estrela_dourada" x={880} y={1280} tamanho={200} em={a.ini + 10} de="baixo" giro={8} />
      <BotaoSite em={quando(a, 'fuzi')} y={1440} cor={OURO} sombra={OURO_ESC} />
      <Rodape />
      <Poeira />
      <AvisoMarca />
    </FundoMarca>
  );
};

/* ================================================================================================
   v92 · Contagem regressiva (Ano Novo, branco e dourado)
   ================================================================================================ */
const Gancho92: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nums = [
    { k: 'dez', t: '10' },
    { k: 'nove', t: '9' },
    { k: 'oito', t: '8' },
  ].map((n) => ({ ...n, em: quando(a, n.k) }));
  const antes = quando(a, 'antes');
  const ano = quando(a, 'ano', 1);
  const atual = [...nums].reverse().find((n) => f >= n.em);
  const someNum = interpolate(f, [antes - 6, antes + 4], [1, 0], CLAMP);
  return (
    <FundoMarca a={ANO}>
      <Bokeh cor="226,176,74" forca={0.9} />
      <Peca src="ampulheta_dourada" x={860} y={1560} tamanho={340} em={a.ini} de="baixo" giro={8} desfoque={1} />
      {atual && someNum > 0
        ? (() => {
            const m = mola(f, fps, atual.em, { damping: 11, stiffness: 160 });
            return <div key={atual.k} style={{ position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 640, lineHeight: 1, ...DOURADO_TEXTO, filter: `drop-shadow(0 20px 30px rgba(140,95,20,0.35)) blur(${(1 - m) * 10 + (1 - someNum) * 12}px)`, transform: `scale(${(1.5 - 0.5 * m) * (1 + (1 - someNum) * 0.3)})`, opacity: Math.min(1, m * 2) * someNum }}>{atual.t}</div>;
          })()
        : null}
      <TituloAno texto="Onde você quer estar / *daqui a um ano?*" em={antes} tamanho={90} />
      <Peca src="relogio_dourado" x={540} y={1140} tamanho={560} em={antes + 2} sai={ano - 6} de="zoom" />
      <Raios em={ano - 2} x={540} y={1150} cor="226,176,74" />
      <Peca src="numero_2027" x={540} y={1150} tamanho={820} em={ano - 4} de="zoom" brilho="rgba(255,226,150,0.6)" />
      <Peca src="confetes_dourados" x={540} y={1100} tamanho={1100} em={ano} de="zoom" sombra={false} flutua={0.4} />
      <Explosao em={ano} x={540} y={1150} n={36} raio={520} />
      <Poeira n={40} />
      {nums.map((n) => <Efeito key={n.k} nome="pop" em={n.em} volume={0.45} />)}
      <Efeito nome="ding" em={ano} volume={0.5} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

/** Dois cartões: as mesmas promessas (riscadas, apagam) e começar o ano estudando (acende em dourado). */
const Escolha92: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ou = quando(a, 'ou');
  const curso = quando(a, 'curso');
  const cartao = (em: number, ativo: boolean, y: number, texto: string, apaga?: number) => {
    if (f < em - 1) return null;
    const m = mola(f, fps, em, { damping: 14, stiffness: 100 });
    const s = apaga === undefined ? 0 : interpolate(f, [apaga, apaga + 14], [0, 1], CLAMP);
    const r = apaga === undefined ? 0 : interpolate(f, [apaga - 10, apaga], [0, 1], CLAMP);
    return (
      <div style={{ position: 'absolute', left: 120, right: 120, top: y, height: 200, borderRadius: 36, background: ativo ? 'linear-gradient(135deg, #FFF3CF, #E9BD5A 55%, #C99432)' : '#FFFFFF', border: ativo ? 'none' : '3px solid #E8DCC0', boxShadow: ativo ? '0 30px 60px rgba(160,110,20,0.35), 0 0 60px rgba(255,210,120,0.5)' : '0 20px 40px rgba(120,90,40,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 60, color: ativo ? '#4A3208' : '#9A9080', opacity: Math.min(1, m * 2) * (1 - s * 0.7), transform: `translateX(${(1 - m) * (ativo ? 900 : -900)}px) scale(${1 - s * 0.06})`, filter: s > 0 ? `blur(${s * 4}px)` : undefined }}>
        {texto}
        {r > 0 ? <div style={{ position: 'absolute', left: 60, right: 60, top: '50%', height: 8, borderRadius: 4, background: '#B3122E', transform: `scaleX(${r})`, transformOrigin: 'left' }} /> : null}
      </div>
    );
  };
  return (
    <FundoMarca a={ANO}>
      <Bokeh cor="226,176,74" forca={0.8} />
      <TituloAno texto="Qual vai ser / *o seu 2027?*" em={a.ini - 4} sai={curso - 8} tamanho={110} />
      <TituloAno texto="Um curso preparatório / pra você passar no concurso / da *Prefeitura de Palmital.*" em={curso} tamanho={74} />
      {cartao(quando(a, 'repetir'), false, 800, 'As mesmas promessas', ou + 4)}
      {cartao(quando(a, 'comecar'), true, 1040, 'Começar o ano estudando')}
      <Peca src="capi_festa" x={540} y={1550} tamanho={420} em={curso + 4} de="baixo" brilho="rgba(255,220,140,0.55)" />
      <Peca src="brilho_dourado" x={920} y={1020} tamanho={140} em={quando(a, 'comecar') + 6} de="zoom" sombra={false} />
      <Poeira n={30} />
      <Efeito nome="pop" em={quando(a, 'repetir')} volume={0.3} />
      <Efeito nome="ding" em={quando(a, 'comecar')} volume={0.4} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

/** Pullback: a câmera começa colada na tela do celular e recua até mostrar o aparelho e os recursos. */
const App92: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const t = { lic: quando(a, 'licoes'), que: quando(a, 'questoes'), sim: quando(a, 'simulados'), pouco: quando(a, 'pouco') };
  const recua = interpolate(f, [a.ini - 6, a.ini + 44], [0, 1], { ...CLAMP, easing: suave });
  const itens: { icone: Nome3D; texto: string; em: number }[] = [
    { icone: 'icone_relogio', texto: 'Lições curtas', em: t.lic },
    { icone: 'icone_acerto', texto: 'Questões da FAU explicadas', em: t.que },
    { icone: 'icone_simulados', texto: 'Simulados como a prova', em: t.sim },
  ];
  return (
    <FundoMarca a={CHAMPANHE}>
      <Bokeh cor="255,255,255" forca={1.2} />
      <TituloAno texto="Um pouco por dia, / *pelo celular.*" em={t.pouco} tamanho={100} />
      <AbsoluteFill style={{ transform: `scale(${2.6 - 1.6 * recua})`, transformOrigin: '330px 1230px', filter: recua < 1 ? `blur(${(1 - recua) * 3}px)` : undefined }}>
        <Celular
          modelo="cel-direita"
          x={330}
          y={1230}
          largura={470}
          em={a.ini - 20}
          flutua={false}
          telas={[
            { em: 0, src: 'telas/real-trilha.png' },
            { em: t.que, src: 'telas/real-acerto.png' },
            { em: t.sim, src: 'telas/real-simulado.png' },
          ]}
        />
      </AbsoluteFill>
      {itens.map((it, i) => (
        <Etiqueta key={it.texto} {...it} x={590} y={950 + i * 170} largura={440} letra={34} claro />
      ))}
      <Peca src="brilho_dourado" x={940} y={800} tamanho={150} em={t.lic} de="zoom" sombra={false} />
      <Poeira n={30} />
      <Efeito nome="whoosh" em={a.ini - 6} volume={0.4} />
      {itens.map((it) => <Efeito key={it.texto} nome="pop" em={it.em} volume={0.3} />)}
      <AvisoMarca claro />
    </FundoMarca>
  );
};

/** Placar de virar (split-flap) em preto e dourado: cada casa gira até o caractere no tempo certo. */
const Placar: React.FC<{ texto: string; em: number; y: number; tam: number }> = ({ texto, em, y, tam }) => {
  const f = useCurrentFrame();
  const CH = '0123456789';
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', gap: tam * 0.08 }}>
      {texto.split('').map((c, i) => {
        if (c === ' ') return <div key={i} style={{ width: tam * 0.25 }} />;
        const fim = em + 8 + i * 4;
        const gira = f < fim && f >= em;
        const mostra = f < em ? '' : gira && /\d/.test(c) ? CH[Math.floor(random(`${i}-${Math.floor(f / 2)}`) * 10)] : c;
        return (
          <div key={i} style={{ position: 'relative', width: tam * 0.74, height: tam * 1.1, borderRadius: tam * 0.1, background: 'linear-gradient(180deg, #2E2618 0%, #2E2618 49%, #1C170D 51%, #1C170D 100%)', boxShadow: '0 20px 34px rgba(80,55,10,0.35), inset 0 0 0 3px rgba(226,176,74,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: tam * 0.86, transform: gira && f % 2 ? 'scaleY(0.94)' : undefined }}>
            <span style={DOURADO_TEXTO}>{mostra}</span>
            <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 3, background: 'rgba(0,0,0,0.6)' }} />
          </div>
        );
      })}
    </div>
  );
};

const Oferta92: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const cento = quando(a, 'cento');
  const seis = quando(a, 'seis');
  const juros = quando(a, 'juros');
  return (
    <FundoMarca a={ANO}>
      <Bokeh cor="226,176,74" />
      <Peca src="confetes_dourados" x={540} y={1540} tamanho={900} em={seis + 14} de="zoom" sombra={false} flutua={0.3} style={{ opacity: 0.85 }} />
      <TituloAno texto="Comece 2027 / *estudando.*" em={a.ini - 4} tamanho={116} />
      <Placar texto="R$ 197" em={cento - 8} y={760} tam={180} />
      <Placar texto="6x" em={seis - 4} y={1060} tam={140} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1250, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 64, color: '#5A4210', opacity: interpolate(f, [juros, juros + 8], [0, 1], CLAMP) }}>sem juros no cartão</div>
      <Peca src="tacas_brinde" x={540} y={1560} tamanho={420} em={seis + 10} de="baixo" />
      <Explosao em={seis + 14} x={540} y={1450} n={30} />
      <Poeira n={36} />
      <Efeito nome="whoosh" em={cento - 8} volume={0.35} />
      <Efeito nome="ding" em={cento + 16} volume={0.45} />
      <Efeito nome="pop" em={seis + 10} volume={0.35} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

const Fecho92: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  return (
    <FundoMarca a={CHAMPANHE}>
      <Bokeh cor="255,255,255" forca={1.2} />
      <TituloAno texto="Feliz 2027. / *O ano da sua vaga.*" em={a.ini - 4} tamanho={104} />
      <Raios em={a.ini} x={540} y={1060} cor="255,255,255" />
      <Peca src="confetes_dourados" x={540} y={1000} tamanho={1050} em={a.ini + 4} de="zoom" sombra={false} flutua={0.3} />
      <Peca src="capi_festa" x={540} y={1060} tamanho={620} em={a.ini} de="baixo" brilho="rgba(255,255,255,0.7)" />
      <BotaoSite em={quando(a, 'fuzi')} y={1440} cor="#C9972E" sombra="#8F5E12" />
      <Rodape claro />
      <Poeira />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

/* ================================================================================================
   v93 · A meta que muda a vida (Ano Novo, branco e dourado)
   ================================================================================================ */
/** Página de agenda premium: as metas comuns são escritas e a que importa é marcada com marca-texto dourado. */
const Pagina: React.FC<{ em: number; metas: { em: number; t: string }[]; grande: number }> = ({ em, metas, grande }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 15, stiffness: 80 });
  const g = interpolate(f, [grande, grande + 16], [0, 100], CLAMP);
  return (
    <div style={{ position: 'absolute', left: 150, top: 660, width: 800, height: 840, perspective: 1800, transform: `translateY(${(1 - m) * 1200}px) rotate(${-2 + (1 - m) * 8}deg)` }}>
      <div style={{ position: 'absolute', inset: 0, transform: `rotateY(${(1 - m) * -50}deg)`, transformOrigin: '0 50%' }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: '10px 30px 30px 10px', background: 'linear-gradient(160deg, #FFFFFF, #F7F1E4)', boxShadow: '0 50px 90px rgba(120,85,25,0.3)' }} />
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 34, borderRadius: '10px 0 0 10px', background: 'linear-gradient(90deg, #C99432, #F3D27A, #C99432)' }} />
        <div style={{ position: 'absolute', left: 80, top: 70, fontFamily: fonte.display, fontWeight: 800, fontSize: 64, ...DOURADO_TEXTO }}>Metas 2027</div>
        {metas.map((mt, i) => {
          const w = interpolate(f, [mt.em, mt.em + 12], [0, 100], CLAMP);
          return (
            <div key={mt.t} style={{ position: 'absolute', left: 80, top: 190 + i * 108, height: 100, display: 'flex', alignItems: 'center', gap: 24, fontFamily: MAO, fontWeight: 700, fontSize: 52, color: '#8C8270', clipPath: `inset(-10px ${100 - w}% -10px 0)`, opacity: f >= grande ? 0.45 : 1, borderBottom: '2px solid rgba(201,151,46,0.22)', right: 50 }}>
              <div style={{ width: 46, height: 46, borderRadius: 12, border: '4px solid #D9CBA8' }} />
              {mt.t}
            </div>
          );
        })}
        {f >= grande - 1 ? (
          <div style={{ position: 'absolute', left: 56, right: 40, top: 190 + metas.length * 108 + 40, height: 120 }}>
            <div style={{ position: 'absolute', left: 0, top: 18, bottom: 18, width: `${g}%`, background: 'linear-gradient(90deg, rgba(243,210,122,0.85), rgba(226,176,74,0.85))', borderRadius: 14 }} />
            <div style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center', gap: 20, paddingLeft: 24, fontFamily: MAO, fontWeight: 700, fontSize: 54, color: '#3B2A08', whiteSpace: 'nowrap', clipPath: `inset(-10px ${100 - g}% -10px 0)` }}>
              <svg width={56} height={56} viewBox="0 0 50 50"><path d="M8 26 L21 38 L43 12" fill="none" stroke="#7A0C1F" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></svg>
              A meta que muda a vida
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

const Gancho93: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const lista = quando(a, 'lista');
  const muda = quando(a, 'muda');
  return (
    <FundoMarca a={ANO}>
      <Bokeh cor="226,176,74" forca={0.8} />
      <TituloAno texto="A lista de metas / *de todo fim de ano.*" em={a.ini} tamanho={96} />
      <Peca src="agenda_2027" x={170} y={1640} tamanho={380} em={a.ini + 2} de="esquerda" giro={-14} desfoque={2} />
      <Pagina em={lista - 14} grande={muda} metas={[{ em: lista + 2, t: 'Academia' }, { em: lista + 10, t: 'Ler mais' }, { em: lista + 18, t: 'Viajar' }]} />
      <Peca src="capi_festa" x={890} y={1640} tamanho={330} em={muda + 2} de="baixo" />
      <Peca src="brilho_dourado" x={920} y={1180} tamanho={130} em={muda + 8} de="zoom" sombra={false} />
      <Poeira n={30} />
      <Efeito nome="whoosh" em={lista - 14} volume={0.35} />
      <Efeito nome="ding" em={muda} volume={0.45} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

/** A meta no centro, num medalhão dourado, e o que ela traz em volta. */
const Meta93: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, a.ini + 2, { damping: 12, stiffness: 90 });
  const itens: { icone: Nome3D; texto: string; em: number }[] = [
    { icone: 'icone_cadeado', texto: 'Estabilidade', em: quando(a, 'estabilidade') },
    { icone: 'icone_calendario', texto: 'Salário em dia', em: quando(a, 'salario') },
    { icone: 'icone_localizacao', texto: 'Carreira na sua cidade', em: quando(a, 'carreira') },
  ];
  return (
    <FundoMarca a={CHAMPANHE}>
      <Bokeh cor="255,255,255" forca={1.1} />
      <TituloAno texto="Passar no concurso da / *Prefeitura de Palmital.*" em={a.ini - 4} tamanho={88} />
      <Raios em={a.ini + 4} x={540} y={1000} cor="255,255,255" />
      <div style={{ position: 'absolute', left: 540 - 200, top: 1000 - 200, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #FFF6D6, #E9BD5A 45%, #A87420 80%)', boxShadow: '0 40px 80px rgba(120,80,15,0.4), inset 0 -14px 30px rgba(0,0,0,0.18), inset 0 10px 20px rgba(255,255,255,0.6)', transform: `scale(${m}) rotate(${(1 - m) * -40}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', inset: 26, borderRadius: '50%', border: '4px solid rgba(255,255,255,0.55)' }} />
        <Img src={staticFile('img/marca3d/icone_alvo.png')} style={{ width: 230, height: 230, objectFit: 'contain' }} />
      </div>
      {itens.map((it, i) => (
        <Etiqueta key={it.texto} {...it} x={190} y={1290 + i * 150} largura={700} letra={42} de={i % 2 ? 'direita' : 'esquerda'} claro />
      ))}
      <Poeira n={30} />
      <Efeito nome="ding" em={a.ini + 2} volume={0.4} />
      {itens.map((it) => <Efeito key={it.texto} nome="pop" em={it.em} volume={0.3} />)}
      <AvisoMarca claro />
    </FundoMarca>
  );
};

/** Linha do plano: sete dias em medalhões dourados que acendem ao longo de uma linha que se desenha. */
const Plano93: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const plano = quando(a, 'plano', 1);
  const todo = quando(a, 'todo');
  const linha = interpolate(f, [plano, todo + 30], [0, 1], CLAMP);
  const dias = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  const passo = Math.max(4, (todo + 24 - plano) / 7);
  return (
    <FundoMarca a={ANO}>
      <Bokeh cor="226,176,74" forca={0.8} />
      <TituloAno texto="Meta sem plano / *é só desejo.*" em={a.ini - 4} sai={plano - 8} tamanho={112} />
      <TituloAno texto="O plano: um pouco / *todo dia.*" em={plano} tamanho={108} />
      <div style={{ position: 'absolute', left: 110, right: 110, top: 1045, height: 10, borderRadius: 5, background: '#EADFC6' }}>
        <div style={{ width: `${linha * 100}%`, height: '100%', borderRadius: 5, background: 'linear-gradient(90deg, #C99432, #F3D27A)', boxShadow: '0 0 20px rgba(226,176,74,0.8)' }} />
      </div>
      {dias.map((d, i) => {
        const x = 110 + (i * (1080 - 220)) / 6;
        const k = mola(f, fps, plano + 4 + i * passo, { damping: 11, stiffness: 170 });
        return (
          <div key={d} style={{ position: 'absolute', left: x - 56, top: 994, width: 112, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
            <div style={{ width: 112, height: 112, borderRadius: 56, background: k > 0.5 ? 'radial-gradient(circle at 35% 30%, #FFF6D6, #E9BD5A 50%, #A87420)' : '#F3ECDC', boxShadow: k > 0.5 ? '0 14px 30px rgba(140,95,20,0.35), 0 0 30px rgba(255,210,120,0.6)' : 'inset 0 0 0 3px #E3D6B6', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.7 + 0.3 * k})` }}>
              {k > 0.5 ? <svg width={54} height={54} viewBox="0 0 50 50"><path d="M8 26 L21 38 L43 12" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
            </div>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 36, color: '#5A4210' }}>{d}</div>
          </div>
        );
      })}
      <Peca src="ampulheta_dourada" x={540} y={1500} tamanho={380} em={plano + 6} de="baixo" brilho="rgba(255,220,140,0.5)" />
      <Poeira n={30} />
      <Efeito nome="whoosh" em={plano} volume={0.35} />
      <Efeito nome="ding" em={todo + 10} volume={0.4} />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

const App93: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const t = { tri: quando(a, 'trilha'), que: quando(a, 'questoes'), rev: quando(a, 'revisao'), sim: quando(a, 'simulados') };
  const itens: { icone: Nome3D; texto: string; em: number }[] = [
    { icone: 'icone_especificos_cargo', texto: 'Trilha do seu cargo', em: t.tri },
    { icone: 'icone_acerto', texto: 'Questões da FAU explicadas', em: t.que },
    { icone: 'icone_revisao', texto: 'Revisão do que errou', em: t.rev },
    { icone: 'icone_simulados', texto: 'Simulados iguais à prova', em: t.sim },
  ];
  return (
    <FundoMarca a={CHAMPANHE}>
      <Bokeh cor="255,255,255" forca={1.1} />
      <TituloAno texto="O app monta / *esse plano pra você.*" em={a.ini} tamanho={100} />
      <Celular
        modelo="cel-esquerda"
        x={760}
        y={1230}
        largura={460}
        em={a.ini - 6}
        de="direita"
        telas={[
          { em: 0, src: 'telas/real-trilha.png' },
          { em: t.que, src: 'telas/real-acerto.png' },
          { em: t.rev, src: 'telas/real-revisao.png' },
          { em: t.sim, src: 'telas/real-simulado.png' },
        ]}
      />
      {itens.map((it, i) => (
        <Etiqueta key={it.texto} {...it} x={40} y={880 + i * 160} largura={460} letra={34} de="esquerda" claro />
      ))}
      <Peca src="agenda_2027" x={180} y={1620} tamanho={300} em={a.ini + 8} de="baixo" giro={-12} desfoque={1} />
      <Poeira n={24} />
      {itens.map((it) => <Efeito key={it.texto} nome="pop" em={it.em} volume={0.3} />)}
      <AvisoMarca claro />
    </FundoMarca>
  );
};

/** Seis medalhas douradas (as parcelas) que caem e acendem sob o cartão do preço. */
const Medalhas: React.FC<{ em: number }> = ({ em }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1360, display: 'flex', justifyContent: 'center', gap: 18 }}>
      {Array.from({ length: 6 }, (_, i) => {
        const k = mola(f, fps, em + i * 4, { damping: 10, stiffness: 180 });
        return (
          <div key={i} style={{ width: 130, height: 130, borderRadius: 65, background: 'radial-gradient(circle at 35% 30%, #FFF6D6, #E9BD5A 50%, #A87420)', boxShadow: '0 16px 30px rgba(140,95,20,0.35), inset 0 -6px 12px rgba(0,0,0,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 48, color: '#4A3208', opacity: Math.min(1, k * 2), transform: `translateY(${(1 - k) * -300}px) rotate(${(1 - k) * 90}deg)` }}>{i + 1}x</div>
        );
      })}
    </div>
  );
};

const Oferta93: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cento = quando(a, 'cento');
  const seis = quando(a, 'seis');
  const juros = quando(a, 'juros');
  const entra = Math.min(cento - 6, a.ini + 14);
  const c = mola(f, fps, entra, { damping: 13, stiffness: 90 });
  return (
    <FundoMarca a={ANO}>
      <Bokeh cor="226,176,74" />
      <TituloAno texto={OFERTA} tamanho={76} em={a.ini} />
      <Raios em={cento - 4} x={540} y={1000} cor="226,176,74" />
      {f >= entra - 1 ? (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 760, display: 'flex', justifyContent: 'center', opacity: Math.min(1, c * 2), transform: `translateY(${(1 - c) * 200}px) scale(${0.8 + 0.2 * c})` }}>
          <CartaoPreco seis={seis + 26} escuro />
        </div>
      ) : null}
      <Medalhas em={seis} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1540, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 56, color: '#5A4210', opacity: interpolate(f, [juros, juros + 8], [0, 1], CLAMP) }}>sem juros no cartão</div>
      <Poeira n={30} />
      <Efeito nome="whoosh" em={cento - 6} volume={0.35} />
      {Array.from({ length: 6 }, (_, i) => <Efeito key={i} nome="pop" em={seis + i * 4} volume={0.2} />)}
      <AvisoMarca claro />
    </FundoMarca>
  );
};

const Fecho93: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  return (
    <FundoMarca a={CHAMPANHE}>
      <Bokeh cor="255,255,255" forca={1.2} />
      <TituloAno texto="2027: / *a meta é a vaga.*" em={a.ini - 4} tamanho={116} />
      <Raios em={a.ini} x={540} y={1060} cor="255,255,255" />
      <Peca src="confetes_dourados" x={540} y={1000} tamanho={1050} em={a.ini + 4} de="zoom" sombra={false} flutua={0.3} />
      <Peca src="capi_festa" x={540} y={1060} tamanho={620} em={a.ini} de="baixo" brilho="rgba(255,255,255,0.7)" />
      <BotaoSite em={quando(a, 'fuzi')} y={1440} cor="#C9972E" sombra="#8F5E12" />
      <Rodape claro />
      <Poeira />
      <AvisoMarca claro />
    </FundoMarca>
  );
};

export const V90 = { cenas: { gancho: Gancho90, presente: Presente90, app: App90, oferta: Oferta90, fecho: Fecho90, marca: CenaMarcaSite }, transicoes: [luzQuente()] };
export const V91 = { cenas: { gancho: Gancho91, pedido: Pedido91, virada: Virada91, app: App91, oferta: Oferta91, fecho: Fecho91, marca: CenaMarcaSite }, transicoes: [luzQuente()] };
export const V92 = { cenas: { gancho: Gancho92, escolha: Escolha92, app: App92, oferta: Oferta92, fecho: Fecho92, marca: CenaMarcaSite }, transicoes: [luzQuente(), chicote()] };
export const V93 = { cenas: { gancho: Gancho93, meta: Meta93, plano: Plano93, app: App93, oferta: Oferta93, fecho: Fecho93, marca: CenaMarcaSite }, transicoes: [luzQuente()] };
