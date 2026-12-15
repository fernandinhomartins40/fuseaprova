import { MARCA } from './marca';

/** Logo da marca (public/logo.webp, gerada no Codex e conferida). */
export function Logo({ altura = 40 }: { altura?: number }) {
  return (
    <img
      className="logo"
      src="/logo.webp"
      alt={MARCA.nome}
      height={altura}
      width={Math.round((altura * 600) / 136)}
    />
  );
}
