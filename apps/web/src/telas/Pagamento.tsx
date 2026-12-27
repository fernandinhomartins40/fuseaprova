import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  AVISO_EDITAL,
  formatarCronometro,
  formatarReais,
  PARCELAS_CARTAO_PADRAO,
  RODAPE_LEGAL,
  TEXTO_PIX_ERRO,
  TEXTO_PIX_EXPIRADO,
  TEXTO_PIX_STATUS,
} from '@fuse/shared';
import {
  AVISO_INDEPENDENTE,
  INTERVALO_STATUS_MS,
  PARCELAS_CARTAO_MAX,
  type CupomConsultaResposta,
  type MeusConcursosResposta,
  type PixResposta,
} from '@fuse/shared/api';
import { chamar, ErroApi } from '../api/cliente';
import { CHAVES, useConfigPublica, useMe, useMeusConcursos } from '../api/consultas';
import { sair } from '../app/sair';
import { apagarPacote, limparCachesApi } from '../offline/pacote';
import {
  Botao3D,
  CabecalhoVoltar,
  Campo,
  Capi,
  Confete,
  IconeTraco,
  Imagem,
  Pagina,
  useToast,
} from '../ui';
import s from './Pagamento.module.css';

const BENEFICIOS = [
  'Questões de provas anteriores',
  'Questões comentadas',
  'Simulados ilimitados',
  'Até o dia da prova',
];

/** "seu desconto vale até 30/12 às 20h" (horário de São Paulo). */
function textoPrazo(validoAte: string): string {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date(validoAte))
      .map((x) => [x.type, x.value]),
  );
  return `seu desconto vale até ${p.day}/${p.month} às ${p.hour}h${p.minute === '00' ? '' : p.minute}`;
}

type Estado = 'inicial' | 'gerando' | 'aguardando' | 'expirado' | 'erro' | 'pago';

/**
 * 03 Pagamento Pix (`/pagamento`). O acesso libera sozinho (polling de 4 s). D32: abrir a tela não
 * cria cobrança no Asaas; o Pix só é gerado quando o aluno toca no botão.
 * `?concurso=<id>` paga um concurso ADICIONAL de quem já é aluno (D21): preço com desconto e,
 * depois de pago, o concurso novo vira o ativo.
 */
