/**
 * /super/sorteio (D51): apuração e sorteio dos 3 acessos do Instagram.
 * Tudo fica neste navegador (localStorage): cola os comentários do post (o favorito "Copiar comentários" lê todos no instagram.com), a tela conta as chances
 * (1 por comentário com 3 perfis novos), a equipe marca quem repostou nos Stories (conferido nas
 * menções) e o sorteio sai com aleatório criptográfico, numa roleta em tela cheia para gravar ou live.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Botao, CampoArea, CampoTexto, Marcar, Selo, estilos as a } from '../../admin/componentes/ui';
import { Confete } from '../../ui';
import { Pagina } from '../componentes';
import { aleatorioSeguro, apurar, sortear } from '../apuracao';
import { LINK_FAVORITO } from '../favorito';
import s from './Sorteio.module.css';

const CHAVE = 'fuse-sorteio';
const PREMIOS = 3;
type Salvo = { colado: string; promotor: string; repost: string[]; ganhadores: string[] };
const VAZIO: Salvo = { colado: '', promotor: '@fuseaprova', repost: [], ganhadores: [] };

function ler(): Salvo {
  try {
    return { ...VAZIO, ...(JSON.parse(localStorage.getItem(CHAVE) ?? '{}') as Partial<Salvo>) };
  } catch {
    return VAZIO;
  }
}

/** Grava a aba (ou a tela escolhida) e baixa um .webm ao parar, para montar o motion depois. */
function useGravacao() {
  const [gravando, setGravando] = useState(false);
  const rec = useRef<MediaRecorder | null>(null);
  async function iniciar() {
    try {
      const fluxo = await navigator.mediaDevices.getDisplayMedia({
        video: { frameRate: 60, width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: false,
        preferCurrentTab: true,
      } as DisplayMediaStreamOptions);
      const tipo = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'].find((t) => MediaRecorder.isTypeSupported(t));
      const r = new MediaRecorder(fluxo, { mimeType: tipo, videoBitsPerSecond: 12_000_000 });
      const partes: Blob[] = [];
      r.ondataavailable = (e) => e.data.size && partes.push(e.data);
      r.onstop = () => {
        fluxo.getTracks().forEach((t) => t.stop());
        const url = URL.createObjectURL(new Blob(partes, { type: 'video/webm' }));
        const link = document.createElement('a');
        link.href = url;
        link.download = `sorteio-${new Date().toISOString().slice(0, 16).replace(':', 'h')}.webm`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 60_000);
        setGravando(false);
      };
      // "Parar compartilhamento" do navegador também encerra e baixa.
      fluxo.getVideoTracks()[0]?.addEventListener('ended', () => r.state !== 'inactive' && r.stop());
      r.start(1000);
      rec.current = r;
      setGravando(true);
    } catch {
      setGravando(false); // cancelou a escolha da tela
    }
  }
  const parar = () => rec.current?.state === 'recording' && rec.current.stop();
  return { gravando, iniciar, parar };
}

