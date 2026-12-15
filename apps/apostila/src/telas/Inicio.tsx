import { Link } from 'react-router-dom';
import { PRECO_APOSTILA_ONLINE_CENTAVOS } from '@fuse/shared/api';
import { formatarPreco, useMe } from '../app/sessao';
import { MARCA } from '../marca/marca';

export function Inicio() {
  const me = useMe();
  const preco = formatarPreco(me.data?.precoCentavos ?? PRECO_APOSTILA_ONLINE_CENTAVOS);
  return (
    <section>
      <h1>{MARCA.nome}</h1>
      <p className="destaque">{MARCA.slogan}</p>
      <p>
        Cada matéria do seu cargo tem um resumo curto e, logo abaixo, questões para você praticar. Toque
        na alternativa e veja na hora se acertou, o gabarito e a explicação.
      </p>
      <p>
        Pagamento único de <strong>{preco}</strong> no Pix, sem mensalidade.
      </p>
      <p className="acoes">
        {me.data ? (
          <Link className="botao" to="/materias">
            Ir para as matérias
          </Link>
        ) : (
          <Link className="botao" to="/cadastro">
            Criar minha conta
          </Link>
        )}
        <Link className="botao secundario" to="/amostra">
          Ver uma matéria de amostra
        </Link>
      </p>
    </section>
  );
}
