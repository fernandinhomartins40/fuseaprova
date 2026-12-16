import { useQuery } from '@tanstack/react-query';
import { api, pct, reais } from '../api';
import { Estado, Pagina } from './comum';

function Kpi({
  rotulo,
  valor,
  detalhe,
  cor,
}: {
  rotulo: string;
  valor: string;
  detalhe?: string;
  cor: string;
}) {
  return (
    <div className={`kpi ${cor}`}>
      <p className="kpi-rotulo">{rotulo}</p>
      <p className="kpi-valor">{valor}</p>
      {detalhe && <p className="kpi-detalhe">{detalhe}</p>}
    </div>
  );
}

export function VisaoGeral() {
  const q = useQuery({ queryKey: ['resumo'], queryFn: () => api('apostilaPainelResumo') });
  if (!q.data) return <Estado q={q} />;
  const r = q.data;
  const maior = Math.max(1, ...r.dias.map((d) => Math.max(d.cadastros, d.pagos)));
  return (
    <Pagina
      titulo="Visão geral"
      sub="Números da Apostila Certa. Contas de teste ficam fora da receita."
    >
      <div className="kpis">
        <Kpi
          cor="laranja"
          rotulo="Receita"
          valor={reais(r.receitaCentavos)}
          detalhe={`${r.pagos} ${r.pagos === 1 ? 'apostila' : 'apostilas'} e ${r.extras.reduce((s, e) => s + e.vendas, 0)} extras`}
        />
        <Kpi
          cor="azul"
          rotulo="Alunos cadastrados"
          valor={String(r.alunos)}
          detalhe={`${r.cadastros7d} nos últimos 7 dias`}
        />
        <Kpi
          cor="amarelo"
          rotulo="Conversão"
          valor={pct(r.pagos, r.alunos - r.contasTeste)}
          detalhe="cadastro que virou compra"
        />
        <Kpi
          cor="marinho"
          rotulo="Pix aguardando"
          valor={String(r.pixPendentes)}
          detalhe={`${r.pagos7d} pagos em 7 dias`}
        />
        <Kpi
          cor="azul"
          rotulo="Estudaram em 7 dias"
          valor={String(r.ativos7d)}
          detalhe="alunos que responderam questões"
        />
        <Kpi
          cor="laranja"
          rotulo="Questões respondidas"
          valor={r.respostas.toLocaleString('pt-BR')}
          detalhe={`${pct(r.acertos, r.respostas)} de acerto`}
        />
      </div>
      <section className="cartao" aria-labelledby="extras-titulo">
        <h2 id="extras-titulo">Vendas dentro da apostila</h2>
        <table className="tabela">
          <thead>
            <tr>
              <th scope="col">Produto</th>
              <th scope="col">Vendas</th>
              <th scope="col">Receita</th>
            </tr>
          </thead>
          <tbody>
            {r.extras.map((e) => (
              <tr key={e.nome}>
                <td data-rotulo="Produto">{e.nome}</td>
                <td data-rotulo="Vendas">{e.vendas}</td>
                <td data-rotulo="Receita">{reais(e.receitaCentavos)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="cartao" aria-labelledby="dias-titulo">
        <h2 id="dias-titulo">Últimos 14 dias</h2>
        <p className="legenda">
          <span className="ponto azul" /> Cadastros <span className="ponto laranja" /> Compras
        </p>
        <ol className="grafico">
          {r.dias.map((d) => (
            <li
              key={d.dia}
              aria-label={`${d.dia.split('-').reverse().slice(0, 2).join('/')}: ${d.cadastros} cadastros e ${d.pagos} compras`}
            >
              <div className="barras">
                <span
                  className="barra azul"
                  style={{ height: `${(d.cadastros / maior) * 100}%` }}
                />
                <span className="barra laranja" style={{ height: `${(d.pagos / maior) * 100}%` }} />
              </div>
              <span className="dia" aria-hidden="true">
                {d.dia.slice(8)}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </Pagina>
  );
}
