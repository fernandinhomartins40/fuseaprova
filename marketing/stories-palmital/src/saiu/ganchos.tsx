import React from 'react';
import { interpolate, random, useCurrentFrame } from 'remotion';
import { Aviso, Em, limita, PropsCena } from '../comum';
import { Efeito, useMola } from '../componentes';
import { Cabeca, em } from '../campanha/Cabeca';
import { MolduraCelular } from '../campanha/CelularApp';
import { cor, fonte } from '../tema';
import { Ampulheta3D, Calendario3D, RelogioPlacas3D } from './objetos';
import { Cortica3D, Envelope3D, Jornal3D, Outdoor3D, Presente3D, Semaforo3D } from './objetos2';
import { Palco } from './tres';
import { Dados, Fundo, Icone, ICONES, Linhas, Paleta, sai } from './base';

// Ganchos do kit "Saiu o concurso": a 1ª cena de cada vídeo. Todos recebem a paleta e o título (formato da Cabeca).

export type PropsGancho = PropsCena & { pal: Paleta; titulo: string };
const VERMELHO = '#E5262B';
const DIAS_SEMANA = ['DOMINGO', 'SEGUNDA', 'TERÇA', 'QUARTA', 'QUINTA', 'SEXTA', 'SÁBADO'];
const MESES = ['JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO', 'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'];

/** Os três dados do concurso, de uso comum embaixo dos ganchos. */
const dadosConcurso = (a: { ini: number; fim: number }, pal: Paleta, primeiro = { valor: '49', legenda: 'CARGOS' }) => [
  { ...primeiro, marca: pal.destaque === '#FFC233' ? cor.laranjaVivo : pal.destaque, em: em(a, 0.5) },
  { valor: '27/12', legenda: 'INSCRIÇÕES', marca: cor.azul, em: em(a, 0.68) },
  { valor: '21/02', legenda: 'PROVA', marca: cor.verde, em: em(a, 0.86) },
];
const popDados = (a: { ini: number; fim: number }) => [0.5, 0.68, 0.86].map((f) => <Efeito key={f} nome="pop" em={em(a, f)} volume={0.4} />);

/* TV de tela plana com vinheta e jornal ------------------------------------------------ */
const W = 952;
const H = 536;

const Vinheta: React.FC<{ f: number; palavra: string }> = ({ f, palavra }) => {
  const esp = interpolate(f, [0, 16], [60, 10], sai);
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, #F0353B 0%, #B5101A 55%, #5E0509 100%)', overflow: 'hidden' }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: 'absolute', top: -100, height: H + 200, width: 60 + i * 40, left: interpolate(f, [i * 3, 22 + i * 3], [-300, W + 200]), background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)', transform: 'skewX(-24deg)' }} />
      ))}
      <div style={{ position: 'absolute', left: 0, right: 0, top: H / 2 + 70, height: 6, background: '#fff', transform: `scaleX(${interpolate(f, [2, 14], [0, 1], sai)})`, opacity: 0.9 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: H / 2 - 92, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: palavra.length > 8 ? 116 : 150, lineHeight: 1, letterSpacing: esp, color: '#fff', whiteSpace: 'nowrap', transform: `scale(${interpolate(f, [0, 16], [1.25, 1], sai)})`, opacity: interpolate(f, [2, 8], [0, 1], limita), textShadow: '0 10px 30px rgba(0,0,0,0.35)' }}>
        {palavra}
      </div>
    </div>
  );
};

