import { useMemo, useState, type ReactNode } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import type { ConcursoPublicoResposta, MeResposta } from '@fuse/shared/api';
import {
  CATEGORIAS_CNH,
  INTERESSES,
  PRIORIDADES,
  avaliarPerfil,
  formacoesDoEdital,
  lerRequisitos,
  perguntasDoPerfil,
  sugerirPorPerfil,
  type CargoParaPerfil,
  type EscolaridadePerfil,
  type Interesse,
  type PerfilEdital,
  type PerguntaPerfil,
  type Prioridade,
  type SituacaoPerfil,
  type SugestaoPerfil,
} from '@fuse/shared/editais/perfil';
import { chamar, ErroApi, mensagemDeErro } from '../../api/cliente';
import { CHAVES, useMe } from '../../api/consultas';
import { EH_APP } from '../../nativo/plataforma';
import {
  BarraProgresso,
  Botao3D,
  CabecalhoVoltar,
  Campo,
  Capi,
  Carregando,
  ErroTela,
  IconeTraco,
  Pagina,
  useToast,
} from '../../ui';
import NaoEncontrada from '../NaoEncontrada';
import { useConcursoPublico } from './ConcursoPublico';
import { CabecalhoConcurso, linkDaCompra, NOMES_NIVEL } from './comum';
import s from './Descobridor.module.css';

/** D87: `/concursos/:slug/descubra-seu-cargo`, para qualquer edital publicado. Nada é guardado. */
export default function DescubraConcurso() {
  const { slug = '' } = useParams();
  const q = useConcursoPublico(slug);
  const me = useMe({ semRedirecionar: true });
  if (q.isPending) return <Carregando />;
  if (q.isError) {
    if (q.error instanceof ErroApi && q.error.status === 404) return <NaoEncontrada />;
    return <ErroTela mensagem={mensagemDeErro(q.error)} onTentar={() => void q.refetch()} />;
  }
  return <Descobridor key={q.data.id} c={q.data} eu={me.data ?? null} />;
}

type Etapa = 'inicio' | 'perguntas' | 'resultado';

