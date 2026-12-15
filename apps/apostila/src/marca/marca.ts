/**
 * Identidade da segunda marca (D68): Apostila Certa. O nome, as cores e os dados legais moram só aqui.
 * Nada do Fuse Aprova (nome, Capi, tokens, fontes do kit).
 */
export const MARCA = {
  nome: 'Apostila Certa',
  dominio: 'apostilacerta.com',
  slogan: 'O resumo certo e as questões certas para a sua vaga.',
  // Decreto 7.962/2013: quem vende pela internet mostra razão social, CNPJ e endereço.
  empresa: 'FUSE AGENCIA LTDA',
  cnpj: '42.761.086/0001-15',
  cidade: 'Guarapuava/PR',
  cores: {
    primaria: '#0f766e',
    primariaEscura: '#134e4a',
    destaque: '#f59e0b',
    destaqueSuave: '#fef3c7',
    fundo: '#f8faf9',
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
