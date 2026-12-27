/**
 * CLI da API.
 *
 *   pnpm --filter api cli admin:criar --email dono@x.com --nome "Luiz Oliveira" [--senha …]
 *
 * Sem --senha (e sem ADMIN_SENHA no ambiente), pede a senha no terminal sem eco.
 * O admin entra pelo /admin/entrar e cuida do conteúdo; a equipe não estuda, então a conta não
 * ganha acesso pago (D24). Se o e-mail já existe, vira admin.
 *
 * D13:
 *   pnpm --filter @fuse/api cli superadmin:criar --email dono@x.com [--nome "Luiz Oliveira"] [--senha …]
 *     Conta que já existe: só promove o papel (a senha NÃO muda nem é pedida).
 *     Conta nova: precisa de --nome; sem --senha (e sem ADMIN_SENHA), gera uma senha forte e
 *     mostra uma única vez. O 2FA é configurado no primeiro login, em /super/2fa.
 *   pnpm --filter @fuse/api cli superadmin:resetar-2fa --email dono@x.com
 *     Apaga o 2FA (perdeu o celular e os códigos de recuperação). Encerra as sessões.
 *
 * D45:
 *   pnpm --filter @fuse/api cli edital:palmital [--simular]
 *     Mostra o que a importação dos 49 cargos do edital de Palmital vai mudar. Não grava nada.
 *   pnpm --filter @fuse/api cli edital:palmital --aplicar --confirmar
 *     Grava os cargos do edital (invisíveis para o aluno até publicar), com a foto do antes.
 *   pnpm --filter @fuse/api cli edital:palmital --publicar --confirmar
 *     Liga o modo edital (o mesmo botão "Publicar edital" do painel).
 *   pnpm --filter @fuse/api cli edital:palmital --desfazer --confirmar
 *     Volta o concurso e os cargos à foto da importação.
 *
 * D46:
 *   pnpm --filter @fuse/api cli foco:cargo
 *     Relatório do foco no cargo de cada aluno com acesso (temas, lição atual, revisões). Não grava.
 *   pnpm --filter @fuse/api cli foco:cargo --revisoes --confirmar
 *     Tira da fila as revisões de questões de outras profissões (sem apagar), com a lista na auditoria.
 *   pnpm --filter @fuse/api cli foco:cargo --desfazer --confirmar
 *     Devolve essas revisões à fila.
 *     O relatório também lista, por cargo, as questões de lei municipal de outra cidade que saem (D52).
 *
 * D77:
 *   pnpm --filter @fuse/api cli concurso:auditar --concurso <slug> [--todos]   (--todos: também os cargos fechados)
 *   pnpm --filter @fuse/api cli concurso:liberar --concurso <slug> [--confirmar]   (D79: provas da Quest da banca)
 *     Por cargo: questões da profissão (200+), de outra profissão (zero), temas do edital com 5+
 *     questões (70%+), simulado montando e banca do concurso. Não grava; sai com erro se um cargo falhar.
 *
 * D52:
 *   pnpm --filter @fuse/api cli autorais:importar <pasta> [--concurso <slug>] [--confirmar]
 *     Importa as questões autorais (dados/autorais/**\/*.json) como rascunho, sem duplicar.
 *     Sem --confirmar só mostra o antes e o que entraria. --concurso (D53): o slug do concurso
 *     do pacote do edital (padrão: palmital-pr-2026).
 *
 * D86:
 *   pnpm --filter @fuse/api cli autorais:biblioteca <pasta dados/autorais> [--concurso <slug,slug>] [--confirmar]
 *     Liga a biblioteca de autorais por profissão aos concursos (padrão: todos os da biblioteca).
 *
 * D74:
 *   pnpm --filter @fuse/api cli concurso:montar --concurso <slug> [--confirmar]
 *     Cria o concurso INATIVO, com os cargos do edital (@fuse/shared/montagens) e sem trilha: quem a
 *     monta é o `conteudo:aplicar --concurso <slug>`, só com as questões da banca.
 *     Sem --confirmar só mostra o que faria. Rodar de novo atualiza; concurso ativo é recusado.
 *
 * D85:
 *   pnpm --filter @fuse/api cli concurso:precos <arquivo.json> --motivo "..." [--confirmar]
 *     Aplica o preço de vários concursos: [{ slug, precoCentavos, precoDeCentavos, promoCentavos, promoAte, cartaoCentavos, cartaoParcelas }].
 *     Mesma validação e auditoria do /super. Concurso com Pix pendente é pulado (mude pelo /super).
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { and, eq } from 'drizzle-orm';
import { conectar, descreverImportacaoAutorais, importarAutorais, migrar, schema } from '@fuse/db';
import { normalizarEmail, validarEmail, validarNomeCompleto, SENHA_MINIMA } from '@fuse/shared';
import {
  aplicarEditalPalmital,
  descreverPlano,
  desfazerEditalPalmital,
  planejarEditalPalmital,
  publicarEditalPalmital,
} from './servicos/editalPalmital.js';
import { BIBLIOTECA, CONCURSOS_COM_BIBLIOTECA, pacoteDoConcurso } from '@fuse/shared/editais';
import { montarConcurso } from './servicos/montarConcurso.js';
import { liberarConcurso } from './servicos/liberarConcurso.js';
import { aplicarPrecosConcursos } from './servicos/precosCli.js';
import { auditarConcurso, descreverAuditoria } from './servicos/auditoriaConcurso.js';
import {
  descreverLeiDeOutroMunicipio,
  descreverRelatorioFoco,
  relatorioLeiDeOutroMunicipio,
  devolverRevisoesDoFoco,
  relatorioFoco,
  retirarRevisoesForaDoFoco,
} from './servicos/focoCli.js';
import { gerarHashSenha } from './servicos/senhas.js';
import { criarOuPromoverSuperadmin } from './servicos/superadminCli.js';
import { criarAlunoTeste, criarConvitePainel } from './servicos/apostilaPainelCli.js';

const env = fileURLToPath(new URL('../../../.env', import.meta.url));
if (existsSync(env)) process.loadEnvFile(env);

function perguntarSenha(pergunta: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const entrada = process.stdin;
    if (!entrada.isTTY) {
      reject(new Error('Sem terminal interativo: use --senha ou a variável ADMIN_SENHA.'));
      return;
    }
    process.stdout.write(pergunta);
    entrada.setRawMode(true);
    entrada.resume();
    entrada.setEncoding('utf8');
    let senha = '';
    const aoDigitar = (c: string) => {
      for (const ch of c) {
        if (ch === '\r' || ch === '\n' || ch === '\u0004') {
          entrada.setRawMode(false);
          entrada.pause();
          entrada.off('data', aoDigitar);
          process.stdout.write('\n');
          resolve(senha);
          return;
        }
        if (ch === '\u0003') {
          process.stdout.write('\n');
          process.exit(130);
        }
        if (ch === '\u007f' || ch === '\b') senha = senha.slice(0, -1);
        else senha += ch;
      }
    };
    entrada.on('data', aoDigitar);
  });
}

async function adminCriar(args: string[]): Promise<void> {
  const { values } = parseArgs({
    args,
    options: { email: { type: 'string' }, nome: { type: 'string' }, senha: { type: 'string' } },
  });
  const email = normalizarEmail(values.email ?? process.env.ADMIN_EMAIL ?? '');
  const nome = (values.nome ?? process.env.ADMIN_NOME ?? 'Administrador Fuse').trim();
  if (!validarEmail(email)) throw new Error('Informe um e-mail válido com --email.');
  if (!validarNomeCompleto(nome)) throw new Error('Informe nome e sobrenome com --nome.');
  let senha = values.senha ?? process.env.ADMIN_SENHA ?? '';
  if (!senha) {
    senha = await perguntarSenha('Senha do admin: ');
    const conf = await perguntarSenha('Repita a senha: ');
    if (senha !== conf) throw new Error('As senhas não conferem.');
  }
  if (senha.length < SENHA_MINIMA)
    throw new Error(`A senha precisa ter pelo menos ${SENHA_MINIMA} caracteres.`);

  const conexao = conectar(process.env.DATABASE_URL, { max: 1 });
  try {
    if (conexao.tipo === 'pglite') await migrar(conexao);
    const { usuarios, auditoria } = schema;
    const senhaHash = await gerarHashSenha(senha);
    const [existente] = await conexao.db
      .select()
      .from(usuarios)
      .where(and(eq(usuarios.marca, 'fuse'), eq(usuarios.email, email)));
    let id: string;
    if (existente) {
      await conexao.db
        .update(usuarios)
        .set({ papel: 'admin', senhaHash, nome })
        .where(eq(usuarios.id, existente.id));
      id = existente.id;
      console.info(`Usuário ${email} promovido a admin.`);
    } else {
      const [u] = await conexao.db
        .insert(usuarios)
        .values({
          nome,
          email,
          senhaHash,
          papel: 'admin',
          onboardingConcluidoEm: new Date(),
          aceiteTermosEm: new Date(),
          versaoTermos: 'admin',
        })
        .returning({ id: usuarios.id });
      id = u!.id;
      console.info(`Admin ${email} criado.`);
    }
    await conexao.db
      .insert(auditoria)
      .values({ adminId: id, acao: 'admin.criar', alvo: `usuario:${id}`, detalhes: { email } });
  } finally {
    await conexao.fechar();
  }
}

async function superadminCriar(args: string[]): Promise<void> {
  const { values } = parseArgs({
    args,
    options: { email: { type: 'string' }, nome: { type: 'string' }, senha: { type: 'string' } },
  });
  const conexao = conectar(process.env.DATABASE_URL, { max: 1 });
  try {
    if (conexao.tipo === 'pglite') await migrar(conexao);
    const r = await criarOuPromoverSuperadmin(conexao.db, {
      email: values.email ?? process.env.ADMIN_EMAIL ?? '',
      nome: values.nome ?? process.env.ADMIN_NOME,
      senha: values.senha ?? (process.env.ADMIN_SENHA || undefined),
    });
    if (r.promovido) {
      console.info(
        `Usuário ${r.email} promovido a superadmin. A senha não mudou; as sessões abertas foram encerradas.`,
      );
    } else {
      console.info(`Superadmin ${r.email} criado.`);
      if (r.senhaGerada) {
        console.info('');
        console.info(
          `  Senha gerada (aparece só agora, guarde num gerenciador de senhas): ${r.senhaGerada}`,
        );
        console.info('');
      }
    }
    console.info('No primeiro login, configure o 2FA em /super/2fa com um app autenticador.');
  } finally {
    await conexao.fechar();
  }
}

async function superadminResetar2fa(args: string[]): Promise<void> {
  const { values } = parseArgs({
    args,
    options: { email: { type: 'string' }, marca: { type: 'string' } },
  });
  const email = normalizarEmail(values.email ?? '');
  if (!validarEmail(email)) throw new Error('Informe um e-mail válido com --email.');
  const marca = values.marca === 'apostila' ? 'apostila' : 'fuse';
  const conexao = conectar(process.env.DATABASE_URL, { max: 1 });
  try {
    const { usuarios, auditoria, sessoes, codigosRecuperacao } = schema;
    const [u] = await conexao.db
      .select()
      .from(usuarios)
      .where(and(eq(usuarios.marca, marca), eq(usuarios.email, email)));
    if (!u) throw new Error(`Não existe conta com o e-mail ${email}.`);
    await conexao.db
      .update(usuarios)
      .set({ totpSegredo: null, totpAtivadoEm: null, totpUltimoPasso: null })
      .where(eq(usuarios.id, u.id));
    await conexao.db.delete(codigosRecuperacao).where(eq(codigosRecuperacao.usuarioId, u.id));
    await conexao.db.delete(sessoes).where(eq(sessoes.usuarioId, u.id));
    await conexao.db.insert(auditoria).values({
      adminId: u.id,
      acao: '2fa.resetar',
      alvo: `usuario:${u.id}`,
      motivo: 'CLI superadmin:resetar-2fa',
    });
    console.info(`2FA de ${email} apagado. Configure de novo no próximo login.`);
  } finally {
    await conexao.fechar();
  }
}

async function editalPalmital(args: string[]): Promise<void> {
  const { values } = parseArgs({
    args,
    options: {
      simular: { type: 'boolean' },
      aplicar: { type: 'boolean' },
      publicar: { type: 'boolean' },
      desfazer: { type: 'boolean' },
      confirmar: { type: 'boolean' },
    },
  });
  const modos = (['aplicar', 'publicar', 'desfazer'] as const).filter((m) => values[m]);
  if (modos.length > 1)
    throw new Error('Use um modo por vez: --simular, --aplicar, --publicar ou --desfazer.');
  const modo = modos[0] ?? 'simular';
  if (modo !== 'simular' && !values.confirmar) {
    throw new Error(
      `--${modo} grava no banco: rode antes sem ele para conferir e repita com --confirmar.`,
    );
  }
  const conexao = conectar(process.env.DATABASE_URL, { max: 1 });
  try {
    if (conexao.tipo === 'pglite') await migrar(conexao);
    const agora = new Date();
    if (modo === 'simular') {
      console.info(descreverPlano(await planejarEditalPalmital(conexao.db)));
      console.info('');
      console.info('SIMULAÇÃO: nada foi gravado. Para gravar: --aplicar --confirmar');
    } else if (modo === 'aplicar') {
      console.info(descreverPlano(await aplicarEditalPalmital(conexao.db, agora)));
      console.info('');
      console.info(
        'Cargos do edital gravados. Os alunos só veem depois de publicar (--publicar --confirmar ou o painel).',
      );
    } else if (modo === 'publicar') {
      const r = await publicarEditalPalmital(conexao.db, agora);
      console.info(
        `Edital publicado. ${r.usuariosParaConfirmar} alunos vão ver "Confirme seu cargo".`,
      );
    } else {
      const r = await desfazerEditalPalmital(conexao.db, agora);
      console.info(
        `Desfeito: o concurso e ${r.restaurados} cargos voltaram ao estado de antes da importação de ${r.fotoDe}.`,
      );
    }
  } finally {
    await conexao.fechar();
  }
}

async function focoCargo(args: string[]): Promise<void> {
  const { values } = parseArgs({
    args,
    options: {
      revisoes: { type: 'boolean' },
      desfazer: { type: 'boolean' },
      confirmar: { type: 'boolean' },
    },
  });
  if (values.revisoes && values.desfazer)
    throw new Error('Use um modo por vez: --revisoes ou --desfazer.');
  const modo = values.revisoes ? 'revisoes' : values.desfazer ? 'desfazer' : 'relatorio';
  if (modo !== 'relatorio' && !values.confirmar) {
    throw new Error(
      `--${modo} grava no banco: rode antes sem ele para conferir e repita com --confirmar.`,
    );
  }
  const conexao = conectar(process.env.DATABASE_URL, { max: 1 });
  try {
    if (conexao.tipo === 'pglite') await migrar(conexao);
    if (modo === 'relatorio') {
      console.info(descreverRelatorioFoco(await relatorioFoco(conexao.db)));
      console.info('');
      console.info(descreverLeiDeOutroMunicipio(await relatorioLeiDeOutroMunicipio(conexao.db)));
      console.info('');
      console.info(
        'RELATÓRIO: nada foi gravado. Para tirar da fila as revisões fora do foco: --revisoes --confirmar',
      );
    } else if (modo === 'revisoes') {
      const r = await retirarRevisoesForaDoFoco(conexao.db, new Date());
      console.info(
        `${r.revisoes} revisões de ${r.alunos} alunos saíram da fila (nada foi apagado). Para devolver: --desfazer --confirmar`,
      );
    } else {
      const r = await devolverRevisoesDoFoco(conexao.db, new Date());
      console.info(`${r.revisoes} revisões voltaram para a fila.`);
    }
  } finally {
    await conexao.fechar();
  }
}

async function autoraisImportar(args: string[]): Promise<void> {
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: true,
    options: { confirmar: { type: 'boolean' }, concurso: { type: 'string' } },
  });
  const pasta = positionals[0];
  if (!pasta)
    throw new Error(
      'Uso: autorais:importar <pasta com os .json> [--concurso <slug>] [--confirmar]',
    );
  const arquivos = (readdirSync(pasta, { recursive: true }) as string[])
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => ({
      caminho: f.replace(/\\/g, '/'),
      conteudo: JSON.parse(readFileSync(join(pasta, f), 'utf8')) as unknown,
    }));
  if (arquivos.length === 0) throw new Error(`Nenhum .json em ${pasta}.`);
  const conexao = conectar(process.env.DATABASE_URL, { max: 1 });
  try {
    if (conexao.tipo === 'pglite') await migrar(conexao);
    const r = await importarAutorais(conexao.db, arquivos, {
      confirmar: Boolean(values.confirmar),
      concurso: values.concurso,
    });
    console.info(descreverImportacaoAutorais(r));
    console.info('');
    console.info(
      r.gravado
        ? 'Gravado como rascunho: revise e publique no painel (/admin/questoes, origem autoral).'
        : 'SIMULAÇÃO: nada foi gravado. Para gravar: --confirmar',
    );
  } finally {
    await conexao.fechar();
  }
}

/** D86: a biblioteca por profissão, em um ou mais concursos (cada um usa só os assuntos dos seus cargos). */
async function autoraisBiblioteca(args: string[]): Promise<void> {
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: true,
    options: { concurso: { type: 'string' }, confirmar: { type: 'boolean' } },
  });
  const pasta = positionals[0];
  if (!pasta || !existsSync(pasta))
    throw new Error('Uso: autorais:biblioteca <pasta> [--concurso <slug,slug>] [--confirmar]');
  const porAssunto = new Map(
    (readdirSync(pasta, { recursive: true }) as string[])
      .map((f) => ({ caminho: f.replace(/\\/g, '/'), chave: f.replace(/^.*[\\/]|\.json$/g, '') }))
      .filter((f) => f.caminho.endsWith('.json') && f.chave in BIBLIOTECA)
      .map((f) => [
        f.chave,
        {
          caminho: f.caminho,
          conteudo: JSON.parse(readFileSync(join(pasta, f.caminho), 'utf8')) as unknown,
        },
      ]),
  );
  const conexao = conectar(process.env.DATABASE_URL, { max: 1 });
  try {
    for (const slug of values.concurso?.split(',') ?? CONCURSOS_COM_BIBLIOTECA) {
      const regras = Object.keys(pacoteDoConcurso(slug)?.assuntosAutorais ?? {});
      const arquivos = regras.flatMap((k) => porAssunto.get(k) ?? []);
      if (!arquivos.length) {
        console.info(`${slug}: nenhum assunto da biblioteca`);
        continue;
      }
      const r = await importarAutorais(conexao.db, arquivos, {
        confirmar: Boolean(values.confirmar),
        concurso: slug,
      });
      const novas = r.linhas.reduce((n, l) => n + l.novas, 0);
      console.info(
        `${slug}: ${arquivos.length} assuntos, ${novas} questões novas, ${r.estrutura?.secoes ?? 0} seções criadas${r.gravado ? '' : ' (SIMULAÇÃO)'}`,
      );
    }
  } finally {
    await conexao.fechar();
  }
}