function Descobridor({ c, eu }: { c: ConcursoPublicoResposta; eu: MeResposta | null }) {
  const navegar = useNavigate();
  const [etapa, setEtapa] = useState<Etapa>('inicio');
  const [passo, setPasso] = useState(0);
  const [perfil, setPerfil] = useState<PerfilEdital>({});
  const cargos = useMemo<CargoParaPerfil[]>(() => {
    const doApp = new Map(c.preparatorio.map((p) => [p.nome, p]));
    return c.edital.cargos.map((cargo) => ({
      cargo,
      requisitos: lerRequisitos(cargo),
      area: doApp.get(cargo.nome)?.area ?? null,
      aberto: doApp.get(cargo.nome)?.aberto ?? false,
    }));
  }, [c]);

  const perguntas = perguntasDoPerfil(cargos, perfil);
  const atual = perguntas[passo];
  // Enquanto só a escolaridade é conhecida, o total ainda é uma estimativa.
  const total = Math.max(perguntas.length, perfil.escolaridade ? 0 : 5);
  const combinam = cargos.filter((x) => avaliarPerfil(x.requisitos, perfil).situacao !== 'nao');

  const responder = (parte: PerfilEdital) => {
    const novo = { ...perfil, ...parte };
    setPerfil(novo);
    const lista = perguntasDoPerfil(cargos, novo);
    if (passo + 1 >= lista.length) setEtapa('resultado');
    else setPasso(passo + 1);
    window.scrollTo({ top: 0 });
  };
  const voltar = () => {
    if (etapa === 'resultado') {
      setEtapa('perguntas');
      setPasso(perguntas.length - 1);
    } else if (passo > 0) setPasso(passo - 1);
    else setEtapa('inicio');
  };
  const recomecar = () => {
    setPerfil({});
    setPasso(0);
    setEtapa('perguntas');
  };

  if (etapa === 'inicio')
    return (
      <Pagina>
        <CabecalhoVoltar
          para={EH_APP ? '/descubra-seu-cargo' : `/concursos/${c.slug}`}
          titulo="Encontre o seu cargo"
        />
        <div className={s.pilha}>
          <CabecalhoConcurso c={c} />
          <Capi
            pose="boas-vindas"
            tamanho={120}
            fala={`São ${cargos.length} ${cargos.length === 1 ? 'cargo' : 'cargos'} neste edital. Responda e eu mostro os que servem para você.`}
          />
          <ul className={s.vantagens}>
            <li>
              <IconeTraco nome="check" tamanho={20} /> Leva 1 minuto
            </li>
            <li>
              <IconeTraco nome="check" tamanho={20} /> Compara com os requisitos do edital
            </li>
            <li>
              <IconeTraco nome="check" tamanho={20} /> Nada do que você responder fica guardado
            </li>
          </ul>
          <Botao3D onClick={recomecar}>COMEÇAR</Botao3D>
          <Botao3D variante="secundario" onClick={() => setEtapa('resultado')}>
            Ver todos os cargos
          </Botao3D>
        </div>
      </Pagina>
    );

  if (etapa === 'perguntas' && atual)
    return (
      <Pagina>
        <div className={s.topoPasso}>
          <button type="button" className={s.voltar} aria-label="Voltar" onClick={voltar}>
            <IconeTraco nome="voltar" tamanho={26} />
          </button>
          <BarraProgresso
            valor={(passo + 1) / total}
            rotulo={`Pergunta ${passo + 1}`}
            className={s.barra}
          />
        </div>
        <div className={s.pilha}>
          <Pergunta
            key={atual}
            qual={atual}
            perfil={perfil}
            cargos={cargos}
            onResponder={responder}
          />
          <p className={s.contador} aria-live="polite">
            <strong>{combinam.length}</strong>{' '}
            {combinam.length === 1 ? 'cargo combina' : 'cargos combinam'} com você até agora
          </p>
        </div>
      </Pagina>
    );

  return (
    <Resultado
      c={c}
      eu={eu}
      perfil={perfil}
      cargos={cargos}
      onVoltar={() => (perfil.escolaridade ? voltar() : setEtapa('inicio'))}
      onRefazer={recomecar}
      onOutro={() => navegar('/descubra-seu-cargo')}
    />
  );
}

/* --------------------------------------------------------------------------------- perguntas */

const ESCOLARIDADE: [EscolaridadePerfil, string][] = [
  ['fundamental_incompleto', 'Não terminei o fundamental'],
  ['fundamental', 'Fundamental completo'],
  ['medio', 'Ensino médio completo'],
  ['tecnico', 'Curso técnico completo'],
  ['superior_cursando', 'Faculdade em andamento'],
  ['superior', 'Faculdade completa'],
];

const TITULOS: Record<PerguntaPerfil, string> = {
  escolaridade: 'Até onde você estudou?',
  formacoes: 'Qual é a sua formação?',
  conselho: 'Você tem registro no conselho da sua profissão?',
  pos: 'Você tem pós-graduação, especialização ou residência?',
  cnh: 'Qual é a sua CNH?',
  sexo: 'Qual é o seu sexo?',
  alturaCm: 'Qual é a sua altura?',
  idade: 'Qual é a sua idade?',
  experiencia: 'Você já trabalhou na área do cargo que procura?',
  residencia: 'Você mora na cidade do concurso?',
  interesses: 'Em que você gostaria de trabalhar?',
  prioridade: 'O que pesa mais na sua escolha?',
};

const AJUDAS: Partial<Record<PerguntaPerfil, string>> = {
  formacoes: 'Pode marcar mais de uma.',
  conselho: 'Como COREN, CRM, CREA, CRC ou OAB.',
  cnh: 'Marque todas as categorias que você tem.',
  sexo: 'Este edital separa vagas ou altura mínima por sexo. Só por isso perguntamos.',
  alturaCm: 'Este edital pede altura mínima em algum cargo.',
  idade: 'Este edital tem limite de idade em algum cargo.',
  experiencia: 'Alguns cargos deste edital pedem experiência.',
  residencia: 'Alguns cargos pedem que você more na área onde vai trabalhar.',
  interesses: 'Pode marcar mais de um.',
};

