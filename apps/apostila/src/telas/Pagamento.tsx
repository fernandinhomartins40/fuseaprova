import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { chamar, mensagemDeErro } from '../api/cliente';
import { formatarPreco } from '../app/sessao';

export function Pagamento() {
  const ir = useNavigate();
  const [copiado, setCopiado] = useState(false);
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

  const expirado = status.data?.expirado;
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
        <>
          <p>
            Valor: <strong>{formatarPreco(pix.data.valorCentavos)}</strong>. Pagamento único.
          </p>
          {expirado ? (
            <>
              <p role="alert">Esse Pix expirou.</p>
              <button className="botao" type="button" onClick={() => gerar()}>
                Gerar outro Pix
              </button>
            </>
          ) : (
            <>
              <img
                className="qr"
                alt="QR code do Pix para pagar a apostila"
                width={240}
                height={240}
                src={`data:image/png;base64,${pix.data.imagem}`}
              />
              <div className="campo">
                <label htmlFor="copia">Pix copia e cola</label>
                <textarea id="copia" readOnly rows={4} value={pix.data.payload} />
              </div>
              <button
                className="botao"
                type="button"
                onClick={() => {
                  void navigator.clipboard
                    ?.writeText(pix.data.payload)
                    .then(() => setCopiado(true));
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
      )}
    </section>
  );
}
