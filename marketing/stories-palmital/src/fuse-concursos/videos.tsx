// Fuse Concursos (perfil de notícias): motions sem narração. O número vem primeiro e a fita da logo troca as cenas.
import React from 'react';
import { AbsoluteFill, Composition, Html5Audio, Img, interpolate, registerRoot, Sequence, spring, staticFile, useCurrentFrame, delayRender, continueRender } from 'remotion';

const FPS = 30;
const K = { marinho: '#020B2B', azul: '#0638BF', ciano: '#12D8F0', verde: '#12F0A8', roxo: '#2B0A8F', branco: '#FFFFFF' };
const CL = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const mola = (f: number, em: number, d = 17, s = 170) => (f <= em ? 0 : spring({ frame: f - em, fps: FPS, config: { damping: d, stiffness: s, mass: 0.8 } }));
const fim = (k: number) => 1 - (1 - k) ** 4;
const espera = delayRender('fontes');
Promise.all([['Baloo', '800', 'baloo-800'], ['Nunito', '900', 'nunito-900']].map(async ([n, w, a]) => { const t = new FontFace(n, `url(${staticFile(`fonts/${a}.woff2`)})`, { weight: w }); await t.load(); document.fonts.add(t); })).then(() => continueRender(espera));

/** Texto que nasce de trás de uma linha, palavra a palavra. "/" quebra a linha; *palavra* recebe o destaque. */
const Texto: React.FC<{ t: string; em: number; y: number; tam: number; cor: string; forte?: string; lh?: number; fonte?: 'Baloo' | 'Nunito'; passo?: number }> = ({ t, em, y, tam, cor, forte = K.ciano, lh = 1, fonte = 'Baloo', passo = 2 }) => {
  const f = useCurrentFrame(); let n = 0;
  return (
    <div style={{ position: 'absolute', left: 80, top: y, fontFamily: fonte, fontWeight: fonte === 'Baloo' ? 800 : 900, fontSize: tam, lineHeight: lh, letterSpacing: '-0.025em', color: cor, whiteSpace: 'nowrap' }}>
      {t.split('/').map((l, i) => (
        <div key={i} style={{ display: 'flex', gap: '0.24em' }}>
          {l.trim().split(' ').map((p, k) => { const m = mola(f, em + n++ * passo); return (
            <span key={k} style={{ display: 'inline-block', overflow: 'hidden', padding: '0.18em 0.06em 0.22em', margin: '-0.18em -0.06em -0.22em' }}>
              <span style={{ display: 'inline-block', transform: `translateY(${(1 - m) * 140}%)`, filter: m < 0.9 ? `blur(${(1 - m) * 9}px)` : undefined, color: p.includes('*') ? forte : undefined }}>{p.replaceAll('*', '')}</span>
            </span>); })}
        </div>
      ))}
    </div>
  );
};
/** Número que corre até o valor em ~14 quadros, assenta com mola e segue crescendo devagar. */
const Conta: React.FC<{ n: number; em: number; y: number; tam: number; cor: string; pre?: string }> = ({ n, em, y, tam, cor, pre }) => {
  const f = useCurrentFrame(); const m = mola(f, em, 14, 150); const v = Math.round(n * interpolate(f, [em - 4, em + 14], [0.35, 1], { ...CL, easing: fim }));
  return (
    <div style={{ position: 'absolute', left: 74, top: y, transformOrigin: '0 60%', transform: `translateY(${(1 - m) * 260}px) scale(${(0.86 + 0.14 * m) * (1 + Math.max(0, f - em) * 0.0006)})`, opacity: Math.min(1, m * 4), filter: m < 0.9 ? `blur(${(1 - m) * 14}px)` : undefined, fontFamily: 'Baloo', fontWeight: 800, fontSize: tam, lineHeight: 1, letterSpacing: '-0.055em', fontVariantNumeric: 'tabular-nums', color: cor, whiteSpace: 'nowrap' }}>
      {pre ? <span style={{ fontSize: tam * 0.42, letterSpacing: '-0.02em', verticalAlign: '0.62em', marginRight: 16 }}>{pre}</span> : null}{v.toLocaleString('pt-BR')}
    </div>
  );
};
const Prazo: React.FC<{ t: string; em: number; y: number; fundo: string; cor: string }> = ({ t, em, y, fundo, cor }) => {
  const f = useCurrentFrame(); const m = mola(f, em, 18, 190);
  return <div style={{ position: 'absolute', left: 80, top: y, padding: '20px 40px 16px', borderRadius: 26, background: fundo, color: cor, fontFamily: 'Baloo', fontWeight: 800, fontSize: 76, lineHeight: 1.1, letterSpacing: '-0.02em', whiteSpace: 'nowrap', clipPath: `inset(0 ${(1 - m) * 100}% 0 0 round 26px)` }}>{t}</div>;
};
/** O "C" da logo, enorme e cortado pela borda, girando devagar atrás do texto. */
const Anel: React.FC<{ x: number; y: number; w: number; giro?: number; em?: number; op?: number }> = ({ x, y, w, giro = 0, em = 0, op = 1 }) => {
  const f = useCurrentFrame(); const m = mola(f, em, 20, 90);
  return <Img src={staticFile('img/simbolo.png')} style={{ position: 'absolute', left: x, top: y, width: w, opacity: op, transform: `rotate(${giro + (1 - m) * -70 + (f - em) * 0.14}deg) scale(${0.7 + 0.3 * m})` }} />;
};

