import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { PARCELAS_APOSTILA_MAX, type ApostilasPixResposta } from '@fuse/shared/api';
import { chamar, mensagemDeErro } from '../api/cliente';
import { formatarPreco, useMe } from '../app/sessao';
import { ComDadosDePagamento } from './DadosPagamento';

/** QR code, copia e cola e o aviso de espera de um Pix (apostila e extras da loja). */
export function QrPix(p: {
  pix: ApostilasPixResposta;
  expirado: boolean | undefined;
  oQue: string;
  aoGerarOutro: () => void;
}) {
  const [copiado, setCopiado] = useState(false);
  return (
    <>
      <p>
        Valor: <strong>{formatarPreco(p.pix.valorCentavos)}</strong>. Pagamento único.
      </p>
      {p.expirado ? (
        <>
          <p role="alert">Esse Pix expirou.</p>
          <button className="botao" type="button" onClick={p.aoGerarOutro}>
            Gerar outro Pix
          </button>
        </>
      ) : (
        <>
          <img
            className="qr"
            alt={`QR code do Pix para pagar ${p.oQue}`}
            width={240}
            height={240}
            src={`data:image/png;base64,${p.pix.imagem}`}
          />
          <div className="campo">
            <label htmlFor="copia">Pix copia e cola</label>
            <textarea id="copia" readOnly rows={4} value={p.pix.payload} />
          </div>
          <button
            className="botao"
            type="button"
            onClick={() => {
              void navigator.clipboard?.writeText(p.pix.payload).then(() => setCopiado(true));
            }}
          >
            Copiar código
          </button>
          <p role="status">
            {copiado ? 'Código copiado. ' : ''}Estamos esperando o pagamento; a página atualiza
            sozinha.
          </p>
        </>
      )}
    </>
  );
}

/** D89: cartão em até 3x sem juros. O cartão é digitado na página do Asaas, que abre em outra aba. */
function Cartao({ valorCentavos }: { valorCentavos: number }) {
  const [parcelas, setParcelas] = useState(PARCELAS_APOSTILA_MAX);
  const cartao = useMutation({
    mutationFn: () => chamar('apostilaCartao', { corpo: { parcelas } }),
  });
  const pagar = () => {
    // A aba abre já no toque: aberta depois da resposta, o navegador do celular a bloqueia.
    const aba = window.open('', '_blank');
    cartao.mutate(undefined, {
      onSuccess: (r) => {
        if (aba) {
          aba.opener = null;
          aba.location.href = r.url;
        } else window.location.assign(r.url);
      },
      onError: () => aba?.close(),
    });
  };
  return (
    <section className="pagar-cartao" aria-labelledby="pagar-cartao">
      <h2 id="pagar-cartao">Prefere o cartão?</h2>
      <p>Em até {PARCELAS_APOSTILA_MAX}x sem juros. Você digita o cartão na página segura do Asaas.</p>
      <div className="campo">
        <label htmlFor="parcelas">Parcelas</label>
        <select id="parcelas" value={parcelas} onChange={(e) => setParcelas(Number(e.target.value))}>
          {Array.from({ length: PARCELAS_APOSTILA_MAX }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n === 1
                ? `${formatarPreco(valorCentavos)} à vista`
                : `${n}x de ${formatarPreco(Math.ceil(valorCentavos / n))} sem juros`}
            </option>
          ))}
        </select>
      </div>
      <button className="botao secundario bloco" type="button" disabled={cartao.isPending} onClick={pagar}>
        {cartao.isPending ? 'Abrindo…' : 'Pagar no cartão'}
      </button>
      {cartao.isError && (
        <p role="alert" className="erro">
          {mensagemDeErro(cartao.error)}
        </p>
      )}
      {cartao.data && (
        <p role="status">
          Pagou na outra aba? Esta página atualiza sozinha.{' '}
          <a href={cartao.data.url} target="_blank" rel="noreferrer">
            Abrir a página do cartão de novo
          </a>
        </p>
      )}
    </section>
  );
}

/** /pagamento: o que a pessoa leva, os dados que faltam (conta provisória) e o Pix ou o cartão. */
export function Pagamento() {
  const me = useMe();
  return (
    <section className="painel">
      <h1>Pagamento</h1>
      {me.data && !me.data.comprado && (
        <p>
          Apostila completa do seu cargo: aulas curtas, questões comentadas e o seu progresso salvo.{' '}
          <strong>{formatarPreco(me.data.precoCentavos)}</strong>, uma vez só, com 7 dias para
          desistir.
        </p>
      )}
      <ComDadosDePagamento>
        <PixOuCartao />
      </ComDadosDePagamento>
    </section>
  );
}

function PixOuCartao() {
  const ir = useNavigate();
  const pix = useMutation({ mutationFn: () => chamar('apostilaPix') });
  const gerar = pix.mutate;
  useEffect(() => gerar(), [gerar]);

  // Confere o pagamento a cada 4 s enquanto o Pix está pendente.
  const status = useQuery({
    queryKey: ['status'],
    queryFn: () => chamar('apostilaStatus'),
    refetchInterval: (q) => (q.state.data?.comprado ? false : 4000),
  });
  const comprado = status.data?.comprado;
  useEffect(() => {
    if (comprado) ir('/materias', { replace: true });
  }, [comprado, ir]);

  return (
    <>
      <h2>Pague no Pix</h2>
      {pix.isError && (
        <p role="alert" className="erro">
          {mensagemDeErro(pix.error)}
        </p>
      )}
      {pix.isPending && <p role="status">Gerando o Pix…</p>}
      {pix.data && (
        <QrPix
          pix={pix.data}
          expirado={status.data?.expirado}
          oQue="a apostila"
          aoGerarOutro={() => gerar()}
        />
      )}
      {status.data && <Cartao valorCentavos={status.data.valorCentavos} />}
    </>
  );
}
