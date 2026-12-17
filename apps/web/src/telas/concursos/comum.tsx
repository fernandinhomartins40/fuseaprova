import { AVISO_INDEPENDENTE, type ConcursoVitrine } from '@fuse/shared/api';
import type { NIVEIS_EDITAL } from '@fuse/shared/editais';
import s from './Concursos.module.css';

export const NOMES_NIVEL: Record<(typeof NIVEIS_EDITAL)[number], string> = {
  fundamental: 'Fundamental',
  medio: 'Médio',
  tecnico: 'Técnico',
  superior: 'Superior',
};

export const dataBR = (iso: string) => iso.split('-').reverse().join('/');

/** O Pix do concurso; sem conta, o cadastro volta para ele (`?voltar=`). */
export function linkDaCompra(concursoId: string, logado: boolean): string {
  const pix = `/pagamento?concurso=${concursoId}`;
  return logado ? pix : `/cadastro?voltar=${encodeURIComponent(pix)}`;
}

/** Brasão do município, sempre com o aviso de curso independente (decisão do dono, 17/12). */
export function CabecalhoConcurso({
  c,
  como: Titulo = 'h1',
}: {
  c: Pick<ConcursoVitrine, 'titulo' | 'brasaoUrl' | 'banca'>;
  como?: 'h1' | 'h2';
}) {
  return (
    <div>
      <div className={s.topo}>
        {c.brasaoUrl ? (
          <img src={c.brasaoUrl} alt="" width={56} height={56} className={s.brasao} />
        ) : null}
        <Titulo className={Titulo === 'h1' ? s.titulo : s.subtitulo}>{c.titulo}</Titulo>
      </div>
      <p className={s.aviso}>{AVISO_INDEPENDENTE}</p>
    </div>
  );
}
