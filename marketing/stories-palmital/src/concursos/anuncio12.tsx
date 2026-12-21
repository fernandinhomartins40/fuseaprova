// Anúncios de 12 s de cada concurso (plano de 19/12): 1 salário, 2 questão da banca, 3 prazo, 4 oferta e 6 grupo de
// estudos. Gancho no 1º quadro (peças com `em={JA}` já estão na tela), até 7 palavras por tela, preço antes de 8 s,
// fim só com o botão. Mesmo refinamento do fim de ano: ouro 3D, bokeh, raios, poeira e 3D do Codex.
import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import type { PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { fonte } from '../tema';
import { Bokeh, Explosao, Moeda, Ouro, Peca3D, Placar, Poeira, Raios, Tag3D } from '../mundos/fimdeano';
import { type Ambiente, AMB, BotaoSite, Celular, FundoMarca, M, Obj, Titulo } from '../mundos/marca';
import { Aviso, cabe, dm, fraseOferta, q, tl, useD, type Dados } from './molde';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const JA = -40; // "já na tela no 1º quadro": a mola terminou antes do vídeo começar

export type Escolhido = { nome: string; valor: number; nivel: string; vagas?: number } | null;
export type Questao = { banca: string; prova: string; enunciado: string; alternativas: [string, string][]; gabarito: string; explicacao: string; questoes_banca: number; autoral?: boolean };
export type DadosAnuncio = Dados & { escolhido: Escolhido; questao?: Questao; anuncios?: string[]; apresentador?: { video: string; texto: string } };
export const useE = () => (useD() as DadosAnuncio).escolhido;
const useQ = () => (useD() as DadosAnuncio).questao as Questao;
export const reais = (v: number) => Math.floor(v).toLocaleString('pt-BR');
const mola = (f: number, fps: number, em: number, c: { damping?: number; stiffness?: number } = {}) =>
  spring({ frame: f - em, fps, config: { damping: 14, stiffness: 130, ...c } });
const nivelCurto = (n: string) => (/médio/i.test(n) ? 'ensino médio' : /técnico/i.test(n) ? 'ensino técnico' : /fundamental/i.test(n) ? 'ensino fundamental' : 'ensino superior');

/** Leve aproximação de câmera na cena inteira: o 1º quadro já tem movimento. */
export const Camera: React.FC<{ children: React.ReactNode; de?: number }> = ({ children, de = 1.08 }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 90], [de, 1], { ...CLAMP, easing: (t) => 1 - (1 - t) ** 3 });
  return <AbsoluteFill style={{ transform: `scale(${s})` }}>{children}</AbsoluteFill>;
};

/** Logo do Fuse Aprova no topo o vídeo inteiro (no lugar do selo do concurso); some quando entra a assinatura. */
export const BarraMarca: React.FC<{ ate: number; fora?: [number, number] }> = ({ ate, fora }) => {
  const f = useCurrentFrame();
  // `fora`: some enquanto a marca grande está na tela (não duplica o logo)
  const o = interpolate(f, [ate - 6, ate + 4], [1, 0], CLAMP) * (fora ? 1 - interpolate(f, [fora[0] - 4, fora[0] + 4], [0, 1], CLAMP) + interpolate(f, [fora[1] - 4, fora[1] + 4], [0, 1], CLAMP) : 1);
  if (o <= 0) return null;
  return (
    <div style={{ position: 'absolute', top: 56, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: o }}>
      <div style={{ padding: '14px 34px', borderRadius: 999, background: 'rgba(255,255,255,0.96)', boxShadow: '0 12px 30px rgba(0,0,0,0.22)' }}>
        <Img src={staticFile('img/logo-completa.webp')} style={{ height: 92, display: 'block' }} />
      </div>
    </div>
  );
};

/** Assinatura de ~2 s no fim: logo grande, "Curso preparatório para concursos" e o site. */
export const Assinatura: React.FC<PropsCena> = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, 2, { damping: 12, stiffness: 150 });
  const t = mola(f, fps, 10, { damping: 15, stiffness: 140 });
  const brilho = interpolate(f, [8, 36], [-40, 140], CLAMP);
  return (
    <FundoMarca a={AMB.marfim}>
      <Bokeh cor="255,170,90" forca={0.5} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 140 }}>
        <div style={{ position: 'relative', overflow: 'hidden', padding: '30px 50px', borderRadius: 48, background: '#fff', boxShadow: '0 34px 70px rgba(0,40,45,0.22)', transform: `scale(${0.7 + 0.3 * m})`, opacity: Math.min(1, m * 2) }}>
          <Img src={staticFile('img/logo-completa.webp')} style={{ width: 760, display: 'block' }} />
          <div style={{ position: 'absolute', top: -20, bottom: -20, left: `${brilho}%`, width: 90, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)', transform: 'skewX(-20deg)' }} />
        </div>
        <div style={{ height: 44 }} />
        <div style={{ fontFamily: fonte.display, fontWeight: 800, fontSize: 62, color: M.petroleo, textAlign: 'center', opacity: t, transform: `translateY(${(1 - t) * 30}px)` }}>Curso preparatório para concursos</div>
        <div style={{ height: 36 }} />
        <div style={{ padding: '18px 48px', borderRadius: 999, background: M.laranjaVivo, color: '#fff', fontFamily: fonte.display, fontWeight: 800, fontSize: 56, opacity: t, boxShadow: '0 8px 0 #A8380B' }}>fuseaprova.com.br</div>
      </AbsoluteFill>
      <Efeito nome="ding" em={4} volume={0.3} />
      <Aviso claro />
    </FundoMarca>
  );
};