type Cena = { dur: number; cor: string; no: (em: number) => React.ReactNode };
/** Três faixas da fita varrem a tela na diagonal; a cena nova já está atrás delas. */
const Fita: React.FC<{ em: number; lado: number }> = ({ em, lado }) => {
  const f = useCurrentFrame(); if (f < em - 9 || f > em + 12) return null;
  return <AbsoluteFill style={{ overflow: 'hidden' }}>{[K.verde, K.ciano, K.azul].map((c, i) => {
    const k = interpolate(f, [em - 9 + i * 2, em + 7 + i * 2], [0, 1], { ...CL, easing: (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2) });
    return <div key={i} style={{ position: 'absolute', left: -900, top: -700, width: 2900, height: 1500, background: c, transform: `rotate(${lado * -28}deg) translateY(${2900 - k * 5000 + i * 90}px)` }} />;
  })}</AbsoluteFill>;
};
const claro = (c: string) => c === K.branco || c === K.ciano || c === K.verde;
const FECHO = 84;
const Fecho: React.FC<{ em: number; t: string }> = ({ em, t }) => {
  const f = useCurrentFrame(); const m = mola(f, em + 2, 14, 120); const b = mola(f, em + 22, 12, 190); const p = 1 + 0.03 * Math.sin((f - em) / 5);
  return <>
    <Img src={staticFile('img/logo.webp')} style={{ position: 'absolute', left: 140, width: 800, top: 330, transform: `scale(${0.6 + 0.4 * m})`, opacity: Math.min(1, m * 3) }} />
    <Texto t={t} em={em + 6} y={760} tam={114} cor={K.marinho} forte={K.azul} />
    <div style={{ position: 'absolute', left: 80, top: 1190, padding: '30px 56px 24px', borderRadius: 34, background: K.azul, color: '#fff', fontFamily: 'Baloo', fontWeight: 800, fontSize: 82, lineHeight: 1.1, letterSpacing: '-0.02em', transform: `scale(${b * p})` }}>@fuseconcursos</div>
  </>;
};
const criar = (cs: Cena[], fecho: string, trilha: string) => {
  const inis = cs.reduce<number[]>((a, c) => [...a, a[a.length - 1] + c.dur], [0]); const total = inis[cs.length] + FECHO;
  const todas = [...cs, { dur: FECHO, cor: K.branco, no: (em: number) => <Fecho em={em} t={fecho} /> }];
  const V: React.FC = () => {
    const f = useCurrentFrame(); const i = inis.reduce((a, q, j) => (f >= q ? j : a), 0); const c = todas[i];
    return (
      <AbsoluteFill style={{ background: c.cor, overflow: 'hidden' }}>
        <AbsoluteFill style={{ transform: `scale(${1 + (f - inis[i]) * 0.00035})` }}>{c.no(i === 0 ? -16 : inis[i] - 3)}</AbsoluteFill>
        {i < cs.length ? <div style={{ position: 'absolute', left: 80, top: 210, display: 'flex', alignItems: 'center', gap: 18, fontFamily: 'Nunito', fontWeight: 900, fontSize: 42, color: claro(c.cor) ? K.marinho : '#fff' }}>
          <span style={{ width: 82, height: 82, borderRadius: 24, background: '#fff', display: 'grid', placeItems: 'center' }}><Img src={staticFile('img/simbolo.png')} style={{ width: 56 }} /></span>Fuse Concursos</div> : null}
        {inis.slice(1).map((q, j) => <Fita key={q} em={q} lado={j % 2 ? -1 : 1} />)}
        <Img src={staticFile('img/grao.png')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.05, mixBlendMode: 'overlay' }} />
        {inis.map((q, j) => <React.Fragment key={j}>
          {j ? <Sequence from={q - 8} layout="none"><Html5Audio src={staticFile('audio/ar.wav')} volume={0.5} /></Sequence> : null}
          <Sequence from={q + 3} layout="none"><Html5Audio src={staticFile(j === cs.length ? 'audio/acerto.wav' : 'audio/baque.wav')} volume={0.5} /></Sequence>
        </React.Fragment>)}
        <Html5Audio src={staticFile(`audio/${trilha}.wav`)} volume={(q) => interpolate(q, [0, 4, total - 24, total - 2], [0.4, 0.75, 0.75, 0], CL)} />
      </AbsoluteFill>
    );
  };
  return { V, total };
};

