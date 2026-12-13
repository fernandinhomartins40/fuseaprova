import { describe, expect, it } from 'vitest';
import {
  chaveRadar,
  coberturaDisciplinas,
  EditalRadarIa,
  FonteRadarArquivo,
  fonteRadarLegivel,
  custoIaCentavos,
  mesSP,
  notaOportunidade,
  pontosPrazo,
  pontosVagas,
  somaVagas,
  VOCABULARIO_BASE_RADAR,
} from './radar.js';

describe('chaveRadar', () => {
  it('a mesma página com grafias diferentes tem a mesma chave', () => {
    const a = chaveRadar('https://www.PCIconcursos.com.br/noticias/prefeitura-de-x-pr/?utm_source=a&fbclid=1#topo');
    const b = chaveRadar('http://pciconcursos.com.br/noticias/prefeitura-de-x-pr');
    expect(a).toBe('https://pciconcursos.com.br/noticias/prefeitura-de-x-pr');
    expect(b).toBe(a);
    expect(chaveRadar('https://x.exemplo/?b=2&a=1')).toBe('https://x.exemplo?a=1&b=2');
    expect(chaveRadar('https://x.exemplo:8443/c/')).toBe('https://x.exemplo:8443/c');
  });
});

describe('EditalRadarIa', () => {
  it('limpa o que a IA devolve e anula o que veio errado', () => {
    const r = EditalRadarIa.parse({
      banca: '  Instituto Mais ',
      orgao: '',
      municipio: null,
      uf: 'pr',
      cargos: [{ nome: 'Agente', vagas: 3, salarioCentavos: 250000, escolaridade: 'Médio' }],
      inscricoesAte: '2027-01-10',
      dataProva: '31/02/2027',
      disciplinas: ['Português'],
      editalUrl: 'ftp://x',
    });
    expect(r).toMatchObject({ banca: 'Instituto Mais', orgao: null, municipio: null, uf: 'PR', dataProva: null, editalUrl: null });
    expect(r.inscricoesAte).toBe('2027-01-10');
    expect(EditalRadarIa.parse({ ...r, uf: 'Paraná', editalUrl: 'https://x.exemplo/e.pdf' })).toMatchObject({
      uf: null,
      editalUrl: 'https://x.exemplo/e.pdf',
    });
    expect(() => EditalRadarIa.parse({ ...r, cargos: [{ nome: '', vagas: 1, salarioCentavos: null, escolaridade: null }] })).toThrow();
  });
});

describe('coberturaDisciplinas', () => {
  it('conta as disciplinas que dividem uma palavra com o vocabulário', () => {
    const voc = [...VOCABULARIO_BASE_RADAR, 'Atos administrativos'];
    expect(coberturaDisciplinas(['Língua Portuguesa', 'Raciocínio lógico-matemático', 'Noções de Enfermagem', 'Atos Administrativos'], voc)).toBe(75);
    expect(coberturaDisciplinas(['Conhecimentos Gerais'], voc)).toBe(0);
    expect(coberturaDisciplinas([], voc)).toBeNull();
    expect(coberturaDisciplinas(['  ', 'Português', 'PORTUGUÊS'], voc)).toBe(100);
  });
});

describe('nota de oportunidade', () => {
  it('pontua o prazo até a prova', () => {
    const hoje = '2026-12-14';
    expect(pontosPrazo(null, hoje)).toBe(50);
    expect(pontosPrazo('2026-12-01', hoje)).toBe(0);
    expect(pontosPrazo('2026-12-20', hoje)).toBe(20);
    expect(pontosPrazo('2027-01-20', hoje)).toBe(60);
    expect(pontosPrazo('2027-03-01', hoje)).toBe(100);
    expect(pontosPrazo('2027-06-01', hoje)).toBe(70);
    expect(pontosPrazo('2028-01-01', hoje)).toBe(40);
  });

  it('pontua as vagas em escala log', () => {
    expect(pontosVagas(null)).toBe(30);
    expect(pontosVagas(0)).toBe(0);
    expect(pontosVagas(9)).toBe(50);
    expect(pontosVagas(100)).toBe(100);
    expect(pontosVagas(5000)).toBe(100);
  });

  it('soma as partes com os pesos', () => {
    const r = notaOportunidade({ vagas: 100, dataProva: '2027-03-01', hoje: '2026-12-14', questoesDaBanca: 4000, cobertura: 100 });
    expect(r).toEqual({ nota: 100, partes: { vagas: 100, prazo: 100, acervo: 100, cobertura: 100 } });
    const s = notaOportunidade({ vagas: null, dataProva: null, hoje: '2026-12-14', questoesDaBanca: 500, cobertura: null });
    expect(s.partes).toEqual({ vagas: 30, prazo: 50, acervo: 25, cobertura: 0 });
    expect(s.nota).toBe(Math.round((30 * 30 + 50 * 25 + 25 * 25) / 100));
  });

  it('soma as vagas dos cargos que dizem as vagas', () => {
    expect(somaVagas([])).toBeNull();
    expect(somaVagas([{ vagas: null }])).toBeNull();
    expect(somaVagas([{ vagas: 2 }, { vagas: null }, { vagas: 3 }])).toBe(5);
  });
});

describe('fontes do radar', () => {
  it('lê a fonte do fontes.json e ignora as chaves a mais', () => {
    const f = FonteRadarArquivo.parse({
      id: 'pci-abertos',
      tipo: 'agregador',
      nome: ' PCI ',
      url: 'https://www.pciconcursos.com.br/concursos/',
      formato: 'html',
      observacoes: 'x',
    });
    expect(f).toEqual({ id: 'pci-abertos', tipo: 'agregador', nome: 'PCI', url: 'https://www.pciconcursos.com.br/concursos/', formato: 'html' });
    expect(() => FonteRadarArquivo.parse({ ...f, id: 'Com Espaço' })).toThrow();
    expect(() => FonteRadarArquivo.parse({ ...f, url: 'javascript:alert(1)' })).toThrow();
  });

  it('o radar só lê listas em HTML de agregadores e bancas', () => {
    expect(fonteRadarLegivel({ tipo: 'agregador', formato: 'html' })).toBe(true);
    expect(fonteRadarLegivel({ tipo: 'banca' })).toBe(true);
    expect(fonteRadarLegivel({ tipo: 'banca', formato: 'json' })).toBe(false);
    expect(fonteRadarLegivel({ tipo: 'pncp', formato: 'html' })).toBe(false);
  });
});

describe('gasto da IA do radar', () => {
  it('custo pelos tokens, arredondado para cima, e o mês em São Paulo', () => {
    const precos = { entradaPorMilhaoCentavos: 200, saidaPorMilhaoCentavos: 800 };
    expect(custoIaCentavos(0, 0, precos)).toBe(0);
    expect(custoIaCentavos(1_000_000, 0, precos)).toBe(200);
    expect(custoIaCentavos(3000, 500, precos)).toBe(1); // 0,6 + 0,4 = 1,0 centavo
    expect(custoIaCentavos(3001, 500, precos)).toBe(2); // um pouco mais de 1 centavo arredonda para cima
    expect(custoIaCentavos(-5, -5, precos)).toBe(0);
    expect(mesSP(new Date('2027-01-01T02:00:00Z'))).toBe('2026-12');
  });
});
