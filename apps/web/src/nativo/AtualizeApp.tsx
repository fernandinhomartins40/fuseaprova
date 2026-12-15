import { useEffect, useState } from 'react';
import { chamar } from '../api/cliente';
import { Botao3D, Capi } from '../ui';
import { abrirLoja, versaoDoApp } from './nativo';

/** true se `a` (x.y.z) é mais velha que `b`. Parte que não for número conta como 0. */
export function versaoMenor(a: string, b: string): boolean {
  const pa = a.split('.').map((n) => parseInt(n, 10) || 0);
  const pb = b.split('.').map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < 3; i++) {
    if ((pa[i] ?? 0) !== (pb[i] ?? 0)) return (pa[i] ?? 0) < (pb[i] ?? 0);
  }
  return false;
}

/**
 * Só no app nativo: se a versão instalada é menor que a mínima do servidor (GET /app/versao),
 * cobre a tela toda e leva para a loja. Sem rede ou erro: não bloqueia ninguém.
 */
export default function AtualizeApp() {
  const [obrigatoria, setObrigatoria] = useState(false);
  useEffect(() => {
    let ativo = true;
    void Promise.all([versaoDoApp(), chamar('appVersao', { semRedirecionar: true })])
      .then(([versao, v]) => ativo && setObrigatoria(versaoMenor(versao, v.minima)))
      .catch(() => undefined);
    return () => {
      ativo = false;
    };
  }, []);
  if (!obrigatoria) return null;
  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="atualize-titulo"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        background: 'var(--cor-fundo, #fff)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        padding: 24,
        textAlign: 'center',
      }}
    >
      <Capi pose="incentivando" tamanho={140} />
      <h1 id="atualize-titulo">Atualize o app</h1>
      <p>Esta versão do Fuse Aprova ficou antiga. Atualize na loja para continuar estudando.</p>
      <Botao3D data-autofoco onClick={abrirLoja}>
        ATUALIZAR AGORA
      </Botao3D>
    </div>
  );
}
