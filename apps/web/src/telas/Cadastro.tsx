import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AVISO_EDITAL } from '@fuse/shared';
import { CabecalhoVoltar, Capi, Pagina } from '../ui';
import { FormularioCadastro } from './FormularioCadastro';
import { rotaDoProximo, voltarSeguro } from './formulario';
import s from './Auth.module.css';

/** 02 Cadastro (`/cadastro`). D35: sem teste grátis, a conta nova vai direto para o Pix. */
export default function Cadastro() {
  const navegar = useNavigate();
  const [params] = useSearchParams();
  const voltar = voltarSeguro(params);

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
        aoConcluir={(sessao) => navegar(voltar ?? rotaDoProximo(sessao.proximo), { replace: true })}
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
