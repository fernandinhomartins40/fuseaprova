import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { chamar, mensagemDeErro } from '../../api/cliente';
import { CabecalhoVoltar, Capi, Carregando, Cartao, Chip, ErroTela, Pagina } from '../../ui';
import { CabecalhoConcurso, dataBR, textoCargos, textoPreco } from './comum';
import s from './Concursos.module.css';

/** D77: `/concursos`, os concursos abertos (só no site; o app nativo não vende, D20). */
export default function Vitrine() {
  const q = useQuery({
    queryKey: ['publico', 'concursos'],
    queryFn: ({ signal }) => chamar('publicoConcursos', { signal }),
  });
  return (
    <Pagina>
      <CabecalhoVoltar para="/" titulo="Concursos abertos" />
      <div className={s.pilha}>
        <Capi
          pose="explicando"
          tamanho={96}
          fala="Escolha o concurso e veja o edital explicado: cargos, datas e o que cai na prova."
        />
        {q.isPending ? (
          <Carregando />
        ) : q.isError ? (
          <ErroTela mensagem={mensagemDeErro(q.error)} onTentar={() => void q.refetch()} />
        ) : q.data.concursos.length === 0 ? (
          <p className={s.texto}>Nenhum concurso aberto agora. Volte em breve!</p>
        ) : (
          <ul className={s.lista}>
            {q.data.concursos.map((c) => (
              <li key={c.id}>
                <Link to={`/concursos/${c.slug}`} className={s.cartaoLink}>
                  <Cartao>
                    <CabecalhoConcurso c={c} como="h2" />
                    <p className={s.meta}>
                      Banca {c.banca}
                      {c.dataProva ? ` · prova em ${dataBR(c.dataProva)}` : ''}
                    </p>
                    <div className={s.chips}>
                      <Chip variante={c.venda === 'vendendo' ? 'acerto' : 'neutro'}>
                        {c.venda === 'vendendo' ? 'Preparatório aberto' : 'Em breve'}
                      </Chip>
                      <Chip>
                        {textoCargos(c)}
                      </Chip>
                      {c.inscricoesEncerradas ? <Chip>Inscrições encerradas</Chip> : null}
                      {c.maiorSalario ? <Chip variante="ouro">até {c.maiorSalario}</Chip> : null}
                      {c.venda === 'vendendo' ? (
                        <Chip variante="acerto">
                          {textoPreco(c).preco}
                          {textoPreco(c).cartao ? ' no Pix' : ''}
                          {textoPreco(c).ate ? ` até ${textoPreco(c).ate}` : ''}
                        </Chip>
                      ) : null}
                    </div>
                  </Cartao>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Pagina>
  );
}
