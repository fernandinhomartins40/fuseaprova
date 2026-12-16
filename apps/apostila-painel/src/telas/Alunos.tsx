import { useState } from 'react';
import { Link } from 'react-router-dom';
import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query';
import type { PainelAluno } from '@fuse/shared/api';
import { api, data, dataHora, mensagemDeErro, pct } from '../api';
import { baixar } from './Acoes';
import { Estado, Pagina, Situacao, SITUACOES } from './comum';

export function Alunos() {
  const [busca, setBusca] = useState('');
  const [situacao, setSituacao] = useState<PainelAluno['situacao'] | ''>('');
  const query = { busca: busca.trim() || undefined, situacao: situacao || undefined };
  const q = useQuery({
    queryKey: ['alunos', query],
    queryFn: () => api('apostilaPainelAlunos', { query }),
    placeholderData: keepPreviousData,
  });
  const csv = useMutation({
    mutationFn: () => api('apostilaPainelAlunosCsv', { query }),
    onSuccess: (r) => baixar(r.nomeArquivo, r.conteudo),
  });
  return (
    <Pagina titulo="Alunos">
      <div className="filtros">
        <div className="campo">
          <label htmlFor="busca">Buscar por nome, e-mail ou CPF</label>
          <input
            id="busca"
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
        <div className="campo">
          <label htmlFor="situacao">Situação</label>
          <select
            id="situacao"
            value={situacao}
            onChange={(e) => setSituacao(e.target.value as typeof situacao)}
          >
            <option value="">Todas</option>
            {Object.entries(SITUACOES).map(([v, r]) => (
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
      ) : (
        <>
          <p className="nota">
            {q.data.total} {q.data.total === 1 ? 'aluno' : 'alunos'}
          </p>
          <table className="tabela">
            <thead>
              <tr>
                <th scope="col">Aluno</th>
                <th scope="col">Situação</th>
                <th scope="col">Cargo</th>
                <th scope="col">Questões</th>
                <th scope="col">Último estudo</th>
                <th scope="col">Cadastro</th>
              </tr>
            </thead>
            <tbody>
              {q.data.alunos.map((a) => (
                <tr key={a.id}>
                  <td data-rotulo="Aluno">
                    <Link to={`/alunos/${a.id}`}>{a.nome}</Link>
                    <br />
                    <span className="nota">{a.email}</span>
                  </td>
                  <td data-rotulo="Situação">
                    <Situacao s={a.situacao} />
                  </td>
                  <td data-rotulo="Cargo">{a.cargo ?? '—'}</td>
                  <td data-rotulo="Questões">
                    {a.respostas}{' '}
                    {a.respostas > 0 && (
                      <span className="nota">({pct(a.acertos, a.respostas)} certas)</span>
                    )}
                  </td>
                  <td data-rotulo="Último estudo">{dataHora(a.ultimaRespostaEm)}</td>
                  <td data-rotulo="Cadastro">{data(a.criadoEm)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </Pagina>
  );
}
