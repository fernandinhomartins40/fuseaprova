/**
 * pnpm --filter @fuse/db conteudo:aplicar <pacote.json> [--simular] [--concurso <slug>]
 *   [--status-prova ativa|quarentena|retirada] [--sem-incidencia]
 * Aplica um pacote de conteúdo oficial (D15). --simular só valida e mostra o resumo,
 * desfazendo tudo no fim. --concurso: o slug do concurso da trilha (D53; padrão: Palmital).
 * --status-prova: status das provas novas (D57). Sem ele, a prova da FAU entra `ativa` e a
 * de outra banca entra `quarentena`, sem aparecer para os alunos.
 */
import { readFile } from 'node:fs/promises';
import { STATUS_PROVA_ORIGEM, type StatusProvaOrigem } from '@fuse/shared';
import { aplicarPacote, validarPacote, type PacoteConteudo } from '../conteudo/pacote.js';
import { recalcularIncidencia } from '../conteudo/incidencia.js';
import { conectar } from '../cliente.js';
import { carregarEnv } from './ambiente.js';

const USO =
  'Uso: conteudo:aplicar <pacote.json> [--simular] [--concurso <slug>] ' +
  `[--status-prova ${STATUS_PROVA_ORIGEM.join('|')}]`;

const args = process.argv.slice(2);
const simular = args.includes('--simular');
// Carga em partes: recalcular a chance de cair (D78) uma vez só no fim, e não a cada parte.
const semIncidencia = args.includes('--sem-incidencia');
const COM_VALOR = ['--concurso', '--status-prova'];
const valor = (nome: string) => {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
};
const concurso = valor('--concurso');
const statusProva = valor('--status-prova');
const arquivo = args.find((a, i) => !a.startsWith('--') && !COM_VALOR.includes(args[i - 1] ?? ''));
if (!arquivo) {
  console.error(USO);
  process.exit(1);
}
if (
  args.includes('--status-prova') &&
  !STATUS_PROVA_ORIGEM.includes(statusProva as StatusProvaOrigem)
) {
  console.error(`--status-prova inválido. ${USO}`);
  process.exit(1);
}

const pacote = JSON.parse(await readFile(arquivo, 'utf8')) as PacoteConteudo;
const erros = validarPacote(pacote);
if (erros.length) {
  console.error(`Pacote inválido (${erros.length} problemas):\n- ${erros.join('\n- ')}`);
  process.exit(1);
}

carregarEnv();
const conexao = conectar(process.env.DATABASE_URL, { max: 1 });
const DESFAZER = new Error('simulação');
try {
  await conexao.db
    .transaction(async (tx) => {
      const resumo = await aplicarPacote(tx as unknown as typeof conexao.db, pacote, concurso, {
        statusProva: statusProva as StatusProvaOrigem | undefined,
      });
      console.info(JSON.stringify(resumo, null, 2));
      if (simular) throw DESFAZER;
      // D78: a chance de cair já considera as provas novas.
      if (!semIncidencia)
        console.info('Chance de cair:', JSON.stringify(await recalcularIncidencia(tx)));
    })
    .catch((e: unknown) => {
      if (e !== DESFAZER) throw e;
      console.info('Simulação: nada foi gravado.');
    });
} finally {
  await conexao.fechar();
}
