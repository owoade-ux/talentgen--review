// Post-build prerender: captures full React-rendered HTML and replaces dist/index.html
import pkg from '/opt/node22/lib/node_modules/playwright/index.js';
const { chromium } = pkg;
import { preview } from 'vite';
import { writeFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function run() {
  console.log('[prerender] Starting preview server...');
  const server = await preview({ preview: { port: 5174, strictPort: true } });

  console.log('[prerender] Launching Chromium...');
  const browser = await chromium.launch({
    executablePath: '/opt/pw-browsers/chromium',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();

  console.log('[prerender] Visiting http://localhost:5174...');
  await page.goto('http://localhost:5174', { waitUntil: 'networkidle', timeout: 30000 });

  // Wait for key content to be rendered
  await page.waitForSelector('.hero-head', { timeout: 15000 });
  await page.waitForSelector('.svc-card', { timeout: 10000 });

  const html = await page.content();

  const outPath = path.join(__dirname, 'dist', 'index.html');
  writeFileSync(outPath, html, 'utf8');
  console.log('[prerender] Wrote prerendered HTML to dist/index.html');

  await browser.close();
  server.httpServer.close();
  console.log('[prerender] Done.');
}

run().catch((err) => {
  console.error('[prerender] Error:', err);
  process.exit(1);
});
