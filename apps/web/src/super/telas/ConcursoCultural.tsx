/**
 * /super/concurso-cultural (D51): apuração do concurso cultural do Instagram e revelação dos vencedores.
 * Tudo fica neste navegador (localStorage): cola os comentários, a tela confere as regras, a equipe marca
 * os finalistas (com o repost nos Stories conferido nas menções) e escolhe as 3 melhores respostas.
 * É concurso cultural: quem decide é a comissão, não o acaso. A revelação é só a apresentação.
 */
import { useEffect, useMemo, useState } from 'react';
import { Botao, CampoArea, CampoTexto, Marcar, Selo, estilos as a } from '../../admin/componentes/ui';
import { Confete } from '../../ui';
import { Pagina } from '../componentes';
import { apurar } from '../apuracao';
import s from './ConcursoCultural.module.css';

const CHAVE = 'fuse-concurso-cultural';
type Salvo = { colado: string; promotor: string; repost: string[]; vencedores: string[] };
const VAZIO: Salvo = { colado: '', promotor: '@fuseaprova', repost: [], vencedores: [] };

function ler(): Salvo {
  try {
    return { ...VAZIO, ...(JSON.parse(localStorage.getItem(CHAVE) ?? '{}') as Partial<Salvo>) };
  } catch {
    return VAZIO;
  }
}

export default function ConcursoCultural() {
  const [d, setD] = useState<Salvo>(ler);
  const [revelando, setRevelando] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(d));
    } catch {
      /* sem armazenamento: segue só na memória */
    }
  }, [d]);
  const lista = useMemo(() => apurar(d.colado, d.promotor), [d.colado, d.promotor]);
  const validas = lista.filter((p) => p.valida);
  const alternar = (campo: 'repost' | 'vencedores', u: string, max = Infinity) =>
    setD((x) => {
      const tem = x[campo].includes(u);
      if (!tem && x[campo].length >= max) return x;
      return { ...x, [campo]: tem ? x[campo].filter((v) => v !== u) : [...x[campo], u] };
    });
  const vencedores = d.vencedores.map((u) => lista.find((p) => p.usuario === u)).filter((p) => !!p);

  return (
    <Pagina titulo="Concurso cultural" subtitulo="Apuração do Instagram: cole os comentários do post, confira as regras e escolha as 3 melhores respostas.">
      <div className={s.grade}>
        <section className={s.item} aria-label="Comentários">
          <CampoTexto rotulo="Perfil do promotor (fica fora da apuração)" value={d.promotor} onChange={(e) => setD({ ...d, promotor: e.target.value })} />
          <CampoArea
            rotulo="Comentários do post (copie todos no Instagram e cole aqui)"
            ajuda='Aceita "usuario: comentário" por linha ou o texto copiado direto do Instagram (nome numa linha, comentário embaixo).'
            rows={10}
            value={d.colado}
            onChange={(e) => setD({ ...d, colado: e.target.value })}
          />
          <p className={a.suave}>
            {lista.length} participantes · {validas.length} válidos · {lista.length - validas.length} fora das regras
          </p>
        </section>

        <section aria-label="Participantes">
          <ul className={s.lista}>
            {lista.map((p) => (
              <li key={p.usuario} className={`${s.item} ${p.valida ? '' : s.fora}`}>
                <div className={s.cabeca}>
                  <strong>@{p.usuario}</strong>
                  {p.valida ? <Selo tom="sucesso">Válida</Selo> : <Selo tom="aviso">{p.motivo}</Selo>}
                  {d.vencedores.includes(p.usuario) ? <Selo tom="info">{d.vencedores.indexOf(p.usuario) + 1}º lugar</Selo> : null}
                </div>
                <p className={s.texto}>{p.texto}</p>
                {p.valida ? (
                  <div className={s.acoes}>
                    <Marcar rotulo="Repostou nos Stories (conferido nas menções)" checked={d.repost.includes(p.usuario)} onChange={() => alternar('repost', p.usuario)} />
                    <Botao pequeno variante={d.vencedores.includes(p.usuario) ? 'primario' : 'secundario'} disabled={!d.repost.includes(p.usuario)} onClick={() => alternar('vencedores', p.usuario, 3)}>
                      {d.vencedores.includes(p.usuario) ? 'Tirar dos vencedores' : 'Escolher como vencedor'}
                    </Botao>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className={s.rodape}>
        <p className={a.suave}>A ordem em que você escolhe é a colocação (1º, 2º e 3º). Só quem tem o repost conferido pode vencer.</p>
        <Botao variante="primario" disabled={vencedores.length === 0} onClick={() => setRevelando(true)}>
          Revelar os vencedores
        </Botao>
        <Botao onClick={() => window.confirm('Apagar a apuração deste navegador?') && setD(VAZIO)}>Limpar apuração</Botao>
      </div>

      {revelando ? <Revelacao nomes={vencedores.map((p) => ({ usuario: p.usuario, texto: p.texto.replace(/@[a-z0-9._]+/gi, '').trim() }))} aoFechar={() => setRevelando(false)} /> : null}
    </Pagina>
  );
}

/** Tela cheia para gravar ou passar em live: suspense, e os vencedores do 3º ao 1º, um a cada toque. */
function Revelacao({ nomes, aoFechar }: { nomes: { usuario: string; texto: string }[]; aoFechar: () => void }) {
  // 0 = abertura; depois revela do último lugar para o primeiro
  const [passo, setPasso] = useState(0);
  const ordem = [...nomes].map((n, i) => ({ ...n, lugar: i + 1 })).reverse();
  const visiveis = ordem.slice(0, passo);
  const fim = passo >= ordem.length;
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') aoFechar();
      if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'Enter') setPasso((p) => Math.min(ordem.length, p + 1));
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [aoFechar, ordem.length]);
  return (
    <div className={s.palco} role="dialog" aria-modal="true" aria-label="Revelação dos vencedores" onClick={() => setPasso((p) => Math.min(ordem.length, p + 1))}>
      <div className={s.luz} aria-hidden="true" />
      <p className={s.sobre}>CONCURSO CULTURAL · FUSE APROVA</p>
      <h2 className={s.manchete}>{fim ? 'Parabéns aos vencedores!' : passo === 0 ? 'E os vencedores são…' : 'Próximo…'}</h2>
      <ol className={s.podio}>
        {visiveis.map((n) => (
          <li key={n.usuario} className={`${s.vencedor} ${n.lugar === 1 ? s.primeiro : ''}`}>
            <span className={s.lugar}>{n.lugar}º</span>
            <span className={s.nome}>@{n.usuario}</span>
            <span className={s.resposta}>“{n.texto}”</span>
          </li>
        ))}
      </ol>
      {fim ? <Confete duracaoMs={4000} /> : <p className={s.dica}>Toque na tela (ou espaço) para revelar</p>}
      <button type="button" className={s.fechar} onClick={(e) => (e.stopPropagation(), aoFechar())}>
        Fechar
      </button>
    </div>
  );
}