const Jornal: React.FC<{ f: number; selo: string; manchete: string; sub: string; letreiro: string; doc: string; carimbo: string; bloco: [string, string, string] }> = ({ f, selo, manchete, sub, letreiro, doc: tituloDoc, carimbo: textoCarimbo, bloco }) => {
  const frame = useCurrentFrame();
  const doc = interpolate(f, [4, 20], [0, 1], sai);
  const carimbo = interpolate(f, [26, 32], [2.4, 1], sai);
  const tarja = interpolate(f, [10, 22], [0, 1], sai);
  const barra = interpolate(f, [16, 30], [0, 1], sai);
  const subP = interpolate(f, [26, 38], [0, 1], sai);
  const varre = ((frame % 120) / 120) * (W + 600) - 300;
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #0B1E4F 0%, #0F2F78 60%, #081638 100%)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: W, height: 360, display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6, padding: 6, opacity: 0.55 }}>
        {Array.from({ length: 18 }, (_, i) => (
          <div key={i} style={{ borderRadius: 4, background: `linear-gradient(180deg, rgba(77,141,255,${0.18 + (i % 3) * 0.06}), rgba(20,60,160,0.12))` }} />
        ))}
      </div>
      <div style={{ position: 'absolute', top: 0, height: 360, left: varre, width: 220, background: 'linear-gradient(90deg, transparent, rgba(140,190,255,0.25), transparent)', transform: 'skewX(-18deg)' }} />
      <div style={{ position: 'absolute', left: 92, top: 74, width: 210, height: 270, borderRadius: 10, background: '#FBFAF6', boxShadow: '0 20px 40px rgba(0,0,0,0.45)', padding: '22px 20px', transform: `translateY(${(1 - doc) * 60}px) rotate(${-6 + Math.sin(frame / 30) * 1.2}deg)`, opacity: doc }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 30, color: cor.tinta, textAlign: 'center' }}>{tituloDoc}</div>
        <div style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 13, color: cor.muted, textAlign: 'center', marginBottom: 12 }}>{`${bloco[1]} ${bloco[2]}`}</div>
        <Linhas n={7} altura={8} gap={10} />
        <div style={{ position: 'absolute', left: 10, top: 150, padding: '4px 12px', border: '5px solid #D21F26', borderRadius: 8, color: '#D21F26', fontFamily: fonte.display, fontWeight: 800, fontSize: textoCarimbo.length > 9 ? 24 : 30, whiteSpace: 'nowrap', transform: `rotate(-14deg) scale(${carimbo})`, opacity: f >= 26 ? 0.92 : 0, background: 'rgba(251,250,246,0.6)' }}>
          {textoCarimbo}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 370, top: 118, opacity: doc, transform: `translateX(${(1 - doc) * 40}px)` }}>
        <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 24, letterSpacing: 5, color: cor.ouro }}>{bloco[0]}</div>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 66, lineHeight: 1.02, color: '#fff', marginTop: 8 }}>
          {bloco[1]}
          <br />
          {bloco[2]}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 22, top: 20, display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 6, background: VERMELHO, fontFamily: fonte.corpo, fontWeight: 900, fontSize: 20, letterSpacing: 2, color: '#fff' }}>
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#fff', opacity: Math.floor(frame / 15) % 2 ? 0.3 : 1 }} />
        AO VIVO
      </div>
      <div style={{ position: 'absolute', left: 0, top: 372, width: W }}>
        <div style={{ display: 'flex', alignItems: 'stretch', height: 72 }}>
          <div style={{ display: 'flex', alignItems: 'center', padding: '4px 22px 0', background: VERMELHO, fontFamily: fonte.display, fontWeight: 800, fontSize: 34, color: '#fff', whiteSpace: 'nowrap', transform: `translateX(${(tarja - 1) * 300}px)`, zIndex: 1 }}>{selo}</div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '4px 22px 0', background: '#fff', clipPath: `inset(0 ${(1 - barra) * 100}% 0 0)`, fontFamily: fonte.display, fontWeight: 800, fontSize: 33, color: cor.tinta, whiteSpace: 'nowrap', overflow: 'hidden' }}>{manchete}</div>
        </div>
        <div style={{ display: 'inline-block', padding: '7px 22px', background: '#0A1A44', fontFamily: fonte.corpo, fontWeight: 800, fontSize: 24, color: '#fff', opacity: subP, transform: `translateY(${(1 - subP) * -20}px)` }}>{sub}</div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 44, background: '#05091A', borderTop: `3px solid ${cor.ouro}`, overflow: 'hidden', display: 'flex' }}>
        <div style={{ flex: 'none', zIndex: 1, padding: '0 14px', display: 'flex', alignItems: 'center', background: cor.ouro, fontFamily: fonte.corpo, fontWeight: 900, fontSize: 20, letterSpacing: 2, color: cor.tinta }}>ÚLTIMAS</div>
        <div style={{ whiteSpace: 'nowrap', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 22, lineHeight: '41px', color: '#fff', transform: `translateX(${W - f * 5}px)` }}>{(letreiro + '   •   ').repeat(4)}</div>
      </div>
    </div>
  );
};

