import type { ReactNode } from 'react';
import type { PainelAluno } from '@fuse/shared/api';
import { mensagemDeErro } from '../api';

export const SITUACOES: Record<PainelAluno['situacao'], string> = {
  pago: 'Pago',
  teste: 'Conta de teste',
  pix_pendente: 'Pix gerado',
  sem_pagamento: 'Sem pagamento',
  estornado: 'Estornado',
};
export const STATUS_PEDIDO: Record<string, string> = {
  pago: 'Pago',
  pendente: 'Pendente',
  vencido: 'Vencido',
  estornado: 'Estornado',
};

export function Situacao({ s }: { s: PainelAluno['situacao'] }) {
  return <span className={`etiqueta ${s}`}>{SITUACOES[s]}</span>;
}

export function Pagina({
  titulo,
  sub,
  children,
}: {
  titulo: string;
  sub?: string;
  children: ReactNode;
}) {
  return (
    <>
      <h1>{titulo}</h1>
      {sub && <p className="nota">{sub}</p>}
      {children}
    </>
  );
}

export function Estado({ q }: { q: { isPending: boolean; isError: boolean; error: unknown } }) {
  if (q.isPending) return <p role="status">Carregando…</p>;
  if (q.isError)
    return (
      <p role="alert" className="erro">
        {mensagemDeErro(q.error)}
      </p>
    );
  return null;
}
