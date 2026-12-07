import { useMemo, useState, type ReactNode } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  AREAS_ACS,
  CARGOS_PALMITAL,
  CONHECIMENTOS_COMUNS,
  CURSOS_SUPERIORES,
  DATAS_PALMITAL,
  EDITAL_PALMITAL,
  REQUISITOS_GERAIS_INFORMATIVOS,
  TAXAS_PALMITAL,
  TEXTOS_CARGOS,
  avaliarCargo,
  buscarBairroAcs,
  cargoPalmital,
  respostasDoPerfil,
  sugerirCargos,
  type CargoPalmital,
  type CategoriaCnh,
  type CursoSuperior,
  type Escolaridade,
  type NivelCargo,
  type PerfilCandidato,
  type PerguntaRequisito,
  type RespostaRequisito,
  type SituacaoCargo,
} from '@fuse/shared/palmital2026';
import { chamar, mensagemDeErro } from '../../api/cliente';
import { CHAVES, useConcurso, useMe } from '../../api/consultas';
import { EH_APP, ORIGEM_API } from '../../nativo/plataforma';
import {
  BarraProgresso,
  Botao3D,
  CabecalhoVoltar,
  Campo,
  Capi,
  Cartao,
  Chip,
  IconeTraco,
  Imagem,
  Pagina,
  useToast,
  type PoseCapi,
} from '../../ui';
import l from '../licao/Licao.module.css';
import { ComoSeInscrever } from './ComoSeInscrever';
import s from './DescubraCargo.module.css';

type Respostas = Partial<Record<string, RespostaRequisito>>;
type Etapa = 'inicio' | 'perfil' | 'sugestoes' | 'lista' | 'perguntas' | 'resultado';

const NIVEIS: Record<NivelCargo, string> = {
  superior: 'Nível superior',
  medio: 'Nível médio/técnico',
  fundamental: 'Nível fundamental',
};
const COR_SITUACAO: Record<SituacaoCargo, string> = {
  atende: s.atende!,
  pendente: s.pendente!,
  confirmar: s.confirmar!,
  nao_atende: s.naoAtende!,
};
const ICONE_SITUACAO: Record<SituacaoCargo | 'sem_resposta', string> = {
  atende: '✅',
  pendente: '🟡',
  confirmar: '❓',
  nao_atende: '❌',
  sem_resposta: '❓',
};

const POSE_SITUACAO: Record<SituacaoCargo, PoseCapi> = {
  atende: 'celebrando',
  pendente: 'incentivando',
  confirmar: 'explicando',
  nao_atende: 'incentivando',
};

const dataBR = (iso: string) => iso.split('-').reverse().join('/');

/**
 * D44: "Descubra seu cargo" — ferramenta pública (sem login) do edital de Palmital 2026.
 * O veredito vem só das regras de @fuse/shared/palmital2026; a IA só ajuda (curso e dúvidas).
 */
export default function DescubraCargo() {
  const [busca, setBusca] = useSearchParams();
  const cargo = cargoPalmital(Number(busca.get('cargo')));
  const [etapa, setEtapa] = useState<Etapa>(cargo ? 'perguntas' : 'inicio');
  const [perfil, setPerfil] = useState<PerfilCandidato | null>(null);
  const [respostas, setRespostas] = useState<Respostas>({});
  // Dentro do app (aluno com acesso), o resultado leva direto à trilha do cargo.
  const me = useMe({ semRedirecionar: true });
  const aluno = me.data?.acesso ? me.data : null;

  function abrirCargo(c: CargoPalmital) {
    setRespostas(perfil ? respostasDoPerfil(c, perfil) : {});
    setBusca({ cargo: String(c.codigo) });
    setEtapa('perguntas');
  }
  function voltarInicio() {
    setBusca({});
    setEtapa('inicio');
  }

  if (etapa === 'perguntas' && cargo)
    return (
      <Perguntas
        key={cargo.codigo}
        cargo={cargo}
        respostas={respostas}
        setRespostas={setRespostas}
        aoVoltar={() => (perfil ? setEtapa('sugestoes') : setEtapa('lista'))}
        aoTerminar={() => setEtapa('resultado')}
      />
    );
  if (etapa === 'resultado' && cargo)
    return (
      <Resultado
        cargo={cargo}
        respostas={respostas}
        aoRefazer={() => setEtapa('perguntas')}
        aoOutro={() => (perfil ? setEtapa('sugestoes') : setEtapa('lista'))}
        aoDescobrir={() => setEtapa('perfil')}
        meuCargo={aluno ? (aluno.cargo?.id ?? '') : null}
      />
    );
  if (etapa === 'lista') return <ListaCargos aoVoltar={voltarInicio} aoEscolher={abrirCargo} />;
  if (etapa === 'perfil')
    return (
      <Perfil
        inicial={perfil}
        aoVoltar={voltarInicio}
        aoConcluir={(p) => {
          setPerfil(p);
          setEtapa('sugestoes');
        }}
      />
    );
  if (etapa === 'sugestoes' && perfil)
    return (
      <Sugestoes perfil={perfil} aoVoltar={() => setEtapa('perfil')} aoEscolher={abrirCargo} />
    );
  return (
    <Inicio
      voltarPara={aluno ? '/aprender' : EH_APP ? '/' : null}
      aoEscolher={() => {
        setPerfil(null);
        setEtapa('lista');
      }}
      aoDescobrir={() => setEtapa('perfil')}
    />
  );
}