export const GTV: React.FC<PropsGancho & { vinheta: string; selo: string; manchete: string; sub: string; letreiro: string; doc?: string; carimbo?: string; bloco?: [string, string, string]; dados?: [string, string][] }> = ({ falas, pal, titulo, vinheta, selo, manchete, sub, letreiro, doc = 'EDITAL', carimbo = 'PUBLICADO', bloco = ['CONCURSO PÚBLICO', 'Prefeitura', 'de Palmital'], dados }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const liga = a.ini + 4;
  const f = frame - liga;
  const CORTE = 34;
  const p = useMola(a.ini - 10, { damping: 15, stiffness: 120 });
  const cortina = interpolate(f, [CORTE - 6, CORTE + 6], [-1, 1], limita);
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Em y={690}>
        <div style={{ width: W + 28, transform: `perspective(2000px) translateY(${(1 - p) * 300 + Math.sin(frame / 40) * 4}px) rotateX(${(1 - p) * 30}deg) scale(${interpolate(p, [0, 1], [0.85, 1])})`, opacity: Math.min(1, p * 2) }}>
          <div style={{ width: W + 28, height: H + 28, padding: 14, borderRadius: 18, background: 'linear-gradient(180deg, #1C1F26, #0A0B0E)', boxShadow: '0 0 0 2px #2E323B, 0 50px 90px rgba(0,0,0,0.6)' }}>
            <div style={{ position: 'relative', width: W, height: H, borderRadius: 4, overflow: 'hidden', background: '#050608' }}>
              {f >= 0 && f < CORTE && <Vinheta f={f} palavra={vinheta} />}
              {f >= CORTE && <Jornal f={f - CORTE} selo={selo} manchete={manchete} sub={sub} letreiro={letreiro} doc={doc} carimbo={carimbo} bloco={bloco} />}
              {f >= CORTE - 6 && f <= CORTE + 6 && <div style={{ position: 'absolute', top: 0, bottom: 0, width: W * 1.2, left: cortina * W * 1.1 - W * 0.1, background: 'linear-gradient(90deg, transparent, #fff 25%, #fff 75%, transparent)', transform: 'skewX(-18deg)' }} />}
              {f >= 0 && <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: interpolate(f, [0, 6], [0.9, 0], limita) }} />}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(125deg, rgba(255,255,255,0.10) 0%, transparent 35%)' }} />
            </div>
          </div>
          <div style={{ width: 150, height: 34, margin: '0 auto', background: 'linear-gradient(90deg, #5A5F69, #B9BEC8, #5A5F69)' }} />
          <div style={{ width: 380, height: 14, margin: '0 auto', borderRadius: 8, background: 'linear-gradient(90deg, #5A5F69, #C9CED8, #5A5F69)', boxShadow: '0 16px 26px rgba(0,0,0,0.5)' }} />
        </div>
      </Em>
      <Dados y={1380} itens={dados ? dadosConcurso(a, pal).map((d, i) => ({ ...d, valor: dados[i]![0], legenda: dados[i]![1] })) : dadosConcurso(a, pal)} />
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.35} />
      <Efeito nome="whoosh" em={liga} volume={0.4} />
      <Efeito nome="ding" em={liga + 12} volume={0.5} />
      {popDados(a)}
      <Aviso />
    </Fundo>
  );
};

/* Calendário de mesa: as folhas voam até o dia de hoje ---------------------------------- */
export const GCalendario: React.FC<PropsGancho & { dia: number; mes?: number; faltam: string; legenda: string }> = ({ falas, pal, titulo, dia, mes = 12, faltam, legenda }) => {
  const [a] = falas;
  const VOLTA = 5;
  const t0 = a.ini + 8;
  const passo = 6;
  const chegou = t0 + (VOLTA - 1) * passo + 6;
  const semana = (d: number) => DIAS_SEMANA[new Date(Date.UTC(2026, mes - 1, d)).getUTCDay()];
  return (
    <Fundo p={pal}>
      <Palco tom={pal.destaque}>
        <Calendario3D chega={a.ini - 10} t0={t0} passo={passo} voltas={VOLTA} dia={dia} mes={MESES[mes - 1]} semana={semana} />
      </Palco>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <FaixaFaltam em={em(a, 0.6)} y={1400} faltam={faltam} legenda={legenda} destaque={pal.destaque === '#FFC233' ? cor.laranjaVivo : pal.destaque} />
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.35} />
      {Array.from({ length: VOLTA }, (_, i) => (
        <Efeito key={i} nome="pop" em={t0 + i * passo} volume={0.22} />
      ))}
      <Efeito nome="ding" em={chegou} volume={0.5} />
      <Efeito nome="pop" em={em(a, 0.6)} volume={0.45} />
      <Aviso />
    </Fundo>
  );
};

