const { chromium } = require(process.env.HERO_PLAYWRIGHT_PATH || 'playwright');
const fs = require('node:fs/promises');
const assert = require('node:assert/strict');

(async () => {
  await fs.mkdir('artifacts/hero-next', { recursive: true });
  const browser = await chromium.launch({ headless: true, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
  const results = [];
  try {
    for (const mobile of [false, true]) {
      const context = await browser.newContext({ viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 }, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
      await context.addInitScript(() => {
        Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 4 });
        Object.defineProperty(navigator, 'deviceMemory', { get: () => 4 });
        window.__draws = 0;
        const original = WebGL2RenderingContext.prototype.drawElements;
        WebGL2RenderingContext.prototype.drawElements = function (...args) { window.__draws++; return original.apply(this, args); };
      });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
      for (const option of [1, 2]) {
        await page.goto(`http://127.0.0.1:3000/hero-next?option=${option}`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(option === 1 ? 8500 : 2200);
        if (option === 1) { await page.locator('.perfect-apply.settled').waitFor({ timeout: 25000 }); await page.waitForTimeout(1600); }
        const result = await page.evaluate(() => {
          const heading = document.querySelector('h1');
          const rect = heading.getBoundingClientRect();
          return { width: innerWidth, scrollWidth: document.documentElement.scrollWidth, heading: heading.getAttribute('aria-label') || heading.textContent, headingBounds: { x: rect.x, y: rect.y, right: rect.right, bottom: rect.bottom }, fallback: !!document.querySelector('.hn-scene-fallback,#fallback:not([hidden])'), webGLDraws: window.__draws };
        });
        console.log(JSON.stringify({ option, mobile, ...result, errors }));
        await page.getByRole('button', { name: 'Jeda animasi', exact: true }).click();
        await page.waitForTimeout(800);
        await page.screenshot({ path: `artifacts/hero-next/${mobile ? 'mobile' : 'desktop'}-${option}.png`, fullPage: true, timeout: 60000 });
        await page.getByRole('button', { name: 'Lanjutkan animasi', exact: true }).click();
        assert.ok(result.scrollWidth <= result.width, 'No horizontal overflow');
        assert.equal(result.fallback, false, 'WebGL renderer should run');
        assert.ok(result.webGLDraws > 0, 'Actual 3D draws occur');
        const variation = page.locator('.hn-variation');
        await variation.click();
        await page.waitForTimeout(1000);
        assert.equal(await variation.getAttribute('aria-pressed'), 'true');
        await page.screenshot({ path: `artifacts/hero-next/${mobile ? 'mobile' : 'desktop'}-${option}-alternate.png`, fullPage: true });
        await page.getByRole('button', { name: 'Jeda animasi', exact: true }).click();
        await page.waitForTimeout(1500);
        const before = await page.evaluate(() => window.__draws);
        await page.waitForTimeout(700);
        const after = await page.evaluate(() => window.__draws);
        result.pausedDrawDelta = after - before;
        assert.equal(after, before, 'Paused renderer stops drawing');
        await page.getByRole('button', { name: 'Lanjutkan animasi', exact: true }).click();
        if (option === 2) {
          await page.locator('.hn-peel-canvas').evaluate(node => { node.style.transform = 'translateY(200vh)'; });
          await page.waitForTimeout(400);
          const hiddenBefore = await page.evaluate(() => window.__draws);
          await page.waitForTimeout(500);
          result.offscreenDrawDelta = await page.evaluate(() => window.__draws) - hiddenBefore;
          assert.equal(result.offscreenDrawDelta, 0, 'Offscreen renderer stops drawing');
          await page.locator('.hn-peel-canvas').evaluate(node => { node.style.transform = ''; });
        }
        await page.getByRole('button', { name: 'Ulangi animasi', exact: true }).click();
        await page.getByRole('button', { name: 'Info', exact: true }).click();
        assert.equal(await page.locator('#hn-notes').isVisible(), true);
        await page.getByRole('button', { name: 'Tutup penjelasan', exact: true }).click();
        results.push({ option, mobile, ...result, errors: [...errors] });
      }
      await page.getByRole('button', { name: '01 Slipstream Cut' }).click();
      await page.waitForTimeout(1000);
      assert.equal(await page.locator('.hn-option-1').count(), 1, 'Option switch works');
      await page.getByRole('button', { name: '02 Peel / Reveal' }).click();
      await page.waitForTimeout(1000);
      assert.equal(await page.locator('.hn-option-2').count(), 1, 'Option switch back works');
      await context.close();
    }
    const reducedContext = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    const reducedPage = await reducedContext.newPage();
    await reducedPage.goto('http://127.0.0.1:3000/hero-next?option=2', { waitUntil: 'networkidle' });
    await reducedPage.screenshot({ path: 'artifacts/hero-next/mobile-reduced-motion.png', fullPage: true });
    results.push({ reducedMotion: true, headingVisible: await reducedPage.locator('h1').isVisible() });
    await reducedContext.close();
    await fs.writeFile('artifacts/hero-next/verification.json', JSON.stringify(results, null, 2));
    console.log(JSON.stringify(results, null, 2));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