/** Chamada gigante do 1º quadro: "Concurso da Prefeitura / de Sengés" (o nome do concurso sempre explícito). */
const Chamada: React.FC<{ em?: number; claro?: boolean; tamanho?: number }> = ({ em = JA, claro, tamanho }) => {
  const d = useD();
  const t = `${d.alvo[0].toUpperCase()}${d.alvo.slice(1)}`;
  const corte = t.lastIndexOf(' de ') > 0 ? t.lastIndexOf(' de ') : t.lastIndexOf(' ');
  const linhas = t.slice(0, corte).split(' ').reduce<string[]>((ls, w) => (ls.length && (ls[ls.length - 1] + ' ' + w).length <= 12 ? [...ls.slice(0, -1), `${ls[ls.length - 1]} ${w}`] : [...ls, w]), []);
  const texto = `${linhas.join(' / ')} / *${t.slice(corte + 1)}*`;
  return <Titulo texto={texto} em={em} tamanho={tamanho ?? cabe(texto, 118)} claro={claro} />;
};

/** Selo do preço (aparece antes de 8 s nos vídeos 1 a 3). */
const ChipPreco: React.FC<{ em: number; y: number; claro?: boolean }> = ({ em, y, claro }) => {
  const d = useD();
  return <Tag3D icone="icone_coroa_acesso" texto={`R$ 197 até ${dm(d.r197_ate)}`} em={em} x={540 - 330} y={y} largura={660} letra={50} dourada={!claro} />;
};

/** Fecho comum: frase da regra de copy, placar R$ 197 e o botão do site. */
export const Oferta12: React.FC<PropsCena & { amb?: Ambiente }> = ({ falas, amb = AMB.petroleo as Ambiente }) => {
  const prim = falas[0];
  const ult = falas[falas.length - 1];
  const d = useD();
  const f = useCurrentFrame();
  const frase = fraseOferta(d);
  const cento = prim.ini + 8;
  const fim = Math.max(cento + 24, ult.fim - 24);
  const claro = !!amb.claro;
  return (
    <FundoMarca a={amb}>
      <Bokeh cor="255,200,110" forca={claro ? 0.6 : 0.9} />
      <Titulo texto={frase} em={prim.ini - 8} tamanho={cabe(frase, 78)} claro={claro} />
      <Raios em={cento - 4} x={540} y={1000} cor="255,214,140" />
      <Placar texto="R$ 197" em={cento - 6} y={860} tam={170} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1090, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 60, color: claro ? M.petroleo : '#FFE7B0', opacity: interpolate(f, [cento + 6, cento + 14], [0, 1], CLAMP) }}>até {dm(d.r197_ate)} · em até 6x</div>
      <Obj nome="mascote_celebrando" x={540} y={1450} tamanho={400} em={cento + 4} de="baixo" sai={fim - 6} />
      <BotaoSite em={fim} y={1340} />
      <Peca3D src="confetes_dourados" x={540} y={1300} tamanho={1000} em={fim} de="zoom" sombra={false} flutua={0.3} style={{ opacity: 0.8 }} />
      <Explosao em={cento + 12} x={540} y={960} n={30} />
      <Poeira n={30} />
      <Efeito nome="whoosh" em={cento - 6} volume={0.35} />
      <Efeito nome="ding" em={cento + 12} volume={0.45} />
      <Efeito nome="pop" em={fim} volume={0.4} />
      <Aviso claro={claro} />
    </FundoMarca>
  );
};