/** D70: link de uso único (72 h) para o dono criar a conta do painel da Apostila Certa. */
async function apostilaConvitePainel(args: string[]): Promise<void> {
  const { values } = parseArgs({ args, options: { site: { type: 'string' } } });
  const conexao = conectar(process.env.DATABASE_URL, { max: 1 });
  try {
    const r = await criarConvitePainel(conexao.db, values.site ?? 'https://apostilacerta.com');
    console.info(
      `Link do convite (uso único, vale até ${r.expiraEm.toISOString()}):\n\n  ${r.link}\n`,
    );
  } finally {
    await conexao.fechar();
  }
}

/** D70: aluno da apostila já liberado (pedido de teste, valor 0, fora da receita). */
async function apostilaAlunoTeste(args: string[]): Promise<void> {
  const { values } = parseArgs({ args, options: { email: { type: 'string' } } });
  const conexao = conectar(process.env.DATABASE_URL, { max: 1 });
  try {
    const r = await criarAlunoTeste(conexao.db, values.email ?? '');
    console.info(`Aluno de teste criado: ${r.email}\n  Senha (aparece só agora): ${r.senha}`);
  } finally {
    await conexao.fechar();
  }
}

async function concursoMontar(args: string[]): Promise<void> {
  const { values } = parseArgs({
    args,
    options: { concurso: { type: 'string' }, confirmar: { type: 'boolean' } },
  });
  if (!values.concurso) throw new Error('Informe --concurso <slug>.');
  const gravar = values.confirmar === true;
  const conexao = conectar(process.env.DATABASE_URL, { max: 1 });
  try {
    const r = await montarConcurso(conexao.db, values.concurso, new Date(), { gravar });
    console.info(`${r.nome} (${r.criado ? 'novo' : 'já existia: dados atualizados'})`);
    console.info(
      `${r.cargosDoEdital.length} cargos do edital:\n  ${r.cargosDoEdital.join('\n  ')}`,
    );
    console.info(
      gravar
        ? 'Gravado. O concurso está INATIVO.'
        : 'SIMULAÇÃO: nada foi gravado. Para gravar: --confirmar',
    );
  } finally {
    await conexao.fechar();
  }
}

