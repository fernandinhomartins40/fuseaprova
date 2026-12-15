import { Link } from 'react-router-dom';
import { PRECO_APOSTILA_ONLINE_CENTAVOS } from '@fuse/shared/api';
import { formatarPreco, useMe } from '../app/sessao';
import { MARCA } from '../marca/marca';

const PASSOS = [
  {
    titulo: 'Escolha seu cargo',
    texto: 'As matérias aparecem já filtradas pelo edital do seu cargo.',
  },
  {
    titulo: 'Leia o resumo da matéria',
    texto: 'Direto ao ponto: o que mais cai, com exemplos e as pegadinhas.',
  },
  {
    titulo: 'Pratique com questões',
    texto: 'Responda na tela e veja na hora o gabarito e a explicação.',
  },
];

const RECURSOS = [
  {
    cor: 'azul',
    titulo: 'Matérias filtradas pelo cargo',
    texto: 'Você vê só o que o edital pede para a sua vaga.',
  },
  {
    cor: 'laranja',
    titulo: 'Sem baixar nada',
    texto: 'Sem PDF e sem aplicativo: abre direto no navegador.',
  },
  {
    cor: 'amarelo',
    titulo: 'Questões de provas anteriores',
    texto: 'Com a fonte de cada uma, mais questões inéditas.',
  },
  {
    cor: 'marinho',
    titulo: 'Celular, tablet e computador',
    texto: 'Entre com e-mail e senha em qualquer aparelho.',
  },
];

const TEM = [
  'Todas as matérias do edital do seu cargo',
  'Resumo curto de cada tema, direto ao ponto',
  'Questões com gabarito e explicação na hora',
  'Marcação de acertei ou errei em cada questão',
  '7 dias para desistir e receber o dinheiro de volta',
];

const DUVIDAS = [
  {
    p: 'Para qual concurso é?',
    r: 'Para o concurso da Prefeitura de Palmital (PR), com prova prevista para fevereiro de 2027. Você escolhe o seu cargo e vê só as matérias que o edital pede para ele.',
  },
  {
    p: 'Como eu pago?',
    r: 'No Pix, com pagamento único. O acesso é liberado sozinho assim que o banco confirma, em geral em poucos segundos.',
  },
  { p: 'Tem mensalidade?', r: 'Não. Você paga uma vez só.' },
  {
    p: 'Preciso baixar algum aplicativo ou PDF?',
    r: 'Não. Tudo abre no navegador do celular ou do computador, com o seu e-mail e senha. Você lê e responde na própria tela.',
  },
  {
    p: 'Posso ver antes de comprar?',
    r: 'Sim. Uma matéria inteira fica aberta de amostra, sem cadastro.',
  },
  {
    p: 'Como funciona a garantia de 7 dias?',
    r: 'Pelo Código de Defesa do Consumidor, você pode desistir em até 7 dias depois da compra. É só pedir e devolvemos o valor no Pix.',
  },
];

