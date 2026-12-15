import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { IntensivoHojeResposta } from '@fuse/shared/api';
import { mensagemDeErro } from '../../api/cliente';
import { useMe } from '../../api/consultas';
import {
  BarraProgresso,
  Botao3D,
  CabecalhoApp,
  Capi,
  Carregando,
  Chip,
  ErroTela,
  IconeTraco,
  Pagina,
  TituloSecao,
} from '../../ui';
import { plural } from '../comum';
import { useIntensivo } from './useIntensivo';
import s from './Intensivao.module.css';

type Bloco = IntensivoHojeResposta['blocos'][number];

const NOME_BLOCO: Record<Bloco['tipo'], string> = {
  especificos: 'Específicos do seu cargo',
  base: 'Base: Português, Matemática e Gerais',
  erros: 'Erros para revisar',
  relampago: 'Revisão relâmpago',
  simulado: 'Simulado de domingo',
};

/** Plano de exemplo que aparece desfocado para quem ainda não pagou. */
const PLANO_AMOSTRA: IntensivoHojeResposta = {
  fase: 'normal',
  meta: 45,
  blocos: [
    { tipo: 'especificos', feito: 0, total: 15 },
    { tipo: 'base', feito: 0, total: 20 },
    { tipo: 'erros', feito: 0, total: 10 },
    { tipo: 'relampago', feito: 0, total: 5 },
  ],
  mapa: { treinados: 12, total: 41, faltam: [] },
  calendario: Array.from({ length: 30 }, (_, i) => ({ dia: `dia-${i + 1}`, fechado: i < 4 })),
  falaCapi: 'Um passo de cada vez. Vamos fechar o dia?',
  checklist: [],
};

/** `/intensivao`: contagem regressiva, mapa do edital, plano do dia e calendário. */
export default function Intensivao() {
  const me = useMe();
  const navegar = useNavigate();
  const { amostra, existe, diasParaProva, hoje, carregando } = useIntensivo();

  if (carregando) return <Carregando />;
  return (
    <Pagina comNav rotulo="Intensivão">
      <CabecalhoApp nome={me.data?.nome} id={me.data?.id} />
      <h1 className={s.titulo}>Intensivão</h1>
      {hoje.isError ? (
        <ErroTela mensagem={mensagemDeErro(hoje.error)} onTentar={() => hoje.refetch()} />
      ) : !existe ? (
        <Capi pose="explicando" tamanho={140} fala="O intensivão abre 30 dias antes da prova." />
      ) : (
        <>
          <section className={s.contagem} aria-label="Contagem regressiva">
            <span className={s.numero}>{diasParaProva ?? '–'}</span>
            <span className={s.numeroLegenda}>
              {diasParaProva === 1 ? 'dia para a prova' : 'dias para a prova'}
            </span>
          </section>
          {amostra ? (
            <div className={s.amostra}>
              <div className={s.desfocado} aria-hidden="true">
                <Plano d={PLANO_AMOSTRA} leitura />
              </div>
              <div className={s.convite}>
                <h2 className={s.conviteTitulo}>O plano do dia é do preparatório completo</h2>
                <Botao3D onClick={() => navegar('/pagamento')}>GARANTIR ACESSO COMPLETO</Botao3D>
              </div>
            </div>
          ) : hoje.data ? (
            <Plano d={hoje.data} />
          ) : null}
        </>
      )}
    </Pagina>
  );
}

