import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { diaSP } from '@fuse/shared';
import { linksDeInscricao, type MateriaEdital } from '@fuse/shared/editais';
import type { ConcursoPublicoResposta } from '@fuse/shared/api';
import { chamar, ErroApi, mensagemDeErro } from '../../api/cliente';
import { useMe } from '../../api/consultas';
import { Botao3D, CabecalhoVoltar, Campo, Carregando, Cartao, ErroTela, Pagina } from '../../ui';
import NaoEncontrada from '../NaoEncontrada';
import { CabecalhoConcurso, dataBR, linkDaCompra, NOMES_NIVEL, textoCargos, textoPreco } from './comum';
import s from './Concursos.module.css';

export function useConcursoPublico(slug: string) {
  return useQuery({
    queryKey: ['publico', 'concurso', slug],
    queryFn: ({ signal }) => chamar('publicoConcurso', { params: { slug }, signal }),
    retry: false,
  });
}

/** D77: `/concursos/:slug`, o edital "mastigado" do concurso, sem login. */
export default function ConcursoPublico() {
  const { slug = '' } = useParams();
  const q = useConcursoPublico(slug);
  const me = useMe({ semRedirecionar: true });
  const navegar = useNavigate();
  const [busca, setBusca] = useState('');
  const cargos = useMemo(() => {
    const t = busca.trim().toLocaleLowerCase('pt-BR');
    return (q.data?.edital.cargos ?? []).filter(
      (c) => !t || c.nome.toLocaleLowerCase('pt-BR').includes(t),
    );
  }, [q.data, busca]);

  if (q.isPending) return <Carregando />;
  if (q.isError) {
    if (q.error instanceof ErroApi && q.error.status === 404) return <NaoEncontrada />;
    return <ErroTela mensagem={mensagemDeErro(q.error)} onTentar={() => void q.refetch()} />;
  }
  const c = q.data;
  const e = c.edital;
  const vendendo = c.venda === 'vendendo';
  const abertos = new Set(c.preparatorio.filter((p) => p.aberto).map((p) => p.nome));
  return (
    <Pagina>
      <CabecalhoVoltar para="/concursos" />
      <div className={s.pilha}>
        <CabecalhoConcurso c={c} />
        {e.aviso ? (
          <section className={s.avisoEdital} aria-labelledby="aviso-concurso">
            <h2 id="aviso-concurso" className={s.subtitulo}>
              {e.aviso.titulo}
            </h2>
            <p className={s.texto}>{e.aviso.texto}</p>
          </section>
        ) : null}
        <InscricaoOficial c={c} />

        <Cartao como="section">
          <h2 className={s.subtitulo}>Resumo</h2>
          <dl className={s.resumo}>
            <div>
              <dt>Órgão</dt>
              <dd>{e.orgao}</dd>
            </div>
            <div>
              <dt>Edital</dt>
              <dd>{e.numero}</dd>
            </div>
            <div>
              <dt>Banca</dt>
              <dd>{e.banca}</dd>
            </div>
            <div>
              <dt>Vagas</dt>
              <dd>
                {c.vagas} em {c.cargos} cargos
              </dd>
            </div>
            {c.maiorSalario ? (
              <div>
                <dt>Maior salário</dt>
                <dd>{c.maiorSalario}</dd>
              </div>
            ) : null}
            {c.dataProva ? (
              <div>
                <dt>Prova</dt>
                <dd>
                  {dataBR(c.dataProva)}
                  {c.diasParaProva !== null && c.diasParaProva >= 0
                    ? ` (faltam ${c.diasParaProva} dias)`
                    : ''}
                </dd>
              </div>
            ) : null}
            {e.inscricoes ? (
              <div>
                <dt>Inscrições</dt>
                <dd>
                  {c.inscricoesEncerradas
                    ? `Encerradas em ${dataBR(e.inscricoes.fim)}`
                    : `${dataBR(e.inscricoes.inicio)} a ${dataBR(e.inscricoes.fim)}`}
                </dd>
              </div>
            ) : null}
            {e.regime ? (
              <div>
                <dt>Regime</dt>
                <dd>{e.regime}</dd>
              </div>
            ) : null}
            {e.validade ? (
              <div>
                <dt>Validade</dt>
                <dd>{e.validade}</dd>
              </div>
            ) : null}
          </dl>
        </Cartao>

        <div className={s.pilha}>
          <Botao3D
            variante="secundario"
            onClick={() => navegar(`/concursos/${c.slug}/descubra-seu-cargo`)}
          >
            DESCUBRA SEU CARGO
          </Botao3D>
          {vendendo ? (
            <>
              <PrecoConcurso c={c} />
              <Botao3D onClick={() => navegar(linkDaCompra(c, !!me.data))}>
                ESTUDAR PARA ESTE CONCURSO
              </Botao3D>
            </>
          ) : (
            <p className={s.ajuda}>O preparatório deste concurso abre em breve.</p>
          )}
          {c.grupoUrl ? (
            <a className={s.grupo} href={c.grupoUrl} target="_blank" rel="noopener noreferrer">
              Entrar no grupo de estudos do concurso (grátis)
            </a>
          ) : null}
        </div>

        {e.cronograma.length ? (
          <Cartao como="section">
            <h2 className={s.subtitulo}>Linha do tempo</h2>
            <ol className={s.linhaTempo}>
              {e.cronograma.map((x) => (
                <li key={`${x.inicio}-${x.texto}`}>
                  <span className={s.data}>
                    {dataBR(x.inicio)}
                    {x.fim ? ` a ${dataBR(x.fim)}` : ''}
                  </span>{' '}
                  {x.texto}
                  {x.provavel ? ' (data provável)' : ''}
                </li>
              ))}
            </ol>
          </Cartao>
        ) : null}

        <Cartao como="section">
          <h2 className={s.subtitulo}>Cargos</h2>
          {vendendo ? <p className={s.ajuda}>Preparatório: {textoCargos(c)}.</p> : null}
          <Campo
            rotulo="Buscar cargo"
            valor={busca}
            onValor={setBusca}
            placeholder="Ex.: enfermeiro"
          />
          {cargos.length === 0 ? <p className={s.ajuda}>Nenhum cargo com esse nome.</p> : null}
          {cargos.map((g) => (
            <details key={`${g.codigo ?? ''}${g.nome}`} className={s.cargo}>
              <summary>
                {g.nome}
                {abertos.has(g.nome) ? (
                  <span className={s.seloAberto}>Preparatório aberto</span>
                ) : null}
              </summary>
              <p className={s.meta}>
                {NOMES_NIVEL[g.nivel]} · {g.vagas} vaga(s) · {g.salario}
                {g.carga ? ` · ${g.carga}` : ''}
                {g.taxa ? ` · taxa ${g.taxa}` : ''}
              </p>
              {g.requisitos.length ? (
                <ul className={s.texto}>
                  {g.requisitos.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              ) : null}
              {g.fases.length ? (
                <p className={s.ajuda}>
                  Fases:{' '}
                  {g.fases.map((f) => (f.carater ? `${f.nome} (${f.carater})` : f.nome)).join(', ')}
                </p>
              ) : null}
            </details>
          ))}
        </Cartao>

        {e.provas.length ? (
          <Cartao como="section">
            <h2 className={s.subtitulo}>A prova</h2>
            {e.provas.map((p) => (
              <TabelaMaterias
                key={p.nivel}
                titulo={`Nível ${NOMES_NIVEL[p.nivel].toLowerCase()}`}
                materias={p.materias}
              />
            ))}
            {e.notaMinima ? <p className={s.ajuda}>{e.notaMinima}</p> : null}
          </Cartao>
        ) : null}

        {e.retificacoes.length ? (
          <Cartao como="section">
            <h2 className={s.subtitulo}>Atualizações</h2>
            <ul className={s.linhaTempo}>
              {e.retificacoes.map((r) => (
                <li key={`${r.data}-${r.titulo}`}>
                  <span className={s.data}>{dataBR(r.data)}</span> {r.titulo}
                  <p className={s.ajuda}>{r.resumo}</p>
                </li>
              ))}
            </ul>
          </Cartao>
        ) : null}

        <Cartao como="section">
          <h2 className={s.subtitulo}>Documentos oficiais</h2>
          <ul className={s.lista}>
            {e.links.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener noreferrer">
                  {l.titulo}
                </a>
              </li>
            ))}
          </ul>
        </Cartao>
      </div>
    </Pagina>
  );
}

