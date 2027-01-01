// Fuse Aprova, Palmital: estilo "gigante" (plano, limpo, tipografia enorme). Um número ou palavra por cena enche a tela
// e a câmera atravessa a letra para chegar à cena seguinte. Sem nada em comum com os vídeos da Apostila Certa.
import React from 'react';
import { AbsoluteFill, Composition, Img, interpolate, registerRoot, staticFile, useCurrentFrame } from 'remotion';
import { FPS, K, CL, vai, mix, mola, type Fala, montar, Texto, Gigante, Celular, ofertaCenas, type Som, criar, LEGAL_DATA } from './pecas';
import n1 from './n1.json';
import n2 from './n2.json';
import n3 from './n3.json';

/* ---- N1 · domingo acaba a inscrição ---- */
const L1 = montar(n1 as Fala[]); const a = L1.c;
/** Oito semanas em bolinhas: 8 linhas de 7 dias, a última é a prova. */
const Semanas: React.FC<{ em: number; ate: number }> = ({ em, ate }) => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: 56 }, (_, i) => {
    const m = mola(f, em + ((ate - em) * i) / 56, 13, 220); const fim = i === 55; const p = fim ? 1 + 0.35 * mola(f, ate + 2, 8, 160) : 1;
    return <div key={i} style={{ position: 'absolute', left: 80 + (i % 7) * 134, top: 780 + Math.floor(i / 7) * 114, width: 98, height: 98, borderRadius: 49, background: fim ? K.ouro : K.creme, opacity: fim ? 1 : 0.18 + 0.82 * Math.min(1, m), transform: `scale(${(0.55 + 0.45 * m) * p})` }} />;
  })}</>;
};
const Dia27: React.FC = () => { const f = useCurrentFrame(); const z = mix(1.55, 1, vai(f, -6, 16, (k) => 1 - (1 - k) ** 4)); return <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: '50% 48%' }}><Gigante cheio t="27" em={0} y={940} tam={1000} cor={K.creme} /></AbsoluteFill>; };
const V1 = criar(L1, [
  { em: 0, cor: K.laranja, mergulho: [835, 950], no: <><Dia27 /><Texto t="Domingo," em={-12} y={300} tam={176} cor={K.escuro} /><Texto t="acaba a inscrição/no concurso/de Palmital." em={16} passo={5} y={1400} tam={104} cor={K.escuro} /></> },
  { em: a.vagas.ini - 5, corte: true, cor: K.creme, no: <><Gigante t="111" em={a.vagas.ini - 12} y={860} tam={880} cor={K.petroleo} /><Texto t="vagas" em={a.vagas.ini - 6} y={1300} tam={260} cor={K.laranja} /></> },
  { em: a.vagas.w('quarenta') - 9, cor: K.petroleo, no: <><Gigante t="49" em={a.vagas.w('quarenta') - 8} y={860} tam={920} cor={K.creme} /><Texto t="cargos" em={a.vagas.w('quarenta')} y={1330} tam={260} cor={K.ouro} /></> },
  { em: a.vagas.w('prova') - 10, cor: K.creme, no: <><Texto t="A prova é dia" em={a.vagas.w('prova') - 7} y={320} tam={140} cor={K.escuro} /><Gigante t="21" em={a.vagas.w('prova') - 6} y={900} tam={1000} cor={K.laranja} /><Texto t="de fevereiro" em={a.vagas.w('prova') + 2} y={1390} tam={168} cor={K.escuro} /></> },
  { em: a.semanas.ini - 8, cor: K.petroleo, no: <><Texto t="Só *8* *semanas*" em={a.semanas.ini - 5} y={330} tam={146} cor={K.creme} /><Texto t="até a prova." em={a.semanas.ini + 2} y={480} tam={146} cor={K.creme} /><Semanas em={a.semanas.ini} ate={a.semanas.w('semanas')} /></> },
  { em: a.licao.ini - 8, cor: K.creme, no: <><Texto t="*5* questões." em={a.licao.ini - 4} y={310} tam={170} cor={K.escuro} forte={K.laranja} /><Texto t="Uns 5 minutos." em={a.licao.w('cinco') + 6} y={480} tam={132} cor={K.escuro} /><Celular em={a.licao.ini - 5} passos={[{ em: 0, tex: 'inicio', y0: 0, y1: 480, de: a.licao.ini + 4, ate: a.licao.w('licao') + 8 }, { em: a.licao.w('cinco') - 6, tex: 'questao', y0: 200, y1: 760, de: a.licao.w('cinco'), ate: a.licao.w('questoes') + 14 }, { em: a.licao.w('leva') - 2, tex: 'marcada', y0: 760 }, { em: a.licao.w('minutos') - 6, tex: 'acerto', y0: 1100 }]} /></> },
  ...ofertaCenas(a.oferta, a.fecho, true),
], 'audio/f1/trilha.wav', [['baque', 3, 0.6], ['baque', a.vagas.ini + 2, 0.5], ['baque', a.vagas.w('quarenta') - 1, 0.5], ['baque', a.vagas.w('prova') + 1, 0.55], ['soma', a.semanas.ini, 0.32], ['acerto', a.semanas.w('semanas') + 2, 0.35], ['tique', a.licao.w('leva') - 2, 0.4], ['acerto', a.licao.w('minutos') - 4, 0.45], ['baque', a.oferta.w('cento') - 1, 0.6], ['tique', a.oferta.w('dividir') - 7, 0.35], ['acerto', a.fecho.ini, 0.4]], LEGAL_DATA);

