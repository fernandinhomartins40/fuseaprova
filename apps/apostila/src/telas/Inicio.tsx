import { Link } from 'react-router-dom';
import { PRECO_APOSTILA_ONLINE_CENTAVOS } from '@fuse/shared/api';
import { formatarPreco, useMe } from '../app/sessao';
import { MARCA } from '../marca/marca';

const PASSOS = [
  {
    titulo: 'Crie sua conta e escolha o cargo',
    texto: 'Leva um minuto. As matérias aparecem já filtradas pelo edital do seu cargo.',
  },
  {
    titulo: 'Leia o resumo da matéria',
    texto: 'Direto ao ponto: o que mais cai, com exemplos e as pegadinhas da banca.',
  },
  {
    titulo: 'Pratique logo abaixo',
    texto: 'Toque na alternativa e veja na hora se acertou, o gabarito e a explicação.',
  },
];

const TEM = [
  'Todas as matérias do edital do seu cargo, uma página para cada',
  'Resumo curto de cada tema, para ler no ônibus ou no intervalo',
  'Questões de provas anteriores da banca, com a fonte, e questões inéditas',
  'Gabarito e explicação na hora, em cada questão',
  'Marcação de acertei ou errei, para você saber o que revisar',
  'Funciona no celular e no computador, direto no navegador',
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
  {
    p: 'Tem mensalidade?',
    r: 'Não. Você paga uma vez só.',
  },
  {
    p: 'Preciso baixar algum aplicativo?',
    r: 'Não. Abre no navegador do celular ou do computador, com o seu e-mail e senha.',
  },
  {
    p: 'Posso ver antes de comprar?',
    r: 'Sim. Uma matéria inteira fica aberta de amostra, sem cadastro.',
  },
];

export function Inicio() {
  const me = useMe();
  const preco = formatarPreco(me.data?.precoCentavos ?? PRECO_APOSTILA_ONLINE_CENTAVOS);
  const chamada = me.data ? (
    <Link className="botao grande" to="/materias">
      Ir para as matérias
    </Link>
  ) : (
    <Link className="botao grande" to="/cadastro">
      Quero a {MARCA.nome}
    </Link>
  );
  return (
    <div className="lp">
      <section className="lp-hero" aria-labelledby="lp-titulo">
        <img
          className="lp-hero-img"
          src="/hero.webp"
          alt="Estudante conferindo no celular as questões da apostila"
          width={960}
          height={720}
        />
        <div className="lp-hero-texto">
          <p className="selo">Concurso Prefeitura de Palmital (PR)</p>
          <h1 id="lp-titulo">Estude só o que cai na sua prova.</h1>
          <p className="destaque">
            A {MARCA.nome} junta o resumo de cada matéria do seu edital com questões comentadas logo
            abaixo. Sem enrolação, sem mensalidade.
          </p>
          <p className="acoes">
            {chamada}
            <Link className="botao secundario grande" to="/amostra">
              Ver a amostra grátis
            </Link>
          </p>
          <p className="nota">
            Pagamento único de <strong>{preco}</strong> no Pix.
          </p>
        </div>
      </section>

      <section aria-labelledby="lp-como">
        <h2 id="lp-como">Como funciona</h2>
        <img
          className="lp-passos-img"
          src="/passos.webp"
          alt=""
          width={1200}
          height={400}
          loading="lazy"
        />
        <ol className="passos">
          {PASSOS.map((p, i) => (
            <li key={p.titulo} className="cartao">
              <span className="passo-num" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="lp-tem">
        <h2 id="lp-tem">O que vem na apostila</h2>
        <ul className="checks">
          {TEM.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <section className="lp-preco cartao" aria-labelledby="lp-valor">
        <h2 id="lp-valor">Quanto custa</h2>
        <p className="preco">{preco}</p>
        <p>Pagamento único no Pix. Acesso liberado na hora.</p>
        <p className="acoes centro">{chamada}</p>
      </section>

      <section aria-labelledby="lp-duvidas">
        <h2 id="lp-duvidas">Dúvidas</h2>
        {DUVIDAS.map((d) => (
          <details key={d.p} className="duvida">
            <summary>{d.p}</summary>
            <p>{d.r}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
