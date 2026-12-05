
/* ---------- Living Study v2: preview loader (opt-in: ?zi-v2=1, off: ?zi-v2=0) ---------- */
(function () {
  'use strict';
  var D = document.documentElement, ls = window.localStorage;
  try {
    var q = /[?&]zi-v2=([01])/.exec(location.search);
    if (q) { if (q[1] === '0') ls.setItem('zi-v2', '0'); else ls.removeItem('zi-v2'); }
    if (ls.getItem('zi-v2') === '0') return; /* live for everyone; ?zi-v2=0 opts out */
  } catch (e) { return; }
  if (/^\/tests\//.test(location.pathname)) return; /* test pages keep their own exam UI for now */
  if (D.classList.contains('zi-v2')) return;

  /* stylesheet, same cache-busting version as this script */
  var me = document.querySelector('script[src*="/assets/extra.js"]');
  var v = me && /[?&]v=([^&]+)/.exec(me.src);
  var l = document.createElement('link');
  l.rel = 'stylesheet'; l.href = '/assets/zi-v2.css' + (v ? '?v=' + v[1] : '');
  document.head.appendChild(l);
  D.classList.add('zi-v2');
  var fx = document.createElement('script'); fx.src = '/assets/zi-v2-fx.js' + (v ? '?v=' + v[1] : ''); fx.defer = true; document.head.appendChild(fx);

  /* theme follows the device unless the student picked one with the switch */
  var mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function chosen() { try { var t = ls.getItem('zi-theme'); return t === 'dark' || t === 'light' ? t : null; } catch (e) { return null; } }
  function apply() {
    return; /* live for everyone: keep each student's own theme choice */
    if (chosen() || !mq) return;
    if (mq.matches !== D.classList.contains('zi-dk')) {
      D.classList.add('zv-swap'); D.classList.toggle('zi-dk', mq.matches);
      setTimeout(function () { D.classList.remove('zv-swap'); }, 600);
    }
  }
  apply();
  if (mq) { if (mq.addEventListener) mq.addEventListener('change', apply); else if (mq.addListener) mq.addListener(apply); }

  /* glide colours when the student flips the theme switch */
  new MutationObserver(function (m) {
    for (var i = 0; i < m.length; i++) if (m[i].oldValue !== null && ((' ' + m[i].oldValue + ' ').indexOf(' zi-dk ') >= 0) !== D.classList.contains('zi-dk')) {
      D.classList.add('zv-swap'); clearTimeout(D._zvs); D._zvs = setTimeout(function () { D.classList.remove('zv-swap'); }, 600); break;
    }
  }).observe(D, { attributes: true, attributeFilter: ['class'], attributeOldValue: true });

  /* cursor spotlight: one passive listener, one write per frame */
  if (!window.matchMedia || !matchMedia('(hover: hover)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var SEL = '.card,.stat,.skill,.test', el = null, x = 0, y = 0, raf = 0;
  function paint() { raf = 0; if (!el) return; var r = el.getBoundingClientRect(); el.style.setProperty('--mx', (x - r.left) + 'px'); el.style.setProperty('--my', (y - r.top) + 'px'); }
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    el = e.target && e.target.closest ? e.target.closest(SEL) : null; x = e.clientX; y = e.clientY;
    if (el && !raf) raf = requestAnimationFrame(paint);
  }, { passive: true });
})();