/* ---- N2 · questão real da FAU ---- */
const L2 = montar(n2 as Fala[]); const b = L2.c; const certa = b.pergunta.fim + 1;
const Opcoes: React.FC<{ em: number; certa: number }> = ({ em, certa: q }) => {
  const f = useCurrentFrame(); const g = vai(f, q, q + 9);
  return <>{['Cúpula.', 'Logísticas.', 'Intercâmbio.', 'Paraná.', 'Polícia.'].map((t, i) => {
    const m = mola(f, em + i * 6, 17, 150); const c = i === 3; const k = c ? g : 0; const passo = (q - 8 - b.pergunta.w('qual')) / 5; const v0 = b.pergunta.w('qual') + i * passo; const v = interpolate(f, [v0 - 3, v0 + 2, v0 + passo, v0 + passo + 6], [0, 1, 1, 0], CL);
    return (
      <div key={t} style={{ position: 'absolute', left: mix(80, 48, k), right: mix(80, 48, k), top: 790 + i * 176 - k * 26, height: mix(156, 208, k), zIndex: c ? 2 : 1, borderRadius: mix(44, 58, k), display: 'flex', alignItems: 'center', gap: 34, padding: '0 34px', background: k > 0.4 ? K.creme : '#0B6670', color: k > 0.4 ? K.escuro : '#E4F3F1', opacity: c ? 1 : 1 - g * 0.6, transform: `translateX(${(1 - m) * 1100 + v * 22}px)`, boxShadow: `inset 0 0 0 ${v * 7}px ${K.ouro}`, fontFamily: 'Baloo', fontWeight: 800, fontSize: mix(82, 122, k), letterSpacing: '-0.03em' }}>
        <span style={{ width: mix(94, 124, k), height: mix(94, 124, k), borderRadius: 99, background: k > 0.4 ? K.laranja : K.petroleo, color: '#fff', display: 'grid', placeItems: 'center', fontSize: mix(54, 72, k), letterSpacing: 0, paddingTop: 6 }}>{'ABCDE'[i]}</span>{t}
      </div>
    );
  })}</>;
};
const V2 = criar(L2, [
  { em: 0, cor: K.petroleo, mergulho: [860, 1396], no: <><Texto t="Caiu numa prova da FAU em 2025" em={-14} y={300} tam={50} fonte="Nunito" cor={K.ouro} /><Texto t="Assinale a/alternativa cuja/palavra seja/oxítona:" em={-14} passo={1} y={376} tam={112} lh={0.86} cor={K.creme} /><Opcoes em={-14} certa={certa} /></> },
  { em: b.resposta.ini + 4, corte: true, cor: K.creme, no: <><Gigante t="Pa" em={b.resposta.ini - 2} x={380} y={530} tam={560} cor={K.petroleo} /><Gigante t="ra" em={b.resposta.ini + 3} x={360} y={890} tam={560} cor={K.petroleo} /><Gigante t="ná" em={b.resposta.ini + 8} x={560} y={1330} tam={800} cor={K.laranja} /><Texto t="A força está na última sílaba." em={b.resposta.ini + 26} y={1655} tam={64} fonte="Nunito" cor={K.escuro} /></> },
  { em: b.banca.ini - 8, cor: K.laranja, mergulho: [190, 860], no: <><Texto t="Quem faz a prova?" em={b.banca.ini - 6} y={330} tam={108} cor={K.escuro} /><Gigante t="FAU" em={b.banca.ini - 6} y={860} tam={580} ls="-0.06em" cor={K.creme} /><Texto t="É a banca do concurso/da Prefeitura/de Palmital." em={b.banca.ini + 10} passo={4} y={1260} tam={92} cor={K.escuro} /></> },
  { em: b.numero.ini - 5, corte: true, cor: K.creme, no: <><Texto t="Mais de" em={b.numero.ini - 10} y={320} tam={130} cor={K.escuro} /><Gigante t="14" em={b.numero.ini - 12} y={860} tam={920} cor={K.petroleo} /><Texto t="mil questões/da FAU" em={b.numero.ini + 8} passo={6} y={1290} tam={170} lh={0.9} cor={K.laranja} /></> },
  { em: b.numero.w('todas') - 10, cor: K.petroleo, no: <><Texto t="Todas com/*explicação.*" em={b.numero.w('todas') - 8} passo={4} y={310} tam={176} lh={0.92} cor={K.creme} /><Celular em={b.numero.w('todas') - 8} passos={[{ em: 0, tex: 'acerto', y0: 1330, y1: 1420, de: b.numero.w('todas'), ate: b.numero.fim }]} /></> },
  { em: b.simulado.ini - 8, cor: K.creme, no: <><Texto t="Simulado de/*40* *questões.*" em={b.simulado.ini - 5} passo={5} y={310} tam={166} lh={0.92} cor={K.escuro} forte={K.laranja} /><Celular em={b.simulado.ini - 5} passos={[{ em: 0, tex: 'simulado', y0: 180, y1: 800, de: b.simulado.w('estilo') - 6, ate: b.simulado.w('treinar') }]} /></> },
  ...ofertaCenas(b.oferta, b.fecho, false),
], 'audio/f2/trilha.wav', [['tique', 1, 0.4], ['tique', 5, 0.35], ['acerto', certa, 0.5], ['tique', b.resposta.ini + 5, 0.35], ['tique', b.resposta.ini + 10, 0.35], ['baque', b.resposta.ini + 17, 0.55], ['baque', b.banca.ini, 0.5], ['baque', b.numero.ini + 3, 0.6], ['baque', b.oferta.w('cento') - 1, 0.6], ['tique', b.oferta.w('dividir') - 7, 0.35], ['acerto', b.fecho.ini, 0.4]], 'Questão: Pinhalão-PR, Motorista, 2025. Curso sem vínculo com a Prefeitura nem com a banca.');