function Pergunta({
  qual,
  perfil,
  cargos,
  onResponder,
}: {
  qual: PerguntaPerfil;
  perfil: PerfilEdital;
  cargos: CargoParaPerfil[];
  onResponder: (p: PerfilEdital) => void;
}) {
  const titulo = (
    <div>
      <h1 className={s.pergunta}>{TITULOS[qual]}</h1>
      {AJUDAS[qual] ? <p className={s.ajuda}>{AJUDAS[qual]}</p> : null}
    </div>
  );
  if (qual === 'escolaridade')
    return (
      <>
        {titulo}
        <Opcoes
          itens={ESCOLARIDADE}
          valor={perfil.escolaridade}
          onEscolher={(v) => onResponder({ escolaridade: v, formacoes: undefined })}
        />
      </>
    );
  if (qual === 'formacoes')
    return (
      <Varias
        titulo={titulo}
        itens={[
          ...formacoesDoEdital(cargos, perfil.escolaridade!).map(
            (f) => [f.id, f.nome] as [string, string],
          ),
          ['outro', 'Outro curso'],
        ]}
        inicial={perfil.formacoes ?? []}
        comBusca
        onPronto={(formacoes) => onResponder({ formacoes })}
      />
    );
  if (qual === 'cnh')
    return (
      <Varias
        titulo={titulo}
        itens={CATEGORIAS_CNH.map((x) => [x, `Categoria ${x}`] as [string, string])}
        inicial={perfil.cnh ?? []}
        nenhuma="Não tenho CNH"
        onPronto={(l) => onResponder({ cnh: l as PerfilEdital['cnh'] })}
      />
    );
  if (qual === 'interesses')
    return (
      <Varias
        titulo={titulo}
        itens={Object.entries(INTERESSES)}
        inicial={perfil.interesses ?? []}
        nenhuma="Tanto faz"
        onPronto={(l) => onResponder({ interesses: l as Interesse[] })}
      />
    );
  if (qual === 'prioridade')
    return (
      <>
        {titulo}
        <Opcoes
          itens={Object.entries(PRIORIDADES) as [Prioridade, string][]}
          valor={perfil.prioridade}
          onEscolher={(prioridade) => onResponder({ prioridade })}
        />
      </>
    );
  if (qual === 'sexo')
    return (
      <>
        {titulo}
        <Opcoes
          itens={[
            ['feminino', 'Feminino'],
            ['masculino', 'Masculino'],
            ['nao', 'Prefiro não dizer'],
          ]}
          valor={perfil.sexo === null ? 'nao' : perfil.sexo}
          onEscolher={(v) => onResponder({ sexo: v === 'nao' ? null : v })}
        />
      </>
    );
  if (qual === 'alturaCm' || qual === 'idade')
    return (
      <Numero
        titulo={titulo}
        rotulo={qual === 'idade' ? 'Idade em anos' : 'Altura em centímetros'}
        exemplo={qual === 'idade' ? 'Ex.: 32' : 'Ex.: 165'}
        min={qual === 'idade' ? 14 : 100}
        max={qual === 'idade' ? 99 : 230}
        inicial={perfil[qual] ?? null}
        onPronto={(n) => onResponder({ [qual]: n })}
      />
    );
  // Sim, não ou não sei.
  const v = perfil[qual];
  return (
    <>
      {titulo}
      <Opcoes
        itens={[
          ['sim', 'Sim'],
          ['nao', 'Não'],
          ['nao_sei', 'Não sei'],
        ]}
        valor={v === undefined ? undefined : v === null ? 'nao_sei' : v ? 'sim' : 'nao'}
        onEscolher={(x) => onResponder({ [qual]: x === 'nao_sei' ? null : x === 'sim' })}
      />
    </>
  );
}

/** Uma resposta só: o toque já passa para a próxima. */
function Opcoes<V extends string>({
  itens,
  valor,
  onEscolher,
}: {
  itens: readonly (readonly [V, string])[];
  valor: V | undefined;
  onEscolher: (v: V) => void;
}) {
  return (
    <div className={s.opcoes}>
      {itens.map(([v, nome]) => (
        <button
          key={v}
          type="button"
          className={s.opcao}
          aria-pressed={valor === v}
          onClick={() => onEscolher(v)}
        >
          {nome}
        </button>
      ))}
    </div>
  );
}

