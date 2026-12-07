// Captura a lição real do app (apps/web em modo mock com VITRINE_QUESTAO=<atual.json>, porta 5199) com cada questão do diário.
// Rodar de e2e/ (precisa do @playwright/test de lá): node ../marketing/stories-palmital/scripts/respdia-captura.cjs <questoes.json> <atual.json> <pasta> [de] [ate]
const fs = require('node:fs');
const { chromium } = require('@playwright/test');
const [arqQs, arqAtual, out, de = '0', ate = '999'] = process.argv.slice(2);
const qs = JSON.parse(fs.readFileSync(arqQs, 'utf8'));
const B = 'http://localhost:5199';
const VH = 797; // 844 do iPhone menos os 47 da barra de status desenhada no vídeo

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: VH }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  const meta = {};
  for (let i = +de; i < Math.min(qs.length, +ate); i++) {
    const q = qs[i];
    fs.writeFileSync(arqAtual, JSON.stringify(q.mock));
    const p = await ctx.newPage();
    await p.request.get(B + '/api/__mock/cenario?nome=aluno');
    await p.goto(B + '/aprender', { waitUntil: 'networkidle' });
    await p.getByText('Continuar treino').click();
    await p.getByText('Selecione a alternativa correta').waitFor({ timeout: 20000 });
    await p.waitForLoadState('networkidle');
    await p.waitForTimeout(700);
    const marca = () =>
      p.evaluate(() => {
        for (const d of document.querySelectorAll('div')) {
          if (getComputedStyle(d).position === 'fixed' && d.textContent.includes('VERIFICAR')) d.setAttribute('data-cap', 'rodape');
        }
      });
    const estilo = async (css) => p.evaluate((c) => {
      let e = document.getElementById('cap-estilo');
      if (!e) { e = document.createElement('style'); e.id = 'cap-estilo'; document.head.appendChild(e); }
      e.textContent = c;
    }, css);
    const pagina = async (nome, fixo) => {
      await estilo(`${fixo}{visibility:hidden!important}`);
      await p.screenshot({ path: `${out}/${i}-${nome}.png`, fullPage: true });
      await estilo('');
    };
    const sozinho = async (nome, fixo) => {
      await estilo(`html,body,#raiz{background:transparent!important} body *{visibility:hidden!important} ${fixo},${fixo} *{visibility:visible!important}`);
      await p.screenshot({ path: `${out}/${i}-${nome}.png`, omitBackground: true });
      await estilo('');
    };
    const altura = () => p.evaluate(() => document.documentElement.scrollHeight);
    const caixa = async (loc) => {
      const r = await loc.boundingBox();
      const y = await p.evaluate(() => scrollY);
      return [r.x, r.y + y, r.width, r.height].map((v) => Math.round(v));
    };
    const m = { altura0: await altura() };
    await marca();
    await pagina('pag0', '[data-cap=rodape]');
    await sozinho('rod0', '[data-cap=rodape]');
    const letra = q.gabarito;
    const radio = p.locator('[role=radio]').nth('ABCDE'.indexOf(letra));
    m.certa = await caixa(radio);
    await radio.click();
    await p.waitForTimeout(400);
    await p.evaluate(() => scrollTo(0, 0));
    await marca();
    m.altura1 = await altura();
    await pagina('pag1', '[data-cap=rodape]');
    await sozinho('rod1', '[data-cap=rodape]');
    const verificar = p.getByRole('button', { name: /VERIFICAR/ });
    m.verificar = (await verificar.boundingBox()) && Object.values(await verificar.boundingBox()).map(Math.round);
    await verificar.click();
    const folha = p.locator('section[aria-label="Resultado da resposta"]');
    await folha.waitFor();
    await p.waitForTimeout(900);
    await p.evaluate(() => scrollTo(0, 0));
    m.altura2 = await altura();
    m.folha = Object.values(await folha.boundingBox()).map(Math.round);
    m.titulo = await folha.locator('[role=status]').first().innerText().catch(() => '');
    await pagina('pag2', 'section[aria-label="Resultado da resposta"]');
    await sozinho('folha', 'section[aria-label="Resultado da resposta"]');
    meta[i] = m;
    console.log(i, q.data, q.gabarito, JSON.stringify(m));
    await p.close();
  }
  fs.writeFileSync(`${out}/meta-${de}.json`, JSON.stringify(meta));
  await b.close();
})();