/* ---- 1 · Salário --------------------------------------------------------------------------------- */
const Gancho1: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const e = useE();
  return (
    <FundoMarca a={AMB.petroleo}>
      <Bokeh cor="255,200,110" forca={1} />
      <Chamada />
      <Camera>
        <Raios em={JA} x={540} y={1000} cor="255,214,140" />
        {e ? <Tag3D icone="icone_especificos_cargo" texto={e.nome} em={JA} x={90} y={680} largura={900} letra={Math.min(54, Math.floor(1150 / e.nome.length))} /> : null}
        <Ouro texto={e ? <><span style={{ fontSize: 120 }}>R$ </span>{reais(e.valor)}</> : 'Salário em dia'} em={JA} y={870} tam={e ? 230 : 150} />
        <Ouro texto="por mês" em={JA} y={1110} tam={100} />
        <Peca3D src="pilha_dinheiro" x={660} y={1440} tamanho={560} em={JA} brilho="rgba(255,214,140,0.45)" />
        <Peca3D src="moeda_dourada" x={150} y={1230} tamanho={170} em={JA} desfoque={1.5} />
        <Peca3D src="moeda_dourada" x={950} y={1220} tamanho={130} em={JA} desfoque={2.5} />
        <Obj nome="mascote_celebrando" x={250} y={1480} tamanho={360} em={JA} />
      </Camera>
      <Explosao em={a.ini + 2} x={540} y={940} n={30} raio={520} />
      <Poeira n={36} />
      <Efeito nome="ding" em={a.ini + 2} volume={0.5} />
      <Efeito nome="pop" em={a.ini + 6} volume={0.3} />
      <Aviso />
    </FundoMarca>
  );
};

/** Vagas, escolaridade e a data da prova, cada uma acendendo quando é dita. */
const Vagas1: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const e = useE();
  const d = useD();
  const so = q(a, ['so', 'ensino'], 0.35);
  const prova = q(a, 'prova', 0.65);
  return (
    <FundoMarca a={AMB.turquesa}>
      <Bokeh cor="255,214,140" forca={0.8} />
      <Raios em={a.ini} x={540} y={600} cor="255,214,140" />
      {d.vagas ? <NumeroConta valor={d.vagas} rotulo={d.vagas === 1 ? 'vaga' : 'vagas'} em={a.ini - 4} y={300} /> : <Ouro texto="Cadastro reserva" em={a.ini - 4} y={340} tam={120} />}
      {e ? <Tag3D icone="icone_especificos_cargo" texto={`só ${nivelCurto(e.nivel)}`} em={so} x={140} y={620} largura={800} letra={56} /> : null}
      <Tag3D icone="icone_calendario" texto={`Prova em ${dm(d.prova)}`} em={prova} x={140} y={820} largura={800} letra={56} dourada />
      <Peca3D src="cracha_servidor" x={540} y={1290} tamanho={620} em={a.ini - 6} de="baixo" giro={-4} brilho="rgba(255,226,150,0.45)" />
      <Poeira n={26} />
      <Efeito nome="ding" em={a.ini} volume={0.35} />
      <Efeito nome="pop" em={so} volume={0.3} />
      <Efeito nome="pop" em={prova} volume={0.3} />
      <Aviso />
    </FundoMarca>
  );
};

/** Pullback do celular com a trilha real e o preço antes dos 8 s. */
const App1: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const e = useE();
  const f = useCurrentFrame();
  const recua = interpolate(f, [a.ini - 8, a.ini + 30], [0, 1], { ...CLAMP, easing: (t) => 1 - (1 - t) ** 3 });
  const titulo = e ? `Trilha de / *${e.nome}*` : 'A trilha / *do seu cargo.*';
  return (
    <FundoMarca a={AMB.marfim}>
      <Bokeh cor="255,170,90" forca={0.5} />
      <Titulo texto={titulo} em={a.ini - 8} tamanho={cabe(titulo, 112)} claro />
      <AbsoluteFill style={{ transform: `scale(${2.2 - 1.2 * recua})`, transformOrigin: '540px 1150px', filter: recua < 1 ? `blur(${(1 - recua) * 3}px)` : undefined }}>
        <Celular modelo="cel-frente" x={540} y={1150} largura={480} em={a.ini - 30} flutua={false} telas={[tl('telas/real-trilha.png', 0)]} />
      </AbsoluteFill>
      <Obj nome="icone_progresso" x={870} y={880} tamanho={190} em={a.ini + 8} />
      <ChipPreco em={a.ini + 12} y={1480} claro />
      <Poeira n={20} />
      <Efeito nome="whoosh" em={a.ini - 8} volume={0.4} />
      <Efeito nome="pop" em={a.ini + 12} volume={0.35} />
      <Aviso claro />
    </FundoMarca>
  );
};

