import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api, dataHora, reais } from '../api';
import { Estado, Pagina, STATUS_PEDIDO } from './comum';

export function Pagamentos() {
  const q = useQuery({ queryKey: ['pagamentos'], queryFn: () => api('apostilaPainelPagamentos') });
  return (
    <Pagina titulo="Pagamentos" sub="Todos os Pix da apostila, do mais novo para o mais antigo.">
      {!q.data ? (
        <Estado q={q} />
      ) : q.data.pagamentos.length === 0 ? (
        <p className="nota">Nenhum Pix gerado ainda.</p>
      ) : (
        <table className="tabela">
          <thead>
            <tr>
              <th scope="col">Aluno</th>
              <th scope="col">Produto</th>
              <th scope="col">Valor</th>
              <th scope="col">Status</th>
              <th scope="col">Criado</th>
              <th scope="col">Pago em</th>
            </tr>
          </thead>
          <tbody>
            {q.data.pagamentos.map((p) => (
              <tr key={p.id}>
                <td data-rotulo="Aluno">
                  <Link to={`/alunos/${p.alunoId}`}>{p.aluno}</Link>
                  <br />
                  <span className="nota">{p.email}</span>
                </td>
                <td data-rotulo="Produto">{p.produto}</td>
                <td data-rotulo="Valor">
                  {reais(p.valorCentavos)}{' '}
                  {p.valorCentavos === 0 && <span className="nota">(teste)</span>}
                </td>
                <td data-rotulo="Status">
                  <span
                    className={`etiqueta ${p.status === 'pago' ? 'pago' : p.status === 'pendente' ? 'pix_pendente' : 'sem_pagamento'}`}
                  >
                    {STATUS_PEDIDO[p.status] ?? p.status}
                  </span>
                </td>
                <td data-rotulo="Criado">{dataHora(p.criadoEm)}</td>
                <td data-rotulo="Pago em">{dataHora(p.pagoEm)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Pagina>
  );
}
