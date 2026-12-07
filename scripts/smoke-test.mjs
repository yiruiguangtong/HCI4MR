import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';
import astroConfig from '../astro.config.mjs';

const executablePath = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find(path => path && existsSync(path));
if (!executablePath) throw new Error('Set CHROME_PATH to an installed Chrome or Edge executable.');

const server = spawn(process.execPath, ['node_modules/astro/bin/astro.mjs', 'preview', '--host', '127.0.0.1', '--port', '4327'], { windowsHide: true, stdio: 'pipe' });
const origin = 'http://127.0.0.1:4327';
const basePath = `${astroConfig.base.replace(/\/$/, '')}/`;
const home = `${origin}${basePath}`;
let browser;
try {
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt++) {
    try { if ((await fetch(home)).ok) { ready = true; break; } } catch {}
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  assert(ready, 'Preview server starts successfully; run npm run build first.');
  browser = await chromium.launch({ executablePath, headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(home);
  assert.equal(await page.title(), 'HCI for MR');
  assert.equal(await page.locator('.post-entry').count(), 4);
  assert.equal(await page.locator('.authors').textContent(), 'Wenqi ZHU, Xueqi YANG');
  assert.equal((await page.locator('.wordmark').textContent()).trim(), 'HCI for MR', 'Title preserves reference capitalization');
  assert.equal(await page.locator('footer, .journal-intro, .art-caption, .read-link, .post-meta .meta-rule').count(), 0);
  assert.equal(await page.locator('[data-count]').textContent(), '04 entries');
  await page.getByRole('button', { name: 'Labs', exact: true }).click();
  assert.equal(await page.locator('.post-entry:visible').count(), 2);
  assert.equal(await page.locator('[data-category="lecture"]:visible').count(), 0);
  assert.equal(await page.locator('[data-count]').textContent(), '02 entries');
  await page.getByRole('button', { name: 'Lecture homework', exact: true }).click();
  assert.equal(await page.locator('.post-entry:visible').count(), 2);
  assert.equal(await page.locator('[data-category="lab"]:visible').count(), 0);
  assert.equal(await page.locator('[data-count]').textContent(), '02 entries');
  assert.equal(await page.getByRole('button', { name: 'Lecture homework', exact: true }).getAttribute('aria-pressed'), 'true');
  await page.getByRole('button', { name: /All entries/ }).click();
  assert.equal(await page.locator('.post-entry:visible').count(), 4);
  assert.equal(await page.locator('[data-count]').textContent(), '04 entries');
  assert(await page.locator('.mobile-art').evaluate(image => image.complete && image.naturalWidth === 896 && image.naturalHeight === 1200), 'Original uploaded image loaded');
  const favicon = await page.locator('link[rel="icon"]').getAttribute('href');
  assert.equal((await page.request.get(new URL(favicon, home).href)).status(), 200, 'Favicon loads under the deployment base');
  const urls = await page.locator('.post-entry h2 a').evaluateAll(links => links.map(link => link.href));
  mkdirSync('.qa-artifacts', { recursive: true });
  await page.setViewportSize({ width: 1440, height: 768 });
  await page.screenshot({ path: '.qa-artifacts/home-desktop.png', fullPage: true });
  const imageBefore = await page.locator('.mobile-art').boundingBox();
  assert.equal(await page.locator('.post-list').evaluate(element => getComputedStyle(element).overflowY), 'visible', 'Entries use the document scrollbar');
  await page.getByRole('button', { name: /All entries/ }).blur();
  await page.mouse.move(0, 0);
  assert.equal(await page.locator('html').evaluate(element => getComputedStyle(element).getPropertyValue('--scroll-thumb').trim()), 'transparent', 'Scrollbar hidden while idle');
  const entryBefore = await page.locator('.post-entry').first().boundingBox();
  // Scrolling over the illustration must scroll the page too.
  await page.locator('.mobile-art').hover();
  await page.mouse.wheel(0, 400);
  await page.waitForFunction(() => window.scrollY > 0);
  const toolbarAfter = await page.locator('.index-toolbar').boundingBox();
  const headerAfter = await page.locator('.site-header').boundingBox();
  assert(toolbarAfter.y >= headerAfter.y + headerAfter.height - 1, 'Filters never overlap the header');
  assert(await page.getByRole('button', { name: /All entries/ }).evaluate(element => {
    const box = element.getBoundingClientRect();
    return element.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
  }), 'Scrolling entries never cover filter buttons');
  assert(await page.locator('html').evaluate(element => getComputedStyle(element).getPropertyValue('--scroll-thumb').trim() !== 'transparent'), 'Document scrollbar visible while scrolling');
  await page.mouse.move(0, 0);
  await page.waitForFunction(() => !document.documentElement.classList.contains('is-scrolling'));
  assert.equal(await page.locator('html').evaluate(element => getComputedStyle(element).getPropertyValue('--scroll-thumb').trim()), 'transparent', 'Scrollbar hides after interaction ends');
  assert.deepEqual(await page.locator('.mobile-art').boundingBox(), imageBefore, 'Home image stays fixed while entries scroll');
  assert((await page.locator('.post-entry').first().boundingBox()).y < entryBefore.y, 'Entries move');
  assert(await page.evaluate(() => window.scrollY > 0), 'The browser document scrolls');
  await page.goto(urls[0]);
  const sidebarBefore = await page.locator('.article-summary').boundingBox();
  const ledeBefore = await page.locator('.lede').boundingBox();
  await page.locator('.article-sidebar').hover();
  await page.mouse.wheel(0, 400);
  await page.waitForFunction(() => window.scrollY > 0);
  assert.deepEqual(await page.locator('.article-summary').boundingBox(), sidebarBefore, 'Article title and summary stay fixed');
  assert((await page.locator('.lede').boundingBox()).y < ledeBefore.y, 'Article body moves');
  assert(await page.evaluate(() => window.scrollY > 0), 'Article uses the browser document scrollbar');
  assert.equal(await page.locator('.article-body').evaluate(element => getComputedStyle(element).overflowY), 'visible', 'No nested article scrollbar');
  await page.goto(urls[0]);
  await page.screenshot({ path: '.qa-artifacts/article-desktop.png', fullPage: true });
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const url of [home, ...urls]) {
      const response = await page.goto(url);
      assert.equal(response.status(), 200, url);
      assert.equal(await page.locator('h1').count(), 1, `Page title: ${url}`);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `No horizontal overflow: ${url}, ${width}px`);
      if (url !== home) {
        assert(new URL(url).pathname.startsWith(`${basePath}posts/`), 'Article links stay under the deployment base');
        const images = await page.locator('.prose img').evaluateAll(elements => elements.map(image => ({
          src: image.src,
          loaded: image.complete && image.naturalWidth > 0,
        })));
        for (const image of images) {
          assert(new URL(image.src).pathname.startsWith(`${basePath}images/`), `Article image stays under the deployment base: ${image.src}`);
          assert(image.loaded, `Article image loads: ${image.src}`);
        }
        const isPerceptualVR = (await page.locator('h1').textContent()).trim() === 'Perceptual VR';
        assert.equal(await page.locator('.draft-note').count(), isPerceptualVR ? 0 : 1, 'Only unfinished entries show the outline disclosure');
        if (isPerceptualVR) {
          assert(await page.locator('.prose').getByRole('heading', { name: 'References', exact: true }).count(), 'Uploaded article includes its references');
          assert.equal(await page.locator('.prose a[href="https://doi.org/10.1073/pnas.2412116121"]').count(), 1);
          assert.equal(await page.locator('.prose a[href="https://doi.org/10.1145/3721238.3730694"]').count(), 1);
        }
        assert.equal(await page.locator('.back-link').getAttribute('href'), basePath);
      }
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(home);
  await page.screenshot({ path: '.qa-artifacts/home-mobile.png', fullPage: true });
  await page.getByRole('link', { name: 'Setting Up Unity', exact: true }).click();
  assert.match(page.url(), /\/posts\/setting-up-unity\/?$/);
  await page.screenshot({ path: '.qa-artifacts/article-mobile.png', fullPage: true });
  await page.getByRole('link', { name: 'Back to list' }).click();
  assert.equal(new URL(page.url()).pathname, basePath);
  assert.deepEqual(errors, [], 'No browser JavaScript errors');
  console.log('Passed: original image, minimal layout, fixed panels during real wheel scrolling, article links, return navigation, 20 route/viewport checks, and browser error checks.');
  console.log('Screenshots saved in .qa-artifacts/');
} finally {
  await browser?.close();
  server.kill();
}