/* ---------------------------------------------------------------------------------- início */

function Inicio({
  voltarPara,
  aoEscolher,
  aoDescobrir,
}: {
  voltarPara: string | null;
  aoEscolher: () => void;
  aoDescobrir: () => void;
}) {
  const inscricao = DATAS_PALMITAL.find((d) => d.fonte === 'Item 5.3')!;
  const prova = DATAS_PALMITAL.find((d) => d.fonte.startsWith('Itens 10.1'))!;
  return (
    <Pagina rotulo="Encontre o seu cargo">
      {voltarPara ? <CabecalhoVoltar para={voltarPara} titulo="Encontre o seu cargo" /> : null}
      <div className={s.pilha}>
        <Capi
          pose="boas-vindas"
          tamanho={120}
          carregamento="eager"
          fala="Eu leio o edital com você e mostro, cargo por cargo, se você pode concorrer."
        />
        <h1 className={s.titulo}>Encontre o seu cargo no concurso de Palmital</h1>
        <p className={s.texto}>
          Veja se você atende aos requisitos, quanto paga, como é a prova e o que cai, com base no
          edital nº 01/2026 da FAU.
        </p>
        <div className={s.chips}>
          <Chip variante="marca">49 cargos</Chip>
          <Chip variante="laranja">
            Inscrições {dataBR(inscricao.inicio)} a {dataBR(inscricao.fim!)}
          </Chip>
          <Chip variante="azul">Prova {dataBR(prova.inicio)}</Chip>
        </div>
        <button type="button" className={s.escolha} onClick={aoDescobrir}>
          <span className={s.escolhaIcone}>
            <Imagem nome="icone-dica" tamanho={34} />
          </span>
          <span className={s.escolhaTextos}>
            <strong>Me ajude a descobrir</strong>
            <span>Conte a sua escolaridade e a sua CNH e veja os cargos para você</span>
          </span>
          <IconeTraco nome="chevron" tamanho={22} />
        </button>
        <button type="button" className={s.escolha} onClick={aoEscolher}>
          <span className={s.escolhaIcone}>
            <Imagem nome="icone-alvo" tamanho={34} />
          </span>
          <span className={s.escolhaTextos}>
            <strong>Já sei o meu cargo</strong>
            <span>Confira os requisitos, as vagas, a prova e o que cai</span>
          </span>
          <IconeTraco nome="chevron" tamanho={22} />
        </button>
        <ComoSeInscrever />
        <PergunteAoEdital />
        <Rodape />
      </div>
    </Pagina>
  );
}

/** Topo no formato da lição: fechar, nome da etapa e barra de progresso. */
function TopoPasso({
  titulo,
  valor,
  aoFechar,
}: {
  titulo: string;
  valor: number;
  aoFechar: () => void;
}) {
  return (
    <header className={l.topo}>
      <button type="button" className={l.fechar} aria-label="Fechar" onClick={aoFechar}>
        <IconeTraco nome="fechar" tamanho={26} espessura={2.6} />
      </button>
      <div className={l.progresso}>
        <span className={l.progressoTexto}>{titulo}</span>
        <BarraProgresso valor={valor} rotulo={`Progresso: ${titulo}`} fina />
      </div>
      <span className={l.espacoDireita} />
    </header>
  );
}

/** A Capi faz a pergunta num balão, como no enunciado da lição. */
function Fala({ children, pose = 'explicando' }: { children: ReactNode; pose?: PoseCapi }) {
  return (
    <div className={l.enunciado}>
      <Capi pose={pose} tamanho={84} carregamento="eager" className={l.enunciadoCapi} />
      <h1 className={[l.balao, s.fala].join(' ')}>{children}</h1>
    </div>
  );
}

