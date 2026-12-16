import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { CATALOGO_EXTRAS_APOSTILA, type ProdutoPainel } from '@fuse/shared/api';
import { api, data, dataHora, pct, reais } from '../api';
import { AcoesPedido, baixar, Dialogo } from './Acoes';
import { Estado, Situacao, STATUS_PEDIDO } from './comum';

type AcaoAluno = 'cortesia' | 'bloquear' | 'desbloquear' | 'senha' | 'sessoes' | 'cargo' | 'exportar' | 'excluir';
/** Cortesia só do que já está à venda (o intensivão abre na etapa 3). */
const CORTESIAS: [ProdutoPainel, string][] = [
  ['apostila_online', 'Apostila (acesso completo)'],
  ['apostila_simulados_10', CATALOGO_EXTRAS_APOSTILA.apostila_simulados_10.nome],
  ['apostila_simulados_20', CATALOGO_EXTRAS_APOSTILA.apostila_simulados_20.nome],
  ['apostila_simulados_30', CATALOGO_EXTRAS_APOSTILA.apostila_simulados_30.nome],
];

function AcoesAluno({ id, bloqueado, email }: { id: string; bloqueado: boolean; email: string }) {
  const qc = useQueryClient();
  const [aberta, setAberta] = useState<AcaoAluno | null>(null);
  const [produto, setProduto] = useState<ProdutoPainel>('apostila_online');
  const [enviarEmail, setEnviarEmail] = useState(true);
  const fechar = () => {
    setAberta(null);
    void qc.invalidateQueries();
  };
  const params = { id };
  const botoes: [AcaoAluno, string][] = [
    ['cortesia', 'Dar cortesia'],
    bloqueado ? ['desbloquear', 'Desbloquear'] : ['bloquear', 'Bloquear'],
    ['senha', 'Link de nova senha'],
    ['sessoes', 'Encerrar sessões'],
    ['cargo', 'Liberar troca de cargo'],
    ['exportar', 'Exportar dados (LGPD)'],
    ['excluir', 'Excluir conta (LGPD)'],
  ];
  return (
    <section className="cartao" aria-labelledby="acoes">
      <h2 id="acoes">Ações</h2>
      <div className="acoes-grade">
        {botoes.map(([a, r]) => (
          <button key={a} type="button" className={`botao claro${a === 'excluir' ? ' perigo' : ''}`} onClick={() => setAberta(a)}>
            {r}
          </button>
        ))}
      </div>
      {aberta === 'cortesia' && (
        <Dialogo
          titulo="Dar cortesia"
          rotulo="Liberar"
          pedeMotivo
          aoFechar={fechar}
          aoConfirmar={async (d) => (await api('apostilaPainelCortesia', { params, corpo: { produto, motivo: d.motivo } })).mensagem}
        >
          <div className="campo">
            <label htmlFor="produto-cortesia">O que liberar</label>
            <select id="produto-cortesia" value={produto} onChange={(e) => setProduto(e.target.value as ProdutoPainel)}>
              {CORTESIAS.map(([v, r]) => (
                <option key={v} value={v}>
                  {r}
                </option>
              ))}
            </select>
          </div>
          <p className="nota">Entra como pedido de R$ 0: não conta na receita.</p>
        </Dialogo>
      )}
      {aberta === 'bloquear' && (
        <Dialogo
          titulo="Bloquear a conta"
          rotulo="Bloquear"
          perigo
          pedeMotivo
          aoFechar={fechar}
          aoConfirmar={async (d) => (await api('apostilaPainelBloquear', { params, corpo: { motivo: d.motivo } })).mensagem}
        >
          <p>O aluno sai de todos os aparelhos e não consegue entrar até você desbloquear.</p>
        </Dialogo>
      )}
      {aberta === 'desbloquear' && (
        <Dialogo titulo="Desbloquear a conta" rotulo="Desbloquear" aoFechar={fechar} aoConfirmar={async () => (await api('apostilaPainelDesbloquear', { params })).mensagem} />
      )}
      {aberta === 'senha' && (
        <Dialogo
          titulo="Link de nova senha"
          rotulo="Gerar link"
          aoFechar={fechar}
          aoConfirmar={async () => {
            const r = await api('apostilaPainelLinkSenha', { params, corpo: { enviarEmail } });
            return (
              <>
                <p>{r.emailEnviado ? `Link enviado para ${email}.` : 'Link gerado.'} Vale até {dataHora(r.expiraEm)}.</p>
                <input className="link-copiar" readOnly value={r.link} aria-label="Link de nova senha" onFocus={(e) => e.target.select()} />
              </>
            );
          }}
        >
          <label className="marcar">
            <input type="checkbox" checked={enviarEmail} onChange={(e) => setEnviarEmail(e.target.checked)} /> Mandar o link por e-mail para o aluno
          </label>
        </Dialogo>
      )}
      {aberta === 'sessoes' && (
        <Dialogo titulo="Encerrar sessões" rotulo="Encerrar" aoFechar={fechar} aoConfirmar={async () => (await api('apostilaPainelEncerrarSessoes', { params })).mensagem}>
          <p>O aluno precisa entrar de novo em todos os aparelhos.</p>
        </Dialogo>
      )}
      {aberta === 'cargo' && (
        <Dialogo titulo="Liberar troca de cargo" rotulo="Liberar" aoFechar={fechar} aoConfirmar={async () => (await api('apostilaPainelLiberarCargo', { params })).mensagem}>
          <p>Zera o limite de 3 trocas de cargo por mês deste aluno.</p>
        </Dialogo>
      )}
      {aberta === 'exportar' && (
        <Dialogo
          titulo="Exportar os dados do aluno"
          rotulo="Baixar"
          pedeSenha
          aoFechar={fechar}
          aoConfirmar={async (d) => {
            const r = await api('apostilaPainelExportar', { params, corpo: { reconfirmacao: { senha: d.senha } } });
            baixar(`dados-aluno-${id}.json`, JSON.stringify(r, null, 2), 'application/json');
            return 'Arquivo baixado.';
          }}
        >
          <p>Sai com todos os dados pessoais do aluno, para atender a um pedido da LGPD.</p>
        </Dialogo>
      )}
      {aberta === 'excluir' && (
        <Dialogo
          titulo="Excluir a conta do aluno"
          rotulo="Excluir para sempre"
          perigo
          pedeSenha
          aoFechar={fechar}
          aoConfirmar={async (d) => (await api('apostilaPainelAnonimizar', { params, corpo: { reconfirmacao: { senha: d.senha } } })).mensagem}
        >
          <p>Os dados pessoais são apagados e não dá para desfazer. Os pagamentos continuam no histórico, sem o nome.</p>
        </Dialogo>
      )}
    </section>
  );
}

