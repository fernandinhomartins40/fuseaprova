# Ligar uma startup à Meta: passo a passo

Testado com o Bora Marca em 28/12/2026. Troque **NOME**, **@conta** e o endereço do site em cada startup.

**Vale para todas:** portfólio Fuse Agência (1300625125525434), app "Fuse Agência" (2144644333091083), conta de anúncios 1674784337323723 e usuário do sistema "zapfuse". Não criar app nem conta de anúncios nova. Antes de cada passo, conferir se o nome no topo é **Fuse Agência**.

## O que o dono faz

### 1. Instagram (celular)
https://www.instagram.com
1. Criar a conta e mudar para profissional, tipo **Empresa**.

### 2. Página
https://business.facebook.com/latest/settings/pages?business_id=1300625125525434
1. **+ Adicionar** → **Criar nova Página**.
2. Nome: **NOME**. Categoria usada no Bora Marca: empresa de software.

### 3. Ligar o Instagram à Página (aplicativo do Instagram)
1. Entrar na **@conta** → foto → **Editar perfil** → **Página** → **Conectar uma Página existente** → **NOME**.

### 4. Conferir o Instagram no portfólio
https://business.facebook.com/latest/settings/instagram_account?business_id=1300625125525434
1. A **@conta** precisa estar na lista. Se não estiver: **+ Adicionar** e entrar com ela.

### 5. Dar acesso ao painel
https://business.facebook.com/latest/settings/system_users?business_id=1300625125525434
1. **zapfuse** → **Atribuir ativos** → **Páginas** → marcar **NOME** → **Controle total** → salvar.
2. Só a Página basta: o Instagram chega ao painel por ela.
3. Nunca clicar em "Gerar token" nem em "Anular tokens".

### 6. Criar o pixel
https://business.facebook.com/latest/settings/events_dataset_and_pixel?business_id=1300625125525434
1. **+ Adicionar**. Nome: **NOME - vendas**.
2. **Desmarcar** a caixinha "Conecte todos os conjuntos de dados novos e existentes…".
3. Categoria: é opcional, deixar em branco. O site também é opcional.
4. **Criar**. Na sequência a Meta oferece conectar a conta de anúncios: marcar **1674784337323723** e confirmar.
5. Se falar em instalar código manualmente, fechar no X.
6. Abrir o pixel → aba **Ativos conectados** (a última, ao lado de Pessoas e Parceiros) e conferir se a conta **1674784337323723** está lá. Se não estiver, conectar. Sem isso o pixel não aparece no painel.
7. Aba **Pessoas** → **Atribuir pessoas** → **zapfuse** com acesso total.

## O que o Claude faz
1. `atualizar_contas_redes` e `ver_pagina`: conferir a Página e o Instagram.
2. `pixels_anuncio`: conferir o pixel.
3. `configurar_vendas` com a `origem` do produto (o domínio sem o final, ex.: `boramarca`) e o `pixel_id`. Sem isso, os eventos caem no pixel do Fuse Aprova.
4. Visual, assim que a Página estiver com acesso (não esperar o dono pedir):
   - ler o kit oficial da startup (logo, cores, telas, frases do site);
   - **foto de perfil:** o ícone oficial do kit, sem passar por IA;
   - **capa:** o Codex gera a imagem inteira (2,63:1), com logo, tela do app e arte aprovada como referência; o que importa fica fora dos 17% de cada lado e dos 22% de baixo;
   - **nitidez da capa:** poucos elementos e grandes, nenhum texto miúdo na tela do app; enviar em 1640x624 e conferir reduzida a 940 px de largura, que é como o Facebook mostra (a 1ª do Bora Marca tinha a tela inteira do app e pareceu borrada);
   - comparar a logo gerada com a oficial, em zoom, e simular o corte do celular;
   - publicar com `foto_perfil_pagina`, `capa_pagina` e `editar_info_pagina`, e conferir a imagem que ficou no ar;
   - `salvar_marca` e `acervo_marca` no Estúdio;
   - deixar os arquivos em `Downloads/Redes das startups/NOME` e mandar ao dono a foto e a bio do Instagram.