function Resposta({
  marcada,
  aoTocar,
  children,
}: {
  marcada: boolean;
  aoTocar: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={[s.resposta, marcada ? s.respostaMarcada : ''].join(' ')}
      aria-pressed={marcada}
      onClick={aoTocar}
    >
      {children}
    </button>
  );
}

/* ---------------------------------------------------------------------------------- perfil */

const ESCOLARIDADES: [Escolaridade, string][] = [
  ['fundamental_incompleto', 'Ainda não terminei o ensino fundamental'],
  ['fundamental', 'Ensino fundamental completo'],
  ['medio', 'Ensino médio completo (ou técnico)'],
  ['superior', 'Curso superior completo'],
];
const CNHS: CategoriaCnh[] = ['A', 'B', 'C', 'D', 'E'];

function Perfil({
  inicial,
  aoVoltar,
  aoConcluir,
}: {
  inicial: PerfilCandidato | null;
  aoVoltar: () => void;
  aoConcluir: (p: PerfilCandidato) => void;
}) {
  const [i, setI] = useState(0);
  const [escolaridade, setEscolaridade] = useState<Escolaridade | null>(
    inicial?.escolaridade ?? null,
  );
  const [cursos, setCursos] = useState<CursoSuperior[]>(inicial?.cursos ?? []);
  const [cnh, setCnh] = useState<CategoriaCnh[]>(inicial?.cnh ?? []);
  const alternar = <T,>(lista: T[], v: T) =>
    lista.includes(v) ? lista.filter((x) => x !== v) : [...lista, v];
  const etapas = ['escolaridade', ...(escolaridade === 'superior' ? ['curso'] : []), 'cnh'];
  const etapa = etapas[Math.min(i, etapas.length - 1)];
  const anterior =
    i > 0 ? (
      <button type="button" className={s.anterior} onClick={() => setI(i - 1)}>
        <IconeTraco nome="voltar" tamanho={18} /> Voltar
      </button>
    ) : null;
  return (
    <Pagina comRodapeFixo={etapa !== 'escolaridade'} rotulo="Seu perfil">
      <TopoPasso titulo="Seu perfil" valor={i / etapas.length} aoFechar={aoVoltar} />
      {etapa === 'escolaridade' ? (
        <>
          <Fala>Até onde você estudou?</Fala>
          <p className={s.ajuda}>
            Conte o que você já tem (ou vai ter até a posse). Nada disso é guardado.
          </p>
          <div className={s.respostas}>
            {ESCOLARIDADES.map(([v, t]) => (
              <Resposta
                key={v}
                marcada={escolaridade === v}
                aoTocar={() => {
                  setEscolaridade(v);
                  setI(1);
                }}
              >
                {t}
              </Resposta>
            ))}
          </div>
        </>
      ) : etapa === 'curso' ? (
        <>
          <Fala>Qual é a sua graduação?</Fala>
          <p className={s.ajuda}>
            Pode marcar mais de uma. Se o seu curso não aparece, é só continuar: em cada cargo você
            poderá digitar o nome.
          </p>
          <div className={s.respostas}>
            {(Object.entries(CURSOS_SUPERIORES) as [CursoSuperior, string][]).map(([v, t]) => (
              <Resposta
                key={v}
                marcada={cursos.includes(v)}
                aoTocar={() => setCursos(alternar(cursos, v))}
              >
                {t}
              </Resposta>
            ))}
          </div>
          <div className={l.rodape}>
            <Botao3D onClick={() => setI(i + 1)}>CONTINUAR</Botao3D>
            {anterior}
          </div>
        </>
      ) : (
        <>
          <Fala>Você tem carteira de motorista (CNH)?</Fala>
          <p className={s.ajuda}>Marque as categorias que você tem. Se não tem, é só continuar.</p>
          <div className={s.linhaCnh}>
            {CNHS.map((c) => (
              <Resposta key={c} marcada={cnh.includes(c)} aoTocar={() => setCnh(alternar(cnh, c))}>
                {c}
              </Resposta>
            ))}
          </div>
          <div className={l.rodape}>
            <Botao3D
              disabled={!escolaridade}
              onClick={() =>
                escolaridade &&
                aoConcluir({ escolaridade, cursos: escolaridade === 'superior' ? cursos : [], cnh })
              }
            >
              {cnh.length ? 'VER CARGOS PARA MIM' : 'NÃO TENHO CNH, VER CARGOS'}
            </Botao3D>
            {anterior}
          </div>
        </>
      )}
    </Pagina>
  );
}

