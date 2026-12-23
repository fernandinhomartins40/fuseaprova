// Montagem dos três anúncios 3D do Fuse Aprova (Palmital): linha do tempo pela voz, texto em DOM, som e o palco 3D contínuo.
import React from 'react';
import { AbsoluteFill, Composition, Html5Audio, Img, interpolate, random, registerRoot, Sequence, staticFile, useCurrentFrame } from 'remotion';
import f1 from './f1.json';
import f2 from './f2.json';
import f3 from './f3.json';
import { Banca, Blocos, Calendario, CapiAoLado, CelularHeroi, Cinco, Fecho, Oferta, Pergunta, Responde, Salta, TrilhaCapi, Volta, type Cena, type No } from './cenas';
import { C, type Camera, CL, FPS, mix, mola, Palco, type Parede, useArquivos, vai } from './motor';

type Fala = { nome: string; arquivo: string; segundos: number; texto: string; palavras: (string | number)[][] };
type Linha = { cenas: Record<string, Cena>; falas: (Fala & { ini: number })[]; total: number };
const montar = (falas: Fala[]): Linha => {
  let q = 5; const cenas: Linha['cenas'] = {}; const l: Linha['falas'] = [];
  for (const x of falas) {
    const ini = q; const fim = ini + Math.ceil(x.segundos * FPS);
    cenas[x.nome] = { nome: x.nome, ini, fim, w: (p, n = 0) => { const a = x.palavras.filter(([k]) => k === p)[n]; if (!a) throw new Error(`palavra "${p}" não está em ${x.nome}`); return ini + Math.round((a[1] as number) * FPS); } };
    l.push({ ...x, ini }); q = fim + 5;
  }
  return { cenas, falas: l, total: q + 42 };
};

