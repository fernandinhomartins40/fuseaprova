/**
 * Identidade provisória e neutra. O nome e as cores moram só aqui: o agente M3 troca este arquivo
 * (e o <title> do index.html) quando o nome da marca for escolhido. Nada do Fuse Aprova.
 */
export const MARCA = {
  nome: 'Apostila Online',
  slogan: 'Resumo e questões comentadas, matéria por matéria.',
  cores: {
    primaria: '#1d4ed8',
    primariaEscura: '#1e3a8a',
    fundo: '#f8fafc',
    superficie: '#ffffff',
    texto: '#0f172a',
    suave: '#475569',
    borda: '#94a3b8',
    acerto: '#166534',
    acertoFundo: '#dcfce7',
    erro: '#991b1b',
    erroFundo: '#fee2e2',
    foco: '#b45309',
  },
} as const;

/** Joga as cores como variáveis CSS (o styles/global.css só usa as variáveis). */
export function aplicarMarca(): void {
  const raiz = document.documentElement.style;
  for (const [k, v] of Object.entries(MARCA.cores)) {
    raiz.setProperty(`--${k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`, v);
  }
  document.title = MARCA.nome;
}