/* ------------------------------------------------------------------------- sugestões e lista */

function LinhaCargo({
  cargo,
  extra,
  aoEscolher,
}: {
  cargo: CargoPalmital;
  extra?: ReactNode;
  aoEscolher: () => void;
}) {
  return (
    <li>
      <button type="button" className={s.linhaCargo} onClick={aoEscolher}>
        <span className={s.linhaCargoTexto}>
          <strong>{cargo.nome}</strong>
          <span className={s.ajuda}>
            {cargo.remuneracao} · {cargo.carga} ·{' '}
            {cargo.vagasAmpla ? `${cargo.vagas} vagas` : 'só cadastro reserva'}
          </span>
          {extra}
        </span>
        <IconeTraco nome="chevron" tamanho={20} />
      </button>
    </li>
  );
}

function Sugestoes({
  perfil,
  aoVoltar,
  aoEscolher,
}: {
  perfil: PerfilCandidato;
  aoVoltar: () => void;
  aoEscolher: (c: CargoPalmital) => void;
}) {
  const lista = useMemo(() => sugerirCargos(perfil), [perfil]);
  return (
    <Pagina rotulo="Cargos para você">
      <CabecalhoVoltar aoVoltar={aoVoltar} titulo="Cargos para você" />
      <div className={s.pilha}>
        {lista.length === 0 ? (
          <Cartao>
            <p className={s.texto}>
              Todos os cargos deste edital pedem pelo menos o ensino fundamental completo (item 4.1,
              e). Se você vai terminar os estudos antes da posse, volte e marque a escolaridade que
              terá.
            </p>
          </Cartao>
        ) : (
          <>
            <p className={s.texto}>
              {lista.length} cargos combinam com o que você contou, do maior salário para o menor.
              Toque em um para conferir os outros requisitos.
            </p>
            <ul className={s.lista}>
              {lista.map(({ cargo, faltam }) => (
                <LinhaCargo
                  key={cargo.codigo}
                  cargo={cargo}
                  aoEscolher={() => aoEscolher(cargo)}
                  extra={<span className={s.ajuda}>{faltam} perguntas para confirmar</span>}
                />
              ))}
            </ul>
          </>
        )}
      </div>
    </Pagina>
  );
}

function ListaCargos({
  aoVoltar,
  aoEscolher,
}: {
  aoVoltar: () => void;
  aoEscolher: (c: CargoPalmital) => void;
}) {
  const [termo, setTermo] = useState('');
  const n = (x: string) => x.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const filtrados = CARGOS_PALMITAL.filter((c) => n(c.nome).includes(n(termo)));
  return (
    <Pagina rotulo="Escolha o cargo">
      <CabecalhoVoltar aoVoltar={aoVoltar} titulo="Escolha o cargo" />
      <div className={s.pilha}>
        <Campo
          rotulo="Buscar cargo"
          valor={termo}
          onValor={setTermo}
          placeholder="Ex.: enfermeiro, motorista"
        />
        {(Object.keys(NIVEIS) as NivelCargo[]).map((nivel) => {
          const doNivel = filtrados.filter((c) => c.nivel === nivel);
          return doNivel.length ? (
            <section key={nivel}>
              <h2 className={s.subtitulo}>
                {NIVEIS[nivel]} <span className={s.ajuda}>· taxa {TAXAS_PALMITAL[nivel]}</span>
              </h2>
              <ul className={s.lista}>
                {doNivel.map((c) => (
                  <LinhaCargo key={c.codigo} cargo={c} aoEscolher={() => aoEscolher(c)} />
                ))}
              </ul>
            </section>
          ) : null;
        })}
        {filtrados.length === 0 && <p className={s.texto}>Nenhum cargo com esse nome.</p>}
      </div>
    </Pagina>
  );
}

/* -------------------------------------------------------------------------------- perguntas */

const PRAZO_BOTAO = {
  posse: 'Ainda não, mas terei até a posse',
  pratica: 'Ainda não, mas terei até a prova prática',
};