/** D94: o link da inscrição oficial, na banca, logo no alto da página. */
function InscricaoOficial({ c }: { c: ConcursoPublicoResposta }) {
  const links = linksDeInscricao(c.edital);
  if (!links.length) return null;
  const prazo = c.inscricoes;
  const aindaVaiAbrir = !!prazo && diaSP(new Date()) < prazo.inicio;
  // Sem prazo (concurso suspenso, por exemplo) não há inscrição para fazer agora.
  const aberta = !!prazo && !c.inscricoesEncerradas && !aindaVaiAbrir;
  return (
    <Cartao como="section">
      <h2 className={s.subtitulo}>Inscrição oficial</h2>
      <p className={s.texto}>
        {c.inscricoesEncerradas
          ? `As inscrições terminaram em ${dataBR(prazo!.fim)}. Acompanhe o concurso no site da banca.`
          : aindaVaiAbrir
            ? `As inscrições abrem em ${dataBR(prazo.inicio)} e vão até ${dataBR(prazo.fim)}.`
            : prazo
              ? `Inscrições abertas até ${dataBR(prazo.fim)}, no site da banca (${c.banca}).`
              : `Sem período de inscrição definido no momento. Acompanhe o concurso no site da banca (${c.banca}).`}
      </p>
      <div className={s.linksInscricao}>
        {links.map((l) => (
          <a
            key={l.url}
            className={aberta ? s.inscricao : s.grupo}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {aberta ? 'Fazer a inscrição oficial' : 'Página oficial do concurso'}
            {links.length > 1 ? <span className={s.qualEdital}>{l.titulo}</span> : null}
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        ))}
      </div>
      <p className={s.ajuda}>
        Estudar com a gente não inscreve você no concurso: a inscrição e a taxa são só com a banca.
      </p>
    </Cartao>
  );
}

function TabelaMaterias({ titulo, materias }: { titulo: string; materias: MateriaEdital[] }) {
  return (
    <table className={s.tabela}>
      <caption className={s.meta}>{titulo}</caption>
      <thead>
        <tr>
          <th scope="col">Matéria</th>
          <th scope="col">Questões</th>
          <th scope="col">Pontos</th>
        </tr>
      </thead>
      <tbody>
        {materias.map((m) => (
          <tr key={m.nome}>
            <td>{m.nome}</td>
            <td>{m.questoes}</td>
            <td>{m.total ?? m.nota ?? '—'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** D85: o preço deste concurso, com o riscado e "até DD/MM" na promoção. */
function PrecoConcurso({ c }: { c: Parameters<typeof textoPreco>[0] }) {
  const t = textoPreco(c);
  return (
    <p className={s.preco}>
      {t.de ? <del className={s.precoDe}>{t.de}</del> : null} <strong>{t.preco}</strong>
      {t.ate ? ` até ${t.ate}` : ''}
      {t.cartao ? ` no Pix ou ${t.cartao}` : ''}
    </p>
  );
}
