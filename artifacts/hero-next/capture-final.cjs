const { chromium } = require(process.env.HERO_PLAYWRIGHT_PATH || 'playwright');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({ headless: true, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
  try {
    for (const width of [1440, 390]) {
      const context = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 1000 }, deviceScaleFactor: 1 });
      await context.addInitScript(() => { Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 4 }); Object.defineProperty(navigator, 'deviceMemory', { get: () => 4 }); });
      const page = await context.newPage();
      await page.goto('http://localhost:3000/hero-next?option=1', { waitUntil: 'networkidle' });
      await page.getByRole('button', { name: 'Lewati intro' }).click();
      await page.locator('.perfect-apply.settled').waitFor();
      await page.waitForTimeout(2000);
      await page.getByRole('button', { name: 'Jeda animasi', exact: true }).click();
      await page.waitForTimeout(800);
      const bounds = await page.locator('.line-three').evaluate(line => {
        const ring = line.querySelector('.portal-ring').getBoundingClientRect(), letters = line.getBoundingClientRect();
        return { ring: { top: ring.top, bottom: ring.bottom, width: ring.width }, line: { top: letters.top, bottom: letters.bottom } };
      });
      await page.screenshot({ path: `artifacts/hero-next/${width === 390 ? 'mobile' : 'desktop'}-1.png`, fullPage: true });
      console.log(width, bounds);
      assert.ok(bounds.ring.width > 10, 'The O remains visible.');
      await context.close();
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