function Varias({
  titulo,
  itens,
  inicial,
  nenhuma,
  comBusca = false,
  onPronto,
}: {
  titulo: ReactNode;
  itens: readonly (readonly [string, string])[];
  inicial: readonly string[];
  /** Botão para "nenhuma das opções" (passa a lista vazia). */
  nenhuma?: string;
  comBusca?: boolean;
  onPronto: (marcados: string[]) => void;
}) {
  const [marcados, setMarcados] = useState<readonly string[]>(inicial);
  const [busca, setBusca] = useState('');
  const t = busca.trim().toLocaleLowerCase('pt-BR');
  const visiveis = itens.filter(
    ([v, nome]) => !t || v === 'outro' || nome.toLocaleLowerCase('pt-BR').includes(t),
  );
  const muitas = itens.length > 6;
  return (
    <>
      {titulo}
      {comBusca && itens.length > 10 ? (
        <Campo rotulo="Buscar curso" valor={busca} onValor={setBusca} maxLength={40} />
      ) : null}
      <div className={muitas ? s.etiquetas : s.opcoes}>
        {visiveis.map(([v, nome]) => {
          const on = marcados.includes(v);
          return (
            <button
              key={v}
              type="button"
              className={muitas ? s.etiqueta : s.opcao}
              aria-pressed={on}
              onClick={() => setMarcados(on ? marcados.filter((x) => x !== v) : [...marcados, v])}
            >
              {nome}
            </button>
          );
        })}
        {nenhuma ? (
          <button type="button" className={s.opcao} onClick={() => onPronto([])}>
            {nenhuma}
          </button>
        ) : null}
      </div>
      <Botao3D disabled={marcados.length === 0} onClick={() => onPronto([...marcados])}>
        CONTINUAR
      </Botao3D>
    </>
  );
}

function Numero({
  titulo,
  rotulo,
  exemplo,
  min,
  max,
  inicial,
  onPronto,
}: {
  titulo: ReactNode;
  rotulo: string;
  exemplo: string;
  min: number;
  max: number;
  inicial: number | null;
  onPronto: (n: number | null) => void;
}) {
  const [valor, setValor] = useState(inicial ? String(inicial) : '');
  const n = Number(valor);
  const ok = valor !== '' && n >= min && n <= max;
  return (
    <form
      className={s.pilha}
      onSubmit={(e) => {
        e.preventDefault();
        if (ok) onPronto(n);
      }}
    >
      {titulo}
      <Campo
        rotulo={rotulo}
        valor={valor}
        onValor={(v) => setValor(v.replace(/\D/g, '').slice(0, 3))}
        placeholder={exemplo}
        inputMode="numeric"
      />
      <Botao3D type="submit" disabled={!ok}>
        CONTINUAR
      </Botao3D>
      <Botao3D variante="secundario" onClick={() => onPronto(null)}>
        Prefiro não dizer
      </Botao3D>
    </form>
  );
}

/* --------------------------------------------------------------------------------- resultado */

const GRUPOS: readonly { id: string; nome: string; situacoes: readonly SituacaoPerfil[] }[] = [
  { id: 'ok', nome: 'Você atende', situacoes: ['ok'] },
  { id: 'quase', nome: 'Falta conferir', situacoes: ['falta', 'confirmar'] },
  { id: 'nao', nome: 'Não atende', situacoes: ['nao'] },
];

const PAGINA = 10;