/* ---- 2 · Questão da banca ------------------------------------------------------------------------ */
/** Cartão da questão real: enunciado já no 1º quadro, alternativas entram, a certa acende e as outras apagam. */
const CARTAO_Y = 700;
const CartaoQuestao: React.FC<{ alt: number; certa: number; y?: number }> = ({ alt, certa, y = CARTAO_Y }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const qq = useQ();
  const n = qq.alternativas.length;
  const tamE = qq.enunciado.length > 110 ? 54 : 60;
  const tamA = n > 4 ? 46 : 50;
  return (
    <div style={{ position: 'absolute', left: 50, top: y, width: 980, boxSizing: 'border-box', padding: '34px 40px 30px', borderRadius: 44, background: 'rgba(255,255,255,0.97)', boxShadow: '0 40px 80px rgba(0,40,45,0.28), inset 0 2px 0 #fff', fontFamily: fonte.corpo }}>
      <div style={{ fontWeight: 800, fontSize: tamE, lineHeight: 1.18, color: M.tinta }}>{qq.enunciado}</div>
      <div style={{ height: 12 }} />
      {qq.alternativas.map(([l, t], i) => {
        const m = mola(f, fps, alt + i * 5, { damping: 15, stiffness: 160 });
        const ok = l === qq.gabarito;
        const c = interpolate(f, [certa, certa + 8], [0, 1], CLAMP);
        const apaga = ok ? 0 : c;
        return (
          <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 14, padding: '12px 20px', borderRadius: 24, opacity: Math.min(1, m * 2) * (1 - apaga * 0.65), transform: `translateX(${(1 - m) * 260}px) scale(${ok ? 1 + c * 0.04 : 1})`, background: ok && c > 0 ? `rgba(34,197,94,${0.18 * c})` : '#F3F4F6', border: `3px solid ${ok && c > 0 ? `rgba(22,163,74,${c})` : 'transparent'}` }}>
            <div style={{ width: 60, height: 60, borderRadius: 30, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 32, color: ok && c > 0.5 ? '#fff' : M.petroleo, background: ok && c > 0.5 ? '#16A34A' : '#fff', boxShadow: '0 4px 10px rgba(0,0,0,0.12)' }}>{l}</div>
            <div style={{ fontWeight: 800, fontSize: tamA, color: M.tinta, lineHeight: 1.1 }}>{t}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Contagem 3, 2, 1 em ouro 3D num medalhão. */
const Contagem: React.FC<{ em: number; x?: number; y: number }> = ({ em, x = 540, y }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const i = Math.floor((f - em) / 22);
  if (f < em || i > 2) return null;
  const m = mola(f, fps, em + i * 22, { damping: 10, stiffness: 180 });
  return (
    <div style={{ position: 'absolute', left: x - 130, top: y - 130, width: 260, height: 260, borderRadius: 130, background: 'radial-gradient(circle, #00545D, #003A41)', boxShadow: '0 30px 60px rgba(0,0,0,0.35), inset 0 0 0 8px rgba(255,214,140,0.65)', transform: `scale(${0.6 + 0.4 * m})` }}>
      <Ouro texto={String(3 - i)} em={em + i * 22} y={30} tam={190} />
    </div>
  );
};

/** Altura que o cartão ocupa (para a contagem e a explicação não baterem nele). */
const fimCartao = (qq: Questao) => CARTAO_Y + 76 + Math.ceil(qq.enunciado.length / (qq.enunciado.length > 110 ? 33 : 30)) * (qq.enunciado.length > 110 ? 64 : 71) + qq.alternativas.length * 106 + 20;

const Gancho2: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const qq = useQ();
  const d = useD();
  const alt = a.ini + 6;
  const conta = Math.max(a.fim + 2, alt + qq.alternativas.length * 5 + 10);
  return (
    <FundoMarca a={AMB.agua}>
      <Bokeh cor="255,255,255" forca={1} />
      <Chamada claro tamanho={86} />
      <div style={{ position: 'absolute', left: 40, right: 40, top: 545, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 50, lineHeight: 1.1, color: M.petroleo }}>Questão da {qq.banca}, a banca do concurso. <span style={{ color: M.laranjaVivo }}>Você acerta?</span></div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 660, textAlign: 'center', fontFamily: fonte.corpo, fontWeight: 800, fontSize: 26, color: 'rgba(0,69,76,0.75)' }}>questão real da {qq.banca} · prova de {qq.prova} · {d.cidade}: prova em {dm(d.prova)}</div>
      <CartaoQuestao alt={alt} certa={99999} />
      <Contagem em={conta} y={1730} />
      <Efeito nome="pop" em={conta} volume={0.35} />
      <Efeito nome="pop" em={conta + 22} volume={0.35} />
      <Efeito nome="pop" em={conta + 44} volume={0.35} />
      <Aviso claro />
    </FundoMarca>
  );
};

const Resposta2: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const qq = useQ();
  const f = useCurrentFrame();
  const certa = q(a, 'letra', 0.5);
  const yExp = Math.max(1590, fimCartao(qq) + 20);
  return (
    <FundoMarca a={AMB.agua}>
      <Bokeh cor="255,255,255" forca={1} />
      <Titulo texto={`Resposta: / *letra ${qq.gabarito}*`} em={a.ini - 8} tamanho={110} claro />
      <CartaoQuestao alt={-999} certa={certa} />
      <Obj nome="icone_acerto" x={940} y={CARTAO_Y + 10} tamanho={170} em={certa} />
      <div style={{ position: 'absolute', left: 60, right: 60, top: yExp, padding: '22px 30px', borderRadius: 30, background: M.petroleo, color: '#fff', textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: qq.explicacao.length > 44 ? 42 : 48, lineHeight: 1.15, boxShadow: '0 20px 40px rgba(0,40,45,0.3)', opacity: interpolate(f, [certa + 8, certa + 18], [0, 1], CLAMP), transform: `translateY(${interpolate(f, [certa + 8, certa + 18], [40, 0], CLAMP)}px)` }}>{qq.explicacao}</div>
      <Explosao em={certa} x={540} y={900} n={24} raio={420} />
      <Efeito nome="ding" em={certa} volume={0.5} />
      <Aviso claro />
    </FundoMarca>
  );
};

