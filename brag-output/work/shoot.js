const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('https://zubayr-ielts.com/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  console.log('H1:', await p.evaluate(() => document.querySelector('h1').outerHTML.slice(0, 600)));
  for (let i = 0; i < 4; i++) { await p.screenshot({ path: `home-${i}.png` }); await p.evaluate(() => window.scrollBy(0, 1000)); await p.waitForTimeout(700); }
  console.log('fonts:', await p.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight).join(', ')));
  await b.close();
})();
