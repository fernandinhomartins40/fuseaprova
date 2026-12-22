// Anúncios curtos dos concursos (plano do dono de 19/12): gancho no 1º quadro, até 7 palavras por tela, legenda
// palavra a palavra, preço antes de 8 s, fim só com o botão e o site. Refinamento dos vídeos de fim de ano (v90–v94):
// ouro 3D, bokeh em parallax, raios nas revelações, poeira, molas e objetos 3D do Codex (public/img/festas, marca3d).
// Tudo entra por props (scripts/anuncio.py), então um bundle serve para os 47 concursos.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { TextoSelo } from '../campanha/Cabeca';
import type { PropsCena } from '../comum';
import { Efeito } from '../componentes';
import { Linha, montarLinha, Narracao } from '../linhaDoTempo';
import { fonte } from '../tema';
import { criarVideo } from '../Video';
import { ANO, Bokeh, CHAMPANHE, Explosao, MarDeBolas, Ouro, Peca3D, Placar, Poeira, Raios, Tag3D, TituloAno } from '../mundos/fimdeano';
import { chicote, continua, glitch, luzQuente } from '../mundos/kit';
import { PILOTO } from './piloto';
import { fimDoDialogo, GRUPO_IA } from './grupoIA';
import { Assinatura, BarraMarca, Camera, JA, reais, useE, type DadosAnuncio } from './anuncio12';
import { BotaoSite, FundoMarca } from '../mundos/marca';
import { Aviso, cabe, DadosCtx, dm, fraseOferta, Legenda, q, useD, type Legendas } from './molde';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export type PropsAnuncio = { tipo: string; dados: DadosAnuncio; narracao: Narracao; legendas: Legendas };

/* ================================================================================================
   Mega da Virada (5-mega.mp4), adaptado do v94: sorte de 1 em 50 milhões × concurso
   ================================================================================================ */
const GanchoMega: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const bilhao = q(a, 'bilhao', 0.8);
  const bolas = [
    { src: 'bola_branca', x: 170, y: 1180, t: 170 },
    { src: 'bola_ouro', x: 920, y: 1080, t: 190 },
    { src: 'bola_branca', x: 900, y: 1560, t: 140 },
    { src: 'bola_ouro', x: 200, y: 1560, t: 120 },
  ];
  return (
    <FundoMarca a={ANO}>
      <Bokeh cor="226,176,74" forca={0.9} />
      <Camera>
        <TituloAno texto="A Mega da Virada / *vai pagar*" em={JA} tamanho={104} />
        <Raios em={JA} x={540} y={1000} cor="226,176,74" />
        <Peca3D src="globo_sorteio" x={540} y={1330} tamanho={560} em={JA} desfoque={2} />
        {bolas.map((b, i) => <Peca3D key={i} src={b.src} x={b.x} y={b.y} tamanho={b.t} em={JA + i * 3} desfoque={i % 2 ? 0 : 1.5} />)}
        <Peca3D src="pilha_dinheiro" x={540} y={1380} tamanho={760} em={JA} brilho="rgba(255,226,150,0.5)" />
        <Ouro texto={<><span style={{ fontSize: 120 }}>R$ </span>1 bilhão</>} em={JA} y={790} tam={210} />
      </Camera>
      <Explosao em={bilhao} x={540} y={880} n={40} raio={560} />
      <Peca3D src="confetes_dourados" x={540} y={1100} tamanho={1100} em={bilhao} de="zoom" sombra={false} flutua={0.4} style={{ opacity: 0.85 }} />
      <Poeira n={40} />
      <Efeito nome="ding" em={bilhao} volume={0.55} />
      <Aviso claro />
    </FundoMarca>
  );
};

const ChanceMega: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const f = useCurrentFrame();
  const uma = q(a, 'uma', 0.55);
  const cinq = q(a, 'cinquenta', 0.75);
  return (
    <FundoMarca a={ANO}>
      <Bokeh cor="226,176,74" forca={0.6} />
      <Peca3D src="volante_aposta" x={540} y={1120} tamanho={760} em={a.ini - 8} sai={uma - 8} de="direita" giro={-6} />
      <Peca3D src="trevo_quebrado" x={850} y={1500} tamanho={300} em={a.ini + 4} sai={uma - 8} de="zoom" />
      <MarDeBolas em={uma - 6} />
      <TituloAno texto="Mas a chance / *de ganhar...*" em={a.ini - 8} sai={cinq - 8} tamanho={104} />
      <Ouro texto="1 em 50 milhões" em={cinq - 2} y={330} tam={128} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 500, textAlign: 'center', fontFamily: fonte.corpo, fontWeight: 800, fontSize: 32, color: '#5A4210', opacity: interpolate(f, [cinq + 6, cinq + 16], [0, 1], CLAMP) }}>1 em 50.063.860 · aposta simples de 6 números</div>
      <Efeito nome="whoosh" em={uma - 6} volume={0.4} />
      <Efeito nome="ding" em={cinq} volume={0.4} />
      <Aviso claro />
    </FundoMarca>
  );
};