function Resultado({
  c,
  eu,
  perfil,
  cargos,
  onVoltar,
  onRefazer,
  onOutro,
}: {
  c: ConcursoPublicoResposta;
  eu: MeResposta | null;
  perfil: PerfilEdital;
  cargos: CargoParaPerfil[];
  onVoltar: () => void;
  onRefazer: () => void;
  onOutro: () => void;
}) {
  const semPerfil = !perfil.escolaridade;
  const todos = useMemo(() => sugerirPorPerfil(cargos, perfil), [cargos, perfil]);
  const porGrupo = GRUPOS.map((g) => ({
    ...g,
    lista: todos.filter((x) => g.situacoes.includes(x.avaliacao.situacao)),
  }));
  const primeiro = porGrupo.find((g) => g.lista.length)?.id ?? 'ok';
  const [grupo, setGrupo] = useState<string>(primeiro);
  const [limite, setLimite] = useState(PAGINA);
  const lista = semPerfil ? todos : porGrupo.find((g) => g.id === grupo)!.lista;
  const atende = porGrupo[0]!.lista.length;
  const quase = porGrupo[1]!.lista.length;
  const fala = semPerfil
    ? 'Toque em um cargo para ver o que o edital pede.'
    : atende
      ? `Achei ${atende} ${atende === 1 ? 'cargo' : 'cargos'} para o seu perfil! O primeiro é o que mais combina.`
      : quase
        ? 'Nenhum cargo certo ainda, mas em alguns falta pouco. Veja o que conferir.'
        : 'Neste edital nenhum cargo combina com o seu perfil. Vamos ver outro concurso?';
  return (
    <Pagina>
      <CabecalhoVoltar
        aoVoltar={onVoltar}
        titulo={semPerfil ? 'Todos os cargos' : 'Seu resultado'}
      />
      <div className={s.pilha}>
        <Capi pose={atende && !semPerfil ? 'celebrando' : 'explicando'} tamanho={96} fala={fala} />
        {semPerfil ? null : (
          <div className={s.abas} role="group" aria-label="Resultado">
            {porGrupo.map((g) => (
              <button
                key={g.id}
                type="button"
                className={s.aba}
                aria-pressed={grupo === g.id}
                disabled={g.lista.length === 0}
                onClick={() => {
                  setGrupo(g.id);
                  setLimite(PAGINA);
                }}
              >
                <strong>{g.lista.length}</strong>
                {g.nome}
              </button>
            ))}
          </div>
        )}
        <ul className={s.lista}>
          {lista.slice(0, limite).map((x, i) => (
            <li key={`${x.cargo.codigo ?? ''}${x.cargo.nome}`}>
              <CartaoCargo
                x={x}
                c={c}
                eu={eu}
                semPerfil={semPerfil}
                destaque={!semPerfil && i === 0 && grupo === 'ok'}
              />
            </li>
          ))}
        </ul>
        {lista.length > limite ? (
          <Botao3D variante="secundario" onClick={() => setLimite(limite + 20)}>
            Ver mais {Math.min(20, lista.length - limite)} cargos
          </Botao3D>
        ) : null}
        <Botao3D variante="secundario" onClick={onRefazer}>
          {semPerfil ? 'Responder as perguntas' : 'Refazer as perguntas'}
        </Botao3D>
        <Botao3D variante="secundario" onClick={onOutro}>
          Ver outro concurso
        </Botao3D>
        <p className={s.ajuda}>
          Comparação automática com o edital publicado. Antes de se inscrever, confira o edital
          oficial.
        </p>
      </div>
    </Pagina>
  );
}

const ICONE: Record<SituacaoPerfil, { nome: 'check' | 'x' | 'alerta'; classe: string }> = {
  ok: { nome: 'check', classe: s.iconeOk! },
  falta: { nome: 'alerta', classe: s.iconeFalta! },
  confirmar: { nome: 'alerta', classe: s.iconeConfirmar! },
  nao: { nome: 'x', classe: s.iconeNao! },
};
const BORDA: Record<SituacaoPerfil, string> = {
  ok: s.cartaoOk!,
  falta: s.cartaoFalta!,
  confirmar: s.cartaoConfirmar!,
  nao: s.cartaoNao!,
};