async function concursoLiberar(args: string[]): Promise<void> {
  const { values } = parseArgs({
    args,
    options: { concurso: { type: 'string' }, confirmar: { type: 'boolean' } },
  });
  if (!values.concurso) throw new Error('Informe --concurso <slug>.');
  const gravar = values.confirmar === true;
  const conexao = conectar(process.env.DATABASE_URL, { max: 1 });
  try {
    const r = await liberarConcurso(conexao.db, values.concurso, { gravar });
    console.info(JSON.stringify(r));
    console.info(
      gravar
        ? 'Gravado: provas liberadas e trilha remontada.'
        : 'SIMULAÇÃO: nada foi gravado. Para gravar: --confirmar',
    );
  } finally {
    await conexao.fechar();
  }
}

async function concursoAuditar(args: string[]): Promise<void> {
  const { values } = parseArgs({
    args,
    options: { concurso: { type: 'string' }, todos: { type: 'boolean' } },
  });
  if (!values.concurso) throw new Error('Informe --concurso <slug>.');
  const conexao = conectar(process.env.DATABASE_URL, { max: 1 });
  try {
    if (conexao.tipo === 'pglite') await migrar(conexao);
    const r = await auditarConcurso(conexao.db, values.concurso, { todos: values.todos });
    console.info(descreverAuditoria(r));
    if (r.linhas.length === 0 || r.linhas.some((l) => !l.passou)) process.exitCode = 1;
  } finally {
    await conexao.fechar();
  }
}

