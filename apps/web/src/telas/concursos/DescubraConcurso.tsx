import { useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import type { CargoEdital } from '@fuse/shared/editais';
import { ErroApi, mensagemDeErro } from '../../api/cliente';
import { useMe } from '../../api/consultas';
import {
  Botao3D,
  CabecalhoVoltar,
  Capi,
  Carregando,
  Cartao,
  Chip,
  ErroTela,
  Pagina,
} from '../../ui';
import NaoEncontrada from '../NaoEncontrada';
import { useConcursoPublico } from './ConcursoPublico';
import { CabecalhoConcurso, linkDaCompra, NOMES_NIVEL } from './comum';
import s from './Concursos.module.css';

/** Palmital tem a ferramenta completa (D44), que continua em /descubra-seu-cargo. */
const SLUG_PALMITAL = 'palmital-pr-2026';

/** D77: `/concursos/:slug/descubra-seu-cargo`, genérico a partir do edital público. */
export default function DescubraConcurso() {
  const { slug = '' } = useParams();
  const q = useConcursoPublico(slug);
  const me = useMe({ semRedirecionar: true });
  const navegar = useNavigate();
  const [nivel, setNivel] = useState<CargoEdital['nivel'] | null>(null);
  const [cargo, setCargo] = useState<CargoEdital | null>(null);
  const [marcados, setMarcados] = useState<ReadonlySet<string>>(new Set());

  if (slug === SLUG_PALMITAL) return <Navigate to="/descubra-seu-cargo" replace />;
  if (q.isPending) return <Carregando />;
  if (q.isError) {
    if (q.error instanceof ErroApi && q.error.status === 404) return <NaoEncontrada />;
    return <ErroTela mensagem={mensagemDeErro(q.error)} onTentar={() => void q.refetch()} />;
  }
  const c = q.data;
  const niveis = [...new Set(c.edital.cargos.map((g) => g.nivel))];
  const lista = c.edital.cargos.filter((g) => !nivel || g.nivel === nivel);

  if (!cargo) {
    return (
      <Pagina>
        <CabecalhoVoltar para={`/concursos/${c.slug}`} titulo="Descubra seu cargo" />
        <div className={s.pilha}>
          <CabecalhoConcurso c={c} como="h2" />
          <Capi
            pose="explicando"
            tamanho={96}
            fala="Escolha um cargo e confira, item por item, se você atende aos requisitos do edital."
          />
          {niveis.length > 1 ? (
            <div className={s.chips} role="group" aria-label="Nível">
              {[null, ...niveis].map((n) => (
                <button
                  key={n ?? 'todos'}
                  type="button"
                  className={s.botaoCargo}
                  style={{ width: 'auto' }}
                  aria-pressed={nivel === n}
                  onClick={() => setNivel(n)}
                >
                  {n ? NOMES_NIVEL[n] : 'Todos'}
                </button>
              ))}
            </div>
          ) : null}
          <ul className={s.lista}>
            {lista.map((g) => (
              <li key={`${g.codigo ?? ''}${g.nome}`}>
                <button
                  type="button"
                  className={s.botaoCargo}
                  onClick={() => {
                    setCargo(g);
                    setMarcados(new Set());
                  }}
                >
                  <strong>{g.nome}</strong>
                  <span className={s.meta} style={{ display: 'block' }}>
                    {NOMES_NIVEL[g.nivel]} · {g.vagas} vaga(s) · {g.salario}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Pagina>
    );
  }

  const faltam = cargo.requisitos.filter((r) => !marcados.has(r));
  const atende = faltam.length === 0;
  return (
    <Pagina>
      <CabecalhoVoltar aoVoltar={() => setCargo(null)} titulo="Descubra seu cargo" />
      <div className={s.pilha}>
        <CabecalhoConcurso c={c} como="h2" />
        <Cartao como="section">
          <h2 className={s.subtitulo}>{cargo.nome}</h2>
          <p className={s.meta}>
            {NOMES_NIVEL[cargo.nivel]} · {cargo.vagas} vaga(s) · {cargo.salario}
            {cargo.carga ? ` · ${cargo.carga}` : ''}
          </p>
          <p className={s.texto} style={{ margin: '12px 0 8px' }}>
            Marque o que você já tem:
          </p>
          <div className={s.pilha} style={{ gap: 10, paddingBottom: 0 }}>
            {cargo.requisitos.map((r) => (
              <label key={r} className={s.opcao}>
                <input
                  type="checkbox"
                  checked={marcados.has(r)}
                  onChange={(e) => {
                    const novo = new Set(marcados);
                    if (e.target.checked) novo.add(r);
                    else novo.delete(r);
                    setMarcados(novo);
                  }}
                />
                {r}
              </label>
            ))}
          </div>
          <div className={s.chips}>
            {atende ? (
              <Chip variante="acerto">Você atende</Chip>
            ) : (
              <Chip variante="laranja">
                Falta: {faltam[0]}
                {faltam.length > 1 ? ` (+${faltam.length - 1})` : ''}
              </Chip>
            )}
          </div>
        </Cartao>
        <Capi
          pose={atende ? 'celebrando' : 'incentivando'}
          tamanho={96}
          fala={
            atende
              ? 'Pelo que você marcou, você atende aos requisitos. Confira sempre o edital oficial.'
              : 'Ainda falta algum requisito. Dá para conseguir até a posse? Confira o edital oficial.'
          }
        />
        {c.venda === 'vendendo' ? (
          <Botao3D onClick={() => navegar(linkDaCompra(c.id, !!me.data))}>
            ESTUDAR PARA ESTE CARGO
          </Botao3D>
        ) : (
          <p className={s.ajuda}>O preparatório deste concurso abre em breve.</p>
        )}
        <Botao3D variante="secundario" onClick={() => setCargo(null)}>
          Ver outro cargo
        </Botao3D>
      </div>
    </Pagina>
  );
}