/** Faixa branca "FALTAM 21 DIAS · para o fim das inscrições". */
export const FaixaFaltam: React.FC<{ em: number; y: number; faltam: string; legenda: string; destaque: string }> = ({ em: t0, y, faltam, legenda, destaque }) => {
  const p = useMola(t0, { damping: 13, stiffness: 160 });
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 26, padding: '20px 40px 18px', borderRadius: 34, background: 'linear-gradient(180deg, #FFFFFF, #EEF1F7)', boxShadow: '0 24px 44px rgba(0,0,0,0.45)', transform: `translateY(${(1 - p) * 200}px) scale(${interpolate(p, [0, 1], [0.8, 1])})`, opacity: Math.min(1, p * 2) }}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 84, lineHeight: 1, color: destaque, whiteSpace: 'nowrap', paddingTop: 8 }}>{faltam}</div>
        <div style={{ width: 4, alignSelf: 'stretch', borderRadius: 2, background: '#DADDE5' }} />
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 40, lineHeight: 1.05, color: cor.tinta, whiteSpace: 'pre-line', paddingTop: 4 }}>{legenda}</div>
      </div>
    </div>
  );
};

/* Placas de aeroporto: o número de dias vira ------------------------------------------- */
export const GPlacas: React.FC<PropsGancho & { de: number; para: number; rotulo: string; legenda: string; topo?: string }> = ({ falas, pal, titulo, de, para, rotulo, legenda, topo }) => {
  const [a] = falas;
  const vira = em(a, 0.28);
  const dois = (n: number) => String(n).padStart(2, '0');
  const leg = useMola(em(a, 0.5), { damping: 14, stiffness: 150 });
  return (
    <Fundo p={pal}>
      <Palco tom={pal.destaque}>
        <RelogioPlacas3D chega={a.ini - 8} vira={vira} de={dois(de)} para={dois(para)} rotulo={rotulo} topo={topo} />
      </Palco>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Em y={1505}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 52, lineHeight: 1.1, color: '#fff', textAlign: 'center', whiteSpace: 'pre-line', opacity: Math.min(1, leg * 2), transform: `translateY(${(1 - leg) * 60}px)` }}>{legenda}</div>
      </Em>
      <Efeito nome="whoosh" em={a.ini - 6} volume={0.35} />
      <Efeito nome="ding" em={vira + 14} volume={0.45} />
      <Aviso />
    </Fundo>
  );
};

/* Jornal impresso que gira e para na tela (edição extra) ----------------------------- */
export const GJornalImpresso: React.FC<PropsGancho & { manchete: string; data: string; chamada: string }> = ({ falas, pal, titulo, manchete, data, chamada }) => {
  const [a] = falas;
  return (
    <Fundo p={pal}>
      <Palco tom={pal.destaque} parede={-1.6}>
        <Jornal3D chega={a.ini - 8} manchete={manchete} data={data} chamada={chamada} />
      </Palco>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Dados y={1450} itens={dadosConcurso(a, pal)} />
      <Efeito nome="whoosh" em={a.ini - 8} volume={0.45} />
      <Efeito nome="ding" em={a.ini + 22} volume={0.45} />
      {popDados(a)}
      <Aviso />
    </Fundo>
  );
};

/* Quadro de cortiça: edital pregado e post-its com as datas ---------------------------- */
export const GCortica: React.FC<PropsGancho & { notas: string[] }> = ({ falas, pal, titulo, notas }) => {
  const [a] = falas;
  const quando = notas.map((_, i) => em(a, 0.3 + i * 0.2));
  return (
    <Fundo p={pal}>
      <Palco tom={pal.destaque} parede={-1.2}>
        <Cortica3D chega={a.ini - 8} notas={notas} quando={quando} />
      </Palco>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Efeito nome="whoosh" em={a.ini - 8} volume={0.35} />
      {quando.map((q) => (
        <Efeito key={q} nome="pop" em={q} volume={0.45} />
      ))}
      <Aviso />
    </Fundo>
  );
};