function Perguntas({
  cargo,
  respostas,
  setRespostas,
  aoVoltar,
  aoTerminar,
}: {
  cargo: CargoPalmital;
  respostas: Respostas;
  setRespostas: (r: Respostas) => void;
  aoVoltar: () => void;
  aoTerminar: () => void;
}) {
  const [i, setI] = useState(0);
  const p = cargo.perguntas[i]!;
  const total = cargo.perguntas.length;
  function responder(r: RespostaRequisito) {
    setRespostas({ ...respostas, [p.id]: r });
    if (i + 1 < total) setI(i + 1);
    else aoTerminar();
  }
  const opcoes: [RespostaRequisito, string][] = [
    ['sim', p.rotuloSim ?? 'Sim'],
    ...(p.prazo ? ([['ate_prazo', PRAZO_BOTAO[p.prazo]]] as [RespostaRequisito, string][]) : []),
    ['nao', p.rotuloNao ?? 'Não'],
    ['nao_sei', p.cursoLivre ? 'Não sei se meu curso vale' : 'Não sei'],
  ];
  return (
    <Pagina rotulo={`Requisitos de ${cargo.nome}`}>
      <TopoPasso titulo={cargo.nome} valor={i / total} aoFechar={aoVoltar} />
      <div className={s.pilha}>
        <p className={s.ajuda}>
          Pergunta {i + 1} de {total}
        </p>
        <Fala>{p.texto}</Fala>
        {p.ajuda && <p className={s.texto}>{p.ajuda}</p>}
        {p.id === 'residencia' && <BuscaBairro />}
        <div className={s.respostas}>
          {opcoes.map(([v, t]) => (
            <Resposta key={v} marcada={respostas[p.id] === v} aoTocar={() => responder(v)}>
              {t}
            </Resposta>
          ))}
        </div>
        {p.cursoLivre && <CursoLivre cargo={cargo} pergunta={p} aoSugerir={responder} />}
        <details className={s.detalhes}>
          <summary>O que diz o edital</summary>
          <Citacao fonte={p.fonte}>{p.citacao}</Citacao>
        </details>
        {i > 0 ? (
          <button type="button" className={s.anterior} onClick={() => setI(i - 1)}>
            <IconeTraco nome="voltar" tamanho={18} /> Pergunta anterior
          </button>
        ) : null}
      </div>
    </Pagina>
  );
}

function Citacao({ fonte, children }: { fonte: string; children: ReactNode }) {
  return (
    <blockquote className={s.citacao}>
      <p>“{children}”</p>
      <footer>{fonte}</footer>
    </blockquote>
  );
}

function BuscaBairro() {
  const [termo, setTermo] = useState('');
  const achados = buscarBairroAcs(termo);
  return (
    <Cartao>
      <Campo
        rotulo="Procure o seu bairro"
        valor={termo}
        onValor={setTermo}
        placeholder="Ex.: Vila Carolo"
      />
      {termo.trim().length >= 2 && (
        <p className={s.texto} aria-live="polite">
          {achados.length
            ? achados.map((a) => `${a.bairro}: ${a.area}`).join(' · ')
            : 'Não achamos esse nome na lista do edital. Confira a lista completa abaixo ou pergunte à FAU.'}
        </p>
      )}
      <details className={s.detalhes}>
        <summary>Ver todos os bairros por área</summary>
        {AREAS_ACS.map((a) => (
          <p key={a.area} className={s.texto}>
            <strong>{a.area}:</strong> {a.bairros.join('; ')}.
          </p>
        ))}
      </details>
    </Cartao>
  );
}

const SUGESTAO_IA: Record<'consta' | 'nao_consta' | 'confirmar', RespostaRequisito> = {
  consta: 'sim',
  nao_consta: 'nao',
  confirmar: 'nao_sei',
};
const TEXTO_IA = {
  consta: 'Seu curso aparece no requisito.',
  nao_consta: 'Seu curso não aparece no requisito.',
  confirmar: 'Só a FAU pode confirmar.',
};

function CursoLivre({
  cargo,
  pergunta,
  aoSugerir,
}: {
  cargo: CargoPalmital;
  pergunta: PerguntaRequisito;
  aoSugerir: (r: RespostaRequisito) => void;
}) {
  const [curso, setCurso] = useState('');
  const m = useMutation({
    mutationFn: () => chamar('editalCurso', { corpo: { cargo: cargo.codigo, curso } }),
  });
  return (
    <details className={s.detalhes}>
      <summary>Meu curso não está na lista</summary>
      <form
        className={s.pilhaPequena}
        onSubmit={(e) => {
          e.preventDefault();
          m.mutate();
        }}
      >
        <Campo
          rotulo="Nome do seu curso, como está no diploma"
          valor={curso}
          onValor={setCurso}
          maxLength={150}
        />
        <Botao3D
          type="submit"
          variante="secundario"
          compacto
          carregando={m.isPending}
          disabled={curso.trim().length < 3}
        >
          Comparar com o edital
        </Botao3D>
        {m.isError && <p className={s.erro}>{mensagemDeErro(m.error)}</p>}
        {m.data && (
          <Cartao>
            <p className={s.destaque}>{TEXTO_IA[m.data.veredito]}</p>
            <p className={s.texto}>{m.data.explicacao}</p>
            <p className={s.ajuda}>
              Comparação feita por inteligência artificial com o texto “{pergunta.citacao}”. Ela não
              substitui a FAU.
            </p>
            <Botao3D compacto onClick={() => aoSugerir(SUGESTAO_IA[m.data.veredito])}>
              Usar esta resposta
            </Botao3D>
          </Cartao>
        )}
      </form>
    </details>
  );
}