export default function Pagamento() {
  const navegar = useNavigate();
  const qc = useQueryClient();
  const toast = useToast();
  const me = useMe();
  const [params] = useSearchParams();
  const location = useLocation();
  const concursoPedido = params.get('concurso') ?? undefined;
  // Quem ainda não pagou e há mais de um concurso aberto escolhe para qual vai pagar.
  // D77: a lista também mostra o "Você está comprando" (concurso, cargo, banca e data da prova).
  const lista = useMeusConcursos(!!me.data);
  // D85: quem veio do anúncio (/cadastro?concurso=<slug>) já tem o concurso escolhido.
  const [escolhido, setEscolhido] = useState(() => !!(location.state as { escolhido?: boolean } | null)?.escolhido);
  const total = lista.data ? lista.data.seguidos.length + lista.data.disponiveis.length : 0;
  // Quem já estudou (acesso vencido ou estornado) paga o concurso que usava; os outros ficam em Meus concursos.
  const precisaEscolher = !concursoPedido && !escolhido && total > 1 && !me.data?.onboardingConcluido;
  const [pix, setPix] = useState<PixResposta | null>(null);
  const [estado, setEstado] = useState<Estado>('inicial');
  const [erro, setErro] = useState<string>(TEXTO_PIX_ERRO);
  const [restante, setRestante] = useState(0);
  const config = useConfigPublica();
  // D23: cupom de desconto (conferido no servidor ao gerar o Pix).
  const [cupomAberto, setCupomAberto] = useState(false);
  const [cupomTexto, setCupomTexto] = useState('');
  const [cupomErro, setCupomErro] = useState<string | null>(null);
  const [aplicando, setAplicando] = useState(false);
  // O cupom pode valer só no Pix ou só no cartão, com desconto próprio em cada um.
  const [cupomInfo, setCupomInfo] = useState<CupomConsultaResposta | null>(null);
  const cupom = useRef<string | undefined>(undefined);
  const cupomCartao = useRef<string | undefined>(undefined);
  // D43: cartão em até 6x (página do Asaas), só até `cartaoAte`.
  const [parcelas, setParcelas] = useState<number>(PARCELAS_CARTAO_MAX);
  const [abrindoCartao, setAbrindoCartao] = useState(false);
  const [cartaoAberto, setCartaoAberto] = useState(false);
  // D77: o Pix e o cartão só aparecem depois de o aluno conferir o concurso que está comprando.
  const [conferido, setConferido] = useState(false);
  const alvoId = concursoPedido ?? lista.data?.ativoId;
  const alvo = lista.data
    ? ([...lista.data.seguidos, ...lista.data.disponiveis].find((c) => c.id === alvoId) ?? null)
    : null;
  const pronto = conferido || !alvo;

  // Quem já pagou não fica aqui.
  useEffect(() => {
    if (!concursoPedido && me.data?.acessoPago && estado !== 'pago') {
      navegar(me.data.onboardingConcluido ? '/aprender' : '/onboarding', { replace: true });
    }
  }, [concursoPedido, me.data, estado, navegar]);

  const gerar = useCallback(async () => {
    setEstado('gerando');
    try {
      const r = await chamar('pagamentoPix', { corpo: { concursoId: concursoPedido, cupom: cupom.current } });
      setPix(r);
      setEstado(
        r.status === 'pago'
          ? 'pago'
          : new Date(r.expiraEm).getTime() <= Date.now()
            ? 'expirado'
            : 'aguardando',
      );
    } catch (e) {
      // Pagou no último segundo do Pix: o servidor já liberou o acesso (auditoria PIE R2-04).
      if (e instanceof ErroApi && e.codigo === 'conflito') {
        setEstado('pago');
        void qc.invalidateQueries({ queryKey: CHAVES.me });
        return;
      }
      setErro(
        e instanceof ErroApi && e.codigo !== 'interno' && e.codigo !== 'pix_indisponivel'
          ? e.message
          : TEXTO_PIX_ERRO,
      );
      setEstado('erro');
    }
  }, [qc, concursoPedido]);

  // D51: o Pix só nasce quando a pessoa toca em pagar (antes, D38, nascia ao abrir a tela).

  // Cupom do link (?cupom=) ou feito só para este aluno: já abre aplicado, sem gerar o Pix.
  const cupomAuto = useRef(false);
  useEffect(() => {
    if (cupomAuto.current || !me.data || me.data.acessoPago || precisaEscolher) return;
    cupomAuto.current = true;
    void (async () => {
      let guardado: string | null = null;
      try {
        guardado = localStorage.getItem('fuse-cupom');
      } catch {
        /* sem armazenamento */
      }
      const codigo =
        params.get('cupom') ?? guardado ?? (await chamar('pagamentoMeuCupom').catch(() => ({ codigo: null }))).codigo;
      if (!codigo) return;
      setCupomTexto(codigo.toUpperCase());
      setCupomAberto(true);
      await aplicarCupom(codigo, false);
    })();
    // aplicarCupom muda a cada render; o efeito roda uma vez só (cupomAuto).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [me.data, precisaEscolher, params]);

  // Polling do status a cada 4 s.
  const status = useQuery({
    queryKey: CHAVES.pagamentoStatus(concursoPedido),
    queryFn: () => chamar('pagamentoStatus', { query: { concursoId: concursoPedido } }),
    enabled: estado === 'aguardando' || cartaoAberto,
    refetchInterval: INTERVALO_STATUS_MS,
    refetchIntervalInBackground: true,
  });
  useEffect(() => {
    const d = status.data;
    if (!d) return;
    if (d.acesso || d.status === 'pago') {
      setEstado('pago');
      void qc.invalidateQueries({ queryKey: CHAVES.me });
      void qc.invalidateQueries({ queryKey: CHAVES.meusConcursos });
    } else if (d.expirado && !cartaoAberto) {
      setEstado('expirado');
    }
  }, [status.data, qc]);

  // Concurso adicional pago: ativa o concurso novo (o pacote offline e os caches eram do outro).
  const concluirAdicional = useCallback(async () => {
    try {
      await chamar('meuConcursoAtivar', { params: { id: concursoPedido! } });
      await Promise.allSettled([apagarPacote(), limparCachesApi()]);
      await qc.invalidateQueries();
      navegar('/aprender', { replace: true });
    } catch (e) {
      toast(e instanceof ErroApi ? e.message : 'Não deu para trocar de concurso agora.', 'erro');
      navegar('/meus-concursos', { replace: true });
    }
  }, [concursoPedido, qc, navegar, toast]);

  // Quem já estudava escolheu o cargo: volta para a trilha, com o progresso guardado.
  const jaEstudava = !!me.data?.onboardingConcluido;
  const continuar = useCallback(() => {
    if (concursoPedido) void concluirAdicional();
    else navegar(jaEstudava ? '/aprender' : '/onboarding', { replace: true });
  }, [concursoPedido, concluirAdicional, jaEstudava, navegar]);

  // Celebração e depois a escolha do cargo (1º concurso) ou a troca para o concurso novo.
  useEffect(() => {
    if (estado !== 'pago') return;
    const id = window.setTimeout(continuar, 2800);
    return () => window.clearTimeout(id);
  }, [estado, continuar]);

  // Contagem regressiva até expirar.
  useEffect(() => {
    if (!pix || estado !== 'aguardando') return;
    const tic = () => {
      const ms = new Date(pix.expiraEm).getTime() - Date.now();
      setRestante(Math.max(0, ms));
      if (ms <= 0) setEstado('expirado');
    };
    tic();
    const id = window.setInterval(tic, 1000);
    return () => window.clearInterval(id);
  }, [pix, estado]);

  async function aplicarCupom(codigo: string | undefined, gerarPix = true) {
    setCupomErro(null);
    setAplicando(true);
    try {
      // Confere antes: cupom inválido não troca o Pix que já está na tela.
      const info = codigo ? await chamar('pagamentoCupom', { corpo: { codigo, concursoId: concursoPedido } }) : null;
      setCupomInfo(info);
      cupom.current = info?.valePix ? codigo : undefined;
      cupomCartao.current = info?.valeCartao ? codigo : undefined;
      // Sem Pix na tela, o Pix só nasce no botão (D51); com Pix, ele é refeito com o valor novo.
      if (pix || (gerarPix && info?.valePix)) await gerar();
      if (!codigo) setCupomTexto('');
    } catch (e) {
      setCupomErro(
        e instanceof ErroApi ? (e.campos.cupom ?? e.campos.codigo ?? e.message) : 'Não deu para conferir o cupom agora.',
      );
    } finally {
      setAplicando(false);
    }
  }

  async function pagarNoCartao() {
    // A aba nasce no toque (senão o navegador bloqueia o pop-up) e recebe o endereço depois.
    const aba = window.open('', '_blank');
    setAbrindoCartao(true);
    try {
      const r = await chamar('pagamentoCartao', { corpo: { concursoId: concursoPedido, cupom: cupomCartao.current, parcelas: parcelasEscolhidas } });
      if (aba) {
        aba.opener = null;
        aba.location.href = r.url;
        setCartaoAberto(true);
      } else {
        window.location.assign(r.url);
      }
    } catch (e) {
      aba?.close();
      if (e instanceof ErroApi && e.codigo === 'conflito' && /liberado/.test(e.message)) {
        setEstado('pago');
        void qc.invalidateQueries({ queryKey: CHAVES.me });
        return;
      }
      toast(e instanceof ErroApi ? e.message : 'Não deu para abrir o pagamento no cartão agora.', 'erro');
    } finally {
      setAbrindoCartao(false);
    }
  }

  async function copiar() {
    if (!pix) return;
    let copiado = true;
    try {
      await navigator.clipboard.writeText(pix.payload);
    } catch {
      const campo = document.getElementById('pix-copia-cola') as HTMLInputElement | null;
      campo?.select();
      copiado = document.execCommand?.('copy') ?? false;
    }
    // Sem "copiado" falso (auditoria PIE R2-15): o código fica selecionado para copiar à mão.
    if (copiado) toast('Código copiado', 'sucesso');
    else toast('Não deu para copiar. Toque no código e copie manualmente.', 'erro');
  }

  // D85: cada concurso tem o seu preço; o do concurso que o aluno está comprando vem da lista
  // (0 = já liberado, então vale o geral). Sem a lista, o geral da config pública.
  const precoAlvo = alvo && alvo.precoCentavos > 0 ? alvo : null;
  const referencia = precoAlvo
    ? { preco: precoAlvo.precoCentavos, de: precoAlvo.precoDeCentavos }
    : !concursoPedido
      ? { preco: config.data?.precoCentavos, de: config.data?.precoDeCentavos ?? null }
      : null;
  // Preço riscado: o valor antes do cupom ou, sem cupom, o preço "de" do concurso (ou da campanha).
  const valorAtual =
    pix?.valorCentavos ??
    (cupomInfo ? (cupomInfo.valePix ? cupomInfo.valorCentavos : cupomInfo.valorCartaoCentavos) : undefined) ??
    referencia?.preco;
  const valorCartao = cupomInfo ? cupomInfo.valorCartaoCentavos : (precoAlvo?.cartaoCentavos ?? valorAtual);
  const cartaoAte = config.data?.cartaoAte ?? null;
  // O cupom que vale no cartão libera o cartão mesmo fora da campanha (pedido do dono em 09/12).
  const cartaoLiberado = !!cartaoAte || !!cupomInfo?.valeCartao;
  // D96/D97: o máximo de parcelas é o do convite pessoal ou o do concurso.
  const maxParcelas = cupomInfo?.parcelasMax ?? precoAlvo?.parcelasMax ?? PARCELAS_CARTAO_PADRAO;
  // D97: com preço maior no cartão, não se diz "sem juros".
  const cartaoMaisCaro = valorCartao !== undefined && valorAtual !== undefined && valorCartao > valorAtual && cupomInfo?.valePix !== false;
  const semJuros = cartaoMaisCaro ? '' : ' sem juros';
  const parcelasEscolhidas = Math.min(parcelas, maxParcelas);

  const precoRiscado =
    pix?.valorOriginalCentavos ??
    (cupomInfo && valorAtual !== undefined && cupomInfo.valorOriginalCentavos > valorAtual ? cupomInfo.valorOriginalCentavos : null) ??
    (referencia?.de && (!pix || pix.valorCentavos === referencia.preco) ? referencia.de : null);
  const promoAte = !cupomInfo && precoAlvo?.promoAte ? precoAlvo.promoAte.slice(5).split('-').reverse().join('/') : null;

  if (estado === 'pago') {
    return (
      <Pagina className={s.celebracao}>
        <Confete />
        <Capi pose="celebrando" tamanho={260} pular descrever carregamento="eager" />
        <h1 className={s.tituloPago} role="status">
          Pagamento confirmado!
        </h1>
        <p className={s.textoPago}>
          {concursoPedido
            ? 'O concurso foi liberado. Vamos abrir a sua trilha.'
            : jaEstudava
              ? 'Seu acesso está liberado. Vamos continuar de onde você parou.'
              : 'Seu acesso está liberado. Agora escolha o seu cargo.'}
        </p>
        <Botao3D onClick={continuar}>Continuar</Botao3D>
      </Pagina>
    );
  }

  return (
    <Pagina>
      {concursoPedido ? (
        <CabecalhoVoltar para="/meus-concursos" titulo="Liberar concurso" />
      ) : (me.data?.acesso && !me.data.acessoPago) || me.data?.amostra ? (
        // D39/D51: no teste de 24 h ou na amostra grátis, dá para voltar à trilha sem pagar agora.
        <CabecalhoVoltar para="/aprender" />
      ) : (
        <CabecalhoVoltar semVoltar />
      )}
      {precisaEscolher && lista.data ? (
        <EscolherConcurso
          lista={lista.data}
          onEscolhido={() => {
            setEscolhido(true);
            void qc.invalidateQueries({ queryKey: CHAVES.me });
          }}
        />
      ) : null}
      <h1 className={s.titulo}>
        {concursoPedido
          ? 'Libere este concurso'
          : me.data?.amostra && me.data.amostra.usadas >= me.data.amostra.limite
            ? 'Você concluiu a amostra grátis!'
            : 'Comece sua preparação'}
      </h1>
      <p className={s.subtitulo}>
        {pix
          ? `Acesso ao ${pix.concursoNome}. Finalize o pagamento e tenha acesso imediato.`
          : 'Finalize o pagamento e tenha acesso imediato a todo o conteúdo.'}
      </p>

      {alvo && !precisaEscolher ? (
        <VoceEstaComprando concurso={alvo} conferido={conferido} onConferido={setConferido} />
      ) : null}

      <section className={s.oferta} aria-label="Acesso completo">
        <div className={s.ofertaTopo}>
          <span className={s.coroa}>
            <Imagem nome="icone-coroa" tamanho={40} carregamento="eager" />
          </span>
          <div>
            <p className={s.rotulo}>ACESSO COMPLETO</p>
            {precoRiscado ? <p className={s.precoDe}>de {formatarReais(precoRiscado).replace(',00', '')}</p> : null}
            <p className={s.preco}>{valorAtual !== undefined ? formatarReais(valorAtual).replace(',00', '') : 'R$ …'}</p>
            {cupomInfo?.validoAte ? <p className={s.precoSub}>{textoPrazo(cupomInfo.validoAte)}</p> : null}
            {promoAte ? <p className={s.precoSub}>preço promocional até {promoAte}</p> : null}
            <p className={s.precoSub}>
              {cupomInfo && !cupomInfo.valePix
                ? `em até ${maxParcelas}x sem juros no cartão, com o seu cupom`
                : cartaoLiberado
                  ? cartaoMaisCaro
                    ? `no Pix, ou ${formatarReais(valorCartao).replace(',00', '')} em até ${maxParcelas}x no cartão`
                    : `no Pix ou em até ${maxParcelas}x sem juros no cartão`
                  : 'à vista no Pix · pagamento único'}
            </p>
          </div>
        </div>
        <ul className={s.beneficios}>
          {BENEFICIOS.map((b) => (
            <li key={b}>
              <span className={s.check} aria-hidden="true">
                <IconeTraco nome="check" tamanho={14} espessura={3.4} />
              </span>
              {b}
            </li>
          ))}
        </ul>
        <p className={s.garantia}>
          <strong>7 dias de garantia:</strong> estude à vontade. Se não gostar, devolvemos 100% do valor.
        </p>
        {pix?.cupom || cupomInfo ? (
          <p className={s.cupomAplicado}>
            <span>
              Cupom <strong>{pix?.cupom ?? cupomInfo?.codigo}</strong> aplicado
              {cupomInfo && !cupomInfo.valePix ? ' (vale no cartão)' : cupomInfo && !cupomInfo.valeCartao && cartaoAte ? ' (vale no Pix)' : ''}
            </span>
            <button type="button" className={s.linkBotao} disabled={aplicando} onClick={() => void aplicarCupom(undefined)}>
              Remover
            </button>
          </p>
        ) : cupomAberto ? (
          <form
            className={s.cupom}
            onSubmit={(e) => {
              e.preventDefault();
              if (cupomTexto.trim()) void aplicarCupom(cupomTexto.trim());
            }}
          >
            <Campo
              rotulo="Cupom de desconto"
              valor={cupomTexto}
              onValor={(v) => setCupomTexto(v.toUpperCase())}
              erro={cupomErro}
              autoComplete="off"
              autoCapitalize="characters"
              maxLength={30}
            />
            <Botao3D type="submit" variante="azul" compacto bloco={false} disabled={!cupomTexto.trim() || aplicando}>
              {aplicando ? 'APLICANDO…' : 'APLICAR'}
            </Botao3D>
          </form>
        ) : (
          <button type="button" className={`${s.linkBotao} ${s.cupomAbrir}`} onClick={() => setCupomAberto(true)}>
            Tem um cupom de desconto?
          </button>
        )}
      </section>

      {estado === 'erro' ? (
        <section className={s.caixaErro} role="alert">
          <Capi pose="incentivando" tamanho={110} fala={erro} />
          <Botao3D onClick={() => void gerar()}>TENTAR DE NOVO</Botao3D>
        </section>
      ) : estado === 'expirado' ? (
        <section className={s.caixaErro} role="alert">
          <p className={s.expirado}>
            <Imagem nome="icone-relogio" tamanho={32} />
            {TEXTO_PIX_EXPIRADO}
          </p>
          <Botao3D onClick={() => void gerar()}>GERAR NOVO PIX</Botao3D>
        </section>
      ) : estado === 'inicial' ? (
        precisaEscolher ? null : (
          <section className={s.gerarPix}>
            <h2 className={s.cartaoTitulo}>Pague com Pix</h2>
            <p>O acesso libera na hora, assim que o pagamento é confirmado.</p>
            <Botao3D disabled={!me.data || lista.isFetching || !pronto} onClick={() => void gerar()}>
              PAGAR COM PIX
            </Botao3D>
          </section>
        )
      ) : (
        <>
          <section className={s.qr} aria-label="QR Code Pix" aria-busy={estado === 'gerando'}>
            {pix ? (
              <img
                className={s.qrImagem}
                src={`data:image/png;base64,${pix.imagem}`}
                width={140}
                height={140}
                alt={`QR Code do Pix de ${formatarReais(pix.valorCentavos)}`}
              />
            ) : (
              <div className={s.qrVazio} aria-hidden="true" />
            )}
            <div className={s.qrTexto}>
              <p>Escaneie no app do seu banco e faça o pagamento via Pix.</p>
              {pix ? (
                <p className={s.expira} aria-live="off">
                  <IconeTraco nome="relogio" tamanho={18} />
                  Expira em {formatarCronometro(restante)}
                </p>
              ) : (
                <p className={s.gerando}>Gerando o Pix…</p>
              )}
            </div>
          </section>

          <div className={s.copia}>
            <label htmlFor="pix-copia-cola" className={s.copiaRotulo}>
              Pix copia e cola
            </label>
            <div className={s.copiaLinha}>
              <input
                id="pix-copia-cola"
                className={s.copiaCampo}
                readOnly
                value={pix?.payload ?? ''}
                onFocus={(e) => e.currentTarget.select()}
              />
              <Botao3D
                variante="azul"
                compacto
                bloco={false}
                onClick={copiar}
                disabled={!pix}
                iconeEsquerda={<IconeTraco nome="copiar" tamanho={18} />}
              >
                COPIAR
              </Botao3D>
            </div>
          </div>

          <section className={s.status} role="status">
            <span className={s.giro} aria-hidden="true" />
            <div>
              <p className={s.statusTitulo}>{TEXTO_PIX_STATUS.split('… ')[0]}…</p>
              <p className={s.statusTexto}>{TEXTO_PIX_STATUS.split('… ')[1]}</p>
            </div>
          </section>
        </>
      )}

      {cartaoLiberado && !precisaEscolher ? (
        <section className={s.cartao} aria-label="Pagar no cartão de crédito">
          <h2 className={s.cartaoTitulo}>Prefere o cartão de crédito?</h2>
          <p className={s.cartaoTexto}>
            {/* CARTAO_ATE=9999-12-31 é o cartão sem prazo (pedido do dono em 06/12): não mostra data */}
            {cartaoMaisCaro ? `${formatarReais(valorCartao)} em` : 'Em'} até {maxParcelas}x{semJuros}
            {cartaoAte && cartaoAte < '9999' && !cupomInfo?.valeCartao ? `, só até ${cartaoAte.split('-').reverse().join('/')}` : ''}.
          </p>
          <label className={s.cartaoRotulo} htmlFor="parcelas">
            Parcelas
          </label>
          <select
            id="parcelas"
            className={s.cartaoParcelas}
            value={parcelasEscolhidas}
            onChange={(e) => setParcelas(Number(e.target.value))}
          >
            {Array.from({ length: maxParcelas }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {valorCartao
                  ? `${n}x de ${formatarReais(Math.ceil(valorCartao / n))}${n > 1 ? semJuros : ''}`
                  : `${n}x${n > 1 ? semJuros : ''}`}
              </option>
            ))}
          </select>
          <Botao3D variante="azul" carregando={abrindoCartao} disabled={!pronto} onClick={() => void pagarNoCartao()}>
            PAGAR NO CARTÃO
          </Botao3D>
          <p className={s.cartaoNota}>
            {cartaoAberto
              ? 'Termine o pagamento na aba do Asaas. Esta tela libera o acesso sozinha assim que o cartão for aprovado.'
              : 'Você digita o cartão na página segura do Asaas, nosso intermediador de pagamento. O acesso libera assim que o cartão for aprovado.'}
          </p>
        </section>
      ) : null}

      <p className={s.aviso}>{AVISO_EDITAL}</p>
      <p className={s.legal}>{RODAPE_LEGAL}</p>
      <p className={s.sair}>
        <Link to="/termos">Termos de uso</Link> ·{' '}
        <button
          type="button"
          className={s.linkBotao}
          onClick={async () => {
            await sair(qc);
            navegar('/', { replace: true });
          }}
        >
          Sair da conta
        </button>
      </p>
    </Pagina>
  );
}

/** D77: o aluno confere o concurso antes do Pix (quem compra o errado só troca pelo /super, em 7 dias). */
function VoceEstaComprando({
  concurso: c,
  conferido,
  onConferido,
}: {
  concurso: MeusConcursosResposta['disponiveis'][number] & { cargo?: { nome: string } | null };
  conferido: boolean;
  onConferido: (v: boolean) => void;
}) {
  return (
    <section className={s.comprando} aria-label="Você está comprando">
      <p className={s.rotulo}>VOCÊ ESTÁ COMPRANDO</p>
      <div className={s.comprandoTopo}>
        {c.brasaoUrl ? <img src={c.brasaoUrl} alt="" width={48} height={48} className={s.brasao} /> : null}
        <div>
          <p className={s.comprandoTitulo}>{c.titulo}</p>
          <p className={s.comprandoMeta}>
            {c.cargo ? `${c.cargo.nome} · ` : ''}Banca {c.banca}
            {c.dataProva ? ` · prova em ${c.dataProva.split('-').reverse().join('/')}` : ''}
            {c.precoCentavos > 0 ? ` · ${formatarReais(c.precoCentavos)}` : ''}
          </p>
        </div>
      </div>
      <label className={s.conferi}>
        <input type="checkbox" checked={conferido} onChange={(e) => onConferido(e.target.checked)} />
        Conferi: é este o concurso que eu quero.
      </label>
      <p className={s.avisoIndependente}>{AVISO_INDEPENDENTE}</p>
    </section>
  );
}

/** 1ª compra com mais de um concurso aberto: o aluno escolhe qual vai pagar (D21). */
function EscolherConcurso({
  lista,
  onEscolhido,
}: {
  lista: MeusConcursosResposta;
  onEscolhido: () => void;
}) {
  const toast = useToast();
  const [enviando, setEnviando] = useState<string | null>(null);
  const todos = [...lista.seguidos, ...lista.disponiveis];
  async function escolher(id: string) {
    setEnviando(id);
    try {
      await chamar('meuConcursoSeguir', { corpo: { concursoId: id } });
      onEscolhido();
    } catch (e) {
      toast(e instanceof ErroApi ? e.message : 'Não deu para escolher o concurso.', 'erro');
    } finally {
      setEnviando(null);
    }
  }
  return (
    <section className={s.escolha} aria-label="Escolha do concurso">
      <h2 className={s.escolhaTitulo}>Para qual concurso você vai estudar?</h2>
      <p className={s.escolhaTexto}>
        Cada concurso tem o seu acesso. Depois você pode adicionar outros com desconto.
      </p>
      <ul className={s.escolhaLista}>
        {todos.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              className={s.escolhaItem}
              disabled={enviando !== null}
              aria-busy={enviando === c.id}
              onClick={() => void escolher(c.id)}
            >
              <span className={s.escolhaNome}>{c.orgao}</span>
              <span className={s.escolhaMeta}>
                {c.municipio} · {c.uf}
                {c.dataProva ? ` · prova ${c.dataProva.split('-').reverse().join('/')}` : ''}
              </span>
              <span className={s.escolhaPreco}>{formatarReais(c.precoCentavos)}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
