import { useEffect, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RODAPE_LEGAL } from '@fuse/shared';
import { useConfigPublica } from '../../api/consultas';
import { Botao3D, Capi, IconeTraco, Imagem } from '../../ui';
import s from './Campanha.module.css';

/**
 * D51: páginas públicas da campanha de dezembro (sem login, só na web):
 * /links (página da bio), /grupo (leva ao grupo de estudos da vez) e /concurso-cultural (regulamento).
 */

/** Data do resultado do concurso cultural (São Paulo). */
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
        <Botao3D variante="laranja" onClick={() => navegar('/concurso-cultural')}>
          CONCURSO CULTURAL: 3 ACESSOS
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

/** /concurso-cultural: regulamento (concurso cultural, sem sorteio: vence a melhor resposta). */
export function ConcursoCultural() {
  const navegar = useNavigate();
  return (
    <Moldura titulo={<>Concurso cultural: <span className={s.destaque}>3 acessos ao preparatório</span></>} sub={`Resultado em ${RESULTADO_CONCURSO}, no Instagram ${PERFIL_INSTAGRAM}.`}>
      <section className={s.passos} aria-label="Como participar">
        {[
          ['Siga', `o perfil ${PERFIL_INSTAGRAM} no Instagram.`],
          ['Responda', 'nos comentários do post do concurso: "Por que você quer passar no concurso de Palmital?"'],
          ['Marque 3 amigos', 'diferentes no mesmo comentário (perfis reais, sem repetir).'],
          ['Reposte nos Stories', `o vídeo do concurso marcando ${PERFIL_INSTAGRAM}, com o seu perfil aberto até o resultado.`],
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
        <h2 id="reg">Regulamento</h2>
        <ol>
          <li>Promotor: Fuse Aprova (fuseaprova.com.br). Período de participação: da publicação do post até 09/12/2026, às 23h59 (horário de Brasília).</li>
          <li>É um concurso cultural, de caráter exclusivamente recreativo e cultural: não há sorteio nem compra obrigatória. Vencem as 3 respostas mais criativas e originais à pergunta "Por que você quer passar no concurso de Palmital?".</li>
          <li>Cada pessoa participa com 1 comentário. Comentários repetidos, copiados, ofensivos ou de perfis falsos são desconsiderados.</li>
          <li>Para valer, o comentário precisa marcar 3 perfis diferentes, e o participante precisa seguir o perfil e repostar o vídeo nos Stories marcando {PERFIL_INSTAGRAM}. A repostagem é conferida pela equipe nos finalistas.</li>
          <li>A comissão julgadora da equipe Fuse Aprova escolhe as respostas por criatividade, originalidade e clareza. A decisão é final.</li>
          <li>Prêmio: 1 acesso completo ao preparatório do concurso da Prefeitura de Palmital para cada um dos 3 vencedores, pessoal e intransferível, sem troca por dinheiro. Quem já tiver comprado e vencer recebe o valor pago de volta.</li>
          <li>Resultado em {RESULTADO_CONCURSO} no Instagram {PERFIL_INSTAGRAM}. Os vencedores são avisados por mensagem direta e têm 3 dias para responder; sem resposta, a vaga passa para a próxima resposta escolhida.</li>
          <li>Os dados dos vencedores (nome, e-mail, CPF e celular) servem só para liberar o acesso, conforme a Política de privacidade.</li>
          <li>Esta ação não é patrocinada, endossada, administrada nem associada ao Instagram ou à Meta. O Fuse Aprova não tem vínculo com a FAU-Unicentro nem com a Prefeitura de Palmital.</li>
        </ol>
      </section>
      <div className={s.botoes}>
        <Botao3D onClick={() => navegar('/cadastro')}>ESTUDE GRÁTIS ENQUANTO ISSO</Botao3D>
      </div>
    </Moldura>
  );
}
