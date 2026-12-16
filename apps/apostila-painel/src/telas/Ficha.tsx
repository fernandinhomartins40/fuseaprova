import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api, data, dataHora, pct, reais } from '../api';
import { Estado, Situacao, STATUS_PEDIDO } from './comum';

export function Ficha() {
  const { id = '' } = useParams();
  const q = useQuery({
    queryKey: ['aluno', id],
    queryFn: () => api('apostilaPainelAluno', { params: { id } }),
  });
  if (!q.data) return <Estado q={q} />;
  const { aluno: a, pedidos, disciplinas } = q.data;
  return (
    <>
      <p>
        <Link to="/alunos">← Todos os alunos</Link>
      </p>
      <h1>{a.nome}</h1>
      <p>
        <Situacao s={a.situacao} />{' '}
        {a.bloqueado && <span className="etiqueta estornado">Bloqueado</span>}
      </p>
      <div className="grade-ficha">
        <section className="cartao" aria-labelledby="dados">
          <h2 id="dados">Dados</h2>
          <dl className="dados">
            <dt>E-mail</dt>
            <dd>{a.email}</dd>
            <dt>Celular</dt>
            <dd>{a.celular ?? '—'}</dd>
            <dt>Cargo</dt>
            <dd>{a.cargo ?? 'Ainda não escolheu'}</dd>
            <dt>Cadastro</dt>
            <dd>{dataHora(a.criadoEm)}</dd>
            <dt>Pagamento</dt>
            <dd>{dataHora(a.pagoEm)}</dd>
            <dt>Último estudo</dt>
            <dd>{dataHora(a.ultimaRespostaEm)}</dd>
          </dl>
        </section>
        <section className="cartao" aria-labelledby="estudo">
          <h2 id="estudo">Estudo</h2>
          <p>
            <strong>{a.respostas}</strong> questões respondidas,{' '}
            <strong>{pct(a.acertos, a.respostas)}</strong> de acerto.
          </p>
          {disciplinas.length === 0 ? (
            <p className="nota">Ainda não respondeu nenhuma questão.</p>
          ) : (
            <ul className="desempenho">
              {disciplinas.map((d) => (
                <li key={d.nome}>
                  <span>
                    {d.nome}{' '}
                    <span className="nota">
                      ({d.acertos} de {d.respostas})
                    </span>
                  </span>
                  <span className="trilho" aria-hidden="true">
                    <span style={{ width: pct(d.acertos, d.respostas) }} />
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <section className="cartao" aria-labelledby="pedidos">
        <h2 id="pedidos">Pedidos</h2>
        {pedidos.length === 0 ? (
          <p className="nota">Nenhum Pix gerado.</p>
        ) : (
          <table className="tabela">
            <thead>
              <tr>
                <th scope="col">Criado</th>
                <th scope="col">Produto</th>
                <th scope="col">Valor</th>
                <th scope="col">Status</th>
                <th scope="col">Forma</th>
                <th scope="col">Pago em</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((p) => (
                <tr key={p.id}>
                  <td data-rotulo="Criado">{data(p.criadoEm)}</td>
                  <td data-rotulo="Produto">{p.produto}</td>
                  <td data-rotulo="Valor">{reais(p.valorCentavos)}</td>
                  <td data-rotulo="Status">{STATUS_PEDIDO[p.status] ?? p.status}</td>
                  <td data-rotulo="Forma">{p.metodo === 'manual' ? 'Manual' : 'Pix'}</td>
                  <td data-rotulo="Pago em">{dataHora(p.pagoEm)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}
