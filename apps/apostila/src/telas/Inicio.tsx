import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { PRECO_APOSTILA_ONLINE_CENTAVOS } from '@fuse/shared/api';
import { chamar } from '../api/cliente';
import { formatarPreco, useMe } from '../app/sessao';
import '../styles/landing.css';

const TEM = [
  'Todas as matérias do edital do seu cargo',
  'Uma aula curta antes de cada questão',
  'Gabarito e explicação assim que você responde',
  'Acertos e erros guardados para revisar',
  'Celular, tablet e computador, com o mesmo login',
];

const DUVIDAS = [
  {
    p: 'Para qual concurso é?',
    r: 'Para o concurso da Prefeitura de Palmital (PR), com prova prevista para fevereiro de 2027. Você escolhe o seu cargo e vê só as matérias que o edital pede para ele.',
  },
  {
    p: 'Como eu pago?',
    r: 'No Pix à vista ou no cartão em até 3x sem juros. O acesso é liberado sozinho assim que o pagamento é confirmado; no Pix, em geral em poucos segundos.',
  },
  { p: 'Tem mensalidade?', r: 'Não. Você paga uma vez e estuda até a prova.' },
  {
    p: 'Preciso baixar aplicativo ou PDF?',
    r: 'Não. Tudo abre no navegador do celular ou do computador, com o seu e-mail e a sua senha.',
  },
  {
    p: 'Como é o estudo?',
    r: 'Cada matéria ensina o tema em poucos minutos e logo depois traz uma questão. Errou? A explicação aparece na hora.',
  },
  {
    p: 'E se eu não gostar?',
    r: 'Você tem 7 dias depois da compra para desistir (Código de Defesa do Consumidor). É só pedir pelo contato no rodapé e devolvemos o valor pelo mesmo meio de pagamento.',
  },
];

/** O celular do topo mostra sozinho o ciclo do estudo: aula, questão e acerto. */
function CelularDemo() {
  return (
    <div className="demo" aria-hidden="true">
      <div className="demo-tela">
        <div className="demo-quadro demo-aula">
          <span className="demo-tag azul">Aula rápida</span>
          <b>Concordância verbal</b>
          <p>Verbo com sujeito no plural vai para o plural, mesmo quando o sujeito vem depois dele.</p>
          <span className="demo-macete">Macete: troque a ordem. “Dois alunos faltaram.”</span>
        </div>
        <div className="demo-quadro demo-questao">
          <span className="demo-tag laranja">Questão</span>
          <b>Qual frase está correta?</b>
          <span className="demo-alt">A) Faltou dois alunos.</span>
          <span className="demo-alt certa">B) Faltaram dois alunos.</span>
          <span className="demo-alt">C) Falta dois alunos.</span>
          <span className="demo-ok">Acertou! O sujeito “dois alunos” pede o plural.</span>
        </div>
      </div>
    </div>
  );
}

