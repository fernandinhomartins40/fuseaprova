import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CATALOGO_EXTRAS_APOSTILA, ZProdutoExtraApostila, type ProdutoExtraApostila } from '@fuse/shared/api';
import { chamar, mensagemDeErro } from '../api/cliente';
import { formatarPreco } from '../app/sessao';
import { ComDadosDePagamento } from './DadosPagamento';
import { QrPix } from './Pagamento';

/** Quantos simulados o aluno ainda pode começar (aparece na loja e nos simulados). */
export function textoCreditos(n: number): string {
  return n === 0 ? 'Você não tem simulados disponíveis.' : `Você tem ${n} ${n === 1 ? 'simulado disponível' : 'simulados disponíveis'}.`;
}

/** /loja: os extras à venda dentro da apostila (D72). */
export function Loja() {
  const q = useQuery({ queryKey: ['loja'], queryFn: () => chamar('apostilaLoja') });
  if (q.isPending) return <p role="status">Carregando…</p>;
  if (q.isError) return <p role="alert">{mensagemDeErro(q.error)}</p>;
  const { creditos, produtos } = q.data;
  return (
    <section>
      <h1>Pacotes de simulados</h1>
      <p>
        Provas completas do seu cargo, no formato da banca, com tempo, nota e gabarito comentado.
        Com questões além das que estão nas matérias.
      </p>
      <p className="nota">
        {textoCreditos(creditos)} {creditos > 0 && <Link to="/simulados">Fazer um simulado</Link>}
      </p>
      <ul className="loja">
        {produtos.map((p) => {
          const cred = CATALOGO_EXTRAS_APOSTILA[p.produto].creditos;
          return (
            <li key={p.produto} className="cartao produto">
              <h2>{p.nome}</h2>
              <p className="produto-preco">{formatarPreco(p.precoCentavos)}</p>
              {cred > 0 && (
                <p className="nota">{formatarPreco(Math.round(p.precoCentavos / cred))} por simulado</p>
              )}
              <p>{p.descricao}</p>
              {p.comprado && cred === 0 ? (
                <p className="nota">Já comprado.</p>
              ) : (
                <Link to={`/loja/${p.produto}`} className="botao bloco">
                  Comprar {p.nome}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      <p className="nota">Pix, pagamento único. Você tem 7 dias para desistir com reembolso integral.</p>
    </section>
  );
}

/** /loja/:produto: o Pix do extra; pago, volta para os simulados. */
export function PixLoja() {
  const lido = ZProdutoExtraApostila.safeParse(useParams().produto);
  if (!lido.success) {
    return (
      <section>
        <h1>Produto não encontrado</h1>
        <Link to="/loja">Ver os produtos</Link>
      </section>
    );
  }
  return (
    <section className="painel">
      <h1>Comprar {CATALOGO_EXTRAS_APOSTILA[lido.data].nome}</h1>
      <ComDadosDePagamento>
        <PixDoProduto produto={lido.data} />
      </ComDadosDePagamento>
      <p>
        <Link to="/loja">Voltar</Link>
      </p>
    </section>
  );
}

function PixDoProduto({ produto }: { produto: ProdutoExtraApostila }) {
  const ir = useNavigate();
  const qc = useQueryClient();
  const pix = useMutation({
    mutationFn: () => chamar('apostilaLojaPix', { params: { produto } }),
  });
  const gerar = pix.mutate;
  useEffect(() => gerar(), [gerar, produto]);
  const status = useQuery({
    queryKey: ['loja-status', produto],
    queryFn: () => chamar('apostilaLojaStatus', { params: { produto } }),
    enabled: !!pix.data,
    refetchInterval: (q) => (q.state.data?.status === 'pago' ? false : 4000),
  });
  // Pacotes repetem: só conta como pago o pedido deste Pix.
  const pago = !!pix.data && status.data?.pedidoId === pix.data.pedidoId && status.data.status === 'pago';
  useEffect(() => {
    if (!pago) return;
    void qc.invalidateQueries({ queryKey: ['loja'] });
    ir('/simulados', { replace: true, state: { comprou: true } });
  }, [pago, ir, qc]);

  const nome = CATALOGO_EXTRAS_APOSTILA[produto].nome;
  return (
    <>
      {pix.isError && (
        <p role="alert" className="erro">
          {mensagemDeErro(pix.error)}
        </p>
      )}
      {pix.isPending && <p role="status">Gerando o Pix…</p>}
      {pix.data && (
        <QrPix pix={pix.data} expirado={status.data?.expirado} oQue={nome} aoGerarOutro={() => gerar()} />
      )}
    </>
  );
}