5. No sistema da startup: enviar cadastro e compra para `/api/vendas/evento` e revisar a política de privacidade.
6. Campanhas criadas pausadas; ativar só com o ok do dono.

## Quando a startup está pronta
Só passar para a próxima com tudo marcado (regra do dono, 28/12/2026):
- [ ] Página com foto, capa, textos e site
- [ ] Instagram com foto, nome, bio e link
- [ ] Página e Instagram no painel
- [ ] Pixel ligado ao produto
- [ ] Cadastros e vendas chegando ao painel

## O que não funcionou
| Tentativa | O que aconteceu | Fazer assim |
|---|---|---|
| Criar o segundo pixel pela API | A Meta recusa (#6200 e #10) | O dono cria (passo 6) |
| Criar o pixel pelo Gerenciador de Eventos | Várias telas de instalação e o pixel não foi criado | Criar em Configurações |
| Ligar o Instagram pelo link do Facebook | O dono não conseguiu | Usar o aplicativo |
| Atribuir o Instagram ao zapfuse | Não foi preciso | Só a Página |
| Criar a Página e o pixel e parar aí (Rapidinho) | Nenhum dos dois apareceu no painel | Existir no portfólio não basta: atribuir a Página ao zapfuse (passo 5) e conectar o pixel à conta 1674784337323723 (passo 6) |
| Só pôr o Instagram no portfólio, sem ligar à Página (MercadoFlow) | A conta não apareceu no painel | Conta profissional (passo 1) e ligação à Página (passo 3) são obrigatórias |
| Conectar a conta de anúncios depois, em "Ativos conectados" | Não foi preciso | A própria criação do pixel oferece |

**Ainda não testado:** nenhum pixel além do Fuse Aprova recebeu evento real. Em 29/12 o dono atribuiu o zapfuse, com acesso total, aos pixels.

## Situação
| Startup | Página e Instagram | Pixel | Envio de cadastros e vendas |
|---|---|---|---|
| Fuse Aprova | ok | 1805580383878713 | ok |
| Bora Marca | Página completa; a API não mostra bio nem link do Instagram (conferir) | 1680187407176461 | enviado em 28/12 (só contas criadas pelo site), falta o primeiro evento |
| Digiurban | Página completa (28/12); @digiurbanapp ligado, falta nome, foto, bio e link do Instagram | 1216956111009136 | no ar em 28/12 (só o pedido de demonstração), falta o primeiro evento |
| Apostila Certa | ok | 3758120261009599 | ligado em 28/12, falta o primeiro evento |
| MercadoFlow | Página "Mercado Flow" completa e @mercadoflow.app no painel (29/12); conferir bio e link do Instagram | 1812547436481590 | publicado em 29/12 (cadastro pelo site e primeiro pagamento), falta o primeiro evento |
| Rapidinho Entrega | Página completa e @rapidinho.entrega no painel (29/12); conferir foto, bio e link do Instagram | 1659173095419814 | no ar em 29/12 (só lojista que veio de anúncio: cadastro e primeira mensalidade), falta o primeiro evento |
| Fuse Concursos (perfil de notícias) | Página completa e @fuseconcursos no painel (29/12); conferir foto, bio e link do Instagram | sem pixel próprio: não tem cadastro nem venda | não se aplica; link da bio: https://www.fuseaprova.com.br/fuseconcursos |
| Fusemotion | Página completa e @fusemotion.app no painel (02/01/2027); conferir foto, bio e link do Instagram | 1653543863123382 | no ar em 02/01/2027 (só licença nova comprada pelo site; renovação e pacotes não), falta o primeiro evento |

**Antes de ligar o envio de um produto:** ler a política de privacidade dele. Se ela disser que não usa dados para publicidade (Bora Marca e Digiurban diziam), a política muda junto com o envio, e contas antigas e apps ficam de fora.