/* Vagas de uma prefeitura */
const cidade = (nome: string, uf: string, vagas: number, prazo: string, cor: string, extra?: string, dur = 66): Cena => ({ dur, cor, no: (em) => {
  const c = claro(cor); const t = c ? K.marinho : '#fff'; const d = c ? K.azul : cor === K.azul ? K.verde : K.ciano;
  return <>
    <Anel x={600} y={1160} w={880} giro={vagas % 60} em={em} op={cor === K.ciano ? 0.55 : 1} />
    <Texto t={`${nome}-${uf}`} em={em} y={390} tam={nome.length > 15 ? 92 : 108} cor={t} />
    <Conta n={vagas} em={em + 1} y={540} tam={vagas > 999 ? 370 : 500} cor={d} />
    <Texto t="vagas" em={em + 5} y={vagas > 999 ? 900 : 1010} tam={170} cor={t} />
    {extra ? <Texto t={extra} em={em + 9} y={vagas > 999 ? 1150 : 1230} tam={80} fonte="Nunito" cor={t} forte={d} /> : null}
    <Prazo t={prazo} em={em + 12} y={1360} fundo={c ? K.marinho : '#fff'} cor={c ? '#fff' : K.marinho} />
  </>;
} });

/* M1 · 3.764 vagas em 5 prefeituras */
const LISTA: [string, string, string][] = [['Jandira-SP', '1.380', '4/1'], ['Campina Grande-PB', '1.005', '20/1'], ['Sena Madureira-AC', '532', '13/1'], ['Santa Luzia-MG', '454', '15/1'], ['Barra do Garças-MT', '393', '7/1']];
const Lista: React.FC<{ em: number }> = ({ em }) => { const f = useCurrentFrame(); return <>
  <Texto t="*Salve* esta lista." em={em} y={380} tam={124} cor={K.marinho} forte={K.azul} />
  {LISTA.map(([n, v, p], i) => { const m = mola(f, em + 3 + i * 3, 18, 170); return (
    <div key={n} style={{ position: 'absolute', left: 80, right: 80, top: 590 + i * 178, height: 158, padding: '0 34px', borderRadius: 30, background: i % 2 ? '#EAF1FF' : '#DDFBF6', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transform: `translateX(${(1 - m) * (i % 2 ? 1100 : -1100)}px)`, color: K.marinho }}>
      <div><div style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: 62, lineHeight: 1.05, letterSpacing: '-0.02em' }}>{n}</div><div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 40 }}>inscrição até {p}</div></div>
      <div style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: 104, lineHeight: 1, letterSpacing: '-0.04em', color: K.azul, paddingTop: 10 }}>{v}</div>
    </div>); })}
</>; };
const M1 = criar([
  { dur: 72, cor: K.marinho, no: (em) => <><Anel x={520} y={1220} w={960} giro={20} em={em} /><Conta n={3764} em={em} y={450} tam={370} cor={K.verde} /><Texto t="vagas abertas/em 5 prefeituras." em={em + 5} y={850} tam={122} cor="#fff" /></> },
  cidade('Barra do Garças', 'MT', 393, 'Até 7/1', K.branco),
  cidade('Santa Luzia', 'MG', 454, 'Até 15/1', K.azul),
  cidade('Sena Madureira', 'AC', 532, 'Até 13/1', K.ciano),
  cidade('Campina Grande', 'PB', 1005, 'Até 20/1', K.marinho),
  cidade('Jandira', 'SP', 1380, 'Só até 4/1', K.azul, undefined, 72),
  { dur: 126, cor: K.branco, no: (em) => <Lista em={em} /> },
], 'Siga e veja/os próximos/*antes.*', 'trilha1');