/** Oferta do 2: frase da regra de copy, o tamanho real do banco da banca, o preço e o botão. */
const Oferta2: React.FC<PropsCena> = ({ falas }) => {
  const qq = useQ();
  const d = useD();
  const [a] = falas;
  const mil = Math.floor(qq.questoes_banca / 1000);
  const frase = fraseOferta(d);
  const fim = Math.max(a.ini + 36, a.fim - 6);
  return (
    <FundoMarca a={AMB.petroleo}>
      <Bokeh cor="255,200,110" forca={0.9} />
      <Titulo texto={frase} em={a.ini - 8} tamanho={cabe(frase, 74)} />
      <Raios em={a.ini} x={540} y={850} cor="255,214,140" />
      {mil >= 1 ? (
        <>
          <Ouro texto={`+${mil} mil`} em={a.ini - 2} y={640} tam={220} />
          <Ouro texto={`questões da ${qq.banca}`} em={a.ini + 6} y={870} tam={cabe(`questões da ${qq.banca}`, 92)} />
        </>
      ) : (
        <Ouro texto="Questões da banca" em={a.ini - 2} y={720} tam={110} />
      )}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 990, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 60, color: '#FFE7B0' }}>no Fuse Aprova</div>
      <ChipPreco em={a.ini + 12} y={1090} />
      <Peca3D src="livros_estudo" x={540} y={1450} tamanho={420} em={a.ini + 2} de="baixo" sai={fim - 6} />
      <BotaoSite em={fim} y={1360} />
      <Peca3D src="confetes_dourados" x={540} y={1330} tamanho={1000} em={fim} de="zoom" sombra={false} flutua={0.3} style={{ opacity: 0.8 }} />
      <Poeira n={30} />
      <Efeito nome="ding" em={a.ini} volume={0.45} />
      <Efeito nome="pop" em={fim} volume={0.4} />
      <Aviso />
    </FundoMarca>
  );
};

/* ---- 3 · Prazo ------------------------------------------------------------------------------------ */
const Gancho3: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD() as DadosAnuncio;
  return (
    <FundoMarca a={AMB.noite}>
      <Bokeh cor="255,200,110" forca={1} />
      <Chamada />
      <Camera>
        <Raios em={JA} x={540} y={1000} cor="255,214,140" />
        <Ouro texto="prova em" em={JA} y={690} tam={100} />
        <Ouro texto={dm(d.prova)} em={JA} y={810} tam={290} />
        <Peca3D src="agenda_2027" x={760} y={1400} tamanho={480} em={JA} giro={8} brilho="rgba(255,214,140,0.4)" />
        <Peca3D src="relogio_dourado" x={280} y={1390} tamanho={340} em={JA} desfoque={1} />
      </Camera>
      <Poeira n={36} />
      <Efeito nome="ding" em={a.ini + 2} volume={0.35} />
      <Aviso />
    </FundoMarca>
  );
};

const NumeroConta: React.FC<{ valor: number; rotulo: string; em: number; y: number; tam?: number }> = ({ valor, rotulo, em, y, tam = 230 }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [em, em + 18], [0, valor], { ...CLAMP, easing: (t) => 1 - (1 - t) ** 3 }));
  return <Ouro texto={<>{v} <span style={{ fontSize: tam * 0.45 }}>{rotulo}</span></>} em={em} y={y} tam={tam} />;
};

const Vagas3: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const e = useE();
  const em2 = q(a, ['de', 'em'], 0.5);
  return (
    <FundoMarca a={AMB.petroleo}>
      <Bokeh cor="255,200,110" forca={0.9} />
      <Raios em={a.ini} x={540} y={850} cor="255,214,140" />
      {d.vagas ? <NumeroConta valor={d.vagas} rotulo={d.vagas === 1 ? 'vaga' : 'vagas'} em={a.ini - 4} y={420} /> : <Ouro texto="Cadastro reserva" em={a.ini - 4} y={460} tam={120} />}
      {d.cargos === 1 && e ? <Ouro texto={`de ${e.nome}`} em={em2} y={720} tam={cabe(`de ${e.nome}`, 96)} /> : <NumeroConta valor={d.cargos} rotulo={d.cargos === 1 ? 'cargo' : 'cargos'} em={d.vagas ? em2 : a.ini} y={720} tam={d.vagas ? 180 : 230} />}
      <Peca3D src="cracha_servidor" x={540} y={1180} tamanho={760} em={a.ini} de="baixo" giro={-6} brilho="rgba(255,226,150,0.45)" />
      <ChipPreco em={em2 + 10} y={1540} />
      <Poeira n={30} />
      <Efeito nome="ding" em={a.ini} volume={0.4} />
      <Efeito nome="pop" em={em2 + 10} volume={0.3} />
      <Aviso />
    </FundoMarca>
  );
};