/* Celular com conversa de grupo -------------------------------------------------------- */
export type Mensagem = { de?: string; texto: string; eu?: boolean; frac: number };
/** `aviso`: faixa amarela de grupo só de administradores (só nos vídeos do grupo de estudos). */
export const GConversa: React.FC<PropsGancho & { grupo: string; mensagens: Mensagem[]; aviso?: string }> = ({ falas, pal, titulo, grupo, mensagens, aviso }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const cel = useMola(a.ini - 10, { damping: 15, stiffness: 110 });
  const quando = mensagens.map((m) => em(a, m.frac));
  const molas = [0, 1, 2, 3, 4].map((i) => useMola(quando[i] ?? 99999, { damping: 14, stiffness: 180 })); // eslint-disable-line react-hooks/rules-of-hooks
  const alto = (m: Mensagem) => (m.de ? 30 : 0) + Math.ceil(m.texto.length / 21) * 41 + 30 + 18;
  // quantas já chegaram: o balão "digitando" aparece 14 quadros antes de cada uma
  const proxima = quando.findIndex((q) => frame < q);
  const digitando = proxima >= 0 && frame >= quando[proxima] - 14 && !mensagens[proxima].eu;
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <div style={{ position: 'absolute', left: 540 - 248, top: 598, transform: `translateY(${(1 - cel) * 1100}px) perspective(1600px) rotateY(${-6 + Math.sin(frame / 40) * 2}deg)` }}>
        <MolduraCelular largura={496} base={568} fundo="linear-gradient(180deg, #EFE9E1, #E6DED3)">
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 170, background: '#1F2937', display: 'flex', alignItems: 'flex-end', padding: '0 30px 22px', gap: 18 }}>
              <div style={{ width: 74, height: 74, borderRadius: '50%', background: `linear-gradient(180deg, ${cor.laranjaVivo}, ${cor.laranja})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icone d="M16 19v-1a4 4 0 0 0-8 0v1M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM21 19v-1a3 3 0 0 0-3-3M3 19v-1a3 3 0 0 1 3-3" tamanho={44} />
              </div>
              <div>
                <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 40, color: '#fff', lineHeight: 1 }}>{grupo}</div>
                <div style={{ fontFamily: fonte.corpo, fontWeight: 700, fontSize: 22, color: 'rgba(255,255,255,0.65)' }}>{digitando ? 'digitando…' : 'online'}</div>
              </div>
            </div>
            {/* topo da conversa: data e o aviso do grupo, para a tela não abrir vazia */}
            <div style={{ position: 'absolute', left: 0, right: 0, top: 200, display: 'grid', justifyItems: 'center', gap: 18, fontFamily: fonte.corpo, fontWeight: 800 }}>
              <div style={{ padding: '6px 18px', borderRadius: 12, background: 'rgba(255,255,255,0.85)', fontSize: 22, color: '#6B7079' }}>HOJE</div>
              {aviso ? <div style={{ maxWidth: 470, padding: '12px 20px', borderRadius: 14, background: '#FFF6DB', fontSize: 23, lineHeight: 1.3, color: '#8A5A00', textAlign: 'center' }}>{aviso}</div> : null}
            </div>
            {/* balões: os novos entram por baixo e empurram os antigos pra cima */}
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 136, height: 860 }}>
              {mensagens.map((m, i) => {
                if (frame < quando[i]) return null;
                const sobe = mensagens.slice(i + 1).reduce((s, x, k) => s + molas[i + 1 + k] * alto(x), 0);
                const p = molas[i];
                return (
                  <div key={i} style={{ position: 'absolute', bottom: sobe, [m.eu ? 'right' : 'left']: 24, maxWidth: 440, padding: '14px 22px 16px', borderRadius: m.eu ? '28px 28px 6px 28px' : '28px 28px 28px 6px', background: m.eu ? '#FFE3CC' : '#FFFFFF', boxShadow: '0 4px 10px rgba(0,0,0,0.12)', transform: `scale(${interpolate(p, [0, 1], [0.6, 1])})`, transformOrigin: m.eu ? '100% 100%' : '0% 100%', opacity: Math.min(1, p * 2) }}>
                    {m.de ? <div style={{ fontFamily: fonte.corpo, fontWeight: 900, fontSize: 22, color: ['#C2410C', '#1D6FE0', '#15803D', '#8B5CF6'][i % 4] }}>{m.de}</div> : null}
                    <div style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 34, lineHeight: 1.2, color: cor.tinta }}>{m.texto}</div>
                  </div>
                );
              })}
            </div>
            <div style={{ position: 'absolute', left: 20, right: 20, bottom: 44, height: 76, borderRadius: 38, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 28px', fontFamily: fonte.corpo, fontWeight: 700, fontSize: 28, color: '#9CA3AF' }}>Mensagem</div>
          </div>
        </MolduraCelular>
      </div>
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.3} />
      {quando.map((q) => (
        <Efeito key={q} nome="pop" em={q} volume={0.4} />
      ))}
      <Aviso />
    </Fundo>
  );
};

/* Navegador: a busca é digitada e os resultados aparecem ------------------------------- */
export const GBusca: React.FC<PropsGancho & { consulta: string; resultados: { titulo: string; texto: string }[] }> = ({ falas, pal, titulo, consulta, resultados }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const jan = useMola(a.ini - 10, { damping: 15, stiffness: 120 });
  const dig0 = a.ini + 6;
  const dig1 = em(a, 0.42);
  const letras = Math.round(interpolate(frame, [dig0, dig1], [0, consulta.length], limita));
  const clique = dig1 + 6;
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={116} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Em y={660}>
        <div style={{ width: 960, borderRadius: 34, overflow: 'hidden', background: '#FFFFFF', boxShadow: '0 60px 100px rgba(0,0,0,0.55)', transform: `perspective(1800px) translateY(${(1 - jan) * 700}px) rotateX(${(1 - jan) * 20 + 3}deg)` }}>
          <div style={{ height: 70, background: '#E9ECF1', display: 'flex', alignItems: 'center', gap: 12, padding: '0 26px' }}>
            {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
              <div key={c} style={{ width: 20, height: 20, borderRadius: '50%', background: c }} />
            ))}
            <div style={{ flex: 1, marginLeft: 20, height: 40, borderRadius: 20, background: '#fff' }} />
          </div>
          <div style={{ padding: '40px 40px 46px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, height: 104, borderRadius: 52, padding: '0 34px', border: '3px solid #DADDE5', boxShadow: frame >= clique ? '0 6px 18px rgba(0,0,0,0.12)' : 'none' }}>
              <Icone d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5" cor="#6B7079" tamanho={46} />
              <div style={{ fontFamily: fonte.corpo, fontWeight: 800, fontSize: 40, color: cor.tinta, whiteSpace: 'nowrap', overflow: 'hidden' }}>
                {consulta.slice(0, letras)}
                <span style={{ opacity: Math.floor(frame / 8) % 2 && frame < clique ? 1 : 0, color: cor.azul }}>|</span>
              </div>
            </div>
            <div style={{ marginTop: 30, display: 'flex', flexDirection: 'column', gap: 26 }}>
              {resultados.map((r, i) => {
                const p = interpolate(frame, [clique + 4 + i * 7, clique + 14 + i * 7], [0, 1], sai);
                return (
                  <div key={r.titulo} style={{ opacity: p, transform: `translateY(${(1 - p) * 40}px)`, padding: i === 0 ? '18px 22px' : '0 22px', borderRadius: 22, background: i === 0 ? '#FFF4EC' : 'transparent', border: i === 0 ? `3px solid ${cor.laranjaVivo}` : '3px solid transparent' }}>
                    <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: '#1A4FBF' }}>{r.titulo}</div>
                    <div style={{ fontFamily: fonte.corpo, fontWeight: 700, fontSize: 28, lineHeight: 1.25, color: '#4B5060' }}>{r.texto}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Em>
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.3} />
      <Efeito nome="pop" em={clique} volume={0.45} />
      <Dados y={1400} itens={dadosConcurso(a, pal)} />
      {popDados(a)}
      <Aviso />
    </Fundo>
  );
};

/* Envelope que abre (ou caixa de presente) e a carta sobe ------------------------------- */
export const GEnvelope: React.FC<PropsGancho & { tipo?: 'envelope' | 'presente'; cabecalho: string; linhas: string[] }> = ({ falas, pal, titulo, tipo = 'envelope', cabecalho, linhas }) => {
  const [a] = falas;
  const quando = linhas.map((_, i) => em(a, 0.45 + i * 0.13));
  const Objeto = tipo === 'presente' ? Presente3D : Envelope3D;
  return (
    <Fundo p={pal}>
      <Palco tom={pal.destaque}>
        <Objeto chega={a.ini - 10} abre={a.ini + 12} cabecalho={cabecalho} linhas={linhas} quando={quando} />
      </Palco>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.35} />
      <Efeito nome="pop" em={a.ini + 10} volume={0.45} />
      <Efeito nome="whoosh" em={a.ini + 22} volume={0.3} />
      {linhas.map((_, i) => (
        <Efeito key={i} nome="pop" em={em(a, 0.45 + i * 0.13)} volume={0.3} />
      ))}
      <Aviso />
    </Fundo>
  );
};

/* Painel de partidas (aeroporto): letras que giram até assentar ------------------------ */
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/';
const Letras: React.FC<{ texto: string; assenta: number; cor?: string; tam?: number }> = ({ texto, assenta, cor: c = '#FFD54A', tam = 40 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {[...texto].map((ch, i) => {
        const fim = assenta + i * 1.5;
        const mostra = ch === ' ' || frame >= fim ? ch : frame < assenta - 20 ? ' ' : ABC[Math.floor(random(`${i}-${Math.floor(frame / 2)}`) * ABC.length)];
        return (
          <div key={i} style={{ position: 'relative', width: tam * 0.78, height: tam * 1.3, borderRadius: 5, background: 'linear-gradient(180deg, #23262D 49%, #17191E 51%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonte.corpo, fontWeight: 900, fontSize: tam, color: c, paddingTop: 2 }}>
            {mostra}
            <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 2, background: 'rgba(0,0,0,0.6)' }} />
          </div>
        );
      })}
    </div>
  );
};

export const GPartidas: React.FC<PropsGancho & { linhas: { destino: string; data: string; status: string; corStatus?: string }[] }> = ({ falas, pal, titulo, linhas }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const painel = useMola(a.ini - 10, { damping: 15, stiffness: 120 });
  return (
    <Fundo p={pal}>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Em y={700}>
        <div style={{ width: 1000, padding: '30px 26px 36px', borderRadius: 30, background: 'linear-gradient(180deg, #101217, #07080A)', boxShadow: '0 0 0 4px #2B2F37, 0 60px 100px rgba(0,0,0,0.6)', transform: `perspective(1800px) translateY(${(1 - painel) * 700}px) rotateX(${(1 - painel) * 25 + 6}deg)` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 22, padding: '0 6px' }}>
            <div style={{ width: 64, height: 64, borderRadius: 16, background: '#FFD54A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icone d="M2 16l20-6-2-3-7 2-6-6-2 1 4 6-5 2-2-2-2 1z" cor={cor.tinta} tamanho={40} traco={2.2} />
            </div>
            <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 54, letterSpacing: 4, color: '#FFD54A', paddingTop: 6 }}>PARTIDAS</div>
            <div style={{ marginLeft: 'auto', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 30, color: 'rgba(255,255,255,0.6)' }}>Palmital · PR</div>
          </div>
          <div style={{ display: 'flex', fontFamily: fonte.corpo, fontWeight: 900, fontSize: 22, letterSpacing: 3, color: 'rgba(255,255,255,0.45)', padding: '0 6px 10px', borderBottom: '2px solid #2B2F37', marginBottom: 18 }}>
            <span style={{ width: 400 }}>DESTINO</span>
            <span style={{ width: 200 }}>DATA</span>
            <span>STATUS</span>
          </div>
          {linhas.map((l, i) => {
            const t = em(a, 0.12 + i * 0.18);
            return (
              <div key={l.destino} style={{ display: 'flex', alignItems: 'center', padding: '26px 6px', borderBottom: '2px solid #1B1E24' }}>
                <div style={{ width: 400 }}>
                  <Letras texto={l.destino} assenta={t} tam={42} />
                </div>
                <div style={{ width: 200 }}>
                  <Letras texto={l.data} assenta={t + 6} tam={40} cor="#fff" />
                </div>
                <div style={{ opacity: frame >= t + 18 ? 1 : 0, padding: '8px 16px 4px', borderRadius: 10, background: l.corStatus ?? '#15803D', fontFamily: fonte.display, fontWeight: 800, fontSize: 30, color: '#fff', whiteSpace: 'nowrap', transform: `scale(${frame >= t + 18 ? 1 + Math.max(0, 1 - (frame - t - 18) / 6) * 0.2 : 1})`, boxShadow: l.corStatus === VERMELHO && Math.floor(frame / 10) % 2 ? `0 0 24px ${VERMELHO}` : 'none' }}>
                  {l.status}
                </div>
              </div>
            );
          })}
        </div>
      </Em>
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.35} />
      {linhas.map((_, i) => (
        <Efeito key={i} nome="pop" em={em(a, 0.12 + i * 0.18) + 18} volume={0.4} />
      ))}
      <Dados y={1330} itens={dadosConcurso(a, pal)} />
      {popDados(a)}
      <Aviso />
    </Fundo>
  );
};

/* Outdoor na estrada à noite: os refletores acendem ------------------------------------ */
export const GOutdoor: React.FC<PropsGancho & { linha1: string; linha2: string; rodape: string; sobre?: string }> = ({ falas, pal, titulo, linha1, linha2, rodape, sobre = 'CONCURSO DE PALMITAL' }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const acende = a.ini + 14;
  return (
    <Fundo p={pal}>
      {Array.from({ length: 70 }, (_, i) => {
        const t = 1.5 + random(`et${i}`) * 3;
        return <div key={i} style={{ position: 'absolute', left: random(`ex${i}`) * 1080, top: 40 + random(`ey${i}`) * 1150, width: t, height: t, borderRadius: '50%', background: '#fff', opacity: 0.2 + 0.6 * Math.abs(Math.sin(frame / 22 + i)) }} />;
      })}
      <Palco tom={pal.destaque} ambiente={0.3} forcaLuz={0.8}>
        <Outdoor3D chega={a.ini - 12} fim={a.fim} acende={acende} sobre={sobre} linha1={linha1} linha2={linha2} rodape={rodape} natal={pal.destaque === '#E5262B'} />
      </Palco>
      {/* escurece a pista para o aviso ficar legível */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 420, background: 'linear-gradient(0deg, rgba(3,5,12,0.9) 45%, transparent)' }} />
      <Cabeca texto={titulo} em={a.ini} tamanho={116} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Efeito nome="whoosh" em={a.ini - 6} volume={0.3} />
      <Efeito nome="ding" em={acende} volume={0.5} />
      <Aviso />
    </Fundo>
  );
};

/* Ampulheta: vira e a areia começa a correr ------------------------------------------- */
export const GAmpulheta: React.FC<PropsGancho & { faltam: string; legenda: string }> = ({ falas, pal, titulo, faltam, legenda }) => {
  const [a] = falas;
  return (
    <Fundo p={pal}>
      <Palco tom={pal.destaque}>
        <Ampulheta3D chega={a.ini - 12} vira={a.ini + 4} fim={a.fim + 60} />
      </Palco>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <FaixaFaltam em={em(a, 0.55)} y={1420} faltam={faltam} legenda={legenda} destaque={pal.destaque === '#FFC233' || pal.destaque === '#FFD54A' ? cor.laranjaVivo : pal.destaque} />
      <Efeito nome="whoosh" em={a.ini} volume={0.4} />
      <Efeito nome="pop" em={em(a, 0.55)} volume={0.45} />
      <Aviso />
    </Fundo>
  );
};

/* Semáforo de largada: vermelho, amarelo, verde — valendo! ----------------------------- */
export const GLargada: React.FC<PropsGancho & { grito: string; legenda: string }> = ({ falas, pal, titulo, grito, legenda }) => {
  const [a] = falas;
  const frame = useCurrentFrame();
  const luzes = [em(a, 0.12), em(a, 0.26), em(a, 0.4)];
  const verde = frame >= luzes[2];
  const grit = useMola(luzes[2] + 2, { damping: 9, stiffness: 200 });
  const leg = useMola(em(a, 0.62), { damping: 14, stiffness: 150 });
  return (
    <Fundo p={pal}>
      {verde
        ? Array.from({ length: 10 }, (_, i) => {
            const y = 640 + random(`ly${i}`) * 900;
            const x = (((frame - luzes[2]) * (40 + random(`lv${i}`) * 40) + random(`lx${i}`) * 1400) % 1600) - 300;
            return <div key={i} style={{ position: 'absolute', left: 1080 - x, top: y, width: 220, height: 5, borderRadius: 3, background: 'linear-gradient(90deg, rgba(255,255,255,0.5), transparent)' }} />;
          })
        : null}
      <Palco tom={verde ? '#34C759' : pal.destaque}>
        <Semaforo3D chega={a.ini - 12} luzes={luzes} />
      </Palco>
      <Cabeca texto={titulo} em={a.ini} tamanho={120} faixa={pal.destaque} corFaixa={pal.tintaDestaque} />
      <Em y={1265}>
        <div style={{ padding: '10px 50px 2px', borderRadius: 30, background: 'linear-gradient(180deg, #4ADE80, #16A34A)', boxShadow: '0 12px 0 #0F5F2D, 0 30px 50px rgba(0,0,0,0.4)', fontFamily: fonte.display, fontWeight: 800, fontSize: 110, color: '#fff', transform: `scale(${grit}) rotate(${(1 - grit) * -10 - 3}deg)`, opacity: Math.min(1, grit * 3) }}>{grito}</div>
      </Em>
      <Em y={1520}>
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 46, color: '#fff', textAlign: 'center', whiteSpace: 'pre-line', lineHeight: 1.1, opacity: Math.min(1, leg * 2), transform: `translateY(${(1 - leg) * 50}px)` }}>{legenda}</div>
      </Em>
      <Efeito nome="whoosh" em={a.ini - 10} volume={0.3} />
      {luzes.map((l, i) => (
        <Efeito key={l} nome={i === 2 ? 'ding' : 'pop'} em={l} volume={0.45} />
      ))}
      <Aviso />
    </Fundo>
  );
};