/* ---- N3 · só cinco questões ---- */
const L3 = montar(n3 as Fala[]); const d = L3.c;
const Cinco: React.FC<{ em: number }> = ({ em }) => { const f = useCurrentFrame(); return <>{[0, 1, 2, 3, 4].map((i) => { const m = mola(f, em + i * 9, 11, 200); return <div key={i} style={{ position: 'absolute', left: 80 + i * 191, top: 1560, width: 156, height: 156, borderRadius: 78, background: '#E4560F' }}><div style={{ width: '100%', height: '100%', borderRadius: 78, background: K.creme, transform: `scale(${m})`, display: 'grid', placeItems: 'center' }}><svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke={K.petroleo} strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 12.5l5 5L19.5 7" /></svg></div></div>; })}</>; };
const MAT: [string, string, string][] = [['Português', 'portugues', 'no_portugues_licao-1'], ['Matemática', 'matematica', 'no_matematica_licao-1'], ['Gerais', 'gerais', 'no_gerais_licao-1'], ['Seu cargo', 'cargo', 'no_administrativo_licao-1']];
const Materias: React.FC = () => {
  const f = useCurrentFrame(); const t = MAT.map(([, w]) => d.caminho.w(w) - (w === 'gerais' ? 30 : w === 'cargo' ? 28 : 8)); const at = t.reduce((k, q, i) => (f >= q ? i : k), 0);
  return <>{MAT.map(([n, , img], i) => { const m = mola(f, d.caminho.ini - 11 + i * 4, 17, 140); const on = mola(f, t[i], 15, 170) * (at === i ? 1 : 1 - mola(f, t[at], 15, 170)); return (
    <div key={n} style={{ position: 'absolute', left: 80, top: 660 + i * 250, display: 'flex', alignItems: 'center', gap: 34, transformOrigin: '0 50%', transform: `translateX(${(1 - m) * -1100}px) scale(${1 + on * 0.07})`, opacity: 0.42 + 0.58 * on, fontFamily: 'Baloo', fontWeight: 800, fontSize: 136, letterSpacing: '-0.035em', lineHeight: 1, whiteSpace: 'nowrap', color: on > 0.5 ? K.laranja : K.petroleo }}><Img src={staticFile(`img/${img}.png`)} style={{ height: 150, width: 150, objectFit: 'contain' }} />{n}</div>); })}</>;
};
const V3 = criar(L3, [
  { em: 0, cor: K.laranja, mergulho: [640, 960], no: <><Gigante cheio t="5" em={0} y={790} tam={1040} cor={K.creme} /><Texto t="questões." em={-12} y={1200} tam={205} cor={K.escuro} sai={d.cinco.w('licao') - 8} /><Texto t="Uma lição/é *só* *isso.*" em={d.cinco.w('licao') - 6} passo={4} y={1190} tam={150} lh={0.92} cor={K.escuro} forte={K.creme} /><Cinco em={d.cinco.ini + 8} /></> },
  { em: d.caminho.ini - 5, corte: true, cor: K.creme, no: <><Texto t="Terminou uma,/abre a próxima." em={d.caminho.ini - 14} y={310} tam={134} cor={K.escuro} /><Materias /></> },
  { em: d.aula.ini - 8, cor: K.petroleo, no: <><Texto t="Não lembra?/*O* *app* *explica.*" em={d.aula.ini - 5} passo={5} y={310} tam={146} lh={0.94} cor={K.creme} forte={K.ouro} /><Celular em={d.aula.ini - 5} passos={[{ em: 0, tex: 'questao', y0: 380, y1: 640, de: d.aula.ini + 2, ate: d.aula.w('explicacao') - 12 }, { em: d.aula.w('explicacao') - 10, tex: 'tema', y0: 980, y1: 1130, de: d.aula.w('explicacao'), ate: d.aula.fim }]} /></> },
  { em: d.chegada.ini - 8, cor: K.creme, no: <><Texto t="No fim da trilha,/a prova." em={d.chegada.ini - 5} passo={4} y={310} tam={124} cor={K.escuro} /><Gigante t="21" em={d.chegada.ini - 2} y={950} tam={860} cor={K.laranja} /><Texto t="de fevereiro,/em Palmital." em={d.chegada.ini + 6} passo={4} y={1390} tam={148} lh={0.94} cor={K.escuro} /></> },
  ...ofertaCenas(d.oferta, d.fecho, false),
], 'audio/f3/trilha.wav', [['baque', 2, 0.55], ...[0, 1, 2, 3, 4].map((i): Som => ['tique', d.cinco.ini + 8 + i * 9, 0.3]), ...MAT.map(([, w]): Som => ['tique', d.caminho.w(w) - (w === 'gerais' ? 30 : w === 'cargo' ? 28 : 8), 0.35]), ['acerto', d.aula.w('explicacao') - 8, 0.4], ['baque', d.chegada.ini + 3, 0.55], ['baque', d.oferta.w('cento') - 1, 0.6], ['tique', d.oferta.w('dividir') - 7, 0.35], ['acerto', d.fecho.ini, 0.4]], LEGAL_DATA);

registerRoot(() => <>{([['n1', V1, L1], ['n2', V2, L2], ['n3', V3, L3]] as const).map(([id, V, l]) => <Composition key={id} id={id} component={V} width={1080} height={1920} fps={FPS} durationInFrames={l.total} />)}</>);