export function Ficha() {
  const { id = '' } = useParams();
  const q = useQuery({
    queryKey: ['aluno', id],
    queryFn: () => api('apostilaPainelAluno', { params: { id } }),
  });
  if (!q.data) return <Estado q={q} />;
  const { aluno: a, pedidos, disciplinas, extras } = q.data;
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
            <dt>Simulados</dt>
            <dd>
              {extras.simulados} feitos, {extras.creditos} {extras.creditos === 1 ? 'crédito' : 'créditos'}
            </dd>
            <dt>Aparelhos conectados</dt>
            <dd>{extras.sessoesAtivas}</dd>
            <dt>Trocas de cargo no mês</dt>
            <dd>{extras.trocasDeCargo} de 3</dd>
            {extras.bloqueioMotivo && (
              <>
                <dt>Motivo do bloqueio</dt>
                <dd>{extras.bloqueioMotivo}</dd>
              </>
            )}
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
                <th scope="col">Ações</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((p) => (
                <tr key={p.id}>
                  <td data-rotulo="Criado">{data(p.criadoEm)}</td>
                  <td data-rotulo="Produto">{p.produto}</td>
                  <td data-rotulo="Valor">{reais(p.valorCentavos)}</td>
                  <td data-rotulo="Status">{STATUS_PEDIDO[p.status] ?? p.status}</td>
                  <td data-rotulo="Forma">{p.metodo === 'manual' ? 'Cortesia' : 'Pix'}</td>
                  <td data-rotulo="Pago em">{dataHora(p.pagoEm)}</td>
                  <td data-rotulo="Ações">
                    <AcoesPedido p={p} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
      <AcoesAluno id={a.id} bloqueado={a.bloqueado} email={a.email} />
    </>
  );
}
