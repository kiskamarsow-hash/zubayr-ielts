/* Zubayr IELTS: Living Study v2 effects (silk-wave background + Listen sound-wave bars).
   Loaded on every v2 page. Heavy effects stay off on touch screens and with reduced motion. */
(function () {
  'use strict';
  if (window.ZV_FX) return;
  window.ZV_FX = 1;
  var D = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Lite mode for weak devices: fewer cores/memory, data saver, or a slow first second */
  var nav = navigator, conn = nav.connection || {};
  function lite() { return D.classList.contains('zv-lite'); }
  if ((nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 4 || conn.saveData) D.classList.add('zv-lite');
  function probe() {
    if (lite() || reduce || document.hidden) return;
    var f = [], last = 0;
    function tick(t) {
      if (last) f.push(t - last);
      last = t;
      if (f.length < 90) return requestAnimationFrame(tick);
      var slow = 0, sum = 0;
      for (var i = 0; i < f.length; i++) { sum += f[i]; if (f[i] > 34) slow++; }
      if (sum / f.length > 22 || slow > f.length * 0.2) {
        D.classList.add('zv-lite');
        try { sessionStorage.setItem('zv-lite', '1'); } catch (e) {}
      }
    }
    requestAnimationFrame(tick);
  }
  try { if (sessionStorage.getItem('zv-lite') === '1') D.classList.add('zv-lite'); } catch (e) {}

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  /* ---------- 1. Silk waves + floating particles (front page, sign-in, sign-up) ---------- */
  function silk() {
    if (reduce || !finePointer || lite()) return;
    if (!document.querySelector('.lp, .au')) return;
    var c = document.createElement('canvas');
    c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1';
    document.body.insertBefore(c, document.body.firstChild);
    var ctx = c.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var W = 0, H = 0;
    function size() {
      W = window.innerWidth; H = window.innerHeight;
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size();
    window.addEventListener('resize', size, { passive: true });

    var ptr = { x: W * 0.65, y: H * 0.3, tx: W * 0.65, ty: H * 0.3 };
    window.addEventListener('pointermove', function (e) { ptr.tx = e.clientX; ptr.ty = e.clientY; }, { passive: true });

    var motes = [];
    for (var i = 0; i < 26; i++) {
      motes.push({ x: (i * 97) % W, y: (i * 151) % H, r: 1.2 + (i % 3), vy: -0.16 - (i % 4) * 0.05, vx: ((i % 5) - 2) * 0.07, a: 0.12 + (i % 4) * 0.05 });
    }

    var t = 0, running = true;
    document.addEventListener('visibilitychange', function () {
      running = !document.hidden;
      if (running) requestAnimationFrame(frame);
    });

    function dark() { return D.classList.contains('dk') || D.classList.contains('zi-dk'); }

    function frame() {
      if (!running) return;
      if (lite()) { c.remove(); return; }
      t += 16;
      ptr.x += (ptr.tx - ptr.x) * 0.06;
      ptr.y += (ptr.ty - ptr.y) * 0.06;
      var dk = dark();
      ctx.clearRect(0, 0, W, H);

      for (var line = 0; line < 3; line++) {
        ctx.beginPath();
        var base = H * (0.24 + line * 0.27);
        for (var x = 0; x <= W; x += 24) {
          var dist = Math.hypot(x - ptr.x, base - ptr.y);
          var pull = Math.max(0, 1 - dist / 320) * (ptr.y - base) * 0.26;
          var y = base + Math.sin(x * 0.004 + t * 0.0009 + line * 1.5) * 20 + pull;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = dk
          ? 'rgba(255,59,92,' + (0.09 - line * 0.02) + ')'
          : 'rgba(200,16,46,' + (0.07 - line * 0.015) + ')';
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }

      for (var m = 0; m < motes.length; m++) {
        var p = motes[m];
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) p.y = H + 10;
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        ctx.fillStyle = dk ? 'rgba(255,255,255,' + (p.a * 0.7) + ')' : 'rgba(200,16,46,' + p.a + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------- 2. Sound-wave bars on the word-of-the-day Listen button ---------- */
  function eqBars() {
    function attach(btn) {
      if (btn.querySelector('.zv-eq')) return;
      var s = document.createElement('span');
      s.className = 'zv-eq';
      s.setAttribute('aria-hidden', 'true');
      s.innerHTML = '<i></i><i></i><i></i><i></i>';
      btn.appendChild(s);
    }
    function scan() { var b = document.querySelectorAll('.zs'); for (var i = 0; i < b.length; i++) attach(b[i]); }
    scan();
    setTimeout(scan, 1500);
    setTimeout(scan, 4000);

    document.addEventListener('click', function (e) {
      var btn = e.target.closest && e.target.closest('.zs');
      if (!btn) return;
      attach(btn);
      btn.classList.add('zv-playing');
      var start = Date.now();
      var iv = setInterval(function () {
        var speaking = window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending);
        var audio = false, a = document.querySelectorAll('audio');
        for (var i = 0; i < a.length; i++) if (!a[i].paused && !a[i].ended) audio = true;
        var age = Date.now() - start;
        if ((age > 900 && !speaking && !audio) || age > 8000) {
          btn.classList.remove('zv-playing');
          clearInterval(iv);
        }
      }, 150);
    }, true);
  }

  ready(function () {
    try { silk(); } catch (e) {}
    try { eqBars(); } catch (e) {}
    setTimeout(probe, 1200);
  });
})();