function Seta() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Inicio() {
  const me = useMe();
  const preco = formatarPreco(me.data?.precoCentavos ?? PRECO_APOSTILA_ONLINE_CENTAVOS);
  const destino = me.data ? '/materias' : '/cadastro';
  const textoChamada = me.data ? 'Ir para as minhas matérias' : 'Começar a estudar agora';

  return (
    <div className="lp">
      <section className="lp-hero" aria-labelledby="lp-titulo">
        <div className="lp-faixa lp-hero-grade">
          <div>
            <p className="selo">Concurso Prefeitura de Palmital (PR)</p>
            <h1 id="lp-titulo">Estude só o que cai na sua prova.</h1>
            <p className="destaque">
              Plataforma 100% online e sem PDF. Leia o resumo de cada matéria, responda as questões
              na hora e veja seus acertos, direto no navegador.
            </p>
            <p className="acoes">
              <Link className="botao grande" to={destino}>
                {textoChamada} <Seta />
              </Link>
              <Link className="botao secundario grande" to="/amostra">
                Ver amostra grátis
              </Link>
            </p>
            <ul className="lp-selos">
              <li>Acesso imediato</li>
              <li>Sem mensalidade</li>
              <li>Celular, tablet e PC</li>
            </ul>
          </div>
          <div className="lp-aparelhos">
            <img
              className="lp-notebook"
              src="/tela-notebook.webp"
              alt="A Apostila Certa aberta no computador: resumo da matéria e questões"
              width={1200}
              height={764}
            />
            <img
              className="lp-celular"
              src="/tela-celular.webp"
              alt="A Apostila Certa no celular, com uma questão respondida"
              width={420}
              height={859}
            />
            <img
              className="lp-mascote"
              src="/mascote-tablet.webp"
              alt=""
              width={480}
              height={700}
            />
          </div>
        </div>
      </section>

      <section id="por-dentro" className="lp-secao" aria-labelledby="lp-dentro">
        <div className="lp-faixa">
          <h2 id="lp-dentro" className="lp-titulo">
            Conheça a apostila por dentro
          </h2>
          <p className="lp-sub">Estudo ativo de verdade: 100% online, prático e sem enrolação.</p>
          <div className="lp-cards">
            <article className="lp-card">
              <div>
                <h3>Resumo de cada matéria</h3>
                <p>Foco no que a banca realmente cobra, com macetes e pontos de atenção.</p>
              </div>
              <img
                src="/tela-resumo.webp"
                alt="Resumo de uma matéria na Apostila Certa"
                width={600}
                height={224}
                loading="lazy"
              />
            </article>
            <article className="lp-card">
              <div>
                <h3>Questões com gabarito na hora</h3>
                <p>Toque na alternativa e veja na hora se acertou, com a explicação.</p>
              </div>
              <img
                src="/tela-questao.webp"
                alt="Questão respondida com o gabarito e a explicação"
                width={600}
                height={529}
                loading="lazy"
              />
            </article>
            <article className="lp-card lp-card-largo">
              <div>
                <h3>Saiba o que revisar</h3>
                <p>
                  A apostila guarda o que você acertou e o que errou. Quando voltar à matéria, cada
                  questão mostra como foi da última vez.
                </p>
              </div>
              <img
                className="lp-mascote-oi"
                src="/mascote-oi.webp"
                alt=""
                width={420}
                height={551}
                loading="lazy"
              />
            </article>
          </div>
          <ul className="lp-recursos">
            {RECURSOS.map((r) => (
              <li key={r.titulo} className={`lp-recurso ${r.cor}`}>
                <h3>{r.titulo}</h3>
                <p>{r.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="como-funciona" className="lp-secao lp-cinza" aria-labelledby="lp-como">
        <div className="lp-faixa">
          <h2 id="lp-como" className="lp-titulo">
            Simples, rápido e fácil em 3 passos
          </h2>
          <ol className="lp-passos">
            {PASSOS.map((p, i) => (
              <li key={p.titulo}>
                <span className="lp-passo-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="preco" className="lp-secao" aria-labelledby="lp-valor">
        <div className="lp-faixa">
          <h2 id="lp-valor" className="lp-titulo">
            Quanto custa
          </h2>
          <div className="lp-preco">
            <p className="lp-preco-selo">Pagamento único · Acesso imediato</p>
            <h3>Apostila completa · Prefeitura de Palmital (PR)</h3>
            <p className="lp-preco-valor">
              <strong>{preco}</strong> <span>no Pix · liberação na hora</span>
            </p>
            <ul className="lp-checks">
              {TEM.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <Link className="botao grande bloco" to={destino}>
              {me.data ? textoChamada : 'Garantir minha apostila agora'} <Seta />
            </Link>
            <p className="lp-preco-rodape">Pix · Garantia de 7 dias · Acesso imediato</p>
          </div>
        </div>
      </section>

      <section id="duvidas" className="lp-secao lp-cinza" aria-labelledby="lp-duvidas">
        <div className="lp-faixa lp-estreita">
          <h2 id="lp-duvidas" className="lp-titulo">
            Dúvidas frequentes
          </h2>
          <p className="lp-sub">Tem alguma dúvida? Nós respondemos.</p>
          {DUVIDAS.map((d) => (
            <details key={d.p} className="duvida">
              <summary>{d.p}</summary>
              <p>{d.r}</p>
            </details>
          ))}
          <p className="lp-sub">
            Ainda em dúvida? <Link to="/amostra">Veja a amostra grátis</Link> da {MARCA.nome}.
          </p>
        </div>
      </section>
    </div>
  );
}
