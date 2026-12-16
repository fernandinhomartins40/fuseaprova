import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import type { ApostilasPixResposta } from '@fuse/shared/api';
import { chamar, mensagemDeErro } from '../api/cliente';
import { formatarPreco } from '../app/sessao';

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

export function Pagamento() {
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
    <section className="painel">
      <h1>Pagamento por Pix</h1>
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
    </section>
  );
}
