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
  // Paleta da logo (15/12): azul-marinho, laranja, azul-claro e amarelo. Laranja dos botões é o 700, com contraste AA no branco.
  cores: {
    primaria: '#0e7490',
    primariaEscura: '#0f172a',
    destaque: '#c2410c',
    destaqueEscuro: '#9a3412',
    destaqueClaro: '#f97316',
    destaqueSuave: '#ffedd5',
    azulClaro: '#06b6d4',
    azulSuave: '#e0f2fe',
    amarelo: '#facc15',
    fundo: '#f8fafc',
    superficie: '#ffffff',
    texto: '#0f172a',
    suave: '#475569',
    borda: '#cbd5e1',
    acerto: '#166534',
    acertoFundo: '#dcfce7',
    erro: '#991b1b',
    erroFundo: '#fee2e2',
    foco: '#0369a1',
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
