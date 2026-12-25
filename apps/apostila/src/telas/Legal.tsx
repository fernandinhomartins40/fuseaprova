import { MARCA } from '../marca/marca';

const empresa = `${MARCA.empresa}, CNPJ ${MARCA.cnpj}, ${MARCA.endereco}`;

function Contato() {
  return (
    <>
      <h2>Contato</h2>
      <p>
        Dúvidas, pedidos de reembolso e pedidos sobre os seus dados: <a href={`mailto:${MARCA.email}`}>{MARCA.email}</a> ou
        WhatsApp{' '}
        <a href={`https://wa.me/${MARCA.whatsapp}`} target="_blank" rel="noopener noreferrer">
          {MARCA.whatsappTexto}
        </a>
        .
      </p>
    </>
  );
}

export function Termos() {
  return (
    <article>
      <h1>Termos de uso</h1>
      <p>
        A {MARCA.nome} ({MARCA.dominio}) é oferecida por {empresa}. Ao criar a conta, você aceita
        estes termos.
      </p>
      <h2>O que você compra</h2>
      <p>
        Acesso pessoal, pelo navegador, aos resumos e questões das matérias do edital do cargo
        escolhido, com pagamento único, no Pix ou no cartão
        em até 3x sem juros. Não há mensalidade nem renovação automática.
      </p>
      <h2>Uso da conta</h2>
      <p>
        A conta é pessoal e não pode ser compartilhada. O conteúdo não pode ser copiado, revendido
        ou distribuído. Contas usadas assim podem ser bloqueadas.
      </p>
      <h2>Conteúdo</h2>
      <p>
        As questões de provas anteriores trazem a fonte. As questões inéditas são marcadas como
        autorais e nunca são atribuídas a uma prova real. O material é de estudo: não garantimos
        aprovação.
      </p>
      <h2>Arrependimento</h2>
      <p>
        Você pode desistir em até 7 dias da compra (art. 49 do Código de Defesa do Consumidor) e
        receber o valor de volta pelo mesmo meio de pagamento. Basta pedir pelo contato abaixo.
      </p>
      <h2>Mudanças</h2>
      <p>Se estes termos mudarem, avisamos no site antes de valer.</p>
      <Contato />
    </article>
  );
}

export function Privacidade() {
  return (
    <article>
      <h1>Política de privacidade</h1>
      <p>
        Quem cuida dos seus dados é {empresa}, conforme a Lei Geral de Proteção de Dados (Lei
        13.709/2018).
      </p>
      <h2>O que guardamos</h2>
      <p>
        Nome, e-mail, celular, CPF (pedido só na hora de pagar, porque é exigido para emitir a cobrança), a senha cifrada, o cargo escolhido, os
        pagamentos e as suas marcações de acerto e erro.
      </p>
      <h2>Para quê</h2>
      <p>
        Para criar e proteger a sua conta, cobrar e confirmar o pagamento pelo nosso processador de
        pagamentos, mostrar o seu progresso e saber quais dos nossos anúncios funcionam. Não vendemos
        os seus dados e não mostramos anúncios de outras empresas no site.
      </p>
      <h2>Com quem compartilhamos</h2>
      <p>
        Com o processador de pagamentos (Asaas), para gerar e confirmar a cobrança. Os dados do cartão
        são digitados na página dele e não passam por nós.
      </p>
      <p>
        E com a Meta (Facebook e Instagram), onde anunciamos, como explicado a seguir.
      </p>
      <h2>Medição dos nossos anúncios</h2>
      <p>
        Quando você cria a conta e quando paga, o nosso servidor avisa a Meta que houve um cadastro ou
        uma compra. Isso serve para medir os nossos anúncios e mostrá-los a pessoas com interesse
        parecido, e a Meta pode reconhecer a sua conta do Facebook ou do Instagram. Vão o e-mail, o
        celular e o número da sua conta em forma de código (hash), o endereço IP e o navegador usados
        no cadastro, o código do anúncio em que você clicou e o valor da compra. Não enviamos o seu
        nome, o CPF, a senha, o cargo nem as suas respostas.
      </p>
      <p>
        O site não tem código de rastreamento da Meta. Se você chegar por um anúncio, o seu navegador
        guarda o código dele por até 28 dias, para o cadastro informar de onde veio. Você pode se opor
        a esse uso pelo contato abaixo.
      </p>
      <h2>Seus direitos</h2>
      <p>
        Você pode pedir a cópia, a correção ou a exclusão dos seus dados. A exclusão apaga a conta e
        as suas marcações; os registros de pagamento ficam pelo prazo que a lei fiscal exige. Em
        Minha conta, você baixa os seus dados e exclui a conta sozinho.
      </p>
      <Contato />
    </article>
  );
}