function Plano({ d, leitura = false }: { d: IntensivoHojeResposta; leitura?: boolean }) {
  const navegar = useNavigate();
  const [aberto, setAberto] = useState(false);
  // O simulado de domingo é o simulado normal (a API recusa iniciá-lo como bloco).
  const iniciar = (bloco: Bloco['tipo']) =>
    navegar(bloco === 'simulado' ? '/simulado' : `/intensivao/praticar?bloco=${bloco}`);

  if (d.fase === 'prova') {
    return (
      <Capi
        pose="celebrando"
        tamanho={170}
        fala={d.falaCapi || 'Hoje é o dia! Respire fundo, confie no que você treinou. Boa sorte!'}
      />
    );
  }
  if (d.fase === 'vespera') {
    return (
      <>
        <Capi pose="incentivando" tamanho={140} fala={d.falaCapi} />
        <TituloSecao>Checklist da prova</TituloSecao>
        <ul className={s.lista}>
          {d.checklist.map((i) => (
            <li key={i.texto} className={s.item}>
              <span className={`${s.marca} ${i.feito ? s.marcaFeita : ''}`} aria-hidden="true">
                {i.feito ? <IconeTraco nome="check" tamanho={14} espessura={3.4} /> : null}
              </span>
              <span className={s.itemTexto}>
                {i.texto}
                {i.feito ? <span className={'sr-only'}> (feito)</span> : null}
              </span>
            </li>
          ))}
        </ul>
      </>
    );
  }
  return (
    <>
      <Capi pose="explicando" tamanho={120} fala={d.falaCapi} />
      <button
        type="button"
        className={s.mapa}
        aria-expanded={aberto}
        disabled={leitura}
        onClick={() => setAberto((v) => !v)}
      >
        <span className={s.mapaTexto}>
          Você já treinou {d.mapa.treinados} de {d.mapa.total} temas do seu edital
        </span>
        <BarraProgresso
          valor={d.mapa.total ? d.mapa.treinados / d.mapa.total : 0}
          rotulo="Temas do edital treinados"
          fina
        />
      </button>
      {aberto ? (
        <ul className={s.lista} aria-label="Temas que faltam">
          {d.mapa.faltam.map((t) => (
            <li key={t.assuntoId} className={s.item}>
              <span className={s.itemTexto}>
                {t.nome} <Chip variante="azul">{t.disciplina}</Chip>
              </span>
              <Botao3D
                variante="secundario"
                compacto
                bloco={false}
                onClick={() => navegar(`/reforco/praticar?assunto=${t.assuntoId}`)}
                aria-label={`Treinar ${t.nome}`}
              >
                TREINAR
              </Botao3D>
            </li>
          ))}
        </ul>
      ) : null}

      <TituloSecao>
        {d.fase === 'leve'
          ? 'Reta final: só revisão'
          : `Hoje · meta de ${plural(d.meta, 'questão', 'questões')}`}
      </TituloSecao>
      <ul className={s.lista}>
        {d.blocos.map((b) => {
          const feito = b.total > 0 && b.feito >= b.total;
          return (
            <li key={b.tipo} className={s.bloco}>
              <div className={s.itemTopo}>
                <span className={`${s.marca} ${feito ? s.marcaFeita : ''}`} aria-hidden="true">
                  {feito ? <IconeTraco nome="check" tamanho={14} espessura={3.4} /> : null}
                </span>
                <span className={s.itemTexto}>{NOME_BLOCO[b.tipo]}</span>
                <span className={s.conta}>
                  {b.feito}/{b.total}
                  {feito ? <span className={'sr-only'}> (feito)</span> : null}
                </span>
              </div>
              <BarraProgresso
                valor={b.total ? b.feito / b.total : 0}
                rotulo={`${NOME_BLOCO[b.tipo]}: ${b.feito} de ${b.total}`}
                fina
              />
              {!leitura && !feito ? (
                <Botao3D
                  variante="claro"
                  compacto
                  bloco={false}
                  onClick={() => iniciar(b.tipo)}
                  aria-label={`${b.feito > 0 ? 'Continuar' : 'Começar'}: ${NOME_BLOCO[b.tipo]}`}
                >
                  {b.feito > 0 ? 'CONTINUAR' : 'COMEÇAR'}
                </Botao3D>
              ) : null}
            </li>
          );
        })}
      </ul>

      <TituloSecao>Seus 30 dias</TituloSecao>
      <ol className={s.calendario} aria-label="Calendário do intensivão">
        {d.calendario.map((c, i) => (
          <li
            key={c.dia}
            className={`${s.dia} ${c.fechado ? s.diaFechado : ''}`}
            aria-label={`Dia ${i + 1}: ${c.fechado ? 'fechado' : 'aberto'}`}
          >
            {c.fechado ? <IconeTraco nome="check" tamanho={14} espessura={3.4} /> : i + 1}
          </li>
        ))}
      </ol>
    </>
  );
}
