import { EDITAL_PALMITAL, type CargoPalmital } from '@fuse/shared/palmital2026';
import { Cartao } from '../../ui';
import s from './DescubraCargo.module.css';

// Passo a passo da inscrição no concurso de Palmital (pedido do dono em 07/12: muita gente não sabe o endereço).
// Tudo vem do Edital de Abertura nº 01/2026; os nomes dos botões são os do site da FAU (conferidos em 07/12/2026).

type Passo = { titulo: string; texto: string; fonte: string };

export function passosInscricao(cargo?: CargoPalmital): Passo[] {
  return [
    {
      titulo: 'Entre no site da FAU',
      texto:
        'A inscrição é só pela internet, em www.concursosfau.com.br. Em "Concursos abertos", toque em "Prefeitura Municipal de Palmital" e depois em "Inscreva-se aqui".',
      fonte: 'Itens 5.2 e 5.3',
    },
    {
      titulo: 'Faça o seu cadastro',
      texto:
        'Na primeira vez, escolha "Cadastro completo" e preencha nome, CPF, RG, endereço, celular, e-mail e uma senha. Guarde a senha: ela abre a Área do Candidato. Confira os dados com calma, porque são de sua responsabilidade.',
      fonte: 'Item 5.7',
    },
    {
      titulo: cargo ? `Escolha o cargo ${cargo.nome}` : 'Escolha o seu cargo',
      texto: `${cargo ? `O código do cargo é ${cargo.codigo}. ` : ''}Depois de feita, a inscrição não muda de cargo. Dá para se inscrever em mais de um, mas, se as provas forem no mesmo horário, você escolhe uma no dia.`,
      fonte: 'Itens 5.5 e 5.6.1',
    },
    {
      titulo: `Gere o boleto${cargo ? ` de ${cargo.taxa}` : ''} e pague`,
      texto:
        'Pague em qualquer banco da rede bancária até 28/12/2026. O edital não aceita Pix, transferência nem depósito: só o boleto. Taxa: R$ 100 (fundamental), R$ 150 (médio ou técnico) e R$ 200 (superior).',
      fonte: 'Itens 3.1, 5.4, 5.8 e 5.12',
    },
    {
      titulo: 'Confira se deu certo',
      texto:
        'A inscrição só vale depois que o banco confirma o pagamento. A segunda via do boleto sai na Área do Candidato. A lista de inscrições aceitas sai em 25/01/2027 (data provável).',
      fonte: 'Itens 5.6, 5.8 e 8.1',
    },
  ];
}

/** Cartão "Como fazer a inscrição" da ferramenta do edital; com o cargo, os passos citam o nome, o código e a taxa. */
export function ComoSeInscrever({ cargo, aberto = false }: { cargo?: CargoPalmital; aberto?: boolean }) {
  return (
    <Cartao>
      <details className={s.detalhes} open={aberto}>
        <summary>
          <strong>Como fazer a inscrição, passo a passo</strong>
        </summary>
        <p className={s.texto}>
          Inscrições de 25/11 (12h) a <strong>27/12/2026 às 23h59</strong>, horário de Brasília (item 5.3).
        </p>
        <ol className={s.itens}>
          {passosInscricao(cargo).map((p, i) => (
            <li key={p.titulo}>
              <span aria-hidden="true">{i + 1}️⃣</span>
              <span>
                <strong>{p.titulo}</strong>
                <br />
                {p.texto} <span className={s.ajuda}>({p.fonte})</span>
              </span>
            </li>
          ))}
        </ol>
        <div className={s.alerta}>
          <p className={s.destaque}>Não deixe para a última hora</p>
          <p>
            A FAU avisa no site que fica em recesso de 23/12/2026 a 17/01/2027. O pedido de isenção da
            taxa era só em 26 e 27/11 (item 5.14) e já terminou. Laudo de PcD e documentos de
            afrodescendente vão até 27/12 (itens 6 e 7).
          </p>
        </div>
        <a className={s.botaoLink} href={EDITAL_PALMITAL.site} target="_blank" rel="noopener noreferrer">
          Abrir o site da FAU<span className="sr-only"> (abre em nova aba)</span>
        </a>
      </details>
    </Cartao>
  );
}
