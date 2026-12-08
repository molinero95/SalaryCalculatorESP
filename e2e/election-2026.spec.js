import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { LANGUAGES } from '../js/i18n/index.js';

for (const language of ['es', 'ca', 'eu', 'gl', 'en']) {
  test(`29N 2026 sources, scope and unavailable annual figures in ${language}`, async ({ page }, testInfo) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const messages = LANGUAGES[language].messages;
    const currency = (amount) =>
      new Intl.NumberFormat(LANGUAGES[language].locale, {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(amount);
    await page.goto('/');
    await page.selectOption('#language', language);
    await page.locator('#tab-proposals').click();
    await page.locator('.other-proposals summary').click();
    for (const party of ['Pp', 'Psoe', 'Vox', 'FrenteAmplio']) {
      await expect(page.locator('#other-proposals')).toContainText(messages[`proposal${party}2026Note`]);
    }
    await expect(page.locator('#other-proposals a[href*="frenteamplio.info/calculadora"]')).toBeVisible();
    await expect(page.locator('#other-proposals a[href*="20261119"]')).toBeVisible();
    for (const id of ['pp2026', 'psoe2026', 'vox2026', 'frenteamplio2026'])
      await expect(page.locator(`#proposal-select option[value="${id}"]`)).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await testInfo.attach(`29n-information-${language}`, {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
    await page.selectOption('#proposal-select', 'podemos2026');
    await expect(page.locator('#simulation-proposal-info')).toContainText(messages.proposalPodemos2026Note);
    await expect(page.locator('.result-simulation .headline strong')).toHaveText(currency(1628.5));
    await expect(page.locator('#difference')).toContainText(currency(34.5));
    await page.locator('#salary').fill('110000');
    await expect(page.locator('.result-simulation .warning')).toHaveText(messages.proposalAnnualUnavailable);
    await expect(page.locator('.result-simulation .headline')).toHaveCount(0);
    await expect(page.locator('#compare-table')).toContainText(messages.proposalAnnualUnavailable);
    await expect(page.locator('#share-whatsapp')).toBeDisabled();
    await expect(page.locator('#chart-legend')).not.toContainText('Podemos');
    await page.reload();
    await page.locator('#tab-simulation').click();
    await expect(page.locator('.result-simulation .warning')).toHaveText(messages.proposalAnnualUnavailable);
    await page.locator('#salary').fill('30000');
    await expect(page.locator('#difference')).toContainText(currency(34.5));
    const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(audit.violations).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await testInfo.attach(`29n-scenario-${language}`, {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
    expect(errors).toEqual([]);
  });
}

test('2026 proposal and informational sources remain available after a full offline reload', async ({
  page,
  context,
}) => {
  await page.goto('/');
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);
  await page.locator('#tab-proposals').click();
  await page.selectOption('#proposal-select', 'podemos2026');
  await context.setOffline(true);
  await page.reload();
  await page.locator('#tab-simulation').click();
  await expect(page.locator('#difference')).toContainText('34,50');
  await expect(page.locator('#simulation-proposal-info')).toContainText('99.000');
  await context.setOffline(false);
});
