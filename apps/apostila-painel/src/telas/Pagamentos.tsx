import { useState } from 'react';
import { Link } from 'react-router-dom';
import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query';
import type { PainelPagamentosQuery } from '@fuse/shared/api';
import { api, dataHora, mensagemDeErro, reais } from '../api';
import { AcoesPedido, baixar } from './Acoes';
import { Estado, Pagina, STATUS_PEDIDO } from './comum';

export function Pagamentos() {
  const [busca, setBusca] = useState('');
  const [status, setStatus] = useState<NonNullable<PainelPagamentosQuery['status']> | ''>('');
  const query = { busca: busca.trim() || undefined, status: status || undefined };
  const q = useQuery({
    queryKey: ['pagamentos', query],
    queryFn: () => api('apostilaPainelPagamentos', { query }),
    placeholderData: keepPreviousData,
  });
  const csv = useMutation({
    mutationFn: () => api('apostilaPainelPagamentosCsv', { query }),
    onSuccess: (r) => baixar(r.nomeArquivo, r.conteudo),
  });
  return (
    <Pagina titulo="Pagamentos" sub="Todos os pedidos da apostila e dos pacotes, do mais novo para o mais antigo.">
      <div className="filtros">
        <div className="campo">
          <label htmlFor="busca-pag">Buscar por nome, e-mail ou código do Asaas</label>
          <input id="busca-pag" type="search" value={busca} onChange={(e) => setBusca(e.target.value)} />
        </div>
        <div className="campo">
          <label htmlFor="status-pag">Situação</label>
          <select id="status-pag" value={status} onChange={(e) => setStatus(e.target.value as typeof status)}>
            <option value="">Todas</option>
            {Object.entries(STATUS_PEDIDO).map(([v, r]) => (
              <option key={v} value={v}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <button type="button" className="botao claro" onClick={() => csv.mutate()} disabled={csv.isPending}>
          {csv.isPending ? 'Gerando…' : 'Baixar CSV'}
        </button>
      </div>
      {csv.isError && (
        <p role="alert" className="erro">
          {mensagemDeErro(csv.error)}
        </p>
      )}
      {!q.data ? (
        <Estado q={q} />
      ) : q.data.pagamentos.length === 0 ? (
        <p className="nota">Nenhum pagamento com esses filtros.</p>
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
              <th scope="col">Ações</th>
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
                  {reais(p.valorCentavos)} {p.valorCentavos === 0 && <span className="nota">(cortesia)</span>}
                </td>
                <td data-rotulo="Status">
                  <span className={`etiqueta ${p.status === 'pago' ? 'pago' : p.status === 'pendente' ? 'pix_pendente' : 'sem_pagamento'}`}>
                    {STATUS_PEDIDO[p.status] ?? p.status}
                  </span>
                </td>
                <td data-rotulo="Criado">{dataHora(p.criadoEm)}</td>
                <td data-rotulo="Pago em">{dataHora(p.pagoEm)}</td>
                <td data-rotulo="Ações">
                  <AcoesPedido p={p} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Pagina>
  );
}