const ViradaMega: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const sorteio = q(a, 'sorteio', 0.6);
  return (
    <FundoMarca a={CHAMPANHE}>
      <Bokeh cor="255,255,255" forca={1.1} />
      <TituloAno texto="Concurso / *não é sorteio.*" em={a.ini - 8} tamanho={130} />
      <Peca3D src="globo_sorteio" x={540} y={1150} tamanho={620} em={a.ini - 8} sai={sorteio - 4} de="zoom" />
      <Peca3D src="trevo_quebrado" x={300} y={1450} tamanho={300} em={a.ini} sai={sorteio - 4} de="zoom" />
      <Raios em={sorteio} x={540} y={1150} cor="255,255,255" />
      <Peca3D src="livros_estudo" x={540} y={1170} tamanho={720} em={sorteio} de="baixo" brilho="rgba(255,255,255,0.7)" />
      <Peca3D src="check_dourado" x={850} y={930} tamanho={230} em={sorteio + 8} de="zoom" />
      <Explosao em={sorteio + 8} x={850} y={930} n={22} raio={300} />
      <Poeira n={30} />
      <Efeito nome="whoosh" em={sorteio - 4} volume={0.4} />
      <Efeito nome="ding" em={sorteio + 8} volume={0.45} />
      <Aviso claro />
    </FundoMarca>
  );
};

/** Salário do cargo do concurso em ouro 3D, crachá e a casa da família ("perto de quem você ama"). */
const VidaMega: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const e = useE();
  const d = useD();
  const val = a.ini + 6; // o salário é o gancho da cena: entra junto com o cargo
  const perto = q(a, 'perto', 0.7);
  const titulo = e ? `${e.nome}` : `Servidor da ${d.orgao}`;
  return (
    <FundoMarca a={ANO}>
      <Bokeh cor="226,176,74" forca={0.9} />
      <TituloAno texto={`*${titulo}*`} em={a.ini - 8} tamanho={cabe(titulo, 100)} />
      <Raios em={val - 2} x={540} y={900} cor="226,176,74" />
      <Peca3D src="cracha_servidor" x={330} y={1370} tamanho={760} em={a.ini - 4} de="esquerda" giro={-8} />
      {e ? (
        <>
          <Ouro texto={<><span style={{ fontSize: 110 }}>R$ </span>{reais(e.valor)}</>} em={val - 2} y={720} tam={200} />
          <Ouro texto="por mês" em={val + 6} y={940} tam={90} />
        </>
      ) : (
        <Ouro texto="Salário todo mês" em={val - 2} y={760} tam={110} />
      )}
      <Peca3D src="casa_familia" x={790} y={1250} tamanho={560} em={perto - 8} de="baixo" brilho="rgba(255,214,140,0.55)" />
      <Tag3D icone="icone_localizacao" texto="Perto de quem você ama" em={perto} x={90} y={1440} largura={900} letra={46} dourada />
      <Explosao em={val - 2} x={540} y={820} n={30} raio={480} />
      <Poeira n={36} />
      <Efeito nome="ding" em={val - 2} volume={0.5} />
      <Efeito nome="pop" em={perto} volume={0.35} />
      <Aviso claro />
    </FundoMarca>
  );
};

/** Oferta com a regra de copy, preço em placar dourado e o botão do site. */
const OfertaMega: React.FC<PropsCena> = ({ falas }) => {
  const [a] = falas;
  const d = useD();
  const f = useCurrentFrame();
  const cento = a.ini + 24; // o preço não é falado: entra logo, a frase da regra de copy fica por cima
  const fim = a.fim - 16;
  const frase = fraseOferta(d);
  return (
    <FundoMarca a={ANO}>
      <Bokeh cor="226,176,74" />
      <TituloAno texto={frase} em={a.ini - 8} tamanho={cabe(frase, 78)} />
      <Raios em={cento - 4} x={540} y={1000} cor="226,176,74" />
      <Placar texto="R$ 197" em={cento - 8} y={860} tam={170} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1090, textAlign: 'center', fontFamily: fonte.display, fontWeight: 800, fontSize: 60, color: '#5A4210', opacity: interpolate(f, [cento + 8, cento + 16], [0, 1], CLAMP) }}>até {dm(d.r197_ate)} · em até 6x</div>
      <Peca3D src="capi_festa" x={540} y={1440} tamanho={420} em={cento} de="baixo" brilho="rgba(255,226,150,0.5)" sai={fim - 4} />
      <BotaoSite em={fim} y={1330} cor="#C9972E" sombra="#8F5E12" />
      <Peca3D src="confetes_dourados" x={540} y={1300} tamanho={1000} em={fim} de="zoom" sombra={false} flutua={0.3} style={{ opacity: 0.8 }} />
      <Explosao em={cento + 14} x={540} y={960} n={30} />
      <Poeira n={36} />
      <Efeito nome="whoosh" em={cento - 8} volume={0.35} />
      <Efeito nome="ding" em={cento + 14} volume={0.45} />
      <Efeito nome="pop" em={fim} volume={0.4} />
      <Aviso claro />
    </FundoMarca>
  );
};

