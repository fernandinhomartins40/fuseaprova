import { useEffect, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RODAPE_LEGAL } from '@fuse/shared';
import { useConfigPublica } from '../../api/consultas';
import { Botao3D, Capi, IconeTraco, Imagem } from '../../ui';
import s from './Campanha.module.css';

/**
 * D51: páginas públicas da campanha de dezembro (sem login, só na web):
 * /links (página da bio), /grupo (leva ao grupo de estudos da vez) e /sorteio (regras do sorteio).
 */

/** Data do sorteio (São Paulo). */
export const RESULTADO_CONCURSO = '10/12/2026';
export const PERFIL_INSTAGRAM = '@fuseaprova';
const TAGS = 'Concurso da Prefeitura de Palmital';

function Moldura({ children, titulo, sub }: { children: ReactNode; titulo: ReactNode; sub?: string }) {
  return (
    <main className={s.tela}>
      <header className={s.topo}>
        <Link to="/" aria-label="Fuse Aprova, página inicial">
          <Imagem nome="logo-completa" tamanho={170} alt="Fuse Aprova" carregamento="eager" />
        </Link>
        <p className={s.selo}>{TAGS}</p>
      </header>
      <h1 className={s.titulo}>{titulo}</h1>
      {sub ? <p className={s.sub}>{sub}</p> : null}
      {children}
      <p className={s.legal}>{RODAPE_LEGAL}</p>
    </main>
  );
}

/** /links: a página do link da bio, com os caminhos da campanha. */
export function Links() {
  const navegar = useNavigate();
  const config = useConfigPublica();
  const grupo = config.data?.grupoEstudos;
  return (
    <Moldura titulo={<>Prepare-se para o <span className={s.destaque}>concurso de Palmital</span></>} sub="Escolha por onde começar:">
      <div className={s.capi}>
        <Capi pose="boas-vindas" tamanho={190} carregamento="eager" />
      </div>
      <nav className={s.botoes} aria-label="Caminhos">
        <Botao3D onClick={() => navegar('/cadastro')} iconeDireita={<IconeTraco nome="seta" tamanho={20} />}>
          ESTUDE GRÁTIS: 20 QUESTÕES
        </Botao3D>
        {grupo ? (
          <Botao3D variante="acerto" onClick={() => navegar('/grupo')}>
            ENTRAR NO GRUPO DE ESTUDOS
          </Botao3D>
        ) : null}
        <Botao3D variante="laranja" onClick={() => navegar('/sorteio')}>
          SORTEIO: 3 ACESSOS
        </Botao3D>
        <Botao3D variante="claro" onClick={() => navegar('/entrar')}>
          JÁ TENHO CONTA
        </Botao3D>
      </nav>
      <ul className={s.lista} aria-label="O que tem no preparatório">
        {['Trilha do seu cargo', '+10 mil questões no estilo da banca, com explicação', 'Simulados e revisão dos erros'].map((t) => (
          <li key={t}>
            <span className={s.check} aria-hidden="true">
              <IconeTraco nome="check" tamanho={14} espessura={3.4} />
            </span>
            {t}
          </li>
        ))}
      </ul>
    </Moldura>
  );
}

