import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AVISO_EDITAL } from '@fuse/shared';
import { CabecalhoVoltar, Capi, Pagina } from '../ui';
import { EH_APP } from '../nativo/plataforma';
import { FormularioCadastro } from './FormularioCadastro';
import { rotaDoProximo, voltarSeguro } from './formulario';
import s from './Auth.module.css';

/** 02 Cadastro (`/cadastro`). D35: sem teste grátis, a conta nova vai direto para o Pix. */
export default function Cadastro() {
  const navegar = useNavigate();
  const [params] = useSearchParams();
  const voltar = voltarSeguro(params);
  // D85: link do anúncio /cadastro?concurso=<slug>: a conta nasce nesse concurso e vai direto pagar por ele.
  const slug = params.get('concurso') ?? '';
  const concurso = /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ? slug : undefined;

  return (
    <Pagina>
      <CabecalhoVoltar para="/" />
      <h1 className={s.titulo}>Vamos começar?</h1>
      <Capi
        pose="incentivando"
        tamanho={86}
        className={s.capi}
        fala="Crie sua conta e comece agora: as primeiras 20 questões são grátis."
        carregamento="eager"
      />
      <FormularioCadastro
        textoBotao="Criar conta e começar grátis"
        concurso={concurso}
        aoConcluir={(sessao) =>
          sessao.concursoDoAnuncio && sessao.proximo === 'pagamento' && !EH_APP
            ? navegar('/pagamento', { replace: true, state: { escolhido: true } })
            : navegar(voltar ?? rotaDoProximo(sessao.proximo), { replace: true })
        }
        rodape={
          <>
            <p className={s.aviso}>{AVISO_EDITAL}</p>
            <p className={s.rodape}>
              Já tem conta? <Link to={voltar ? `/entrar?voltar=${encodeURIComponent(voltar)}` : '/entrar'}>Entrar</Link>
            </p>
          </>
        }
      />
    </Pagina>
  );
}
