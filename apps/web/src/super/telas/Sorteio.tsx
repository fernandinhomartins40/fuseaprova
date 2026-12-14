/**
 * /super/sorteio (D51), na largura de celular: escolhe o post do Instagram (os comentários chegam
 * pela API da Meta, sem copiar e colar), a tela conta as chances (1 por comentário com 3 perfis
 * novos), a equipe marca quem repostou nos Stories e um botão faz o sorteio inteiro: contagem,
 * giro e ganhador, três vezes, desenhado em 1080×1920 e gravado direto em vídeo (formato Reels).
 * "Testar" faz o mesmo com a marca TESTE e não guarda o resultado.
 */
import { useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useRef, useState } from 'react';
import { api } from '../../admin/api';
import { Botao, CampoArea, Marcar, Selo, estilos as a } from '../../admin/componentes/ui';
import { textoDoErro } from '../acoes';
import { Pagina } from '../componentes';
import { aleatorioSeguro, apurar, sortear } from '../apuracao';
import { ALTURA, LARGURA, desenhar, duracaoSorteio, nomesDoGiro, quadroEm } from '../reelsSorteio';
import s from './Sorteio.module.css';

const CHAVE = 'fuse-sorteio';
const PREMIOS = 3;
const PROMOTOR = 'fuseaprova';
type Salvo = { post: string; colado: string; repost: string[]; ganhadores: string[] };
const VAZIO: Salvo = { post: '', colado: '', repost: [], ganhadores: [] };

function ler(): Salvo {
  try {
    return { ...VAZIO, ...(JSON.parse(localStorage.getItem(CHAVE) ?? '{}') as Partial<Salvo>) };
  } catch {
    return VAZIO;
  }
}

