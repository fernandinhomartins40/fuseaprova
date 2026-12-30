import { useState } from 'react';
import { fraseChance, NOMES_NIVEL_CHANCE, NOTA_CHANCE, type NivelChance } from '@fuse/shared';
import type { ChanceDeCair } from '@fuse/shared/api';
import { Botao3D } from './Botao3D';
import { Modal } from './Modal';
import s from './BarraChance.module.css';

const FORCA: Record<NivelChance, number> = { baixa: 1, media: 2, alta: 3 };
const LEGENDA: { nivel: NivelChance; texto: string }[] = [
  { nivel: 'baixa', texto: 'apareceu pouco ou ainda não apareceu nas provas anteriores.' },
  { nivel: 'media', texto: 'já se repetiu, ou o assunto cai com frequência.' },
  { nivel: 'alta', texto: 'caiu em vários concursos, ou o assunto é dos mais cobrados.' },
];

/** As três barras, como o sinal do Wi-Fi: 1 verde, 2 amarelas ou 3 vermelhas. */
function Sinal({ nivel }: { nivel: NivelChance }) {
  return (
    <span className={[s.sinal, s[nivel]].join(' ')} aria-hidden="true">
      {[1, 2, 3].map((n) => (
        <span key={n} className={n <= FORCA[nivel] ? s.cheia : ''} />
      ))}
    </span>
  );
}

/**
 * D106: chance de a questão cair de novo, pelas provas anteriores. O "i" explica o cálculo e avisa
 * que é probabilidade, não certeza.
 */
export function BarraChance({ chance }: { chance: ChanceDeCair }) {
  const [aberto, setAberto] = useState(false);
  const nome = NOMES_NIVEL_CHANCE[chance.nivel];
  return (
    <>
      <button
        type="button"
        className={s.barra}
        aria-label={`${nome}. Entenda esta probabilidade`}
        onClick={() => setAberto(true)}
      >
        <span className={[s.selo, s[chance.nivel]].join(' ')}>
          <Sinal nivel={chance.nivel} />
          {nome}
          <span className={s.info} aria-hidden="true" />
        </span>
      </button>
      <Modal
        aberto={aberto}
        titulo={nome}
        onFechar={() => setAberto(false)}
        formato="folha"
        rodape={
          <Botao3D data-autofoco onClick={() => setAberto(false)}>
            ENTENDI
          </Botao3D>
        }
      >
        <div className={s.explica}>
          <p>{fraseChance(chance)}</p>
          <ul>
            {LEGENDA.map((l) => (
              <li key={l.nivel}>
                <Sinal nivel={l.nivel} />
                <span>
                  <strong>{NOMES_NIVEL_CHANCE[l.nivel]}:</strong> {l.texto}
                </span>
              </li>
            ))}
          </ul>
          <p>
            <strong>É uma probabilidade, não uma certeza.</strong> A questão pode voltar igual, de
            outro jeito ou não cair. Estude também as de barra verde.
          </p>
          <p className={s.nota}>{NOTA_CHANCE}</p>
        </div>
      </Modal>
    </>
  );
}
