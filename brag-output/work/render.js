const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:8811/video.html'); await p.evaluate(() => window.ready);
  const FPS = 30, TOTAL = 600;
  for (let f = 0; f < TOTAL; f++) {
    await p.evaluate(t => render(t), f / FPS);
    await p.screenshot({ path: `frames/f${String(f).padStart(4, '0')}.png` });
  }
  console.log('frames', TOTAL, 'errors', errs);
  await b.close();
})();