async function concursoPrecos(args: string[]): Promise<void> {
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: true,
    options: { motivo: { type: 'string' }, confirmar: { type: 'boolean' } },
  });
  const arquivo = positionals[0];
  if (!arquivo || !existsSync(arquivo))
    throw new Error('Informe o arquivo JSON com a lista de preços.');
  const itens: unknown = JSON.parse(readFileSync(arquivo, 'utf8'));
  if (!Array.isArray(itens)) throw new Error('O arquivo precisa ser uma lista.');
  const gravar = values.confirmar === true;
  const conexao = conectar(process.env.DATABASE_URL, { max: 1 });
  try {
    const linhas = await aplicarPrecosConcursos(conexao.db, itens, {
      motivo: values.motivo ?? '',
      gravar,
      agora: new Date(),
    });
    for (const l of linhas)
      console.info(`${l.situacao.padEnd(9)} ${l.slug}${l.motivo ? ` (${l.motivo})` : ''}`);
    if (!gravar) console.info('SIMULAÇÃO: nada foi gravado. Para gravar: --confirmar');
    if (linhas.some((l) => l.situacao === 'pulado')) process.exitCode = 1;
  } finally {
    await conexao.fechar();
  }
}

const [comando, ...resto] = process.argv.slice(2);
try {
  if (comando === 'admin:criar') await adminCriar(resto);
  else if (comando === 'superadmin:criar') await superadminCriar(resto);
  else if (comando === 'superadmin:resetar-2fa') await superadminResetar2fa(resto);
  else if (comando === 'edital:palmital') await editalPalmital(resto);
  else if (comando === 'foco:cargo') await focoCargo(resto);
  else if (comando === 'autorais:importar') await autoraisImportar(resto);
  else if (comando === 'autorais:biblioteca') await autoraisBiblioteca(resto);
  else if (comando === 'concurso:montar') await concursoMontar(resto);
  else if (comando === 'concurso:auditar') await concursoAuditar(resto);
  else if (comando === 'concurso:liberar') await concursoLiberar(resto);
  else if (comando === 'concurso:precos') await concursoPrecos(resto);
  else if (comando === 'apostila:convite-painel') await apostilaConvitePainel(resto);
  else if (comando === 'apostila:aluno-teste') await apostilaAlunoTeste(resto);
  else {
    console.info(
      'Comandos:\n  admin:criar --email <e-mail> --nome "<nome completo>" [--senha <senha>]\n  superadmin:criar --email <e-mail> [--nome "<nome completo>"] [--senha <senha>]\n  superadmin:resetar-2fa --email <e-mail> [--marca apostila]\n  edital:palmital [--simular | --aplicar | --publicar | --desfazer] [--confirmar]\n  foco:cargo [--revisoes | --desfazer] [--confirmar]\n  autorais:importar <pasta> [--concurso <slug>] [--confirmar]\n  autorais:biblioteca <pasta> [--concurso <slug,slug>] [--confirmar]\n  concurso:montar --concurso <slug> [--confirmar]\n  concurso:auditar --concurso <slug>\n  concurso:liberar --concurso <slug> [--confirmar]\n  apostila:convite-painel [--site https://apostilacerta.com]\n  apostila:aluno-teste --email <e-mail>',
    );
    process.exitCode = comando ? 1 : 0;
  }
} catch (e) {
  console.error(`Erro: ${(e as Error).message}`);
  process.exitCode = 1;
}
