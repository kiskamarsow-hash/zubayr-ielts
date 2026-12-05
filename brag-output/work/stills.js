const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://127.0.0.1:8811/video.html'); await p.evaluate(() => window.ready);
  const T = process.argv.slice(2).map(Number);
  for (const t of T) { await p.evaluate(t => render(t), t); await p.screenshot({ path: `stills/t${t.toFixed(3)}.png` }); }
  console.log('errors:', errs);
  await b.close();
})();