export function Inicio() {
  const me = useMe();
  const cargos = useQuery({
    queryKey: ['cargos'],
    queryFn: () => chamar('apostilaCargos', { semRedirecionar: true }),
  });
  const preco = formatarPreco(me.data?.precoCentavos ?? PRECO_APOSTILA_ONLINE_CENTAVOS);
  const destino = me.data ? '/materias' : '/cadastro';
  const chamada = me.data ? 'Ir para as minhas matérias' : 'Começar a estudar';
  const lista = cargos.data?.cargos ?? [];

  return (
    <div className="lp">
      <section className="h" aria-labelledby="lp-titulo">
        <div className="h-grade">
          <div className="h-texto">
            <p className="h-concurso">Prefeitura de Palmital (PR) · prova em fevereiro de 2027</p>
            <h1 id="lp-titulo">Estude só o que cai na sua prova.</h1>
            <p className="h-sub">
              A apostila online que ensina cada tema em poucos minutos e logo pergunta, com a
              resposta explicada na hora. Do jeito que a banca cobra, separado pelo seu cargo.
            </p>
            <div className="h-acoes">
              <Link className="cta" to={destino}>
                {chamada}
              </Link>
              <p className="h-preco">
                <strong>{preco}</strong> no Pix ou em até 3x sem juros
              </p>
            </div>
          </div>
          <div className="h-cena">
            <img
              className="h-raposa"
              src="/lp/hero-raposa.webp"
              alt="A raposa da Apostila Certa sentada numa pilha de livros, com um check na mão"
              width={760}
              height={1140}
              fetchPriority="high"
            />
            <CelularDemo />
          </div>
        </div>
      </section>

      <section className="faixa-fatos" aria-label="Como funciona a compra">
        <ul>
          <li>
            <b>Acesso na hora</b> liberado sozinho quando o pagamento cai
          </li>
          <li>
            <b>Sem mensalidade</b> você paga uma vez
          </li>
          <li>
            <b>Sem PDF</b> abre no navegador
          </li>
          <li>
            <b>7 dias</b> para desistir com o dinheiro de volta
          </li>
        </ul>
      </section>

      <section id="por-dentro" className="lp-bloco ciclo" aria-labelledby="lp-ciclo">
        <div className="lp-largura">
          <h2 id="lp-ciclo" className="lp-h2">
            Cada matéria é uma conversa curta: aprende, responde, revisa.
          </h2>
          <ol className="ciclo-passos">
            <li className="passo passo-aula">
              <div className="passo-texto">
                <span className="passo-n">1</span>
                <h3>Primeiro, a aula</h3>
                <p>
                  Uma explicação direta do tema, com exemplos, macetes e as pegadinhas que mais
                  derrubam candidatos. Dá para ler no ônibus.
                </p>
              </div>
              <img src="/tela-resumo.webp" alt="Aula de um tema na Apostila Certa" width={600} height={454} loading="lazy" />
            </li>
            <li className="passo passo-questao">
              <div className="passo-texto">
                <span className="passo-n">2</span>
                <h3>Logo depois, a questão</h3>
                <p>
                  Questões de provas anteriores, com a fonte, e questões inéditas no mesmo estilo.
                  Você toca na alternativa e vê na hora se acertou e por quê.
                </p>
              </div>
              <img src="/tela-questao.webp" alt="Questão respondida com o gabarito e a explicação" width={600} height={536} loading="lazy" />
            </li>
            <li className="passo passo-revisa">
              <div className="passo-texto">
                <span className="passo-n">3</span>
                <h3>Depois, você revisa o que errou</h3>
                <p>
                  A apostila guarda cada acerto e cada erro. Quando voltar à matéria, ela abre na
                  questão que faltou e mostra como foi da última vez.
                </p>
              </div>
              <img className="passo-raposa" src="/mascote-oi.webp" alt="" width={420} height={551} loading="lazy" />
            </li>
          </ol>
        </div>
      </section>

      <section className="lp-bloco cargos" aria-labelledby="lp-cargos">
        <div className="lp-largura cargos-grade">
          <div>
            <img className="cargos-alvo" src="/lp/objeto-alvo.webp" alt="" width={240} height={240} loading="lazy" />
            <h2 id="lp-cargos" className="lp-h2">
              Feita para o seu cargo, não para todo mundo.
            </h2>
            <p className="lp-p">
              {lista.length > 0 ? `São ${lista.length} cargos no edital. ` : ''}Você escolhe o seu
              e a apostila mostra só as matérias que o edital pede para ele. Nada de estudar conteúdo
              que não vai cair.
            </p>
            <Link className="cta secundario" to={destino}>
              {me.data ? 'Ver minhas matérias' : 'Escolher meu cargo'}
            </Link>
          </div>
          {lista.length > 0 && (
            <ul className="cargos-lista" aria-label="Cargos do edital">
              {lista.slice(0, 24).map((c) => (
                <li key={c.id}>{c.nome}</li>
              ))}
              {lista.length > 24 && <li className="cargos-mais">+ {lista.length - 24} cargos</li>}
            </ul>
          )}
        </div>
      </section>

      <section id="preco" className="lp-bloco oferta" aria-labelledby="lp-valor">
        <div className="lp-largura oferta-grade">
          <div className="oferta-cartao">
            <h2 id="lp-valor">Apostila completa do seu cargo</h2>
            <p className="oferta-valor">
              <strong>{preco}</strong>
              <span>à vista no Pix ou em até 3x sem juros no cartão</span>
            </p>
            <ul className="oferta-lista">
              {TEM.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <Link className="cta bloco" to={destino}>
              {me.data ? chamada : 'Garantir minha apostila'}
            </Link>
          </div>
          <div className="garantia">
            <img src="/lp/objeto-escudo.webp" alt="" width={320} height={320} loading="lazy" />
            <h3>7 dias para desistir</h3>
            <p>
              Entrou e não era o que esperava? Peça o reembolso em até 7 dias depois da compra e o
              valor volta inteiro.
            </p>
          </div>
        </div>
      </section>

      <section id="duvidas" className="lp-bloco duvidas" aria-labelledby="lp-duvidas">
        <div className="lp-largura duvidas-grade">
          <h2 id="lp-duvidas" className="lp-h2">
            Perguntas de quem está decidindo
          </h2>
          <div>
            {DUVIDAS.map((d) => (
              <details key={d.p} className="duvida">
                <summary>{d.p}</summary>
                <p>{d.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="final" aria-labelledby="lp-final">
        <div className="lp-largura final-grade">
          <img className="final-celular" src="/lp/objeto-celular.webp" alt="" width={240} height={240} loading="lazy" />
          <h2 id="lp-final">A prova não espera. Comece pela primeira matéria hoje.</h2>
          <Link className="cta escuro" to={destino}>
            {chamada}
          </Link>
        </div>
      </section>
    </div>
  );
}
