import { describe, expect, it } from 'vitest';
import { EDITAIS } from './index.js';
import { chaveBanca } from './pacote.js';

/** Nomes com que as provas estão no banco (importação da Quest e acervo). Banca fora desta lista não acha prova nenhuma. */
const NO_BANCO = [
  'FURB',
  'FAU-Unicentro',
  'Objetiva',
  'Fundatec',
  'Consulplan',
  'Selecon',
  'Legalle',
  'Consulpam',
  'Cotec-Fadenor',
  'AOCP',
  'Access',
  'EDUCA',
  'Univali',
  'IBAM',
  'Unioeste',
  'Univida',
  'FAFIPA',
  'IBGP',
  'OMNI',
  'Gama',
  'Consesp',
  'INQC',
  'SC Treinamentos',
  'ABCP',
  'INDEPAC',
  'Fucap',
  'Inep Brasil',
  'UniFil',
  'Actio',
  'IGECS',
  'GL Consultoria',
  'Unicampo',
  'AMEOSC',
  'Fepese',
  'Fênix',
  'Instituto Ação',
  'FCC',
  'Cebraspe',
  // 27/12/2026: comprada na Quest; o pacote de questões entra antes de o concurso abrir
  'Idecan',
  'Itame',
  'IDIB',
  'Fundação Aroeira',
  'Igeduc',
  'IBDO',
  'Copese-UFPI',
  // 28/12/2026: compradas na Quest
  'Vunesp',
  'FGV',
  'Avança SP',
  'FACET',
  'Instituto Mais',
  'IBED',
  'Legatus',
  'IDEAP',
  'INDEC',
  'FCPC',
  'Auctor',
  'OM Consultoria',
  'APTA',
  'ESDN',
  'Aplicativa',
].map(chaveBanca);

describe('bancas dos pacotes de edital', () => {
  it('toda banca do concurso existe no banco com o mesmo nome (chave)', () => {
    const erradas = EDITAIS.flatMap((p) =>
      p.bancasDoConcurso
        .filter((b) => !NO_BANCO.includes(chaveBanca(b)))
        .map((b) => `${p.slug}: ${b}`),
    );
    expect(erradas).toEqual([]);
  });
});
