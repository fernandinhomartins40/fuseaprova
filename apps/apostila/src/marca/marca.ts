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
  endereco: 'Rua Antonio Gregorio Ferreira, 298, Conradinho, Guarapuava/PR, CEP 85055-270',
  /** Atendimento da Fuse Agência (o mesmo do site da empresa). */
  email: 'contato@fuseagencia.com.br',
  whatsapp: '5542999292274',
  whatsappTexto: '(42) 99929-2274',
  // Paleta oficial da logo (faixa do dono, 15/12): marinho #10192D, laranja #FC7319, azul #0AB2D0, amarelo #FBCC1A.
  // Laranja, azul e amarelo são fundo com texto marinho (contraste AA); "primaria" é o azul escurecido só para texto e link.
  cores: {
    primaria: '#07788c',
    primariaEscura: '#10192d',
    destaque: '#fc7319',
    destaqueEscuro: '#d4580a',
    destaqueClaro: '#fc7319',
    destaqueSuave: '#fff1e6',
    azulClaro: '#0ab2d0',
    azulEscuro: '#0891a9',
    azulSuave: '#e2f7fb',
    amarelo: '#fbcc1a',
    amareloEscuro: '#d9a900',
    amareloSuave: '#fff8db',
    fundo: '#f4f7fb',
    superficie: '#ffffff',
    texto: '#10192d',
    suave: '#4a5568',
    borda: '#dfe5ee',
    acerto: '#15803d',
    acertoEscuro: '#166534',
    acertoFundo: '#dcfce7',
    erro: '#dc2626',
    erroEscuro: '#991b1b',
    erroFundo: '#fee2e2',
    foco: '#07788c',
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
