import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { diaSP, diferencaDias } from '@fuse/shared';
import type { ConcursoVitrine } from '@fuse/shared/api';
import { chamar, mensagemDeErro } from '../../api/cliente';
import logo from '../../assets/fuse-concursos.webp';
import { Carregando, ErroTela } from '../../ui';
import { dataBR } from './comum';
import s from './FuseConcursos.module.css';

/** Com a inscrição aberta hoje, as que acabam antes primeiro. */
export function inscricoesAbertas(lista: ConcursoVitrine[], hoje: string): ConcursoVitrine[] {
  return lista
    .filter((c) => c.inscricoes && c.inscricoes.inicio <= hoje && c.inscricoes.fim >= hoje)
    .sort((a, b) => a.inscricoes!.fim.localeCompare(b.inscricoes!.fim));
}

export function textoPrazo(fim: string, hoje: string): string {
  const dias = diferencaDias(fim, hoje);
  if (dias === 0) return 'Inscrição acaba hoje';
  if (dias === 1) return 'Inscrição acaba amanhã';
  return `Inscrição até ${dataBR(fim).slice(0, 5)}, faltam ${dias} dias`;
}

/** D104: `/fuseconcursos`, a página do link da bio do perfil de notícias Fuse Concursos (só no site). */
export default function FuseConcursos() {
  const [uf, setUf] = useState('');
  const q = useQuery({
    queryKey: ['publico', 'concursos'],
    queryFn: ({ signal }) => chamar('publicoConcursos', { signal }),
  });
  useEffect(() => {
    const antes = document.title;
    document.title = 'Fuse Concursos: inscrições abertas';
    return () => {
      document.title = antes;
    };
  }, []);

  const hoje = diaSP(new Date());
  const abertos = useMemo(() => inscricoesAbertas(q.data?.concursos ?? [], hoje), [q.data, hoje]);
  const ufs = useMemo(
    () => [...new Set(abertos.map((c) => c.uf).filter((u): u is string => !!u))].sort(),
    [abertos],
  );
  const lista = uf ? abertos.filter((c) => c.uf === uf) : abertos;

  return (
    <main className={s.tela}>
      <img src={logo} alt="Fuse Concursos" width={720} height={236} className={s.logo} />
      <h1 className={s.titulo}>Concursos com inscrição aberta</h1>
      <p className={s.sub}>Os que acabam antes aparecem primeiro.</p>
      {q.isPending ? (
        <Carregando />
      ) : q.isError ? (
        <ErroTela mensagem={mensagemDeErro(q.error)} onTentar={() => void q.refetch()} />
      ) : abertos.length === 0 ? (
        <p className={s.sub}>Nenhuma inscrição aberta agora. Volte em breve!</p>
      ) : (
        <>
          <label className={s.filtro}>
            Estado
            <select value={uf} onChange={(e) => setUf(e.target.value)}>
              <option value="">Todos ({abertos.length})</option>
              {ufs.map((u) => (
                <option key={u} value={u}>
                  {u} ({abertos.filter((c) => c.uf === u).length})
                </option>
              ))}
            </select>
          </label>
          <ul className={s.lista}>
            {lista.map((c) => (
              <li key={c.id}>
                <Link to={`/concursos/${c.slug}`} className={s.cartao}>
                  <span className={s.prazo}>{textoPrazo(c.inscricoes!.fim, hoje)}</span>
                  <h2 className={s.nome}>{c.titulo}</h2>
                  <p className={s.fatos}>
                    {[
                      c.vagas ? `${c.vagas} ${c.vagas === 1 ? 'vaga' : 'vagas'}` : null,
                      c.maiorSalario ? `até ${c.maiorSalario}` : null,
                      c.dataProva ? `prova em ${dataBR(c.dataProva)}` : null,
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                  <span className={s.ver}>Ver cargos e datas</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className={s.legal}>
        O Fuse Concursos é o perfil de notícias da equipe do Fuse Aprova, curso preparatório
        independente, sem vínculo com prefeituras, câmaras ou bancas. Confira sempre o edital oficial
        antes de se inscrever.
      </p>
    </main>
  );
}