const Agora3: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const pronto = q(a, 'hoje', 0.5);
  return (
    <FundoMarca a={AMB.marfim}>
      <Bokeh cor="255,170,90" forca={0.5} />
      <Titulo texto="Dá tempo / *se começar hoje*" em={a.ini - 8} tamanho={110} claro />
      <Celular modelo="cel-esquerda" x={700} y={1200} largura={440} em={a.ini - 8} de="direita" telas={[tl('telas/real-trilha.png', 0)]} />
      <Peca3D src="livros_estudo" x={270} y={1300} tamanho={460} em={a.ini} de="baixo" />
      <Peca3D src="check_dourado" x={300} y={980} tamanho={220} em={pronto} />
      <Explosao em={pronto} x={300} y={980} n={22} raio={300} />
      <Efeito nome="ding" em={pronto} volume={0.45} />
      <Aviso claro />
    </FundoMarca>
  );
};

/* ---- 4 · Oferta ------------------------------------------------------------------------------------ */
const Gancho4: React.FC<PropsCena> = ({ falas }) => {
  const b = falas[falas.length - 1];
  const d = useD();
  const f = useCurrentFrame();
  const frase = fraseOferta(d);
  const depois = b.fim + 4;
  return (
    <FundoMarca a={AMB.brasa}>
      <Bokeh cor="255,214,140" forca={1} />
      <Titulo texto={frase} em={JA} tamanho={cabe(frase, 80)} />
      <Camera>
        <Raios em={JA} x={540} y={900} cor="255,214,140" />
        <Placar texto="R$ 197" em={-120} y={700} tam={180} />
        <Ouro texto={`só até ${dm(d.r197_ate)}`} em={JA} y={960} tam={120} />
        <Peca3D src="relogio_dourado" x={540} y={1430} tamanho={440} em={JA} brilho="rgba(255,214,140,0.45)" />
      </Camera>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1110, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 84, color: '#FFE7B0', textShadow: '0 4px 0 rgba(0,0,0,0.25)', opacity: interpolate(f, [depois, depois + 8], [0, 1], CLAMP), transform: `scale(${interpolate(f, [depois, depois + 8], [1.3, 1], CLAMP)})` }}>Depois, R$ 297</div>
      <Poeira n={36} />
      <Efeito nome="pop" em={depois} volume={0.35} />
      <Aviso />
    </FundoMarca>
  );
};

const Inclui4: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const e = useE();
  const itens = [
    { icone: 'icone_acerto' as const, texto: `Questões da ${d.banca}`, k: 'questoes' },
    { icone: 'icone_simulados' as const, texto: 'Simulado', k: 'simulado' },
    { icone: 'icone_especificos_cargo' as const, texto: e ? `Trilha de ${e.nome}` : 'Trilha do cargo', k: 'trilha' },
  ].map((it, i) => ({ ...it, em: Math.min(q(a, it.k, 0.25 + i * 0.25), a.ini + 4 + i * 10) }));
  return (
    <FundoMarca a={AMB.marfim}>
      <Bokeh cor="255,170,90" forca={0.5} />
      <Titulo texto="Tudo no / *Fuse Aprova*" em={a.ini - 8} tamanho={120} claro />
      {itens.map((it, i) => <Tag3D key={it.k} icone={it.icone} texto={it.texto} em={it.em} x={70} y={680 + i * 250} largura={940} letra={Math.min(58, Math.floor(1500 / it.texto.length))} de={i % 2 ? 'esquerda' : 'direita'} dourada={i === 2} />)}
      {itens.map((it) => <Efeito key={it.k} nome="pop" em={it.em} volume={0.3} />)}
      <Obj nome="mascote_incentivando" x={540} y={1640} tamanho={300} em={a.ini + 10} de="baixo" />
      <Aviso claro />
    </FundoMarca>
  );
};