export default function Sorteio() {
  const [d, setD] = useState<Salvo>(ler);
  const [show, setShow] = useState<{ nomes: string[]; ganhadores: string[]; teste: boolean } | null>(null);
  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(d));
    } catch {
      /* sem armazenamento: segue só na memória */
    }
  }, [d]);

  const posts = useQuery({ queryKey: ['super', 'sorteio', 'posts'], queryFn: () => api('superSorteioPosts') });
  const comentarios = useQuery({
    queryKey: ['super', 'sorteio', 'comentarios', d.post],
    queryFn: () => api('superSorteioComentarios', { params: { post: d.post } }),
    enabled: Boolean(d.post),
    refetchOnWindowFocus: false,
  });
  // O texto da API substitui o colado: cada vez que abre ou atualiza, vem a lista completa.
  useEffect(() => {
    if (comentarios.data) setD((x) => ({ ...x, colado: comentarios.data.texto }));
  }, [comentarios.data]);
  // Sem post escolhido: já marca o do sorteio (legenda com "sorteio").
  useEffect(() => {
    const achado = posts.data?.itens.find((p) => /sorteio/i.test(p.legenda));
    if (!d.post && achado) setD((x) => ({ ...x, post: achado.id }));
  }, [posts.data, d.post]);

  const lista = useMemo(() => apurar(d.colado, PROMOTOR), [d.colado]);
  const comChance = lista.filter((p) => p.chances > 0);
  const aptos = comChance.filter((p) => d.repost.includes(p.usuario));
  const totalChances = aptos.reduce((t, p) => t + p.chances, 0);
  const alternarRepost = (u: string) => setD((x) => ({ ...x, repost: x.repost.includes(u) ? x.repost.filter((v) => v !== u) : [...x.repost, u] }));
  const escolhido = posts.data?.itens.find((p) => p.id === d.post);

  function rodar(teste: boolean) {
    const ganhadores = sortear(aptos, PREMIOS, aleatorioSeguro);
    if (!teste) setD((x) => ({ ...x, ganhadores }));
    // Congela os nomes: uma atualização da lista durante a animação não pode recomeçar o sorteio.
    setShow({ nomes: aptos.map((p) => p.usuario), ganhadores, teste });
  }

  return (
    <Pagina titulo="Sorteio" subtitulo="Escolha o post, marque quem repostou e sorteie. O vídeo sai pronto para Reels.">
      <div className={s.celular}>
        <section className={s.bloco} aria-label="Post do sorteio">
          <h2 className={s.titulo}>1. Post do sorteio</h2>
          {posts.isLoading ? <p className={a.suave}>Buscando os posts do @{PROMOTOR}…</p> : null}
          {posts.error ? <p className={s.erro}>{textoDoErro(posts.error)}</p> : null}
          <ul className={s.posts}>
            {(posts.data?.itens ?? []).map((p) => (
              <li key={p.id}>
                <button type="button" className={`${s.post} ${p.id === d.post ? s.postAtivo : ''}`} onClick={() => setD((x) => ({ ...x, post: p.id, repost: [], ganhadores: [] }))}>
                  <span className={s.postData}>
                    {p.data} · {p.tipo} · {p.comentarios} comentários
                  </span>
                  <span className={s.postLegenda}>{p.legenda || '(sem legenda)'}</span>
                </button>
              </li>
            ))}
          </ul>
          {escolhido ? (
            <p className={a.suave}>
              {comentarios.isFetching ? 'Lendo os comentários…' : `${comentarios.data?.total ?? 0} comentários lidos de ${escolhido.comentarios}.`}{' '}
              <button type="button" className={s.link} onClick={() => void comentarios.refetch()}>
                Atualizar
              </button>
            </p>
          ) : null}
          {comentarios.error ? <p className={s.erro}>{textoDoErro(comentarios.error)}</p> : null}
          <details className={s.manual}>
            <summary>Colar à mão (só se o Instagram falhar)</summary>
            <CampoArea rotulo="Comentários, um por linha: usuario: texto" rows={6} value={d.colado} onChange={(e) => setD({ ...d, colado: e.target.value })} />
          </details>
        </section>

        <section className={s.bloco} aria-label="Participantes">
          <h2 className={s.titulo}>2. Quem repostou nos Stories</h2>
          <p className={a.suave}>
            {lista.length} comentaram · {comChance.length} com chance · {aptos.length} aptos · {totalChances} chances na urna
          </p>
          {comChance.length ? (
            <Botao pequeno onClick={() => setD((x) => ({ ...x, repost: comChance.map((p) => p.usuario) }))}>
              Marcar o repost de todos (só se você conferiu)
            </Botao>
          ) : null}
          <ul className={s.lista}>
            {lista.map((p) => (
              <li key={p.usuario} className={`${s.item} ${p.chances ? '' : s.fora}`}>
                <div className={s.cabeca}>
                  <strong>@{p.usuario}</strong>
                  {p.chances ? <Selo tom="sucesso">{p.chances === 1 ? '1 chance' : `${p.chances} chances`}</Selo> : <Selo tom="aviso">não marcou 3 perfis novos</Selo>}
                  {d.ganhadores.includes(p.usuario) ? <Selo tom="info">Sorteado</Selo> : null}
                </div>
                {p.chances ? <Marcar rotulo="Repostou nos Stories" checked={d.repost.includes(p.usuario)} onChange={() => alternarRepost(p.usuario)} /> : null}
              </li>
            ))}
          </ul>
        </section>

        <section className={s.bloco} aria-label="Sortear">
          <h2 className={s.titulo}>3. Sortear</h2>
          <p className={a.suave}>Um toque faz tudo: conta, gira e mostra o 1º, o 2º e o 3º ganhador. O vídeo (1080×1920) baixa sozinho no fim. Ninguém ganha duas vezes.</p>
          <div className={s.botoes}>
            <Botao disabled={aptos.length === 0} onClick={() => rodar(true)}>
              Testar (não vale)
            </Botao>
            <Botao variante="primario" disabled={aptos.length === 0} onClick={() => rodar(false)}>
              SORTEAR
            </Botao>
          </div>
          {d.ganhadores.length ? <p className={s.resultado}>Ganhadores: {d.ganhadores.map((g, i) => `${i + 1}º @${g}`).join(' · ')}</p> : null}
          <Botao pequeno onClick={() => window.confirm('Apagar a apuração deste navegador?') && setD(VAZIO)}>
            Limpar tudo
          </Botao>
        </section>
      </div>

      {show ? <Show nomes={show.nomes} ganhadores={show.ganhadores} teste={show.teste} aoFechar={() => setShow(null)} /> : null}
    </Pagina>
  );
}

