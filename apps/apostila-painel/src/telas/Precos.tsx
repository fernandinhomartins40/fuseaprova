import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { ProdutoPainel } from '@fuse/shared/api';
import { api, reais } from '../api';
import { Dialogo } from './Acoes';
import { Estado, Pagina } from './comum';

/** "29,90" → 2990. Vazio ou inválido → null. */
const centavos = (t: string) => {
  const v = Number(t.replace(/\./g, '').replace(',', '.'));
  return Number.isFinite(v) && v > 0 ? Math.round(v * 100) : null;
};

export function Precos() {
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ['precos'], queryFn: () => api('apostilaPainelPrecos') });
  const [novos, setNovos] = useState<Partial<Record<ProdutoPainel, string>>>({});
  const [confirmar, setConfirmar] = useState(false);
  if (!q.data) return <Estado q={q} />;
  const mudancas = q.data.itens.flatMap((i) => {
    const c = novos[i.produto] === undefined ? null : centavos(novos[i.produto]!);
    return c !== null && c !== i.precoCentavos ? [{ produto: i.produto, precoCentavos: c }] : [];
  });
  return (
    <Pagina titulo="Preços" sub="O preço novo vale para os próximos Pix. Quem já gerou um Pix paga o valor dele.">
      <table className="tabela">
        <thead>
          <tr>
            <th scope="col">Produto</th>
            <th scope="col">Preço atual</th>
            <th scope="col">Preço padrão</th>
            <th scope="col">Novo preço (R$)</th>
          </tr>
        </thead>
        <tbody>
          {q.data.itens.map((i) => (
            <tr key={i.produto}>
              <td data-rotulo="Produto">
                {i.nome}
                {(i.produto === 'apostila_intensivo' || i.produto === 'apostila_combo') && <span className="nota"> (à venda a partir de janeiro)</span>}
              </td>
              <td data-rotulo="Preço atual">{reais(i.precoCentavos)}</td>
              <td data-rotulo="Preço padrão">{reais(i.padraoCentavos)}</td>
              <td data-rotulo="Novo preço (R$)">
                <input
                  className="campo-preco"
                  inputMode="decimal"
                  aria-label={`Novo preço de ${i.nome}`}
                  placeholder={(i.precoCentavos / 100).toFixed(2).replace('.', ',')}
                  value={novos[i.produto] ?? ''}
                  onChange={(e) => setNovos({ ...novos, [i.produto]: e.target.value })}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        <button type="button" className="botao" disabled={!mudancas.length} onClick={() => setConfirmar(true)}>
          Salvar preços
        </button>
      </p>
      {confirmar && (
        <Dialogo
          titulo="Salvar os preços novos"
          rotulo="Salvar"
          pedeSenha
          aoFechar={() => {
            setConfirmar(false);
            setNovos({});
            void qc.invalidateQueries();
          }}
          aoConfirmar={async (d) => {
            await api('apostilaPainelPrecosSalvar', { corpo: { precos: mudancas, reconfirmacao: { senha: d.senha } } });
            return 'Preços salvos.';
          }}
        >
          <ul>
            {mudancas.map((m) => (
              <li key={m.produto}>
                {q.data.itens.find((i) => i.produto === m.produto)!.nome}: {reais(m.precoCentavos)}
              </li>
            ))}
          </ul>
        </Dialogo>
      )}
    </Pagina>
  );
}