const Parcelas4: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fim = a.ini + 30;
  return (
    <FundoMarca a={AMB.petroleo}>
      <Bokeh cor="255,200,110" forca={0.9} />
      <Ouro texto="6x de R$ 32,83" em={a.ini - 6} y={620} tam={150} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 870, display: 'flex', justifyContent: 'center', gap: 16 }}>
        {Array.from({ length: 6 }, (_, i) => {
          const k = mola(f, fps, a.ini + i * 4, { damping: 10, stiffness: 180 });
          return <Moeda key={i} tamanho={140} texto={`${i + 1}x`} style={{ opacity: Math.min(1, k * 2), transform: `translateY(${(1 - k) * -300}px) rotate(${(1 - k) * 90}deg)` }} />;
        })}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1080, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 56, color: '#FFE7B0' }}>no cartão, ou à vista no Pix</div>
      <BotaoSite em={fim} y={1340} />
      <Peca3D src="confetes_dourados" x={540} y={1360} tamanho={1000} em={fim} de="zoom" sombra={false} flutua={0.3} style={{ opacity: 0.8 }} />
      {Array.from({ length: 6 }, (_, i) => <Efeito key={i} nome="pop" em={a.ini + i * 4} volume={0.18} />)}
      <Efeito nome="ding" em={fim} volume={0.45} />
      <Aviso />
    </FundoMarca>
  );
};

/* ---- 6 · Grupo de estudos no WhatsApp -------------------------------------------------------------- */
const VERDE = '#25D366';
/** Tela no estilo do WhatsApp (desenhada em 390×844): o grupo de estudos e a enquete com a questão real da banca. */
const TelaGrupo: React.FC<{ em: number }> = ({ em }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const qq = useQ();
  const d = useD();
  const m = mola(f, fps, em, { damping: 15, stiffness: 120 });
  const votos = [0.18, 0.52, 0.12, 0.1, 0.08];
  const cresce = interpolate(f, [em + 20, em + 60], [0, 1], CLAMP);
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#ECE5DD', fontFamily: fonte.corpo }}>
      <div style={{ height: 96, background: '#075E54', display: 'flex', alignItems: 'flex-end', padding: '0 14px 12px', gap: 10 }}>
        <div style={{ width: 40, height: 40, borderRadius: 20, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Img src={staticFile('img/marca3d/icone_livro_portugues.png')} style={{ width: 30, height: 30 }} />
        </div>
        <div style={{ color: '#fff' }}>
          <div style={{ fontWeight: 800, fontSize: 15 }}>Fuse Aprova · {d.cidade}</div>
          <div style={{ fontSize: 11, opacity: 0.85 }}>grupo de estudos do {d.alvo}</div>
        </div>
      </div>
      <div style={{ margin: '14px auto 0', width: 150, padding: '5px 10px', borderRadius: 8, background: '#FFF3C4', fontSize: 11, color: '#5B4B12', textAlign: 'center' }}>Questão do dia · 8h</div>
      <div style={{ margin: '12px 12px 0 36px', padding: 12, borderRadius: 12, background: '#fff', boxShadow: '0 1px 1px rgba(0,0,0,0.12)', transform: `translateY(${(1 - m) * 60}px)`, opacity: m }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: '#128C7E' }}>{qq.autoral ? `No estilo da ${qq.banca}` : `Banca ${qq.banca}`}</div>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#111', lineHeight: 1.25, marginTop: 4 }}>{qq.enunciado}</div>
        {qq.alternativas.map(([l, t], i) => (
          <div key={l} style={{ marginTop: 9 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: '#111' }}>
              <div style={{ width: 15, height: 15, borderRadius: 8, border: '2px solid #128C7E', background: i === 1 && cresce > 0.3 ? '#128C7E' : 'transparent' }} />
              <span style={{ flex: 1 }}>{l}) {t}</span>
            </div>
            <div style={{ marginLeft: 22, marginTop: 4, height: 5, borderRadius: 3, background: '#E5E7EB' }}>
              <div style={{ width: `${votos[i] * cresce * 100}%`, height: '100%', borderRadius: 3, background: VERDE }} />
            </div>
          </div>
        ))}
        <div style={{ fontSize: 10, color: '#667781', marginTop: 8, textAlign: 'right' }}>ENQUETE · 08:00</div>
      </div>
    </div>
  );
};

const BotaoGrupo: React.FC<{ em: number; y: number }> = ({ em, y }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const m = mola(f, fps, em, { damping: 12, stiffness: 160 });
  const pulsa = 1 + Math.max(0, Math.sin((f - em) / 6)) * 0.03;
  return (
    <div style={{ position: 'absolute', top: y, width: '100%', display: 'flex', justifyContent: 'center', opacity: Math.min(1, m * 2), transform: `scale(${(0.7 + 0.3 * m) * pulsa})` }}>
      <div style={{ padding: '28px 70px 32px', borderRadius: 40, background: VERDE, boxShadow: '0 10px 0 #128C7E, 0 30px 60px rgba(0,0,0,0.3)', fontFamily: fonte.display, fontWeight: 800, fontSize: 66, color: '#fff' }}>Entrar no grupo</div>
    </div>
  );
};