/** Tela cheia com o canvas 1080×1920: anima sozinho e grava o próprio canvas (não a tela). */
function Show({ nomes, ganhadores, teste, aoFechar }: { nomes: string[]; ganhadores: string[]; teste: boolean; aoFechar: () => void }) {
  const tela = useRef<HTMLCanvasElement>(null);
  const [video, setVideo] = useState<{ url: string; nome: string } | null>(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    const canvas = tela.current!;
    const c = canvas.getContext('2d')!;
    const giros = nomesDoGiro(nomes, ganhadores, aleatorioSeguro);
    const total = duracaoSorteio(ganhadores.length);
    let quadro = 0;
    let parado = false;
    let rec: MediaRecorder | null = null;

    void (async () => {
      await Promise.all(["800 60px 'Baloo 2'", "900 60px 'Baloo 2'", "700 60px 'Baloo 2'"].map((f) => document.fonts.load(f).catch(() => null)));
      if (parado) return;
      try {
        const tipo = ['video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find((t) => MediaRecorder.isTypeSupported(t));
        rec = new MediaRecorder(canvas.captureStream(30), { mimeType: tipo, videoBitsPerSecond: 10_000_000 });
        const partes: Blob[] = [];
        rec.ondataavailable = (e) => e.data.size && partes.push(e.data);
        rec.onstop = () => {
          if (parado) return;
          const ext = tipo?.includes('mp4') ? 'mp4' : 'webm';
          const nome = `sorteio${teste ? '-teste' : ''}-${new Date().toISOString().slice(0, 16).replace(':', 'h')}.${ext}`;
          const url = URL.createObjectURL(new Blob(partes, { type: tipo?.split(';')[0] ?? 'video/webm' }));
          setVideo({ url, nome });
          const link = document.createElement('a');
          link.href = url;
          link.download = nome;
          link.click();
        };
        rec.start(1000);
      } catch {
        setErro('Este navegador não grava o vídeo. Use o Chrome no computador.');
      }
      const inicio = performance.now();
      const passo = (agora: number) => {
        if (parado) return;
        const t = (agora - inicio) / 1000;
        desenhar(c, quadroEm(Math.min(t, total), ganhadores, giros), ganhadores, t, teste);
        if (t < total + 0.3) quadro = requestAnimationFrame(passo);
        else if (rec?.state === 'recording') rec.stop();
      };
      quadro = requestAnimationFrame(passo);
    })();

    return () => {
      parado = true;
      cancelAnimationFrame(quadro);
      if (rec?.state === 'recording') rec.stop();
    };
  }, [nomes, ganhadores, teste]);

  useEffect(() => () => void (video && URL.revokeObjectURL(video.url)), [video]);

  return (
    <div className={s.palco} role="dialog" aria-modal="true" aria-label="Sorteio">
      <canvas ref={tela} width={LARGURA} height={ALTURA} className={s.reels} />
      <div className={s.controles}>
        {erro ? <p className={s.erro}>{erro}</p> : null}
        {video ? (
          <a className={s.baixar} href={video.url} download={video.nome}>
            Baixar o vídeo de novo
          </a>
        ) : (
          <span className={s.gravando}>● Gravando o vídeo…</span>
        )}
        <button type="button" className={s.fechar} onClick={aoFechar}>
          Fechar
        </button>
      </div>
    </div>
  );
}