/* Montagem -------------------------------------------------------------------------------------- */
type Tipo = { ordem: string[]; cenas: Record<string, React.FC<PropsCena>>; transicoes: ReturnType<typeof luzQuente>[]; sobra: Record<string, number>; trilha: string };
export const ANUNCIOS: Record<string, Tipo> = {
  mega: {
    ordem: ['gancho', 'chance', 'virada', 'vida', 'oferta'],
    cenas: { gancho: GanchoMega, chance: ChanceMega, virada: ViradaMega, vida: VidaMega, oferta: OfertaMega },
    transicoes: [luzQuente(), chicote()],
    sobra: { gancho: -8, chance: -6, virada: -6, vida: -4, oferta: 4 },
    trilha: 'audio/concursos/_trilha/mega.wav',
  },
  // identidade Fuse Aprova do piloto de Sengés (src/concursos/piloto.tsx); o CENAS12 antigo fica só de referência
  '1': { ...PILOTO['1'], transicoes: [chicote(), luzQuente(), chicote(), luzQuente(), luzQuente()] },
  '2': { ...PILOTO['2'], transicoes: [continua(), continua(), luzQuente(), chicote(), luzQuente()] },  // corte invisível: a questão segue na frente
  '3': { ...PILOTO['3'], transicoes: [chicote(), continua(), luzQuente(), chicote(), luzQuente()] },
  '4': { ...PILOTO['4'], transicoes: [continua(), continua(), chicote(), chicote(), luzQuente()] },
  grupo: { ...PILOTO.grupo, transicoes: [chicote(), luzQuente()] },
  ...GRUPO_IA,
  apresentador: { ...PILOTO.apresentador, transicoes: [chicote(), luzQuente(), chicote(), glitch(), luzQuente()] },
};

// Formato do piloto de Sengés (27/12): logo do Fuse Aprova no topo o vídeo todo e a assinatura de ~2 s no fim ('marca').
export const linhaAnuncio = (p: PropsAnuncio): Linha => {
  const { ordem, sobra } = ANUNCIOS[p.tipo];
  const monta = (s: Record<string, number>) => montarLinha(p.narracao, ordem, {}, p.tipo === 'mega', s);
  const linha = monta(sobra);
  const pal = p.tipo.startsWith('grupo-') ? (p.dados.apresentador as { palavras?: [string, number][] } | undefined)?.palavras : undefined;
  const fim = pal ? fimDoDialogo(pal) : null;
  if (fim === null) return linha;
  // diálogo curto acaba no "link": a cena segura até o convite chegar e ser tocado, e só então troca
  const falta = linha.cenas[0].falas[0].ini + fim - linha.cenas[1].inicio;
  return falta > 0 ? monta({ ...sobra, gancho: (sobra.gancho ?? 0) + falta }) : linha;
};

export const VideoAnuncio: React.FC<PropsAnuncio> = (p) => {
  const V = React.useMemo(() => {
    const linha = linhaAnuncio(p);
    const t = ANUNCIOS[p.tipo];
    const marca = linha.cenas.find((c) => c.nome === 'marca')?.inicio ?? linha.duracao;
    // vídeos que abrem com clipe de IA: sem logo enquanto falam e no encerramento (lá o logo é grande)
    const clipe = ['apresentador', 'grupo-sala', 'grupo-paroquia'].includes(p.tipo);
    const ultima = linha.cenas[linha.cenas.length - 1];
    return criarVideo({
      linha,
      componentes: { ...t.cenas, marca: Assinatura },
      transicoes: t.transicoes,
      trilha: t.trilha,
      sobreposicao: () => (
        <>
          <BarraMarca ate={clipe || ultima.nome === 'encerra' ? ultima.inicio + 6 : marca} fora={clipe ? [-20, linha.cenas[0].duracao + 4] : undefined} />
          <Legenda linha={linha} legendas={p.legendas} tam={64} y={1800} frases pula={['fecho', 'encerra', 'parcelas', 'botao', 'oferta', ...(clipe ? ['gancho'] : [])]} />
        </>
      ),
    });
  }, [p]);
  return (
    <DadosCtx.Provider value={p.dados}>
      <TextoSelo.Provider value="">
        <V />
      </TextoSelo.Provider>
    </DadosCtx.Provider>
  );
};