const GanchoG: React.FC<PropsCena> = () => {
  const d = useD();
  const resto = d.alvo.replace(/^concurso /, '');
  const titulo = `Vai fazer o / concurso ${resto.split(' ')[0]} / *${resto.split(' ').slice(1).join(' ')}?*`;
  return (
    <FundoMarca a={AMB.agua}>
      <Bokeh cor="255,255,255" forca={1} />
      <Titulo texto={titulo} em={JA} tamanho={cabe(titulo, 96)} claro />
      <Camera>
        <Celular modelo="cel-direita" x={560} y={1130} largura={560} em={JA} telas={[{ em: 0, conteudo: <TelaGrupo em={JA} /> }]} />
      </Camera>
      <Aviso claro />
    </FundoMarca>
  );
};

const EnqueteG: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  return (
    <FundoMarca a={AMB.agua}>
      <Bokeh cor="255,255,255" forca={1} />
      <Titulo texto="Grupo grátis / *do Fuse Aprova*" em={a.ini - 8} tamanho={110} claro />
      <Celular modelo="cel-frente" x={540} y={1170} largura={580} em={a.ini - 10} de="zoom" telas={[{ em: 0, conteudo: <TelaGrupo em={a.ini} /> }]} />
      <Obj nome="mascote_explicando" x={890} y={1500} tamanho={300} em={a.ini + 8} de="baixo" />
      <Aviso claro />
    </FundoMarca>
  );
};

const HorariosG: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const vinte = q(a, 'vinte', 0.55);
  return (
    <FundoMarca a={AMB.petroleo}>
      <Bokeh cor="255,200,110" forca={0.9} />
      <Titulo texto="*Todo dia*" em={a.ini - 8} tamanho={130} />
      <Ouro texto="8h" em={a.ini} y={560} tam={240} />
      <Tag3D icone="icone_dica" texto="a questão" em={a.ini + 6} x={240} y={830} largura={600} letra={60} />
      <Ouro texto="20h" em={vinte} y={1080} tam={240} />
      <Tag3D icone="icone_acerto" texto="a resposta comentada" em={vinte + 6} x={140} y={1350} largura={800} letra={56} dourada />
      <Peca3D src="relogio_dourado" x={900} y={680} tamanho={230} em={a.ini} desfoque={1} />
      <Efeito nome="ding" em={a.ini} volume={0.35} />
      <Efeito nome="ding" em={vinte} volume={0.35} />
      <Aviso />
    </FundoMarca>
  );
};

const BotaoG: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  return (
    <FundoMarca a={AMB.agua}>
      <Bokeh cor="255,255,255" forca={1} />
      <Titulo texto="Toque no botão / *e entre no grupo*" em={a.ini - 8} tamanho={104} claro />
      <Obj nome="mascote_celebrando" x={540} y={1030} tamanho={460} em={a.ini - 4} de="baixo" />
      <BotaoGrupo em={a.ini + 4} y={1320} />
      <Efeito nome="pop" em={a.ini + 4} volume={0.4} />
      <Aviso claro />
    </FundoMarca>
  );
};

const OfertaPadrao: React.FC<PropsCena> = (p) => <Oferta12 {...p} />;

export const CENAS12 = {
  '1': { ordem: ['gancho', 'vagas', 'oferta'], cenas: { gancho: Gancho1, vagas: Vagas1, oferta: OfertaPadrao }, sobra: { gancho: -6, vagas: -6, oferta: 0 }, trilha: 'audio/concursos/_trilha/1.wav' },
  '2': { ordem: ['gancho', 'resposta', 'oferta'], cenas: { gancho: Gancho2, resposta: Resposta2, oferta: Oferta2 }, sobra: { gancho: 46, resposta: 4, oferta: 0 }, trilha: 'audio/concursos/_trilha/3.wav' },
  '3': { ordem: ['gancho', 'vagas', 'agora', 'oferta'], cenas: { gancho: Gancho3, vagas: Vagas3, agora: Agora3, oferta: OfertaPadrao }, sobra: { gancho: -6, vagas: -8, agora: -8, oferta: 0 }, trilha: 'audio/concursos/_trilha/5.wav' },
  '4': { ordem: ['gancho', 'inclui', 'parcelas'], cenas: { gancho: Gancho4, inclui: Inclui4, parcelas: Parcelas4 }, sobra: { gancho: -6, inclui: -6, parcelas: 0 }, trilha: 'audio/concursos/_trilha/4.wav' },
  grupo: { ordem: ['gancho', 'enquete', 'horarios', 'botao'], cenas: { gancho: GanchoG, enquete: EnqueteG, horarios: HorariosG, botao: BotaoG }, sobra: { gancho: -4, enquete: -8, horarios: -8, botao: 6 }, trilha: 'audio/concursos/_trilha/2.wav' },
};

export { BotaoGrupo, TelaGrupo };
