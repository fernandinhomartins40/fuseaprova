// Montagem dos três anúncios da Apostila Certa (Palmital): linha do tempo pela voz, texto em DOM, som e o palco 3D contínuo.
import React from 'react';
import { AbsoluteFill, Composition, Html5Audio, Img, interpolate, random, registerRoot, Sequence, staticFile, useCurrentFrame } from 'remotion';
import a1 from './a1.json';
import a2 from './a2.json';
import a3 from './a3.json';
import { ApostilaAtras, ApostilaEntra, Aparelhos, Calendario, CelularHeroi, Fecho, Muro, Oferta, Pergunta, Pilha, PrecoVira, Revisa, RodaCargos, SaltaMacete, SaltaQuestao, type Cena } from './cenas';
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
/** Manchete: cada linha surge de trás de uma máscara; a parte entre * * recebe o marca-texto da apostila. `linhas` = quadro de cada linha. */
const Manchete: React.FC<Man> = ({ t, em, ate, claro, tam = 96, linhas, y = 252, faixa = C.amarelo }) => {
  const f = useCurrentFrame();
  if (f < em - 2 || f > ate + 8) return null;
  const s = vai(f, ate - 1, ate + 7);
  return (
    <div style={{ position: 'absolute', left: 80, right: 80, top: y, fontFamily: 'Bricolage', fontWeight: 800, fontSize: tam, lineHeight: 1.09, letterSpacing: '-0.025em', color: claro ? '#fff' : C.marinho, opacity: 1 - s, transform: `translateY(${-s * 46}px)`, filter: s ? `blur(${s * 10}px)` : undefined }}>
      {t.split('/').map((linha, i) => {
        const e0 = linhas?.[i] ?? em + i * 4; const m = mola(f, e0, 17, 150);
        const forte = linha.includes('*'); const x = linha.trim();
        const partes = x.split('*');
        const marca = vai(f, e0 + 6, e0 + 19);
        return (
          <div key={i} style={{ overflow: 'hidden', padding: '0.02em 0.5em 0.13em 0.14em', margin: '-0.02em -0.5em -0.11em -0.14em', whiteSpace: 'nowrap' }}>
            <div style={{ transform: `translateY(${(1 - m) * 112}%) rotate(${(1 - m) * 4}deg)`, transformOrigin: '0 100%', filter: m < 0.75 ? `blur(${(0.75 - m) * 9}px)` : undefined }}>
              {partes.map((p, k) => k % 2 && forte ? (
                <span key={k} style={{ position: 'relative', display: 'inline-block', color: C.marinho }}>
                  <span style={{ position: 'absolute', left: '-0.1em', right: '-0.1em', top: '0.1em', bottom: '-0.02em', borderRadius: '0.16em 0.1em 0.2em 0.12em', background: faixa, transform: `scaleX(${marca}) skewX(-5deg)`, transformOrigin: '0 50%', boxShadow: '0 10px 26px rgba(16,25,45,.16)' }} />
                  <span style={{ position: 'relative', color: marca > 0.35 || !claro ? C.marinho : '#fff' }}>{p}</span>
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
      <div style={{ padding: '15px 32px 17px', borderRadius: 26, background: 'rgba(16,25,45,.93)', fontFamily: 'Figtree', fontWeight: 800, fontSize: 49, letterSpacing: '-0.01em', display: 'flex', gap: 13, transform: `scale(${0.9 + 0.1 * e})`, opacity: Math.min(1, e * 2), boxShadow: '0 14px 34px rgba(16,25,45,.28)' }}>
        {g.map((i) => <span key={i} style={{ color: f >= t(i) - 1 ? (i === g[g.length - 1] || f < t(i + 1 < ps.length ? i + 1 : i) - 1 ? C.amarelo : '#fff') : 'rgba(255,255,255,.55)' }}>{ps[i]}</span>)}
      </div>
    </div>
  );
};
const Acabamento: React.FC<{ avisoClaro: (f: number) => boolean; texto?: string }> = ({ avisoClaro, texto }) => {
  const f = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 46%, transparent 56%, rgba(16,25,45,.26) 100%)' }} />
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile('img/grao.png')})`, backgroundPosition: `${Math.floor(random(`x${f}`) * 512)}px ${Math.floor(random(`y${f}`) * 512)}px`, mixBlendMode: 'overlay', opacity: 0.075 }} />
      <div style={{ position: 'absolute', left: 80, right: 80, bottom: 40, textAlign: 'center', fontFamily: 'Figtree', fontWeight: 600, fontSize: 22, color: avisoClaro(f) ? 'rgba(255,255,255,.78)' : 'rgba(16,25,45,.74)' }}>{texto ?? 'Empresa privada, sem vínculo com a Prefeitura de Palmital nem com a banca.'}</div>
    </>
  );
};
/** Selo do topo: a marca em todo quadro (menos no fecho, que tem o logo grande). */
const Selo: React.FC<{ ate: number }> = ({ ate }) => {
  const f = useCurrentFrame(); if (f > ate) return null; const m = mola(f, 2, 16, 150);
  return <div style={{ position: 'absolute', left: 80, top: 128, padding: '14px 26px 12px 20px', borderRadius: 24, background: '#fff', boxShadow: '0 10px 28px rgba(16,25,45,.18)', opacity: m * (1 - vai(f, ate - 8, ate)), transform: `translateY(${(1 - m) * -40}px)` }}><Img src={staticFile('img/logo_texto_escuro.png')} style={{ height: 58, display: 'block' }} /></div>;
};
const Url: React.FC<{ em: number; claro?: boolean }> = ({ em, claro }) => {
  const f = useCurrentFrame(); if (f < em) return null; const m = mola(f, em, 15, 150);
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 1640, textAlign: 'center', fontFamily: 'Bricolage', fontWeight: 800, fontSize: 66, letterSpacing: '-0.02em', color: claro ? '#fff' : C.marinho, opacity: Math.min(1, m * 1.6), transform: `translateY(${(1 - m) * 40}px)` }}>apostilacerta.com</div>;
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

const BASE = ['img/simbolo.png', 'img/logo_texto_escuro.png', 'telas/materias.png', 'telas/aula.png', 'telas/questao.png', 'telas/resposta.png'];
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
/** Celular do cargo até a questão: mesma peça, sem corte. */
const usoTelas = (cargo: Cena, aula: Cena, abre: string, questao: number, certo: number) => [
  { em: 0, tex: 'telas/materias.png', y0: -44, y1: 640, de: cargo.w(abre) - 2, ate: cargo.fim + 4 },
  { em: aula.ini - 5, tex: 'telas/aula.png', y0: 330, y1: 395, de: aula.ini + 10, ate: questao - 2 },
  { em: questao - 6, tex: 'telas/questao.png', y0: 310 },
  { em: certo, tex: 'telas/resposta.png', y0: 310 },
];

/* ---- V1 · R$ 97 --------------------------------------------------------------------------------------- */
const L1 = montar(a1 as Fala[]); const c1 = L1.cenas;
const abre1 = c1.produto.w('palmital') - 6; const q1 = c1.aula.w('questao'); const ok1 = c1.aula.w('resposta') - 2;
const V1 = criar({
  l: L1, imagens: ['telas/computador.png', 'img/raposa_acenando.png'], trilha: 'audio/a1/trilha.wav',
  paredes: [{ em: 0, cor: C.laranja }, { em: c1.produto.ini - 9, cor: '#FFF0D8', de: [3, -4] }, { em: c1.cargo.ini - 8, cor: C.azul, de: [1, -1] }, { em: c1.aula.ini - 8, cor: C.amarelo, de: [0, 0] }, { em: c1.acesso.ini - 8, cor: '#DDF3F8', de: [-5, 2] }, { em: c1.oferta.ini - 9, cor: '#1B2A4C', de: [0, -8] }, { em: c1.fecho.ini - 9, cor: C.laranja, de: [0, 5] }],
  claras: [5],
  olho: (f) => ({ z: -13 * (1 - vai(f, 0, 34, (t) => 1 - (1 - t) ** 3)) - 3 * Math.sin(vai(f, abre1, c1.cargo.ini + 10) * Math.PI), x: mix(4, 0, vai(f, 0, 40)) + tranco(f, 12), y: tranco(f, c1.produto.ini + 10) * 2, rola: mix(0.12, 0, vai(f, 0, 36)) }),
  cena3d: (
    <>
      <PrecoVira preco={c1.preco} produto={c1.produto} />
      <ApostilaEntra c={c1.produto} abreEm={abre1} />
      <CelularHeroi sai={c1.aula.fim - 6} passos={usoTelas(c1.cargo, c1.aula, 'abre', q1, ok1)} poses={[{ em: c1.produto.fim - 6, pos: [1.6, -1.2, -1], rot: [0, 1.5, 0], escala: 0.05 }, { em: c1.produto.fim - 5, pos: [0, -1.15, -0.6], rot: [0.02, -0.24, 0], escala: 1.24 }, { em: c1.cargo.w('abre') - 8, pos: [0, -1.15, 0.6], rot: [0.02, 0.24, 0], escala: 1.26 }, { em: c1.aula.ini - 6, pos: [0, -1.15, 0.6], rot: [0.02, 6.1, 0], escala: 1.26 }, { em: q1 + 4, pos: [0, -1.15, -2.2], rot: [0.02, 6.5, 0], escala: 1.24 }]} />
      <RodaCargos em={c1.cargo.ini - 2} para={c1.cargo.w('cargo') + 2} volta={c1.cargo.w('abre') - 8} />
      <SaltaMacete em={c1.aula.w('aula') - 6} sai={q1 - 5} />
      <SaltaQuestao em={q1 + 5} aperta={ok1} explica={c1.aula.w('explicada') - 9} sai={c1.aula.fim - 6} />
      <Aparelhos c={c1.acesso} />
      <Oferta c={c1.oferta} numero={C.laranja} />
      <Fecho c={c1.fecho} pose="acenando" botao={C.amarelo} tinta={C.marinho} />
    </>
  ),
  textos: [
    { t: 'Uma vez *só.*', em: c1.preco.w('uma') - 12, ate: c1.produto.ini - 5, tam: 128, faixa: '#fff' },
    { t: 'A apostila online pra / você *passar no concurso* / da Prefeitura de Palmital', em: c1.produto.ini - 3, linhas: [c1.produto.ini - 3, c1.produto.w('online') - 14, c1.produto.w('passar') - 4], ate: c1.cargo.ini - 5, tam: 76 },
    { t: 'Escolha o seu cargo. / *Só abre o que é dele.*', em: c1.cargo.ini - 3, linhas: [c1.cargo.ini - 3, c1.cargo.w('abre') - 10], ate: c1.aula.ini - 5, tam: 90, faixa: '#fff' },
    { t: 'Aula curta, questão / e *resposta na hora.*', em: c1.aula.ini - 3, linhas: [c1.aula.ini - 3, q1 - 4], ate: c1.acesso.ini - 5, tam: 94, faixa: '#fff' },
    { t: 'No celular / ou no *computador.*', em: c1.acesso.ini - 3, linhas: [c1.acesso.ini - 3, c1.acesso.w('computador') - 10], ate: c1.oferta.ini - 5, tam: 104 },
    { t: 'Todas as matérias / do *seu cargo* por', em: c1.oferta.ini - 3, ate: c1.fecho.ini - 5, claro: true, tam: 88 },
    { t: 'Pra você passar no / *concurso de Palmital*', em: c1.fecho.ini + 4, ate: 9999, tam: 84, y: 560, faixa: '#fff' },
  ],
  url: c1.fecho.ini + 22,
  sons: [['impacto', 3, 0.8], ['impacto', 9, 0.7], ['marca', c1.preco.w('uma') - 5, 0.4], ['whoosh', c1.produto.ini - 9, 0.5], ['impacto', c1.produto.ini + 7, 0.6], ['pagina', abre1 + 1, 0.6], ['folhear', abre1 + 9, 0.5], ['whoosh', c1.cargo.ini - 8, 0.45], ['blocos', c1.cargo.ini, 0.35], ['clique', c1.cargo.w('cargo'), 0.6], ['whoosh', c1.aula.ini - 8, 0.45], ['pop', q1 + 5, 0.5], ['clique', ok1 - 2, 0.8], ['certo', ok1 + 1, 0.5], ['whoosh', c1.acesso.ini - 8, 0.45], ['whoosh', c1.acesso.w('computador') - 14, 0.3], ['pop', c1.acesso.w('mensalidade') - 8, 0.5], ['pop', c1.acesso.w('baixar') - 8, 0.5], ['whoosh', c1.oferta.ini - 9, 0.5], ['impacto', c1.oferta.ini - 1, 0.6], ['pix', c1.oferta.w('vista') - 3, 0.5], ['cartas', c1.oferta.w('ate') - 4, 0.6], ['whoosh', c1.fecho.ini - 9, 0.5], ['pop', c1.fecho.ini, 0.4], ['clique', c1.fecho.w('botao'), 0.8], ['certo', c1.fecho.w('hoje') + 5, 0.35]],
});

/* ---- V2 · 49 cargos ------------------------------------------------------------------------------------- */
const L2 = montar(a2 as Fala[]); const c2 = L2.cenas;
const q2 = c2.aula.w('questao'); const ok2 = c2.aula.w('resposta') - 2;
const V2 = criar({
  l: L2, imagens: ['img/raposa_surpresa.png', 'img/raposa_apontando_lado.png', 'img/raposa_joinha.png'], trilha: 'audio/a2/trilha.wav',
  paredes: [{ em: 0, cor: '#1B2A4C' }, { em: c2.pilha.ini - 9, cor: C.laranja, de: [0, -5] }, { em: c2.escolhe.ini - 9, cor: C.azul, de: [-5, 0] }, { em: c2.aula.ini - 8, cor: '#DDF3F8' }, { em: c2.data.ini - 9, cor: C.amarelo, de: [5, 0] }, { em: c2.oferta.ini - 9, cor: '#0B7F95', de: [5, -3] }, { em: c2.fecho.ini - 9, cor: C.amarelo, de: [0, 6] }],
  claras: [0, 5],
  olho: (f) => { const t = vai(f, 0, 62, (k) => 1 - (1 - k) ** 2.4); return { z: -29 * (1 - t), x: mix(-7, 0, t), y: mix(-9, 0, t) + tranco(f, c2.pilha.ini + 20), ax: mix(-1.6, 0, t), ay: mix(-1.8, 0, t), rola: mix(-0.16, 0, t) }; },
  cena3d: (
    <>
      <Muro c={c2.muro} />
      <Pilha c={c2.pilha} />
      <CelularHeroi sai={c2.aula.fim - 6} passos={usoTelas(c2.escolhe, c2.aula, 'ficam', q2, ok2)} poses={[{ em: c2.escolhe.ini - 3, pos: [0, -14, 4.5], rot: [0.5, 2.8, 0], escala: 1 }, { em: c2.escolhe.ini - 2, pos: [0, -1.0, 3.4], rot: [0.02, 0.22, 0], escala: 1.02 }, { em: c2.escolhe.ini + 11, pos: [0, -1.15, -0.6], rot: [0.02, 0.22, 0], escala: 1.24 }, { em: c2.escolhe.w('ficam') - 8, pos: [0, -1.15, 0.6], rot: [0.02, -0.22, 0], escala: 1.26 }, { em: c2.aula.ini - 6, pos: [0, -1.15, 0.6], rot: [0.02, 6.4, 0], escala: 1.26 }, { em: q2 + 2, pos: [0, -1.15, -2.2], rot: [0.02, 6.1, 0], escala: 1.24 }]} />
      <RodaCargos em={c2.escolhe.w('voce') - 10} para={c2.escolhe.w('cargo') + 3} volta={c2.escolhe.w('ficam') - 6} />
      <SaltaMacete em={c2.aula.ini - 2} sai={q2 - 13} />
      <SaltaQuestao em={q2 + 2} aperta={ok2} explica={c2.aula.w('explicada') - 9} sai={c2.aula.fim - 6} />
      <Calendario c={c2.data} />
      <Oferta c={c2.oferta} numero={C.amarelo} />
      <Fecho c={c2.fecho} pose="joinha" botao={C.laranja} tinta={C.marinho} />
    </>
  ),
  textos: [
    { t: '49 cargos no concurso / da *Prefeitura de Palmital*', em: 24, ate: c2.muro.w('cada') - 6, claro: true, tam: 82 },
    { t: 'Cada cargo tem / a *sua lista.*', em: c2.muro.w('cada') - 3, ate: c2.pilha.ini - 5, claro: true, tam: 112 },
    { t: 'Apostila genérica: / *tudo misturado.*', em: c2.pilha.ini - 3, linhas: [c2.pilha.ini - 3, c2.pilha.w('tudo') - 7], ate: c2.pilha.w('ate') - 7, tam: 100, faixa: '#fff' },
    { t: 'Tem até o que / *não cai pra você.*', em: c2.pilha.w('ate') - 4, ate: c2.escolhe.ini - 5, tam: 104, faixa: '#fff' },
    { t: 'Escolha o seu cargo. / *Só o seu edital.*', em: c2.escolhe.ini - 3, linhas: [c2.escolhe.ini - 3, c2.escolhe.w('ficam') - 8], ate: c2.aula.ini - 5, tam: 94, faixa: '#fff' },
    { t: 'Aula curta, questão / e *resposta na hora.*', em: c2.aula.ini - 3, linhas: [c2.aula.ini - 3, q2 - 4], ate: c2.data.ini - 5, tam: 94 },
    { t: 'A prova é dia / *21 de fevereiro.*', em: c2.data.ini - 3, linhas: [c2.data.ini - 3, c2.data.w('vinte') - 8], ate: c2.oferta.ini - 5, tam: 112, faixa: '#fff' },
    { t: 'Todas as matérias / do *seu cargo* por', em: c2.oferta.ini - 3, ate: c2.fecho.ini - 5, claro: true, tam: 88 },
    { t: 'Pra você passar no / *concurso de Palmital*', em: c2.fecho.ini + 4, ate: 9999, tam: 84, y: 560, faixa: '#fff' },
  ],
  url: c2.fecho.ini + 22,
  aviso: 'Empresa privada, sem vínculo com a Prefeitura nem com a banca. Data provável da prova, conforme o edital 01/2026.',
  sons: [['blocos', 0, 0.6], ['whoosh', 6, 0.35], ['pop', c2.muro.w('cada') - 6, 0.5], ['pagina', c2.muro.w('lista') - 12, 0.6], ['whoosh', c2.pilha.ini - 9, 0.5], ['queda', c2.pilha.ini - 2, 0.7], ['clique', c2.pilha.w('ate') - 2, 0.5], ['clique', c2.pilha.w('ate') + 8, 0.5], ['clique', c2.pilha.w('ate') + 18, 0.5], ['whoosh', c2.escolhe.ini - 9, 0.55], ['blocos', c2.escolhe.w('voce') - 6, 0.35], ['clique', c2.escolhe.w('cargo') + 1, 0.6], ['whoosh', c2.aula.ini - 8, 0.45], ['pop', q2 + 2, 0.5], ['clique', ok2 - 2, 0.8], ['certo', ok2 + 1, 0.5], ['whoosh', c2.data.ini - 9, 0.5], ['folhear', c2.data.ini - 3, 0.5], ['impacto', c2.data.w('vinte') + 3, 0.5], ['whoosh', c2.oferta.ini - 9, 0.5], ['impacto', c2.oferta.ini - 1, 0.6], ['pix', c2.oferta.w('vista') - 3, 0.5], ['cartas', c2.oferta.w('ate') - 4, 0.6], ['whoosh', c2.fecho.ini - 9, 0.5], ['clique', c2.fecho.w('botao'), 0.8], ['certo', c2.fecho.w('hoje') + 5, 0.35]],
});

/* ---- V3 · Falta ou faltam? --------------------------------------------------------------------------------- */
const L3 = montar(a3 as Fala[]); const c3 = L3.cenas;
const vira3 = c3.produto.ini - 6; const q3 = c3.ciclo.w('pergunta'); const ok3 = c3.ciclo.w('explica') - 3;
const V3 = criar({
  l: L3, imagens: ['img/raposa_pensando.png', 'img/raposa_comemorando.png'], trilha: 'audio/a3/trilha.wav',
  paredes: [{ em: 0, cor: C.azul }, { em: vira3 - 2, cor: '#FFF0D8', de: [0, -1] }, { em: c3.ciclo.ini - 8, cor: C.amarelo }, { em: c3.revisa.ini - 9, cor: C.laranja, de: [-5, 3] }, { em: c3.oferta.ini - 9, cor: '#1B2A4C', de: [0, 7] }, { em: c3.fecho.ini - 9, cor: C.azul, de: [0, 5] }],
  claras: [4],
  olho: (f) => { const t = vai(f, 0, 30, (k) => 1 - (1 - k) ** 3); return { z: -17 * (1 - t), y: mix(5, 0, t) + tranco(f, c3.resposta.w('faltam') + 2), rola: mix(0.09, 0, t) }; },
  cena3d: (
    <>
      <Pergunta p={c3.pergunta} r={c3.resposta} vira={vira3} />
      <ApostilaAtras em={vira3 + 2} sai={c3.produto.fim - 5} />
      <CelularHeroi sai={c3.ciclo.fim - 6} passos={[{ em: 0, tex: 'telas/resposta.png', y0: 440, y1: 600, de: vira3 + 16, ate: c3.produto.fim }, { em: c3.ciclo.ini - 3, tex: 'telas/materias.png', y0: 380, y1: 940, de: c3.ciclo.ini + 8, ate: c3.ciclo.w('cargo') + 12 }, { em: c3.ciclo.w('ensina') - 9, tex: 'telas/aula.png', y0: 330, y1: 395 }, { em: q3 - 8, tex: 'telas/questao.png', y0: 310 }, { em: ok3, tex: 'telas/resposta.png', y0: 310 }]} poses={[{ em: vira3 + 2, pos: [0, -1, -3], rot: [0, 0, 0], escala: 0.1 }, { em: vira3 + 3, pos: [2.2, -1.35, 1.2], rot: [0.02, -0.34, -0.03], escala: 0.98 }, { em: c3.ciclo.ini - 6, pos: [0, -1.15, 0.6], rot: [0.02, 0.2, 0], escala: 1.26 }, { em: c3.ciclo.w('ensina') - 10, pos: [0, -1.15, 0.6], rot: [0.02, 6.05, 0], escala: 1.26 }, { em: q3, pos: [0, -1.15, -2.2], rot: [0.02, 6.5, 0], escala: 1.24 }]} />
      <SaltaQuestao em={q3 - 1} aperta={ok3} explica={c3.ciclo.w('resposta') - 9} sai={c3.ciclo.fim - 6} />
      <Revisa c={c3.revisa} />
      <Oferta c={c3.oferta} numero={C.laranja} />
      <Fecho c={c3.fecho} pose="comemorando" botao={C.laranja} tinta={C.marinho} />
    </>
  ),
  textos: [
    { t: 'Qual está *certa?*', em: 2, ate: c3.resposta.w('faltam') - 3, tam: 122, faixa: '#fff' },
    { t: '*Faltam.*', em: c3.resposta.w('faltam'), ate: vira3 - 3, tam: 150, faixa: '#fff' },
    { t: 'Você acabou de / *ter uma aula.*', em: c3.produto.ini - 3, linhas: [c3.produto.ini - 3, c3.produto.w('ter') - 8], ate: c3.ciclo.ini - 5, tam: 108 },
    { t: 'Em todas as matérias / do *seu cargo*', em: c3.ciclo.ini - 3, ate: c3.ciclo.w('ela') - 6, tam: 92, faixa: '#fff' },
    { t: 'Ensina, pergunta / e *explica na hora.*', em: c3.ciclo.w('ela') - 3, linhas: [c3.ciclo.w('ela') - 3, c3.ciclo.w('explica') - 10], ate: c3.revisa.ini - 14, tam: 98, faixa: '#fff' },
    { t: 'Errou? / *Fica marcado.*', em: c3.revisa.ini - 3, linhas: [c3.revisa.ini - 3, c3.revisa.w('fica') - 8], ate: c3.revisa.w('voltar') - 8, tam: 116, faixa: '#fff' },
    { t: 'Revise antes / *da prova.*', em: c3.revisa.w('voltar') - 5, ate: c3.oferta.ini - 5, tam: 116, faixa: '#fff' },
    { t: 'Todas as matérias / do *seu cargo* por', em: c3.oferta.ini - 3, ate: c3.fecho.ini - 5, claro: true, tam: 88 },
    { t: 'Pra você passar no / *concurso de Palmital*', em: c3.fecho.ini + 4, ate: 9999, tam: 84, y: 560, faixa: '#fff' },
  ],
  url: c3.fecho.ini + 22,
  sons: [['whoosh', 0, 0.4], ['impacto', 6, 0.6], ['impacto', c3.pergunta.w('faltam') - 6, 0.6], ['clique', c3.resposta.w('faltam') - 2, 0.9], ['certo', c3.resposta.w('faltam') + 2, 0.6], ['pop', c3.resposta.w('sujeito') - 8, 0.5], ['pop', c3.resposta.w('verbo') - 8, 0.5], ['whoosh', vira3 - 2, 0.55], ['pagina', vira3 + 10, 0.5], ['whoosh', c3.ciclo.ini - 8, 0.45], ['pagina', c3.ciclo.w('ensina') - 9, 0.5], ['pop', q3 - 1, 0.5], ['clique', ok3 - 2, 0.8], ['certo', ok3 + 1, 0.5], ['whoosh', c3.revisa.ini - 9, 0.5], ['blocos', c3.revisa.ini - 4, 0.4], ['pop', c3.revisa.w('marcado') - 3, 0.6], ['certo', c3.revisa.w('revisar') + 6, 0.45], ['whoosh', c3.oferta.ini - 9, 0.5], ['impacto', c3.oferta.ini - 1, 0.6], ['pix', c3.oferta.w('vista') - 3, 0.5], ['cartas', c3.oferta.w('ate') - 4, 0.6], ['whoosh', c3.fecho.ini - 9, 0.5], ['clique', c3.fecho.w('botao'), 0.8], ['certo', c3.fecho.w('hoje') + 5, 0.35]],
});

const Raiz: React.FC = () => <>{([['a1', V1, L1], ['a2', V2, L2], ['a3', V3, L3]] as const).map(([id, V, l]) => <Composition key={id} id={id} component={V} durationInFrames={l.total} fps={FPS} width={1080} height={1920} />)}</>;
registerRoot(Raiz);
