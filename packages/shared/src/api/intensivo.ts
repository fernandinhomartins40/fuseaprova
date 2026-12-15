/** Contrato do Intensivão (plano I1). */
import { z } from 'zod';
import { Uuid } from './comum.js';

export const ZFaseIntensivo = z.enum(['fora', 'normal', 'leve', 'vespera', 'prova']);
export const ZBlocoIntensivo = z.enum(['especificos', 'base', 'erros', 'relampago', 'simulado']);

/** Vai na resposta do concurso. */
export const IntensivoConcurso = z.object({
  ativo: z.boolean(),
  fase: ZFaseIntensivo,
  diaDoPlano: z.number().int().nullable(),
  diasParaProva: z.number().int().nullable(),
});
export type IntensivoConcurso = z.infer<typeof IntensivoConcurso>;

export const IntensivoHojeResposta = z.object({
  fase: ZFaseIntensivo,
  meta: z.number().int(),
  blocos: z.array(
    z.object({ tipo: ZBlocoIntensivo, feito: z.number().int(), total: z.number().int() }),
  ),
  mapa: z.object({
    treinados: z.number().int(),
    total: z.number().int(),
    faltam: z.array(z.object({ assuntoId: Uuid, nome: z.string(), disciplina: z.string() })),
  }),
  calendario: z.array(z.object({ dia: z.string(), fechado: z.boolean() })),
  falaCapi: z.string(),
  checklist: z.array(z.object({ texto: z.string(), feito: z.boolean() })),
});
export type IntensivoHojeResposta = z.infer<typeof IntensivoHojeResposta>;

/** A resposta de iniciar é a mesma da sessão de reforço (IniciarSessaoResposta). */
export const IntensivoIniciarEntrada = z.object({ bloco: ZBlocoIntensivo });
export type IntensivoIniciarEntrada = z.infer<typeof IntensivoIniciarEntrada>;

export const AppVersaoResposta = z.object({ minima: z.string(), atual: z.string() });
export type AppVersaoResposta = z.infer<typeof AppVersaoResposta>;