/** /grupo: leva direto ao grupo da vez (o link muda no painel quando um grupo enche). */
export function Grupo() {
  const config = useConfigPublica();
  const grupo = config.data?.grupoEstudos ?? null;
  useEffect(() => {
    if (grupo) window.location.replace(grupo);
  }, [grupo]);
  return (
    <Moldura
      titulo={<>Grupo de estudos do <span className={s.destaque}>concurso de Palmital</span></>}
      sub={grupo ? 'Abrindo o WhatsApp… Se não abrir sozinho, toque no botão.' : config.isPending ? 'Carregando…' : 'O grupo está cheio agora. Volte daqui a pouco: um novo grupo abre em breve.'}
    >
      <div className={s.capi}>
        <Capi pose="estudando" tamanho={190} carregamento="eager" />
      </div>
      {grupo ? (
        <a className={s.botaoLink} href={grupo}>
          ENTRAR NO GRUPO
        </a>
      ) : null}
      <ul className={s.lista} aria-label="O que tem no grupo">
        {['Uma questão no estilo da banca por dia, com a resposta comentada', 'Avisos de prazo do concurso', 'Amostra grátis do preparatório'].map((t) => (
          <li key={t}>
            <span className={s.check} aria-hidden="true">
              <IconeTraco nome="check" tamanho={14} espessura={3.4} />
            </span>
            {t}
          </li>
        ))}
      </ul>
      <p className={s.nota}>Grupo só de avisos: só a equipe envia mensagens, e o seu número não aparece para os outros participantes.</p>
    </Moldura>
  );
}

/** /sorteio: regras do sorteio dos 3 acessos (resultado ao vivo no Instagram). */
export function Sorteio() {
  const navegar = useNavigate();
  return (
    <Moldura titulo={<>Sorteio: <span className={s.destaque}>3 acessos ao preparatório</span></>} sub={`Sorteio em ${RESULTADO_CONCURSO}, ao vivo no Instagram ${PERFIL_INSTAGRAM}.`}>
      <section className={s.passos} aria-label="Como participar">
        {[
          ['Siga', `o perfil ${PERFIL_INSTAGRAM} no Instagram.`],
          ['Marque 3 amigos', 'diferentes num comentário do post do sorteio. Cada comentário com 3 amigos novos vale mais uma chance.'],
          ['Reposte nos Stories', `o vídeo do sorteio marcando ${PERFIL_INSTAGRAM}, com o seu perfil aberto até o sorteio.`],
        ].map(([t, d], i) => (
          <div key={t} className={s.passo}>
            <span className={s.numero}>{i + 1}</span>
            <p>
              <strong>{t}</strong> {d}
            </p>
          </div>
        ))}
      </section>
      <section className={s.regulamento} aria-labelledby="reg">
        <h2 id="reg">Regras</h2>
        <ol>
          <li>Promotor: Fuse Aprova (fuseaprova.com.br). Participação: da publicação do post até 09/12/2026, às 23h59 (horário de Brasília). Participação gratuita, sem compra.</li>
          <li>Cada comentário que marca 3 perfis reais e diferentes vale 1 chance. Não vale repetir um perfil que você já marcou, marcar a si mesmo, nem perfis falsos.</li>
          <li>Para concorrer, é preciso seguir o perfil e repostar o vídeo nos Stories marcando {PERFIL_INSTAGRAM}. A repostagem é conferida pela equipe.</li>
          <li>Sorteio em {RESULTADO_CONCURSO}, ao vivo, por sistema com aleatório criptográfico. A mesma pessoa não ganha duas vezes.</li>
          <li>Prêmio: 1 acesso completo ao preparatório do concurso da Prefeitura de Palmital para cada um dos 3 sorteados, pessoal e intransferível, sem troca por dinheiro. Quem já tiver comprado e for sorteado recebe o valor pago de volta.</li>
          <li>Os sorteados são avisados por mensagem direta e têm 3 dias para responder; sem resposta, é feito um novo sorteio para aquela vaga.</li>
          <li>Os dados dos sorteados (nome, e-mail, CPF e celular) servem só para liberar o acesso, conforme a Política de privacidade.</li>
          <li>Esta ação não é patrocinada, endossada, administrada nem associada ao Instagram ou à Meta. O Fuse Aprova não tem vínculo com a FAU-Unicentro nem com a Prefeitura de Palmital.</li>
        </ol>
      </section>
      <div className={s.botoes}>
        <Botao3D onClick={() => navegar('/cadastro')}>ESTUDE GRÁTIS ENQUANTO ISSO</Botao3D>
      </div>
    </Moldura>
  );
}