/* M2 · três concursos de guarda municipal */
const guarda = (nome: string, uf: string, vagas: string, sal: number, extra: string, prazo: string, cor: string): Cena => ({ dur: 90, cor, no: (em) => {
  const c = claro(cor); const t = c ? K.marinho : '#fff'; const d = c ? K.azul : cor === K.azul ? K.verde : K.ciano;
  return <>
    <Anel x={620} y={1330} w={820} giro={sal % 70} em={em} />
    <Texto t={nome.length > 15 ? `${nome.replace(' ', '/')}-${uf}` : `${nome}-${uf}`} em={em} y={nome.length > 15 ? 350 : 390} tam={nome.length > 15 ? 108 : 112} cor={t} lh={0.98} />
    <Conta n={sal} em={em + 1} y={610} tam={305} cor={d} pre="R$" />
    <Texto t={extra} em={em + 6} y={945} tam={62} fonte="Nunito" cor={t} forte={d} />
    <Texto t={`*${vagas}* vagas`} em={em + 9} y={1060} tam={180} cor={t} forte={d} />
    <Prazo t={prazo} em={em + 13} y={1360} fundo={c ? K.marinho : '#fff'} cor={c ? '#fff' : K.marinho} />
  </>;
} });
const M2 = criar([
  { dur: 78, cor: K.azul, no: (em) => <><Anel x={520} y={1330} w={920} giro={40} em={em} /><Conta n={390} em={em} y={420} tam={490} cor={K.verde} /><Texto t="vagas para/*guarda* *municipal,*/com nível médio." em={em + 5} y={910} tam={118} cor="#fff" forte={K.verde} /></> },
  guarda('Angra dos Reis', 'RJ', '200', 3872, 'por mês, 35 horas semanais', 'Só até 5/1', K.branco),
  guarda('Campinas', 'SP', '100', 3796, '+ R$ 2.150 de vale-alimentação', 'Até 8/1', K.marinho),
  guarda('Balneário Camboriú', 'SC', '90', 3768, 'por mês, 40 horas semanais', 'De 5/1 a 3/2', K.branco),
], 'Conhece quem/quer ser guarda?/*Marque* *aqui.*', 'trilha2');

/* M3 · Banco Central, nível médio */
const M3 = criar([
  { dur: 66, cor: K.marinho, no: (em) => <><Anel x={520} y={1230} w={920} giro={10} em={em} /><Conta n={8300} em={em} y={460} tam={315} cor={K.verde} pre="R$" /><Texto t="por mês, com/*nível* *médio.*" em={em + 5} y={840} tam={140} cor="#fff" /></> },
  { dur: 66, cor: K.branco, no: (em) => <><Anel x={480} y={1180} w={960} giro={50} em={em} /><Texto t="É no/*Banco*/*Central.*" em={em} y={420} tam={230} lh={0.95} cor={K.marinho} forte={K.azul} /></> },
  { dur: 66, cor: K.azul, no: (em) => <><Anel x={620} y={1310} w={860} giro={80} em={em} /><Conta n={50} em={em} y={420} tam={620} cor={K.verde} /><Texto t="vagas de/Técnico" em={em + 5} y={1000} tam={160} cor="#fff" /></> },
  { dur: 72, cor: K.branco, no: (em) => <><Anel x={620} y={1350} w={820} giro={30} em={em} /><Texto t="A taxa é de" em={em} y={400} tam={130} cor={K.marinho} /><Conta n={70} em={em + 1} y={570} tam={500} cor={K.azul} pre="R$" /><Texto t="Prova prevista:/*11* *de* *abril.*" em={em + 8} y={1100} tam={118} cor={K.marinho} forte={K.azul} /></> },
  { dur: 84, cor: K.marinho, no: (em) => <><Anel x={580} y={1270} w={860} giro={60} em={em} /><Texto t="Inscrição/*abre* *hoje,*/às 16h." em={em} y={410} tam={200} lh={0.96} cor="#fff" forte={K.verde} /><Prazo t="Vai até 4/2, às 18h" em={em + 12} y={1110} fundo={K.ciano} cor={K.marinho} /></> },
], 'Mande para/quem tem/*nível* *médio.*', 'trilha3');

registerRoot(() => <>{([['m1-prefeituras', M1], ['m2-guardas', M2], ['m3-banco-central', M3]] as const).map(([id, m]) => <Composition key={id} id={id} component={m.V} width={1080} height={1920} fps={FPS} durationInFrames={m.total} />)}</>);
