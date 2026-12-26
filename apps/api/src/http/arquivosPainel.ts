/** Arquivos enviados pela equipe, servidos no site e no conector do super painel. A guarda é de quem chama. */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { FastifyReply } from 'fastify';
import type { Deps } from '../contexto.js';
import { falha } from './erros.js';

async function ler(caminho: string): Promise<Buffer> {
  try {
    return await readFile(caminho);
  } catch {
    throw falha('nao_encontrado');
  }
}

/** Imagem de enunciado (upload do admin). */
export async function enviarImagem(deps: Deps, reply: FastifyReply, nome: string) {
  if (!/^[0-9a-f-]{36}\.(png|jpg|webp|gif)$/.test(nome)) throw falha('nao_encontrado');
  const dados = await ler(join(deps.config.arquivosDir, 'uploads', nome));
  const tipo = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif' }[
    nome.split('.').pop()!
  ]!;
  return reply.header('Cache-Control', 'private, max-age=86400').type(tipo).send(dados);
}

/** D13: comprovante da aprovação manual. */
export async function enviarComprovante(deps: Deps, reply: FastifyReply, nome: string) {
  if (!/^[0-9a-f-]{36}\.(png|jpg|webp|pdf)$/.test(nome)) throw falha('nao_encontrado');
  const dados = await ler(join(deps.config.arquivosDir, 'comprovantes', nome));
  const tipo = {
    png: 'image/png',
    jpg: 'image/jpeg',
    webp: 'image/webp',
    pdf: 'application/pdf',
  }[nome.split('.').pop()!]!;
  return reply
    .header('Cache-Control', 'private, no-store')
    .header('Content-Disposition', `inline; filename="${nome}"`)
    .type(tipo)
    .send(dados);
}