/* -------------------------------------------------------------------------------- resultado */

function Resultado({
  cargo,
  respostas,
  aoRefazer,
  aoOutro,
  aoDescobrir,
  meuCargo,
}: {
  cargo: CargoPalmital;
  respostas: Respostas;
  aoRefazer: () => void;
  aoOutro: () => void;
  aoDescobrir: () => void;
  /** Id do cargo do aluno com acesso ('' sem cargo); null fora do app do aluno. */
  meuCargo: string | null;
}) {
  const a = avaliarCargo(cargo, respostas);
  const t = TEXTOS_CARGOS[String(cargo.codigo) as keyof typeof TEXTOS_CARGOS];
  const comuns = CONHECIMENTOS_COMUNS[cargo.nivel];
  const url =
    typeof window === 'undefined'
      ? ''
      : `${EH_APP ? ORIGEM_API : window.location.origin}/descubra-seu-cargo?cargo=${cargo.codigo}`;
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`Veja o que o edital de Palmital pede para ${cargo.nome}: ${url}`)}`;
  return (
    <Pagina rotulo={`Resultado: ${cargo.nome}`}>
      <CabecalhoVoltar aoVoltar={aoRefazer} titulo={cargo.nome} />
      <div className={s.pilha}>
        <div className={[s.veredito, COR_SITUACAO[a.situacao]].join(' ')} role="status">
          <Capi
            pose={POSE_SITUACAO[a.situacao]}
            tamanho={84}
            pular={a.situacao === 'atende'}
            carregamento="eager"
            className={s.vereditoCapi}
          />
          <div>
            <p className={s.vereditoTitulo}>
              {ICONE_SITUACAO[a.situacao]} {a.titulo}
            </p>
            <p>{a.resumo}</p>
          </div>
        </div>

        {meuCargo !== null ? <EstudarCargo cargo={cargo} meuCargo={meuCargo} /> : null}

        {/* quem atende aos requisitos já vê o passo a passo aberto */}
        <ComoSeInscrever cargo={cargo} aberto={a.situacao === 'atende'} />

        <Cartao>
          <h2 className={s.subtitulo}>Seus requisitos</h2>
          <ul className={s.itens}>
            {a.itens.map((it) => (
              <li key={it.pergunta.id}>
                <span aria-hidden="true">{ICONE_SITUACAO[it.situacao]}</span>
                <span>
                  <strong>{it.pergunta.texto}</strong>
                  <br />
                  <span className={s.ajuda}>
                    {it.explicacao} ({it.pergunta.fonte})
                  </span>
                </span>
              </li>
            ))}
          </ul>
          {cargo.avisos.length > 0 && (
            <>
              <p className={s.legenda}>O edital também pede</p>
              <ul className={s.marcadores}>
                {cargo.avisos.map((x) => (
                  <li key={x.texto}>
                    {x.texto} <span className={s.ajuda}>({x.fonte})</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          <details className={s.detalhes}>
            <summary>Requisitos de todos os cargos para a posse (item 4.1)</summary>
            <ul className={s.marcadores}>
              {REQUISITOS_GERAIS_INFORMATIVOS.map((x) => (
                <li key={x.texto}>
                  {x.texto} <span className={s.ajuda}>({x.fonte})</span>
                </li>
              ))}
            </ul>
          </details>
        </Cartao>

        {cargo.alertas.map((x) => (
          <div key={x.titulo} className={s.alerta}>
            <p className={s.destaque}>
              <IconeTraco nome="alerta" tamanho={20} /> {x.titulo}
            </p>
            <p>{x.texto}</p>
            <p className={s.ajuda}>{x.fonte}</p>
          </div>
        ))}

        <Cartao>
          <h2 className={s.subtitulo}>O cargo</h2>
          <dl className={s.ficha}>
            <dt>Remuneração inicial</dt>
            <dd>{cargo.remuneracao}</dd>
            <dt>Carga horária</dt>
            <dd>{cargo.carga === '12x36' ? 'Plantão 12x36' : `${cargo.carga} por semana`}</dd>
            <dt>Vagas</dt>
            <dd>
              {cargo.vagasAmpla
                ? `${cargo.vagas} na ampla concorrência`
                : 'Só cadastro reserva (CR)'}
              {cargo.pcd ? `, ${cargo.pcd} PcD` : ''}
              {cargo.afro ? `, ${cargo.afro} afrodescendentes` : ''}
            </dd>
            <dt>Taxa de inscrição</dt>
            <dd>{cargo.taxa} (boleto, até 28/12/2026)</dd>
            <dt>Regime</dt>
            <dd>{EDITAL_PALMITAL.regime}</dd>
          </dl>
          {(t.descricao || t.tarefas.length > 0) && (
            <details className={s.detalhes}>
              <summary>O que você vai fazer</summary>
              {t.descricao && <p className={s.texto}>{t.descricao}</p>}
              <ul className={s.marcadores}>
                {t.tarefas.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </details>
          )}
          {t.requisitos && (
            <details className={s.detalhes}>
              <summary>Requisitos completos (Anexo I)</summary>
              <p className={s.texto}>{t.requisitos}</p>
            </details>
          )}
        </Cartao>

        <Cartao>
          <h2 className={s.subtitulo}>Como é a prova</h2>
          <ul className={s.itens}>
            {cargo.fases.map((f) => (
              <li key={f.tipo}>
                <span aria-hidden="true">📝</span>
                <span>
                  <strong>
                    {f.nome}: {f.pontos} pontos
                  </strong>
                  <br />
                  {f.detalhe} <span className={s.ajuda}>({f.fonte})</span>
                </span>
              </li>
            ))}
          </ul>
          <table className={s.tabela}>
            <caption className="sr-only">Matérias da prova objetiva</caption>
            <thead>
              <tr>
                <th>Matéria</th>
                <th>Questões</th>
                <th>Pontos</th>
              </tr>
            </thead>
            <tbody>
              {cargo.materias.map((m) => (
                <tr key={m.nome}>
                  <td>
                    {m.nome}
                    {m.nota && <span className={s.ajuda}> ({m.nota})</span>}
                  </td>
                  <td>{m.questoes}</td>
                  <td>{m.total.toLocaleString('pt-BR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={s.texto}>
            <strong>Nota final:</strong> {cargo.notaFinal.texto}{' '}
            <span className={s.ajuda}>({cargo.notaFinal.fonte})</span>
          </p>
          <details className={s.detalhes}>
            <summary>O que cai (Anexo II)</summary>
            <p className={s.legenda}>Conhecimentos específicos</p>
            <p className={s.texto}>
              {t.especificos ?? 'O edital não traz conteúdo específico para este cargo.'}
            </p>
            {Object.entries(comuns.materias).map(([nome, txt]) => (
              <div key={nome}>
                <p className={s.legenda}>{nome}</p>
                <p className={s.texto}>{txt}</p>
              </div>
            ))}
          </details>
        </Cartao>

        <Cartao>
          <h2 className={s.subtitulo}>Datas importantes</h2>
          <ul className={s.itens}>
            {DATAS_PALMITAL.map((d) => (
              <li key={d.texto}>
                <span aria-hidden="true">📅</span>
                <span>
                  <strong>
                    {dataBR(d.inicio)}
                    {d.fim ? ` a ${dataBR(d.fim)}` : ''}
                    {d.provavel ? ' (data provável)' : ''}
                  </strong>
                  <br />
                  {d.texto} <span className={s.ajuda}>({d.fonte})</span>
                </span>
              </li>
            ))}
          </ul>
        </Cartao>

        {meuCargo !== null ? null : EH_APP ? (
          <div className={s.chamada}>
            <p className={s.destaque}>Já é aluno do Fuse Aprova?</p>
            <p className={s.texto}>
              Entre para estudar com a trilha e os simulados de {cargo.nome}.
            </p>
            <Link className={s.botaoLink} to="/entrar">
              Entrar
            </Link>
          </div>
        ) : (
          <div className={s.chamada}>
            <Capi pose="incentivando" tamanho={96} />
            <p className={s.destaque}>Agora é estudar para passar.</p>
            <p className={s.texto}>
              O Fuse Aprova tem trilha, revisão e simulados no estilo da FAU para {cargo.nome}, do
              jeito que cai em Palmital.
            </p>
            <a className={s.botaoLink} href="/">
              Conhecer o Fuse Aprova
            </a>
            <Link className={s.linkSimples} to="/cadastro">
              Criar minha conta
            </Link>
          </div>
        )}

        <PergunteAoEdital cargo={cargo} />

        <div className={s.botoes}>
          <a className={s.linkSimples} href={whatsapp} target="_blank" rel="noopener noreferrer">
            Compartilhar no WhatsApp<span className="sr-only"> (abre em nova aba)</span>
          </a>
          <Botao3D variante="secundario" onClick={aoOutro}>
            Ver outro cargo
          </Botao3D>
          {a.situacao === 'nao_atende' && (
            <Botao3D variante="claro" onClick={aoDescobrir}>
              Me ajude a achar um cargo
            </Botao3D>
          )}
        </div>
        <Rodape />
      </div>
    </Pagina>
  );
}

/** No app do aluno: troca o cargo de estudo para o cargo do resultado e abre a trilha. */
function EstudarCargo({ cargo, meuCargo }: { cargo: CargoPalmital; meuCargo: string }) {
  const concurso = useConcurso();
  const qc = useQueryClient();
  const navegar = useNavigate();
  const toast = useToast();
  // Os cargos do app têm o nome exato do edital (cargosApp.ts, D45).
  const doApp = concurso.data?.cargos.find((c) => !c.generico && c.nome === cargo.nome);
  const mudar = useMutation({
    mutationFn: (cargoId: string) => chamar('meAtualizar', { corpo: { cargoId } }),
    onSuccess: (novo) => {
      qc.setQueryData(CHAVES.me, novo);
      void qc.invalidateQueries({ queryKey: CHAVES.trilha });
      toast(`Pronto! Agora você estuda para ${cargo.nome}.`, 'sucesso');
      navegar('/aprender');
    },
    onError: (e) => toast(mensagemDeErro(e), 'erro'),
  });
  if (!doApp) return null;
  const ehMeu = doApp.id === meuCargo;
  return (
    <div className={s.chamada}>
      <p className={s.destaque}>
        {ehMeu ? 'Este já é o seu cargo no app' : 'Quer estudar para este cargo?'}
      </p>
      <p className={s.texto}>
        {ehMeu
          ? `A sua trilha e os seus simulados já seguem a prova de ${cargo.nome}.`
          : `A trilha e os simulados passam a seguir a prova de ${cargo.nome}. O que você já estudou continua guardado.`}
      </p>
      {ehMeu ? (
        <Botao3D onClick={() => navegar('/aprender')}>IR PARA A MINHA TRILHA</Botao3D>
      ) : (
        <Botao3D carregando={mudar.isPending} onClick={() => mudar.mutate(doApp.id)}>
          ESTUDAR PARA ESTE CARGO
        </Botao3D>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- pergunte ao edital */

function PergunteAoEdital({ cargo }: { cargo?: CargoPalmital }) {
  const [pergunta, setPergunta] = useState('');
  const m = useMutation({
    mutationFn: () =>
      chamar('editalPergunta', { corpo: { pergunta, ...(cargo ? { cargo: cargo.codigo } : {}) } }),
  });
  return (
    <Cartao como="section">
      <h2 className={s.subtitulo}>Pergunte ao edital</h2>
      <form
        className={s.pilhaPequena}
        onSubmit={(e) => {
          e.preventDefault();
          m.mutate();
        }}
      >
        <Campo
          rotulo="Sua dúvida"
          valor={pergunta}
          onValor={setPergunta}
          maxLength={500}
          placeholder="Ex.: posso pagar a inscrição com Pix?"
        />
        <Botao3D
          type="submit"
          variante="secundario"
          compacto
          carregando={m.isPending}
          disabled={pergunta.trim().length < 5}
        >
          Perguntar
        </Botao3D>
      </form>
      {m.isError && <p className={s.erro}>{mensagemDeErro(m.error)}</p>}
      {m.data && (
        <div aria-live="polite">
          <p className={s.texto}>{m.data.resposta}</p>
          <p className={s.ajuda}>
            Resposta gerada por inteligência artificial a partir do texto do edital. Confira sempre
            o item citado.
          </p>
        </div>
      )}
    </Cartao>
  );
}

function Rodape() {
  return (
    <p className={s.ajuda}>
      Ferramenta informativa do Fuse Aprova, sem ligação com a Prefeitura de Palmital nem com a FAU.
      Vale sempre o edital oficial, publicado em{' '}
      <a href={EDITAL_PALMITAL.site} target="_blank" rel="noopener noreferrer">
        concursosfau.com.br
      </a>
      . Dúvidas: {EDITAL_PALMITAL.emailFau}.
    </p>
  );
}
