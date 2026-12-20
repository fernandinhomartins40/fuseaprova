import { lazy, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import type { ConcursoVitrine } from '@fuse/shared/api';
import { chamar, mensagemDeErro } from '../../api/cliente';
import { useMe } from '../../api/consultas';
import { CabecalhoVoltar, Campo, Capi, Carregando, ErroTela, IconeTraco, Pagina } from '../../ui';
import { dataBR } from './comum';
import s from './Descobridor.module.css';

/** A conferência item por item de Palmital (D44): os links `?cargo=406` já foram compartilhados. */
const DescubraCargo = lazy(() => import('../edital/DescubraCargo'));

const semAcento = (t: string) =>
  t
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

/** D87: `/descubra-seu-cargo`, a porta de entrada: escolhe o concurso (`?meu=1` vai ao do aluno). */
export default function EscolherConcurso() {
  const [params] = useSearchParams();
  if (params.get('cargo')) return <DescubraCargo />;
  return <Lista meu={params.get('meu') === '1'} />;
}

function Lista({ meu }: { meu: boolean }) {
  const me = useMe({ semRedirecionar: true });
  const q = useQuery({
    queryKey: ['publico', 'concursos'],
    queryFn: ({ signal }) => chamar('publicoConcursos', { signal }),
  });
  const [busca, setBusca] = useState('');
  const doAluno = me.data?.concurso?.id;
  const lista = useMemo(() => {
    const t = semAcento(busca.trim());
    return (q.data?.concursos ?? [])
      .filter((c) => !t || semAcento(`${c.titulo} ${c.uf} ${c.banca}`).includes(t))
      .sort(
        (a, b) =>
          Number(b.id === doAluno) - Number(a.id === doAluno) ||
          Number(a.inscricoesEncerradas) - Number(b.inscricoesEncerradas),
      );
  }, [q.data, busca, doAluno]);

  if (q.isPending || (meu && me.isPending)) return <Carregando />;
  if (q.isError)
    return <ErroTela mensagem={mensagemDeErro(q.error)} onTentar={() => void q.refetch()} />;
  const dele = meu && q.data.concursos.find((c) => c.id === doAluno);
  if (dele) return <Navigate to={`/concursos/${dele.slug}/descubra-seu-cargo`} replace />;

  return (
    <Pagina>
      <CabecalhoVoltar para={me.data ? '/aprender' : '/'} titulo="Encontre o seu cargo" />
      <div className={s.pilha}>
        <Capi pose="explicando" tamanho={96} fala="Em qual concurso você quer trabalhar?" />
        <Campo
          rotulo="Buscar cidade"
          valor={busca}
          onValor={setBusca}
          placeholder="Ex.: Chapecó"
          maxLength={60}
        />
        {lista.length === 0 ? (
          <p className={s.ajuda}>Nenhum concurso com esse nome. Tente só uma parte da cidade.</p>
        ) : (
          <ul className={s.lista}>
            {lista.map((c) => (
              <li key={c.id}>
                <CartaoConcurso c={c} meu={c.id === doAluno} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Pagina>
  );
}

function CartaoConcurso({ c, meu }: { c: ConcursoVitrine; meu: boolean }) {
  return (
    <Link to={`/concursos/${c.slug}/descubra-seu-cargo`} className={s.concurso}>
      <span className={s.brasao}>
        {c.brasaoUrl ? (
          <img src={c.brasaoUrl} alt="" width={40} height={40} loading="lazy" />
        ) : (
          <IconeTraco nome="bandeira" tamanho={24} />
        )}
      </span>
      <span className={s.concursoTextos}>
        {meu ? <span className={s.selo}>Seu concurso</span> : null}
        <strong>{c.titulo}</strong>
        <span className={s.meta}>
          {c.cargos} {c.cargos === 1 ? 'cargo' : 'cargos'}
          {c.inscricoesEncerradas
            ? ' · inscrições encerradas'
            : c.dataProva
              ? ` · prova ${dataBR(c.dataProva)}`
              : ''}
        </span>
      </span>
      <IconeTraco nome="chevron" tamanho={22} />
    </Link>
  );
}