export default function Sorteio() {
  const [d, setD] = useState<Salvo>(ler);
  const [roleta, setRoleta] = useState(false);
  const gravacao = useGravacao();
  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(d));
    } catch {
      /* sem armazenamento: segue só na memória */
    }
  }, [d]);
  const lista = useMemo(() => apurar(d.colado, d.promotor), [d.colado, d.promotor]);
  const comChance = lista.filter((p) => p.chances > 0);
  const aptos = comChance.filter((p) => d.repost.includes(p.usuario));
  const totalChances = aptos.reduce((t, p) => t + p.chances, 0);
  const alternarRepost = (u: string) => setD((x) => ({ ...x, repost: x.repost.includes(u) ? x.repost.filter((v) => v !== u) : [...x.repost, u] }));
  const todos = () => setD((x) => ({ ...x, repost: comChance.map((p) => p.usuario) }));

  function sortearAgora() {
    setD((x) => ({ ...x, ganhadores: sortear(aptos, PREMIOS, aleatorioSeguro) }));
    setRoleta(true);
  }

  return (
    <Pagina titulo="Sorteio" subtitulo="Sorteio dos 3 acessos no Instagram: cole os comentários do post, marque quem repostou nos Stories e sorteie.">
      <div className={s.grade}>
        <section className={s.item} aria-label="Comentários">
          <CampoTexto rotulo="Perfil do promotor (fica fora do sorteio)" value={d.promotor} onChange={(e) => setD({ ...d, promotor: e.target.value })} />
          <div className={a.suave}>
            <p>
              <strong>Pegar todos os comentários sem copiar um por um:</strong> arraste este botão para a barra de favoritos do navegador do computador
              (uma vez só):{' '}
              <a
                ref={(el) => el?.setAttribute('href', LINK_FAVORITO)}
                onClick={(e) => e.preventDefault()}
                style={{ padding: '4px 10px', borderRadius: 8, background: '#D9480F', color: '#fff', fontWeight: 700, textDecoration: 'none' }}
              >
                Copiar comentários
              </a>
            </p>
            <p>Depois abra o post do sorteio no instagram.com (logado), clique no favorito, espere ler tudo, toque em "Copiar e fechar" e cole aqui embaixo.</p>
          </div>
          <CampoArea
            rotulo="Comentários do post (pelo favorito ou copiados à mão)"
            ajuda='Aceita "usuario: comentário" por linha ou o texto copiado direto do Instagram (nome numa linha, comentário embaixo).'
            rows={10}
            value={d.colado}
            onChange={(e) => setD({ ...d, colado: e.target.value })}
          />
          <p className={a.suave}>
            {lista.length} pessoas comentaram · {comChance.length} com chance · {aptos.length} aptas (repostaram) · {totalChances} chances na urna
          </p>
          {comChance.length ? (
            <Botao pequeno onClick={todos}>
              Marcar o repost de todos (só se você conferiu)
            </Botao>
          ) : null}
        </section>

        <section aria-label="Participantes">
          <ul className={s.lista}>
            {lista.map((p) => (
              <li key={p.usuario} className={`${s.item} ${p.chances ? '' : s.fora}`}>
                <div className={s.cabeca}>
                  <strong>@{p.usuario}</strong>
                  {p.chances ? <Selo tom="sucesso">{p.chances === 1 ? '1 chance' : `${p.chances} chances`}</Selo> : <Selo tom="aviso">não marcou 3 perfis novos</Selo>}
                  {d.ganhadores.includes(p.usuario) ? <Selo tom="info">Sorteado</Selo> : null}
                </div>
                {p.marcados.length ? <p className={s.texto}>Marcou: {p.marcados.map((m) => `@${m}`).join(' ')}</p> : null}
                {p.chances ? <Marcar rotulo="Repostou nos Stories (conferido nas menções)" checked={d.repost.includes(p.usuario)} onChange={() => alternarRepost(p.usuario)} /> : null}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className={s.rodape}>
        <p className={a.suave}>O sorteio usa o aleatório criptográfico do navegador. Cada chance é um bilhete na urna, e a mesma pessoa não ganha duas vezes.</p>
        <Botao variante="primario" disabled={aptos.length === 0 || roleta} onClick={sortearAgora}>
          Sortear os {PREMIOS} ganhadores
        </Botao>
        {d.ganhadores.length ? <Botao onClick={() => setRoleta(true)}>Ver a roleta de novo</Botao> : null}
        {gravacao.gravando ? (
          <Botao onClick={gravacao.parar}>⏹ Parar e baixar a gravação</Botao>
        ) : (
          <Botao onClick={() => void gravacao.iniciar()}>⏺ Gravar tela</Botao>
        )}
        <Botao onClick={() => window.confirm('Apagar a apuração deste navegador?') && setD(VAZIO)}>Limpar</Botao>
      </div>
      {d.ganhadores.length ? (
        <p className={s.resultado}>
          Ganhadores: {d.ganhadores.map((g, i) => `${i + 1}º @${g}`).join(' · ')}
        </p>
      ) : null}

      {roleta ? <Roleta nomes={aptos.map((p) => p.usuario)} ganhadores={d.ganhadores} aoFechar={() => setRoleta(false)} /> : null}
    </Pagina>
  );
}

/** Roleta em tela cheia: os nomes correm rápido e freiam até parar no sorteado, um prêmio por toque. */
function Roleta({ nomes, ganhadores, aoFechar }: { nomes: string[]; ganhadores: string[]; aoFechar: () => void }) {
  const [rodada, setRodada] = useState(0); // quantos já foram revelados
  const [girando, setGirando] = useState(false);
  const [nome, setNome] = useState('???');
  const timer = useRef<number | null>(null);
  const fim = rodada >= ganhadores.length && !girando;

  function girar() {
    if (girando || rodada >= ganhadores.length) return;
    setGirando(true);
    const alvo = ganhadores[rodada]!;
    const passos = 34;
    let k = 0;
    const passo = () => {
      k += 1;
      if (k >= passos) {
        setNome(alvo);
        setGirando(false);
        setRodada((r) => r + 1);
        return;
      }
      // Quem já ganhou não aparece mais girando: cada rodada só mostra quem ainda concorre.
      const naUrna = nomes.filter((n) => !ganhadores.slice(0, rodada).includes(n));
      setNome(naUrna[Math.floor(Math.random() * naUrna.length)] ?? alvo);
      // freia como objeto real: o intervalo cresce no fim
      timer.current = window.setTimeout(passo, 40 + 520 * (k / passos) ** 3);
    };
    passo();
  }
  useEffect(() => {
    // O foco ficava no botão "Sortear" atrás da roleta: Enter ou espaço sorteava de novo no meio da live.
    (document.activeElement as HTMLElement | null)?.blur();
    return () => void (timer.current && window.clearTimeout(timer.current));
  }, []);
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') aoFechar();
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        girar();
      }
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  });

  return (
    <div className={s.palco} role="dialog" aria-modal="true" aria-label="Sorteio" onClick={girar}>
      <div className={s.luz} aria-hidden="true" />
      <p className={s.sobre}>SORTEIO · 3 ACESSOS AO PREPARATÓRIO · FUSE APROVA</p>
      <h2 className={s.manchete}>{fim ? 'Parabéns aos ganhadores!' : girando ? 'Sorteando…' : `${rodada + 1}º acesso`}</h2>
      {!fim ? (
        <div className={`${s.visor} ${girando ? s.girando : ''}`} aria-live="polite">
          @{nome}
        </div>
      ) : null}
      <ol className={s.podio}>
        {ganhadores.slice(0, rodada).map((g, i) => (
          <li key={g} className={`${s.vencedor} ${i === rodada - 1 && !fim ? s.novo : ''}`}>
            <span className={s.lugar}>{i + 1}º</span>
            <span className={s.nome}>@{g}</span>
          </li>
        ))}
      </ol>
      {fim ? <Confete duracaoMs={4000} /> : !girando ? <p className={s.dica}>Toque na tela (ou espaço) para sortear</p> : null}
      <button type="button" className={s.fechar} onClick={(e) => (e.stopPropagation(), aoFechar())}>
        Fechar
      </button>
    </div>
  );
}
