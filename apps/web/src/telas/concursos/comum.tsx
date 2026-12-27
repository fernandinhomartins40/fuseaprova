import { formatarReais } from '@fuse/shared';
import { AVISO_INDEPENDENTE, creditoDoBrasao, type ConcursoVitrine } from '@fuse/shared/api';
import type { NIVEIS_EDITAL } from '@fuse/shared/editais';
import s from './Concursos.module.css';

export const NOMES_NIVEL: Record<(typeof NIVEIS_EDITAL)[number], string> = {
  fundamental: 'Fundamental',
  medio: 'Médio',
  tecnico: 'Técnico',
  superior: 'Superior',
};

export const dataBR = (iso: string) => iso.split('-').reverse().join('/');

/**
 * O Pix do concurso. Sem conta, o cadastro já nasce nele (D85, `?concurso=<slug>`, o mesmo link dos
 * anúncios) e, se ele não estiver à venda, volta para o Pix (`?voltar=`).
 */
export function linkDaCompra(c: { id: string; slug: string }, logado: boolean): string {
  const pix = `/pagamento?concurso=${c.id}`;
  return logado ? pix : `/cadastro?concurso=${c.slug}&voltar=${encodeURIComponent(pix)}`;
}

/** Só os cargos com o preparatório aberto; sem venda, os do edital. */
export function textoCargos(
  c: Pick<ConcursoVitrine, 'venda' | 'cargos' | 'cargosAbertos'>,
): string {
  const n = c.venda === 'vendendo' ? c.cargosAbertos : c.cargos;
  const nome = n === 1 ? 'cargo' : 'cargos';
  if (c.venda !== 'vendendo') return `${n} ${nome} no edital`;
  return `${n} ${nome} ${n === 1 ? 'disponível' : 'disponíveis'}`;
}

/** "R$ 197" e, na promoção, "até 21/12" (D85); `cartao` só quando o preço no cartão é outro (D97). */
export function textoPreco(
  c: Pick<ConcursoVitrine, 'precoCentavos' | 'precoDeCentavos' | 'promoAte' | 'cartaoCentavos' | 'parcelasMax'>,
): {
  preco: string;
  de: string | null;
  ate: string | null;
  cartao: string | null;
} {
  const reais = (n: number) => formatarReais(n).replace(',00', '');
  return {
    preco: reais(c.precoCentavos),
    de: c.precoDeCentavos ? reais(c.precoDeCentavos) : null,
    ate: c.promoAte ? dataBR(c.promoAte).slice(0, 5) : null,
    cartao: c.cartaoCentavos > c.precoCentavos ? `${reais(c.cartaoCentavos)} em até ${c.parcelasMax}x no cartão` : null,
  };
}

/** Brasão do município, sempre com o aviso de curso independente (decisão do dono, 17/12). */
export function CabecalhoConcurso({
  c,
  como: Titulo = 'h1',
}: {
  c: Pick<ConcursoVitrine, 'titulo' | 'brasaoUrl' | 'banca'>;
  como?: 'h1' | 'h2';
}) {
  const credito = creditoDoBrasao(c.brasaoUrl);
  return (
    <div>
      <div className={s.topo}>
        {c.brasaoUrl ? (
          <img src={c.brasaoUrl} alt="" width={56} height={56} className={s.brasao} />
        ) : null}
        <Titulo className={Titulo === 'h1' ? s.titulo : s.subtitulo}>{c.titulo}</Titulo>
      </div>
      <p className={s.aviso}>{AVISO_INDEPENDENTE}</p>
      {credito ? (
        <p className={s.aviso}>
          Brasão:{' '}
          <a href={credito.fonteUrl} target="_blank" rel="noreferrer">
            {credito.autor}
          </a>
          ,{' '}
          <a href={credito.licencaUrl} target="_blank" rel="noreferrer">
            {credito.licenca}
          </a>
          , convertido.
        </p>
      ) : null}
    </div>
  );
}
