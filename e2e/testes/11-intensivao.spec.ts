import { existsSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { expect, test, type Page } from '@playwright/test';
import { API, alunoPago, botaoFeedback, definirRelogio, responderLicao } from './apoio.js';

// Prova em 21/02/2027 (domingo): janela de 22/01 a 20/02, véspera em 20/02.
const PROVA = '2027-02-21';
const TERCA = '2027-02-02T09:00:00-03:00';
const VESPERA = '2027-02-20T09:00:00-03:00';

async function prova(page: Page, dataProva: string | null) {
  const r = await page.request.post(`${API}/__e2e/prova`, { data: { dataProva } });
  expect(r.ok()).toBeTruthy();
}

test.describe('Intensivão', () => {
  test.afterEach(async ({ page }) => {
    await prova(page, null); // os outros specs não veem o intensivão
  });

  test('um dia inteiro: banner, plano, um bloco feito e marcado', async ({ page }) => {
    await prova(page, PROVA);
    await definirRelogio(page, TERCA);
    await alunoPago(page);

    await page.goto('/aprender');
    await expect(page.getByRole('region', { name: 'Intensivão' })).toContainText('Faltam 19 dias');
    await page.getByRole('button', { name: 'Abrir o Intensivão' }).click();
    await expect(page).toHaveURL(/\/intensivao$/);
    await expect(page.getByRole('heading', { name: 'Intensivão' })).toBeVisible();
    await expect(page.getByLabel('Contagem regressiva')).toContainText('19');
    await expect(page.getByLabel('Calendário do intensivão').getByRole('listitem')).toHaveCount(30);

    // Linha de base visual da tela (gravada na 1ª execução, como no 06-visual).
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => document.fonts.ready);
    const opcoes = { mask: [page.getByRole('img', { name: /^Avatar de/ })], maskColor: '#C8C8C8', fullPage: true };
    const base = test.info().snapshotPath('intensivao.png', { kind: 'screenshot' });
    if (existsSync(base)) await expect(page).toHaveScreenshot('intensivao.png', opcoes);
    else {
      // Sistema sem linha de base (1ª execução no Linux do CI): grava a de agora e segue.
      await mkdir(path.dirname(base), { recursive: true });
      await page.screenshot({ ...opcoes, path: base });
    }

    // Primeiro bloco do plano, ainda sem nada feito.
    const comecar = page.getByRole('button', { name: /^Começar: / }).first();
    const rotulo = (await comecar.getAttribute('aria-label'))!.replace('Começar: ', '');
    await comecar.click();
    await expect(page).toHaveURL(/\/intensivao\/praticar\?bloco=/);

    const total = Number((await page.getByText(/Questão 1 de \d+/).innerText()).match(/de (\d+)/)![1]);
    for (let i = 1; i <= total; i++) {
      await expect(page.getByText(`Questão ${i} de ${total}`)).toBeVisible();
      await responderLicao(page, true);
      await botaoFeedback(page).click();
    }
    await expect(page.getByRole('status').filter({ hasText: /concluíd/i })).toBeVisible();
    // Fecha as telas finais até voltar ao plano.
    for (let i = 0; i < 4 && !/\/intensivao$/.test(page.url()); i++) {
      await page.getByRole('button', { name: 'CONTINUAR' }).click();
      await page.waitForLoadState('networkidle');
    }
    await expect(page).toHaveURL(/\/intensivao$/);

    // O bloco aparece marcado como feito e sem botão de começar.
    await expect(page.getByLabel(`${rotulo}: ${total} de ${total}`)).toBeVisible();
    await expect(page.getByRole('button', { name: `Começar: ${rotulo}` })).toHaveCount(0);
    await expect(page.getByRole('button', { name: `Continuar: ${rotulo}` })).toHaveCount(0);

    // O servidor também mostra o bloco feito.
    const hoje = await page.request.get('/api/intensivo/hoje');
    expect(hoje.status()).toBe(200);
    expect(((await hoje.json()) as { blocos: { feito: number; total: number }[] }).blocos.some((b) => b.feito === b.total)).toBe(true);
  });

  test('véspera: checklist da prova e nenhuma questão', async ({ page }) => {
    await prova(page, PROVA);
    await definirRelogio(page, VESPERA);
    await alunoPago(page);
    await page.goto('/intensivao');
    await expect(page.getByLabel('Contagem regressiva')).toContainText('1');
    await expect(page.getByRole('heading', { name: 'Checklist da prova' })).toBeVisible();
    await expect(page.getByText('Documento oficial com foto')).toBeVisible();
    await expect(page.getByRole('button', { name: /Começar|Continuar/ })).toHaveCount(0);
    const r = await page.request.post('/api/intensivo/iniciar', { data: { bloco: 'base' } });
    expect(r.status()).toBe(409);
  });

  test('fora da janela: sem banner e a tela explica', async ({ page }) => {
    await prova(page, PROVA);
    await definirRelogio(page, '2027-01-10T09:00:00-03:00');
    await alunoPago(page);
    await page.goto('/aprender');
    await expect(page.getByRole('region', { name: 'Intensivão' })).toHaveCount(0);
    expect((await page.request.get('/api/intensivo/hoje')).status()).toBe(404);
  });

  // A tela "Atualize o app" só existe no app nativo (Capacitor) e não dá para simular no navegador do E2E:
  // fica coberta pelo teste de unidade apps/web/src/nativo/AtualizeApp.test.tsx.
});