function CartaoCargo({
  x,
  c,
  eu,
  semPerfil,
  destaque,
}: {
  x: SugestaoPerfil;
  c: ConcursoPublicoResposta;
  eu: MeResposta | null;
  semPerfil: boolean;
  destaque: boolean;
}) {
  const [aberto, setAberto] = useState(destaque);
  const { cargo, avaliacao } = x;
  const pendentes = avaliacao.itens.filter((i) => i.situacao !== 'ok');
  return (
    <div
      className={[s.cartao, semPerfil ? '' : BORDA[avaliacao.situacao], destaque ? s.melhor : '']
        .filter(Boolean)
        .join(' ')}
    >
      <button
        type="button"
        className={s.cartaoTopo}
        aria-expanded={aberto}
        onClick={() => setAberto(!aberto)}
      >
        <span className={s.cartaoTextos}>
          {destaque ? <span className={s.selo}>Mais indicado para você</span> : null}
          <strong className={s.cargoNome}>{cargo.nome}</strong>
          <span className={s.salario}>{cargo.salario}</span>
          <span className={s.meta}>
            {[`Vagas: ${cargo.vagas}`, cargo.carga, NOMES_NIVEL[cargo.nivel]]
              .filter(Boolean)
              .join(' · ')}
          </span>
          {!aberto && !semPerfil && pendentes[0] ? (
            <span className={s.pendencia}>{pendentes[0].texto}</span>
          ) : null}
        </span>
        <span className={aberto ? s.setaAberta : s.setaFechada}>
          <IconeTraco nome="chevron" tamanho={22} />
        </span>
      </button>
      {aberto ? (
        <div className={s.detalhe}>
          {avaliacao.itens.length ? (
            <ul className={s.itens}>
              {avaliacao.itens.map((i) => (
                <li key={i.id}>
                  <span className={ICONE[i.situacao].classe}>
                    <IconeTraco nome={ICONE[i.situacao].nome} tamanho={18} />
                  </span>
                  {i.texto}
                </li>
              ))}
            </ul>
          ) : null}
          <div className={s.literal}>
            <p className={s.legenda}>O edital pede</p>
            {cargo.requisitos.map((r) => (
              <p key={r}>{r}</p>
            ))}
          </div>
          {cargo.fases?.length ? (
            <p className={s.meta}>Etapas: {cargo.fases.map((f) => f.nome).join(', ')}</p>
          ) : null}
          <Acao x={x} c={c} eu={eu} />
          {c.slug === 'palmital-pr-2026' && cargo.codigo ? (
            <Link className={s.link} to={`/descubra-seu-cargo?cargo=${cargo.codigo}`}>
              Conferir item por item
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/** O passo seguinte: trocar de cargo (quem já estuda), comprar (só no site, D20) ou avisar. */
function Acao({
  x,
  c,
  eu,
}: {
  x: SugestaoPerfil;
  c: ConcursoPublicoResposta;
  eu: MeResposta | null;
}) {
  const navegar = useNavigate();
  const toast = useToast();
  const qc = useQueryClient();
  const doApp = c.preparatorio.find((p) => p.nome === x.cargo.nome);
  const mudar = useMutation({
    mutationFn: (cargoId: string) => chamar('meAtualizar', { corpo: { cargoId } }),
    onSuccess: (novo) => {
      qc.setQueryData(CHAVES.me, novo);
      void qc.invalidateQueries({ queryKey: CHAVES.trilha });
      toast(`Pronto! Agora você estuda para ${x.cargo.nome}.`, 'sucesso');
      navegar('/aprender');
    },
    onError: (e) => toast(mensagemDeErro(e), 'erro'),
  });
  if (!doApp?.aberto) return <p className={s.ajuda}>O preparatório deste cargo abre em breve.</p>;
  if (eu?.concurso?.id === c.id) {
    if (eu.cargo?.id === doApp.id)
      return <Botao3D onClick={() => navegar('/aprender')}>IR PARA A MINHA TRILHA</Botao3D>;
    return (
      <Botao3D carregando={mudar.isPending} onClick={() => mudar.mutate(doApp.id)}>
        ESTUDAR PARA ESTE CARGO
      </Botao3D>
    );
  }
  if (EH_APP || c.venda !== 'vendendo') return null;
  return (
    <Botao3D onClick={() => navegar(linkDaCompra(c, !!eu))}>ESTUDAR PARA ESTE CARGO</Botao3D>
  );
}