/* Texto ------------------------------------------------------------------------------------------- */
type Man = { t: string; em: number; ate: number; claro?: boolean; tam?: number; linhas?: number[]; y?: number; faixa?: string };
/** Manchete: cada linha surge de trás de uma máscara; a parte entre * * recebe o marca-texto da marca. `linhas` = quadro de cada linha. */
const Manchete: React.FC<Man> = ({ t, em, ate, claro, tam = 96, linhas, y = 252, faixa = C.ouro }) => {
  const f = useCurrentFrame();
  if (f < em - 2 || f > ate + 8) return null;
  const s = vai(f, ate - 1, ate + 7);
  return (
    <div style={{ position: 'absolute', left: 80, right: 80, top: y, fontFamily: 'Baloo', fontWeight: 800, fontSize: tam, lineHeight: 1.06, letterSpacing: '-0.015em', color: claro ? '#fff' : C.tinta, opacity: 1 - s, transform: `translateY(${-s * 46}px)`, filter: s ? `blur(${s * 10}px)` : undefined }}>
      {t.split('/').map((linha, i) => {
        const e0 = linhas?.[i] ?? em + i * 4; const m = mola(f, e0, 17, 150);
        const forte = linha.includes('*'); const x = linha.trim();
        const partes = x.split('*');
        const marca = vai(f, e0 + 6, e0 + 19);
        return (
          <div key={i} style={{ overflow: 'hidden', padding: '0.02em 0.5em 0.13em 0.14em', margin: '-0.02em -0.5em -0.11em -0.14em', whiteSpace: 'nowrap' }}>
            <div style={{ transform: `translateY(${(1 - m) * 112}%) rotate(${(1 - m) * 4}deg)`, transformOrigin: '0 100%', filter: m < 0.75 ? `blur(${(0.75 - m) * 9}px)` : undefined }}>
              {partes.map((p, k) => k % 2 && forte ? (
                <span key={k} style={{ position: 'relative', display: 'inline-block', color: C.tinta }}>
                  <span style={{ position: 'absolute', left: '-0.1em', right: '-0.1em', top: '0.1em', bottom: '-0.02em', borderRadius: '0.16em 0.1em 0.2em 0.12em', background: faixa, transform: `scaleX(${marca}) skewX(-5deg)`, transformOrigin: '0 50%', boxShadow: '0 10px 26px rgba(4,42,48,.16)' }} />
                  <span style={{ position: 'relative', color: marca > 0.35 || !claro ? C.tinta : '#fff' }}>{p}</span>
                </span>
              ) : <span key={k} style={{ whiteSpace: 'pre' }}>{p}</span>)}
            </div>
          </div>
        );
      })}
    </div>
  );
};
/** Legenda palavra por palavra, para quem assiste sem som. */
const Legenda: React.FC<{ l: Linha; pula: string[] }> = ({ l, pula }) => {
  const f = useCurrentFrame();
  const x = l.falas.find((a) => f >= a.ini - 2 && f < a.ini + a.segundos * FPS + 3);
  if (!x || pula.includes(x.nome)) return null;
  const ps = x.texto.split(/\s+/); const t = (i: number) => x.ini + Math.round((x.palavras[i][1] as number) * FPS);
  const grupos: number[][] = [[]];
  ps.forEach((p, i) => { const g = grupos[grupos.length - 1]; g.push(i); const letras = g.reduce((s, k) => s + ps[k].length + 1, 0); if (i < ps.length - 1 && (/[,.?:]$/.test(p) || letras > 21)) grupos.push([]); });
  const gi = grupos.reduce((k, g, i) => (f >= t(g[0]) - 2 ? i : k), 0); const g = grupos[gi]; const e = mola(f, t(g[0]) - 2, 18, 220);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1668, display: 'flex', justifyContent: 'center' }}>
      <div style={{ padding: '15px 32px 17px', borderRadius: 26, background: 'rgba(4,42,48,.93)', fontFamily: 'Nunito', fontWeight: 900, fontSize: 49, letterSpacing: '-0.01em', display: 'flex', gap: 13, transform: `scale(${0.9 + 0.1 * e})`, opacity: Math.min(1, e * 2), boxShadow: '0 14px 34px rgba(4,42,48,.28)' }}>
        {g.map((i) => <span key={i} style={{ color: f >= t(i) - 1 ? (i === g[g.length - 1] || f < t(i + 1 < ps.length ? i + 1 : i) - 1 ? C.ouro : '#fff') : 'rgba(255,255,255,.55)' }}>{ps[i]}</span>)}
      </div>
    </div>
  );
};
const Acabamento: React.FC<{ avisoClaro: (f: number) => boolean; texto?: string }> = ({ avisoClaro, texto }) => {
  const f = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, transparent 56%, rgba(4,42,48,.26) 100%)' }} />
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile('img/grao.png')})`, backgroundPosition: `${Math.floor(random(`x${f}`) * 512)}px ${Math.floor(random(`y${f}`) * 512)}px`, mixBlendMode: 'overlay', opacity: 0.075 }} />
      <div style={{ position: 'absolute', left: 80, right: 80, bottom: 40, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 700, fontSize: 22, color: avisoClaro(f) ? 'rgba(255,255,255,.78)' : 'rgba(4,42,48,.74)' }}>{texto ?? 'Empresa privada, sem vínculo com a Prefeitura de Palmital nem com a banca.'}</div>
    </>
  );
};
/** Selo do topo: a marca e o concurso em todo quadro (menos no fecho, que tem o logo grande). */
const Selo: React.FC<{ ate: number }> = ({ ate }) => {
  const f = useCurrentFrame(); if (f > ate) return null; const m = mola(f, -8, 16, 150);
  const caixa: React.CSSProperties = { height: 92, borderRadius: 28, display: 'flex', alignItems: 'center', boxShadow: '0 10px 28px rgba(4,42,48,.2)' };
  return (
    <div style={{ position: 'absolute', left: 80, right: 80, top: 118, display: 'flex', gap: 16, opacity: m * (1 - vai(f, ate - 8, ate)), transform: `translateY(${(1 - m) * -40}px)` }}>
      <div style={{ ...caixa, padding: '0 22px', background: '#fff' }}><Img src={staticFile('img/logo.png')} style={{ height: 74, display: 'block' }} /></div>
      <div style={{ ...caixa, padding: '0 30px', background: C.petroleo, border: '3px solid rgba(255,255,255,.28)', color: '#fff', fontFamily: 'Nunito', fontWeight: 900, fontSize: 38, letterSpacing: '-0.01em' }}>Concurso de Palmital</div>
    </div>
  );
};
const Url: React.FC<{ em: number; claro?: boolean }> = ({ em, claro }) => {
  const f = useCurrentFrame(); if (f < em) return null; const m = mola(f, em, 15, 150);
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 1648, textAlign: 'center', fontFamily: 'Baloo', fontWeight: 800, fontSize: 62, letterSpacing: '-0.01em', color: claro ? '#fff' : C.tinta, opacity: Math.min(1, m * 1.6), transform: `translateY(${(1 - m) * 40}px)` }}>fuseaprova.com.br</div>;
};

/* Som --------------------------------------------------------------------------------------------------- */
type Som = [nome: string, em: number, vol: number];
const Sons: React.FC<{ l: Linha; sons: Som[]; trilha: string }> = ({ l, sons, trilha }) => {
  const vol = (q: number) => {
    let perto = 9; for (const x of l.falas) { const [a, b] = [x.ini, x.ini + x.segundos * FPS]; perto = Math.min(perto, q < a ? a - q : q > b ? q - b : 0); }
    return interpolate(perto, [0, 9], [0.1, 0.3], CL) * interpolate(q, [0, 6, l.total - 28, l.total - 2], [0.6, 1, 1, 0], CL);
  };
  return <>{l.falas.map((x) => <Sequence key={x.nome} from={x.ini} layout="none"><Html5Audio src={staticFile(x.arquivo)} /></Sequence>)}{sons.map(([n, em, v], i) => <Sequence key={i} from={Math.max(0, Math.round(em))} layout="none"><Html5Audio src={staticFile(`audio/sfx/${n}.wav`)} volume={v} /></Sequence>)}<Html5Audio src={staticFile(trilha)} volume={vol} /></>;
};

const BASE = ['simbolo', 'logo', 'capi_celebrando', 'capi_incentivando', 'capi_boas_vindas'].map((n) => `img/${n}.png`).concat(['inicio', 'questao', 'marcada', 'acerto'].map((n) => `telas/${n}.png`));
type Def = { l: Linha; imagens: string[]; paredes: Parede[]; claras: number[]; olho: (f: number) => Camera; cena3d: React.ReactNode; textos: Man[]; sons: Som[]; trilha: string; url: number; urlClaro?: boolean; aviso?: string; pula?: string[] };
const criar = (d: Def): React.FC => function Video() {
  const f = useCurrentFrame(); const im = useArquivos([...BASE, ...d.imagens]);
  // `claras`: índices das paredes escuras, onde o texto é branco
  const claro = (q: number) => { let k = 0; d.paredes.forEach((p, i) => { if (q >= p.em + 9) k = i; }); return d.claras.includes(k); };
  if (!im) return null;
  const fecho = d.l.cenas.fecho.ini - 6;
  return (
    <AbsoluteFill>
      <Palco imagens={im} paredes={d.paredes} olho={d.olho}>{d.cena3d}</Palco>
      <Acabamento avisoClaro={claro} texto={d.aviso} />
      <Selo ate={fecho} />
      {d.textos.map((t, i) => <Manchete key={i} {...t} />)}
      <Url em={d.url} claro={claro(f)} />
      <Legenda l={d.l} pula={['fecho', ...(d.pula ?? [])]} />
      <Sons l={d.l} sons={d.sons} trilha={d.trilha} />
    </AbsoluteFill>
  );
};
const tranco = (f: number, em: number, k = 0.12) => (f < em || f > em + 10 ? 0 : Math.sin((f - em) * 2.3) * (1 - (f - em) / 10) * k);

/** Frase do curso (celular e Capi) e, no "cento e noventa e sete", o preço. */
const oferta = (o: Cena) => ({
  preco: o.w('cento') - 7,
  textos: (tam = 76): Man[] => [
    { t: 'Curso preparatório pra / você *passar no concurso* / da Prefeitura de Palmital', em: o.ini - 3, linhas: [o.ini - 3, o.w('passar') - 10, o.w('concurso') - 2], ate: o.w('cento') - 11, tam },
    { t: 'O curso completo / por *apenas*', em: o.w('cento') - 8, ate: o.fim, tam: 100, claro: true },
  ],
});
const heroi = (o: Cena, tex = 'telas/inicio.png') => <><CelularHeroi cima sai={o.w('cento') - 12} passos={[{ em: 0, tex, y0: 0 }]} poses={[{ em: o.ini - 9, pos: [6, -16, 0], rot: [0.3, 2.4, 0], escala: 1 }, { em: o.ini - 8, pos: [1.55, -1.2, 0], rot: [0.02, -0.3, 0.02], escala: 1.12 }]} /><CapiAoLado em={o.ini - 2} sai={o.w('cento') - 12} pose="celebrando" /></>;
const fim = (c: Cena, faixa = C.ouro): Man => ({ t: 'Pra passar no *concurso de Palmital*', em: c.ini + 2, ate: 9999, tam: 57, y: 652, faixa });
const LEGAL = 'Curso independente, sem vínculo com a Prefeitura de Palmital nem com a banca.';

/* ---- F1 · as inscrições acabam domingo -------------------------------------------------------------------- */
const L1 = montar(f1 as Fala[]); const c1 = L1.cenas; const o1 = oferta(c1.oferta); const sete = c1.prazo.w('sete') - 4;
const V1 = criar({
  l: L1, imagens: ['telas/cargos.png', 'telas/trilha.png'], trilha: 'audio/f1/trilha.wav', aviso: `${LEGAL} Data provável da prova, conforme o edital 01/2026.`,
  paredes: [{ em: 0, cor: C.laranja }, { em: c1.vagas.ini - 9, cor: C.petroleo, de: [0, -5] }, { em: c1.cargo.ini - 8, cor: C.agua, de: [4, 0] }, { em: c1.licao.ini - 8, cor: C.ouro }, { em: c1.oferta.ini - 9, cor: C.creme, de: [0, -7] }, { em: o1.preco - 6, cor: C.petroleo, de: [0, 6] }, { em: c1.fecho.ini - 9, cor: '#1FB3B0', de: [0, 5] }],
  claras: [0, 1, 5],
  olho: (f) => { const t = vai(f, 0, 38, (k) => 1 - (1 - k) ** 3); return { z: -4 * (1 - t), x: mix(7, 0, t), y: mix(-3, 0, t) + tranco(f, sete + 6, 0.2) + tranco(f, o1.preco + 8, 0.16), rola: mix(-0.04, 0, t) }; },
  cena3d: (
    <>
      <Calendario em={-20} sai={c1.prazo.fim - 5} mes="DEZEMBRO 2026" dia={27} pe="domingo" chega={sete} jaCheio />
      <Blocos c={c1.vagas} itens={[{ n: '111', t: 'vagas', em: c1.vagas.ini - 6, cor: C.laranja, base: C.laranjaEsc, tinta: C.branco, larg: 3.2 }, { n: '49', t: 'cargos', em: c1.vagas.w('onze') + 3, cor: C.branco, base: '#BFD8D5', tinta: C.tinta, larg: 3.2 }, { n: '21/02', t: 'a prova', em: c1.vagas.w('cargos') + 6, cor: C.ouro, base: '#C98E00', tinta: C.tinta, larg: 4.4 }]} />
      <CelularHeroi sai={c1.licao.fim - 6} passos={[{ em: 0, tex: 'telas/cargos.png', y0: 0, y1: 640, de: c1.cargo.ini - 4, ate: c1.cargo.w('fuzi') }, { em: c1.cargo.w('fuzi') - 4, tex: 'telas/trilha.png', y0: 820, y1: 1180, de: c1.cargo.w('trilha') - 8, ate: c1.cargo.fim }, { em: c1.licao.ini - 4, tex: 'telas/questao.png', y0: 0 }, { em: c1.licao.w('resposta') - 2, tex: 'telas/marcada.png', y0: 0 }, { em: c1.licao.w('resposta') + 6, tex: 'telas/acerto.png', y0: 0 }]} poses={[{ em: c1.cargo.ini - 7, pos: [0, -15, 3], rot: [0.5, 2.6, 0], escala: 1 }, { em: c1.cargo.ini - 6, pos: [0, -1.2, 0.4], rot: [0.02, 0.22, 0], escala: 1.24 }, { em: c1.cargo.w('fuzi') - 6, pos: [0, -1.2, 0.4], rot: [0.02, -0.24, 0], escala: 1.26 }, { em: c1.licao.ini - 7, pos: [0, -1.2, 0.4], rot: [0.02, 6.1, 0], escala: 1.26 }, { em: c1.licao.w('cinco') - 3, pos: [0, -1.2, -2.2], rot: [0.02, 6.5, 0], escala: 1.24 }]} />
      <Salta em={c1.cargo.w('cargo') - 3} sai={c1.cargo.w('fuzi') - 6} v={{ tex: 'telas/cargos.png', x: 20, y: 1141, w: 350 }} alt={102} w={8.2} y={-3.2} cor={C.laranja} />
      <Salta em={c1.cargo.w('trilha') - 5} sai={c1.cargo.fim - 4} v={{ tex: 'telas/trilha.png', x: 18, y: 896, w: 354 }} alt={106} w={8.2} y={-4.4} cor={C.turquesa} giro={-0.06} />
      <Responde em={c1.licao.w('cinco') - 4} aperta={c1.licao.w('resposta') + 4} sai={c1.licao.fim - 6} />
      {heroi(c1.oferta)}
      <Oferta c={c1.oferta} em={o1.preco} numero={C.ouro} />
      <Fecho c={c1.fecho} pose="boas_vindas" botao={C.laranja} base={C.laranjaEsc} tinta={C.branco} />
    </>
  ),
  textos: [
    { t: 'A inscrição acaba / *neste domingo*', em: -30, ate: c1.vagas.ini - 5, claro: true, tam: 112, faixa: C.ouro },
    { t: 'No concurso / de *Palmital*', em: c1.vagas.ini - 3, ate: c1.cargo.ini - 5, claro: true, tam: 118 },
    { t: 'Escolha o seu cargo / *A trilha vem montada*', em: c1.cargo.ini - 3, linhas: [c1.cargo.ini - 3, c1.cargo.w('fuzi') - 4], ate: c1.licao.ini - 5, tam: 92, faixa: C.ouro },
    { t: 'Lição de 5 questões / *Resposta na hora*', em: c1.licao.ini - 3, linhas: [c1.licao.ini - 3, c1.licao.w('com') - 9], ate: c1.licao.w('cabe') - 6, tam: 98, faixa: '#fff' },
    { t: 'Cabe no intervalo / *do trabalho*', em: c1.licao.w('cabe') - 3, ate: c1.oferta.ini - 5, tam: 106, faixa: '#fff' },
    ...o1.textos(), fim(c1.fecho),
  ],
  url: c1.fecho.ini + 18,
  sons: [['folhear', 0, 0.5], ['impacto', sete + 4, 0.7], ['whoosh', c1.vagas.ini - 9, 0.5], ['impacto', c1.vagas.ini + 2, 0.6], ['impacto', c1.vagas.w('onze') + 11, 0.6], ['impacto', c1.vagas.w('cargos') + 14, 0.6], ['whoosh', c1.cargo.ini - 8, 0.45], ['pop', c1.cargo.w('cargo') - 2, 0.5], ['pop', c1.cargo.w('trilha') - 4, 0.5], ['whoosh', c1.licao.ini - 8, 0.45], ['clique', c1.licao.w('resposta') + 2, 0.8], ['certo', c1.licao.w('resposta') + 5, 0.5], ['whoosh', c1.oferta.ini - 9, 0.5], ['impacto', o1.preco + 6, 0.7], ['pix', c1.oferta.w('pix') - 3, 0.5], ['cartas', c1.oferta.w('ate') - 4, 0.6], ['whoosh', c1.fecho.ini - 9, 0.5], ['clique', c1.fecho.w('tocar'), 0.8], ['certo', c1.fecho.w('botao') + 5, 0.35]],
});

/* ---- F2 · uma questão real da FAU ---------------------------------------------------------------------------- */
const L2 = montar(f2 as Fala[]); const c2 = L2.cenas; const o2 = oferta(c2.oferta); const par = c2.resposta.w('parana') + 1;
const V2 = criar({
  l: L2, imagens: ['img/capi_explicando.png', 'telas/revisao.png'], trilha: 'audio/f2/trilha.wav', aviso: `${LEGAL} Questão: FAU, Pref. de Pinhalão-PR, Motorista, 2025.`,
  paredes: [{ em: 0, cor: C.turquesa }, { em: c2.banca.ini - 9, cor: C.petroleoEsc, de: [0, -5] }, { em: c2.revisa.ini - 9, cor: C.pessego, de: [-5, 0] }, { em: c2.oferta.ini - 9, cor: C.agua, de: [5, 0] }, { em: o2.preco - 6, cor: C.laranjaEsc, de: [0, 6] }, { em: c2.fecho.ini - 9, cor: C.ouro, de: [0, 5] }],
  claras: [0, 1, 4],
  olho: (f) => { const t = vai(f, 0, 34, (k) => 1 - (1 - k) ** 3); return { z: -5 * (1 - t), x: mix(-6, 0, t), y: mix(5, 0, t) + tranco(f, par + 2, 0.14) + tranco(f, c2.banca.ini + 4, 0.18) + tranco(f, c2.numero.w('catorze') + 2, 0.2) + tranco(f, o2.preco + 8, 0.16), rola: mix(0.04, 0, t) }; },
  cena3d: (
    <>
      <Pergunta p={c2.pergunta} r={c2.resposta} />
      <Banca b={c2.banca} n={c2.numero} />
      <Volta c={c2.revisa} />
      {heroi(c2.oferta, 'telas/acerto.png')}
      <Oferta c={c2.oferta} em={o2.preco} numero={C.ouro} />
      <Fecho c={c2.fecho} pose="incentivando" botao={C.laranja} base={C.laranjaEsc} tinta={C.branco} />
    </>
  ),
  textos: [
    { t: 'Já caiu em prova da FAU: / *qual é oxítona?*', em: -30, ate: par - 4, claro: true, tam: 80 },
    { t: '*Pa-ra-NÁ*', em: par - 1, ate: c2.banca.ini - 5, claro: true, tam: 150 },
    { t: 'A mesma banca / *do seu concurso*', em: c2.banca.ini - 3, ate: c2.numero.ini - 5, claro: true, tam: 108 },
    { t: 'No Fuse Aprova tem / *mais de*', em: c2.numero.ini - 3, ate: c2.revisa.ini - 5, claro: true, tam: 104 },
    { t: 'Errou? / *A questão volta*', em: c2.revisa.ini - 3, linhas: [c2.revisa.ini - 3, c2.revisa.w('questao') - 6], ate: c2.oferta.ini - 5, tam: 120 },
    ...o2.textos(), fim(c2.fecho, '#fff'),
  ],
  url: c2.fecho.ini + 18,
  sons: [['blocos', 0, 0.6], ['whoosh', 2, 0.35], ['clique', par - 2, 0.9], ['certo', par + 2, 0.6], ['queda', par + 6, 0.5], ['pop', c2.resposta.w('forca') - 4, 0.5], ['pop', c2.resposta.w('ultima') - 4, 0.6], ['whoosh', c2.banca.ini - 9, 0.5], ['impacto', c2.banca.ini + 2, 0.7], ['whoosh', c2.numero.ini - 6, 0.5], ['cartas', c2.numero.ini, 0.6], ['impacto', c2.numero.w('catorze'), 0.8], ['pop', c2.numero.w('questoes') - 6, 0.4], ['pop', c2.numero.w('todas') - 6, 0.4], ['whoosh', c2.revisa.ini - 9, 0.5], ['pop', c2.revisa.w('volta') - 2, 0.4], ['pop', c2.revisa.w('outro'), 0.4], ['pop', c2.revisa.w('ate') - 2, 0.4], ['certo', c2.revisa.w('acertar') - 1, 0.6], ['whoosh', c2.oferta.ini - 9, 0.5], ['impacto', o2.preco + 6, 0.7], ['pix', c2.oferta.w('pix') - 3, 0.5], ['cartas', c2.oferta.w('ate') - 4, 0.6], ['whoosh', c2.fecho.ini - 9, 0.5], ['clique', c2.fecho.w('tocar'), 0.8], ['certo', c2.fecho.w('botao') + 5, 0.35]],
});

/* ---- F3 · cinco questões e a trilha ------------------------------------------------------------------------------- */
const L3 = montar(f3 as Fala[]); const c3 = L3.cenas; const o3 = oferta(c3.oferta); const k3 = c3.caminho; const vira = k3.ini - 5;
const NOS: No[] = [
  { t: 'Lição 1', icone: 'no_portugues_licao-1', cor: C.laranja, base: C.laranjaEsc, chega: vira },
  { t: 'Português', icone: 'no_portugues_licao-2', cor: C.turquesa, base: C.petroleo, chega: k3.w('proxima') + 2, diz: k3.w('portugues') - 2 },
  { t: 'Matemática', icone: 'no_matematica_licao-1', cor: C.laranja, base: C.laranjaEsc, chega: k3.w('matematica') - 2 },
  { t: 'Conhecimentos/gerais', icone: 'no_gerais_licao-1', cor: '#3B82F6', base: '#1550A8', chega: k3.w('conhecimentos') - 2 },
  { t: 'Seu/cargo', icone: 'no_administrativo_licao-1', cor: '#8B5CF6', base: '#6D3FE0', chega: k3.w('materias') - 2 },
];
const vinte = c3.chegada.w('vinte') + 2;
const V3 = criar({
  l: L3, imagens: ['img/capi_explicando.png', ...NOS.map((n) => `img/${n.icone}.png`), 'telas/tema.png'], trilha: 'audio/f3/trilha.wav', aviso: `${LEGAL} Data provável da prova, conforme o edital 01/2026.`,
  paredes: [{ em: 0, cor: C.creme }, { em: vira - 3, cor: C.agua, de: [0, -4] }, { em: c3.aula.ini - 8, cor: C.ouro }, { em: c3.chegada.ini - 9, cor: C.laranja, de: [5, 3] }, { em: c3.oferta.ini - 9, cor: C.creme, de: [0, -7] }, { em: o3.preco - 6, cor: C.petroleo, de: [0, 6] }, { em: c3.fecho.ini - 9, cor: '#1FB3B0', de: [0, 5] }],
  claras: [3, 5],
  olho: (f) => { const t = vai(f, 0, 30, (k) => 1 - (1 - k) ** 3); return { z: -4 * (1 - t), x: mix(-7, 0, t) + Math.sin(vai(f, vira, k3.fim) * Math.PI * 2) * 1.4, y: tranco(f, o3.preco + 8, 0.16) + tranco(f, vinte + 2, 0.16), rola: mix(-0.04, 0, t) }; },
  cena3d: (
    <>
      <Cinco c={c3.cinco} vira={vira} />
      <TrilhaCapi em={vira + 3} sai={k3.fim - 5} nos={NOS} pose="incentivando" />
      <CelularHeroi sai={c3.aula.fim - 6} passos={[{ em: 0, tex: 'telas/questao.png', y0: 0 }, { em: c3.aula.w('explicacao') - 6, tex: 'telas/tema.png', y0: 0 }]} poses={[{ em: c3.aula.ini - 7, pos: [0, -15, 3], rot: [0.5, 2.6, 0], escala: 1 }, { em: c3.aula.ini - 6, pos: [0, -1.2, 0.4], rot: [0.02, 0.24, 0], escala: 1.26 }, { em: c3.aula.w('explicacao') - 8, pos: [0, -1.2, 0.2], rot: [0.02, -0.24, 0], escala: 1.26 }]} />
      <Salta em={c3.aula.w('assunto') - 6} sai={c3.aula.w('explicacao') - 6} v={{ tex: 'telas/questao.png', x: 18, y: 278, w: 354 }} alt={111} w={8.3} y={-1.4} cor={C.laranja} />
      <Salta em={c3.aula.w('rapida') - 6} sai={c3.aula.fim - 6} v={{ tex: 'telas/tema.png', x: 20, y: 473, w: 350 }} alt={95} w={8.3} y={-1.2} cor={C.turquesa} giro={-0.05} raio={0.3} />
      <Salta em={c3.aula.w('antes') - 8} sai={c3.aula.fim - 4} v={{ tex: 'telas/tema.png', x: 20, y: 608, w: 350 }} alt={65} w={8.3} y={-4.2} cor={C.laranja} raio={0.3} />
      <Calendario em={c3.chegada.ini - 9} sai={c3.chegada.fim - 5} mes="FEVEREIRO 2027" dia={21} pe="a prova" chega={vinte} passo={23} pos={[1.15, -0.7, -0.6]} escala={0.96} />
      <CapiAoLado em={c3.chegada.w('trilha') - 8} sai={c3.chegada.fim - 5} pose="celebrando" x={-2.7} />
      {heroi(c3.oferta)}
      <Oferta c={c3.oferta} em={o3.preco} numero={C.laranja} />
      <Fecho c={c3.fecho} pose="celebrando" botao={C.laranja} base={C.laranjaEsc} tinta={C.branco} />
    </>
  ),
  textos: [
    { t: 'Uma lição tem só / *cinco questões*', em: -30, ate: vira - 3, tam: 114 },
    { t: 'Terminou uma, / *abre a próxima*', em: vira, linhas: [vira, k3.w('abre') - 8], ate: k3.w('portugues') - 9, tam: 114, faixa: '#fff' },
    { t: 'Todas as matérias / *do seu cargo*', em: k3.w('portugues') - 6, ate: c3.aula.ini - 5, tam: 106, faixa: '#fff' },
    { t: 'Não lembra? / *O app explica*', em: c3.aula.ini - 3, linhas: [c3.aula.ini - 3, c3.aula.w('tem') - 6], ate: c3.chegada.ini - 5, tam: 120, faixa: '#fff' },
    { t: 'No fim da trilha, / *a prova de Palmital*', em: c3.chegada.ini - 3, linhas: [c3.chegada.ini - 3, c3.chegada.w('prova') - 9], ate: c3.oferta.ini - 5, claro: true, tam: 98 },
    ...o3.textos(), fim(c3.fecho),
  ],
  url: c3.fecho.ini + 18,
  sons: [['impacto', 2, 0.7], ['blocos', c3.cinco.w('questoes') - 4, 0.4], ['clique', c3.cinco.w('licao') - 2, 0.35], ['clique', c3.cinco.w('licao') + 8, 0.35], ['certo', c3.cinco.w('licao') + 18, 0.4], ['whoosh', vira - 3, 0.55], ...NOS.slice(1).flatMap((n): Som[] => [['whoosh', n.chega - 13, 0.22], ['pop', n.chega - 1, 0.6]]), ['whoosh', c3.aula.ini - 8, 0.45], ['pop', c3.aula.w('assunto') - 5, 0.5], ['pagina', c3.aula.w('explicacao') - 6, 0.6], ['pop', c3.aula.w('antes') - 7, 0.4], ['whoosh', c3.chegada.ini - 9, 0.5], ['folhear', c3.chegada.w('palmital') - 4, 0.5], ['impacto', vinte + 1, 0.6], ['whoosh', c3.oferta.ini - 9, 0.5], ['impacto', o3.preco + 6, 0.7], ['pix', c3.oferta.w('pix') - 3, 0.5], ['cartas', c3.oferta.w('ate') - 4, 0.6], ['whoosh', c3.fecho.ini - 9, 0.5], ['clique', c3.fecho.w('tocar'), 0.8], ['certo', c3.fecho.w('botao') + 5, 0.35]],
});

const Raiz: React.FC = () => <>{([['f1', V1, L1], ['f2', V2, L2], ['f3', V3, L3]] as const).map(([id, V, l]) => <Composition key={id} id={id} component={V} durationInFrames={l.total} fps={FPS} width={1080} height={1920} />)}</>;
registerRoot(Raiz);
