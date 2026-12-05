/* Zubayr IELTS: smoother motion + "let the game pick" randomizers for the four skills. */
(function () {
  'use strict';
  if (window.ZI_FUN) return; window.ZI_FUN = 1;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/<\\?\/?[a-z]+>/gi, '').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rnd = function (n) { return Math.floor(Math.random() * n); };
  var pick = function (a) { return a[rnd(a.length)]; };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var buzz = function (ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} };
  var path = location.pathname.replace(/\/+$/, '') || '/';
  var page = path === '/' || path === '/index' ? 'home' : path.slice(1);

  /* ================= motion ================= */
  document.documentElement.classList.add('zi-motion');
  // count-up numbers in stat tiles on first paint
  function countUp(root) {
    if (RM) return;
    $$('.stat b', root).forEach(function (b) {
      if (b._zq) return; b._zq = 1;
      var node = b.firstChild; if (!node || node.nodeType !== 3) return;
      var m = node.nodeValue.match(/^(\s*)(\d+(?:\.\d)?)(.*)$/); if (!m) return;
      var to = parseFloat(m[2]), dec = m[2].indexOf('.') >= 0 ? 1 : 0, t0 = performance.now(), dur = 700;
      if (!to) return;
      (function step(t) { var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); node.nodeValue = m[1] + (to * e).toFixed(dec) + m[3]; if (k < 1) requestAnimationFrame(step); })(t0);
    });
  }
  // ripple on buttons
  document.addEventListener('pointerdown', function (e) {
    if (RM) return;
    var b = e.target.closest && e.target.closest('.btn, .seg button, .fchip, .tk-h');
    if (!b || b.disabled) return;
    var r = b.getBoundingClientRect(), s = document.createElement('span'), d = Math.max(r.width, r.height) * 2;
    s.className = 'zi-rip'; s.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
    if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
    b.style.overflow = 'hidden'; b.appendChild(s); setTimeout(function () { s.remove(); }, 650);
  }, { passive: true });

  /* ================= full-screen icon ================= */
  var FS_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  var FS_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
  /* Full screen that survives moving between sections: the site is shown inside a full-screen frame,
     so changing pages inside it does not end full screen. */
  function fsTopOn() { try { return window.top !== window && !!window.top.document.fullscreenElement; } catch (e) { return false; } }
  function fsOn() { return !!document.fullscreenElement || fsTopOn(); }
  function fsEnter() {
    var el = document.documentElement, rq = el.requestFullscreen || el.webkitRequestFullscreen;
    if (rq) { try { var p = rq.call(el); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
  }
  function fsToggle() {
    try {
      if (fsTopOn()) window.top.document.exitFullscreen();
      else if (document.fullscreenElement) document.exitFullscreen();
      else fsEnter();
    } catch (e) {}
  }
  function fsButton(cls) {
    var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.title = 'Full screen (F11)'; b.setAttribute('aria-label', 'Full screen');
    var up = function () { var on = fsOn(); b.innerHTML = on ? FS_OFF : FS_ON; b.title = on ? 'Exit full screen (Esc)' : 'Full screen'; b.setAttribute('aria-pressed', String(on)); };
    up(); b.addEventListener('click', fsToggle); document.addEventListener('fullscreenchange', up);
    try { if (window.top !== window) window.top.document.addEventListener('fullscreenchange', up); } catch (e) {}
    return b;
  }
  if ((document.fullscreenEnabled || fsTopOn()) && !/^\/(login|signup)/.test(location.pathname)) {
    document.body.appendChild(fsButton('zfs'));
  }

  /* ================= data ================= */
  var T = window.TESTS || { listening: [], reading: [] };
  function results() { try { var me = window.ZI && ZI.me && ZI.me(); return (me && me.results) || []; } catch (e) { return []; } }
  function testPool(skill) {
    var done = {}, all = [];
    results().forEach(function (r) { done[r.test] = 1; });
    (T[skill] || []).forEach(function (v) { v.tests.forEach(function (t) { all.push({ vol: v.vol, n: t.n, parts: t.parts, url: t.online, done: !!done[skill + '-' + v.vol + '-' + t.n] }); }); });
    return all;
  }
  function pickTest(skill) { var all = testPool(skill), fresh = all.filter(function (t) { return !t.done; }); return pick(fresh.length ? fresh : all); }
  var JS = {};
  function json(name) { return JS[name] || (JS[name] = fetch('/assets/' + name + '.json', { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error('load'); return r.json(); })); }
  function t2type(p) {
    p = String(p || '').toLowerCase();
    if (/advantages? and disadvantages?|benefits? and drawbacks?/.test(p)) return 'Pros & cons';
    if (/discuss both/.test(p)) return 'Discussion';
    if (/agree or disagree|to what extent/.test(p)) return 'Opinion';
    if (/positive or (a )?negative/.test(p)) return 'Positive/negative';
    if (/causes?|reasons?|problems?|solutions?|measures?/.test(p)) return 'Problem & solution';
    return 'Two questions';
  }

  window.ZSND = window.ZSND || (function () {
    var A = null, NB = null;
    function ctx() { try { A = A || (window.ZI_AC ? window.ZI_AC() : new (window.AudioContext || window.webkitAudioContext)()); if (A.state === 'suspended') A.resume(); return A; } catch (e) { return null; } }
    function tone(f, d, v, type, at, f2) { var c = ctx(); if (!c) return; try { var t = c.currentTime + (at || 0), o = c.createOscillator(), g = c.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + 0.02); } catch (e) {} }
    function noise(d, v, fc, at, q) { var c = ctx(); if (!c) return; try { if (!NB) { NB = c.createBuffer(1, c.sampleRate, c.sampleRate); var x = NB.getChannelData(0); for (var i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } var t = c.currentTime + (at || 0), s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = NB; f.type = 'bandpass'; f.frequency.value = fc; f.Q.value = q || 1.2; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(f); f.connect(g); g.connect(c.destination); s.start(t, Math.random() * 0.5); s.stop(t + d + 0.02); } catch (e) {} }
    return {
      tick: function (p, at) { tone(620 + (p || 0) * 280, 0.07, 0.07, 'triangle', at); },
      chime: function (at) { at = at || 0; tone(784, 0.45, 0.09, 'sine', at); tone(988, 0.45, 0.09, 'sine', at + 0.09); tone(1319, 0.6, 0.09, 'sine', at + 0.18); },
      ding: function (at) { tone(1047, 0.3, 0.07, 'sine', at); tone(2094, 0.2, 0.02, 'sine', at); },
      clunk: function (at) { tone(140, 0.2, 0.22, 'sine', at, 70); noise(0.09, 0.18, 900, at); },
      reel: function (ms, at) { var t = 0, gap = 0.05; while (t * 1000 < ms) { tone(520, 0.04, 0.05, 'triangle', (at || 0) + t); t += gap; gap = Math.min(0.16, gap * 1.06); } },
      rattle: function (ms, at) { for (var t = 0; t * 1000 < ms; t += 0.05 + Math.random() * 0.05) noise(0.035, 0.12, 1800 + Math.random() * 1500, (at || 0) + t, 3); },
      thud: function (at) { tone(95, 0.16, 0.28, 'sine', at, 55); noise(0.05, 0.12, 500, at); },
      riffle: function (ms, at) { for (var t = 0; t * 1000 < (ms || 600); t += 0.035) noise(0.03, 0.07, 3500 + Math.random() * 1500, (at || 0) + t, 2); },
      flip: function (at) { noise(0.12, 0.11, 2600, at, 0.8); }
    };
  })();
  /* ================= modal ================= */
  var GAMES = {
    speaking: { name: 'Speaking', verb: 'Shuffle the topics', icon: '<path d="M3 7h3.5c2 0 3.2 1 4.3 2.6l2.4 3.8C14.3 15 15.5 16 17.5 16H21M3 16h3.5c1.2 0 2.1-.4 2.9-1.1M15.2 8.1c.7-.7 1.4-1.1 2.3-1.1H21M18.5 4.5 21 7l-2.5 2.5M18.5 13.5 21 16l-2.5 2.5"/>', sub: 'Choose Part 1, 2 or 3, then let the shuffle pick a topic.' },
    writing: { name: 'Writing', verb: 'Pull the lever', icon: '<rect x="2.5" y="5" width="15" height="14" rx="2.5"/><path d="M7.5 5v14M12.5 5v14M20.5 7v6M20.5 6a1.2 1.2 0 1 0 0-.01"/>', sub: 'The slot machine picks the task, the question type and the question.' },
    listening: { name: 'Listening', verb: 'Roll the dice', icon: '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.3" fill="currentColor"/><circle cx="16" cy="16" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>', sub: 'Two dice pick the volume and the test. Tests you have not done come first.' },
    reading: { name: 'Reading', verb: 'Pick a card', icon: '<rect x="3" y="5" width="11" height="15" rx="2" transform="rotate(-8 8 12)"/><rect x="10" y="4" width="11" height="15" rx="2"/>', sub: 'Three cards, three tests. Tap one to turn it over.' }
  };
  function svg(p, cls) { return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var M = null;
  function openGame(skill) {
    var G = GAMES[skill]; if (!G) return;
    close(true);
    M = document.createElement('div');
    M.className = 'zg'; M.setAttribute('role', 'dialog'); M.setAttribute('aria-modal', 'true'); M.setAttribute('aria-label', G.name + ' randomizer');
    M.innerHTML = '<div class="zg-bg" data-zx></div><div class="zg-box zg-' + skill + '"><div class="zg-h"><span class="zg-ic">' + svg(G.icon) + '</span><div><b>' + G.name + ' · ' + G.verb + '</b><span>' + G.sub + '</span></div><button class="zg-x" data-zx aria-label="Close">×</button></div><div class="zg-stage" id="zgStage"></div><div class="zg-res" id="zgRes" aria-live="polite"></div></div>';
    document.body.appendChild(M);
    document.documentElement.classList.add('zg-open');
    requestAnimationFrame(function () { M.classList.add('on'); });
    $$('[data-zx]', M).forEach(function (b) { b.addEventListener('click', function () { close(); }); });
    document.addEventListener('keydown', onKey);
    ({ speaking: wheel, writing: slots, listening: dice, reading: cards })[skill]($('#zgStage', M), $('#zgRes', M));
  }
  function onKey(e) { if (e.key === 'Escape') close(); }
  function close(now) {
    if (!M) return; var m = M; M = null;
    document.removeEventListener('keydown', onKey);
    document.documentElement.classList.remove('zg-open');
    if (now || RM) m.remove(); else { m.classList.remove('on'); setTimeout(function () { m.remove(); }, 260); }
  }
  function confetti(host) {
    if (RM) return;
    var c = ['#c8102e', '#14171c', '#f3b8c2', '#e8798c', '#ffd166'], box = document.createElement('div'); box.className = 'zg-conf';
    for (var i = 0; i < 34; i++) { var s = document.createElement('i'), a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 130; s.style.cssText = '--x:' + (Math.cos(a) * d).toFixed(0) + 'px;--y:' + (Math.sin(a) * d - 60).toFixed(0) + 'px;--r:' + rnd(720) + 'deg;background:' + c[i % c.length] + ';animation-delay:' + (Math.random() * 0.08).toFixed(2) + 's'; box.appendChild(s); }
    host.appendChild(box); setTimeout(function () { box.remove(); }, 1500);
  }
  function result(res, html, primary, again) {
    res.innerHTML = '<div class="zg-card">' + html + '<div class="zg-btns"><button class="btn red" id="zgGo">' + primary[0] + '</button><button class="btn ghost" id="zgAgain">' + again[0] + '</button></div></div>';
    res.classList.add('on');
    $('#zgGo', res).addEventListener('click', primary[1]);
    $('#zgAgain', res).addEventListener('click', again[1]);
    confetti($('.zg-box', M)); buzz([18, 40, 18]);
  }
  function clearRes(res) { res.classList.remove('on'); res.innerHTML = ''; }
  function go(url) { close(); setTimeout(function () { location.href = url; }, RM ? 0 : 180); }
  function handOff(skill, data, url) {
    try { sessionStorage.setItem('zi-pick', JSON.stringify({ skill: skill, data: data, t: Date.now() })); } catch (e) {}
    if (page === skill) { close(); applyPick(); } else go(url);
  }

  /* ---------- Speaking: topic shuffle (Part 1, 2 or 3) ---------- */
  function wheel(stage, res) {
    if (!document.getElementById('zspcss')) { var cs = document.createElement('style'); cs.id = 'zspcss'; cs.textContent = '.zsp{display:grid;gap:16px;width:100%;max-width:420px;justify-items:center}.zsp-parts{display:flex;gap:6px;padding:4px;border:1.5px solid #14171c;border-radius:99px;background:#fff}.zsp-parts button{border:0;background:none;padding:8px 16px;border-radius:99px;font:600 14px/1 Inter,system-ui,sans-serif;color:#14171c;cursor:pointer}.zsp-parts button[aria-pressed=true]{background:#14171c;color:#fff}.zsp-board{position:relative;width:100%;min-height:118px;display:flex;flex-direction:column;justify-content:center;gap:6px;padding:18px 20px;border-radius:18px;background:#14171c;color:#fff;overflow:hidden;box-shadow:0 18px 40px -18px rgba(20,23,28,.6)}.zsp-board small{font:600 10.5px/1 Inter,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#9aa1ab}.zsp-board b{font-size:19px;line-height:1.3;font-weight:700}.zsp-board b.tick{animation:zspT .09s ease-out}@keyframes zspT{from{transform:translateY(-50%);opacity:.15}to{transform:none;opacity:1}}.zsp-board i{position:absolute;left:0;bottom:0;height:4px;width:var(--p,0%);background:#c8102e;transition:width .1s linear}.zsp-board.land{box-shadow:0 0 0 4px rgba(200,16,46,.35),0 18px 40px -18px rgba(20,23,28,.6)}.zsp-go{min-width:180px}'; document.head.appendChild(cs); }
    stage.innerHTML = '<div class="zsp"><div class="zsp-parts" role="group" aria-label="Part">' + [1, 2, 3].map(function (p) { return '<button type="button" data-zp="' + p + '" aria-pressed="' + (p === 2) + '">Part ' + p + '</button>'; }).join('') + '</div><div class="zsp-board" id="zspB"><small id="zspK">Part 2 cue card</small><b id="zspT">Tap Shuffle to pick a topic</b><i></i></div><button class="btn red zsp-go" id="zspGo" type="button">Shuffle</button></div>';
    var AC = null;
    function snd(f, d, v, type) {
      try {
        AC = AC || (window.ZI_AC ? window.ZI_AC() : new (window.AudioContext || window.webkitAudioContext)()); if (AC.state === 'suspended') AC.resume();
        var o = AC.createOscillator(), g = AC.createGain(), t0 = AC.currentTime;
        o.type = type || 'sine'; o.frequency.setValueAtTime(f, t0);
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + d + 0.02);
      } catch (e) {}
    }
    function tickSnd(n, steps) { snd(620 + n / steps * 260, 0.07, 0.07, 'triangle'); }
    function chime() { [[784, 0], [988, 90], [1319, 180]].forEach(function (x) { setTimeout(function () { snd(x[0], 0.45, 0.09, 'sine'); }, x[1]); }); }
    json('speaking').then(function (D) {
      var part = 2, busy = false;
      var KIND = { 1: 'Part 1 question', 2: 'Part 2 cue card', 3: 'Part 3 question' };
      var HINT = { 1: 'Tap Shuffle to pick a question', 2: 'Tap Shuffle to pick a topic', 3: 'Tap Shuffle to pick a question' };
      var Q1 = [], Q3 = [];
      (D.part1 || []).forEach(function (t, i) { (t.q || []).forEach(function (q) { Q1.push({ q: q, topic: t.topic, i: i }); }); });
      (D.part2 || []).forEach(function (t, i) { (t.p3 || []).forEach(function (q) { Q3.push({ q: q, topic: t.p3topic, i: i }); }); });
      function list() { return part === 1 ? Q1 : part === 3 ? Q3 : D.part2; }
      function lab(t) { return part === 2 ? t.card : t.q; }
      $$('[data-zp]', stage).forEach(function (b) { b.addEventListener('click', function () { if (busy) return; part = +b.getAttribute('data-zp'); $$('[data-zp]', stage).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); $('#zspK', stage).textContent = KIND[part]; $('#zspT', stage).textContent = HINT[part]; clearRes(res); }); });
      function go() {
        if (busy) return; busy = true; clearRes(res);
        var L = list(), k = rnd(L.length), n = 0, steps = RM ? 1 : 18, b = $('#zspB', stage), t = $('#zspT', stage);
        b.classList.remove('land'); buzz(8);
        (function tick() {
          n++; var j = n < steps ? rnd(L.length) : k;
          t.textContent = lab(L[j]); t.classList.remove('tick'); void t.offsetWidth; t.classList.add('tick');
          if (n < steps) tickSnd(n, steps);
          if (part !== 2) $('#zspK', stage).textContent = KIND[part] + ' · ' + L[j].topic;
          b.style.setProperty('--p', Math.round(n / steps * 100) + '%');
          if (n < steps) return setTimeout(tick, 45 + n * n);
          b.classList.add('land'); busy = false; chime();
          var c = L[k], body;
          if (part === 2) body = '<span class="zg-k">Part 2 cue card</span><h3>' + esc(c.card) + '</h3>' + (c.say ? '<ul>' + c.say.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '');
          else body = '<span class="zg-k">' + KIND[part] + ' · ' + esc(c.topic) + '</span><h3>' + esc(c.q) + '</h3>';
          result(res, body, ['Practise this', function () { handOff('speaking', { part: part, i: part === 2 ? k : c.i }, '/speaking'); }], ['Shuffle again', function () { go(); }]);
        })();
      }
      $('#zspGo', stage).addEventListener('click', go);
    }).catch(function () { stage.innerHTML = '<p class="muted">Could not load the questions. Please try again.</p>'; });
  }

  /* ---------- Writing: slot machine ---------- */
  function slots(stage, res) {
    stage.innerHTML = '<div class="zs"><div class="zs-top">ZUBAYR <i>★</i> SLOTS</div><div class="zs-win"><div class="zs-reel"><div class="zs-strip">?</div></div><div class="zs-reel"><div class="zs-strip">?</div></div><div class="zs-reel"><div class="zs-strip">?</div></div><div class="zs-line"></div></div><button class="zs-lever" id="zsPull" aria-label="Pull the lever"><span></span></button><button class="btn red zs-btn" id="zsBtn">Pull the lever</button></div>';
    json('writing').then(function (D) {
      var t1 = D.charts === false ? [] : (D.task1 || []), t2 = D.task2 || [], busy = false;
      var types1 = t1.map(function (x) { return x.type; }).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
      var types2 = ['Opinion', 'Discussion', 'Pros & cons', 'Problem & solution', 'Two questions'];
      function strip(el, items, final, delay, dur) {
        var list = []; for (var i = 0; i < 18; i++) list.push(pick(items)); list.push(final);
        el.innerHTML = list.map(function (x) { return '<div>' + esc(x) + '</div>'; }).join('');
        el.style.transition = 'none'; el.style.transform = 'translateY(0)';
        el.offsetHeight;
        var h = el.firstChild.getBoundingClientRect().height;
        el.style.transition = RM ? 'none' : 'transform ' + dur + 'ms cubic-bezier(.12,.75,.25,1.04) ' + delay + 'ms';
        el.style.transform = 'translateY(' + (-h * (list.length - 1)) + 'px)';
      }
      function pull() {
        if (busy || (!t1.length && !t2.length)) return; busy = true; clearRes(res);
        var lever = $('#zsPull', stage); lever.classList.remove('pulled'); lever.offsetHeight; lever.classList.add('pulled'); buzz(12); ZSND.clunk(); ZSND.reel(2450, 0.15); ZSND.ding(1.5); ZSND.ding(2.0); ZSND.ding(2.5);
        var task = !t1.length ? 2 : !t2.length ? 1 : (Math.random() < 0.5 ? 1 : 2);
        var q = task === 1 ? pick(t1) : pick(t2), qi = (task === 1 ? t1 : t2).indexOf(q);
        var type = task === 1 ? (q.type || 'Chart') : t2type(q.prompt);
        var st = $$('.zs-strip', stage);
        strip(st[0], ['Task 1', 'Task 2'], 'Task ' + task, 0, 1500);
        strip(st[1], task === 1 ? types1.concat(types2) : types2.concat(types1), type, 120, 2000);
        strip(st[2], (task === 1 ? t1 : t2).map(function (x) { return '#' + (x.n || ''); }), '#' + (q.n || qi + 1), 240, 2500);
        setTimeout(function () {
          busy = false; ZSND.chime();
          var p = String(q.prompt || '').split('\n')[0]; if (p.length > 220) p = p.slice(0, 217) + '…';
          result(res, '<span class="zg-k">Task ' + task + ' · ' + esc(type) + ' · ' + (task === 1 ? '20' : '40') + ' minutes</span><h3>' + esc(q.title || ('Question ' + (qi + 1))) + '</h3><p>' + esc(p) + '</p>',
            ['Start writing', function () { handOff('writing', { task: task, id: q.id, i: qi }, '/writing'); }],
            ['Pull again', function () { clearRes(res); pull(); }]);
        }, RM ? 300 : 2850);
      }
      $('#zsPull', stage).addEventListener('click', pull);
      $('#zsBtn', stage).addEventListener('click', pull);
    }).catch(function () { stage.innerHTML = '<p class="muted">Could not load the questions. Please try again.</p>'; });
  }

  /* ---------- Listening: dice ---------- */
  function dice(stage, res) {
    var face = ['front', 'back', 'right', 'left', 'top', 'bottom'];
    function cube(id, label) { return '<div class="zd-wrap"><div class="zd-shadow"></div><div class="zd" id="' + id + '">' + face.map(function (f) { return '<div class="zd-f zd-' + f + '"><small>' + label + '</small><b>?</b></div>'; }).join('') + '</div></div>'; }
    stage.innerHTML = '<div class="zds"><div class="zd-row">' + cube('zdA', 'Volume') + cube('zdB', 'Test') + '</div><button class="btn red" id="zdRoll">Roll the dice</button></div>';
    var busy = false, rx = 0, ry = 0;
    var vols = (T.listening || []).map(function (v) { return v.vol; }), maxN = 0;
    (T.listening || []).forEach(function (v) { maxN = Math.max(maxN, v.tests.length); });
    function roll() {
      if (busy) return; busy = true; clearRes(res);
      var t = pickTest('listening');
      if (!t) { busy = false; return; }
      [['zdA', t.vol, function () { return pick(vols); }], ['zdB', t.n, function () { return 1 + rnd(maxN); }]].forEach(function (d, k) {
        var el = $('#' + d[0], stage);
        $$('.zd-f b', el).forEach(function (b, i) { b.textContent = i === 0 ? d[1] : d[2](); });
        rx = (Math.floor(rx / 360) + (RM ? 1 : 3 + k)) * 360; ry = (Math.floor(ry / 360) + (RM ? 1 : 4 - k)) * 360;
        var wr = el.parentNode; wr.classList.remove('hop'); wr.offsetHeight; if (!RM) wr.classList.add('hop');
        el.style.transitionDelay = (k * 120) + 'ms';
        el.style.transform = 'rotateX(' + (rx + 360) + 'deg) rotateY(' + (ry + 360) + 'deg)';
      });
      buzz(10); ZSND.rattle(1150); ZSND.thud(1.2); ZSND.thud(1.34);
      setTimeout(function () {
        busy = false; ZSND.chime();
        result(res, '<span class="zg-k">Listening · Volume ' + t.vol + ' · Test ' + t.n + (t.done ? ' · done before' : ' · new for you') + '</span><h3>Volume ' + t.vol + ', Test ' + t.n + '</h3><ol class="zg-parts">' + t.parts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>',
          ['Start this test', function () { go(t.url); }],
          ['Roll again', function () { clearRes(res); roll(); }]);
      }, RM ? 300 : 1700);
    }
    $('#zdRoll', stage).addEventListener('click', roll);
    $$('.zd', stage).forEach(function (d) { d.addEventListener('click', roll); });
  }

  /* ---------- Reading: card flip ---------- */
  function cards(stage, res) {
    var deal = function () {
      clearRes(res);
      stage.innerHTML = '<div class="zq3">' + [0, 1, 2].map(function (i) { return '<button class="zq" data-c="' + i + '" style="--i:' + i + '" aria-label="Card ' + (i + 1) + '"><span class="zq-in"><span class="zq-back"><i>Z</i><em>READING</em></span><span class="zq-front"></span></span></button>'; }).join('') + '</div><p class="zq-hint">Tap a card</p>';
      var box = $('.zq3', stage); if (!RM) { box.classList.add('shuffle'); ZSND.riffle(1000); setTimeout(function () { box.classList.remove('shuffle'); }, 1100); }
      var all = testPool('reading'), fresh = shuffle(all.filter(function (t) { return !t.done; })), rest = shuffle(all.filter(function (t) { return t.done; }));
      var three = fresh.concat(rest).slice(0, 3), done = false;
      $$('.zq', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          if (done) return; done = true;
          var me = +b.getAttribute('data-c'), order = [me].concat([0, 1, 2].filter(function (x) { return x !== me; }));
          order.forEach(function (ci, k) {
            var t = three[k], card = $('[data-c="' + ci + '"]', stage);
            $('.zq-front', card).innerHTML = '<small>Volume ' + t.vol + '</small><b>Test ' + t.n + '</b><span>' + esc(t.parts[0]) + '</span>';
            setTimeout(function () { ZSND.flip(); card.classList.add('flip'); if (k) card.classList.add('dim'); else card.classList.add('win'); }, k ? 650 + k * 160 : 0);
          });
          $('.zq-hint', stage).textContent = '';
          var t = three[0]; buzz(12); ZSND.chime(1.25);
          setTimeout(function () {
            result(res, '<span class="zg-k">Reading · Volume ' + t.vol + ' · Test ' + t.n + (t.done ? ' · done before' : ' · new for you') + '</span><h3>Volume ' + t.vol + ', Test ' + t.n + '</h3><ol class="zg-parts">' + t.parts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>',
              ['Start this test', function () { go(t.url); }],
              ['Deal again', deal]);
          }, RM ? 200 : 700);
        });
      });
    };
    deal();
  }

  /* ================= hand-off on the target page ================= */
  function take(skill) {
    try { var p = JSON.parse(sessionStorage.getItem('zi-pick') || 'null'); if (p && p.skill === skill && Date.now() - p.t < 120000) { sessionStorage.removeItem('zi-pick'); return p.data; } } catch (e) {}
    return null;
  }
  window.ZI_TAKE = function (skill, list) { var d = take(skill); return d && list && list[d.i] ? list[d.i] : null; };
  function applyPick() {
    if (page === 'speaking') {
      try { var p = JSON.parse(sessionStorage.getItem('zi-pick') || 'null'); if (!p || p.skill !== 'speaking') return; } catch (e) { return; }
      if (window.ZI_PAGES && ZI_PAGES.speaking && window.ZI) { ZI_PAGES.speaking(ZI); var pt = (p.data && p.data.part) || 2; setTimeout(function () { var c = $('#p' + pt); if (c) { c.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' }); c.classList.add('zi-flash'); } }, 500); }
    }
    if (page === 'writing') {
      var d = take('writing'); if (!d) return;
      var tries = 0;
      (function wait() {
        var tab = $('[data-view="t' + d.task + '"]');
        if (!tab) { if (++tries < 60) setTimeout(wait, 100); return; }
        tab.click();
        var all = $('[data-tf="All"]'); if (all && !all.classList.contains('on')) all.click();
        var b = $('[data-go="t' + d.task + '"][data-i="' + d.i + '"][data-m="exam"]');
        if (b) b.click();
      })();
    }
  }

  /* ================= reviews (profile page) ================= */
  function reviewCard() {
    return '<div class="card zrv" data-zrv><div class="zrv-h"><span class="zrv-ic">' + svg('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>') + '</span><div><h2>Leave a review</h2><p class="muted small">Tell Zubayr what you like about the site and what could be better. Your review goes straight to him.</p></div></div>' +
      '<div class="zrv-stars" role="radiogroup" aria-label="Rating">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" class="zrv-s" data-star="' + n + '" role="radio" aria-checked="false" aria-label="' + n + ' star' + (n > 1 ? 's' : '') + '">★</button>'; }).join('') + '<span class="zrv-l small muted" id="zrvL">Tap a star</span></div>' +
      '<textarea class="in zrv-t" id="zrvT" maxlength="2000" placeholder="Write your review…"></textarea><div class="btns" style="margin-top:12px"><button class="btn red" id="zrvGo">Send review</button></div><div id="zrvOk"></div></div>';
  }
  function bindReview(box) {
    var rating = 0, L = ['', 'Poor', 'Could be better', 'Good', 'Very good', 'Excellent!'];
    $$('[data-star]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        rating = +b.getAttribute('data-star');
        $$('[data-star]', box).forEach(function (x) { var on = +x.getAttribute('data-star') <= rating; x.classList.toggle('on', on); x.setAttribute('aria-checked', String(+x.getAttribute('data-star') === rating)); });
        b.classList.remove('pop'); b.offsetWidth; b.classList.add('pop');
        $('#zrvL', box).textContent = L[rating];
      });
    });
    $('#zrvGo', box).addEventListener('click', function () {
      var t = $('#zrvT', box).value.trim(), go = $('#zrvGo', box);
      if (!rating) return ZI.toast('Choose a star rating first.');
      if (t.length < 3) return ZI.toast('Please write a few words.');
      go.disabled = true; go.textContent = 'Sending…';
      ZI.api('/api/review', { method: 'POST', body: { rating: rating, text: t, page: location.pathname } }).then(function () {
        box.innerHTML = '<div class="zrv-done"><div class="zrv-big"><svg class="zic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></div><h2>Thank you!</h2><p class="muted">Your review was sent to Zubayr.</p></div>';
        confetti(box);
      }).catch(function (e) { ZI.toast(e.message); go.disabled = false; go.textContent = 'Send review'; });
    });
  }

  /* ================= entry points ================= */
  function bar(skill) {
    var G = GAMES[skill];
    return '<div class="zr-bar" data-zr><span class="zr-ic">' + svg(G.icon) + '</span><div><b>Can\'t choose?</b><span>' + G.verb + ' and let the game pick for you.</span></div><button class="btn red sm" data-rnd="' + skill + '">' + G.verb + '</button></div>';
  }
  function homeBlock() {
    return '<div class="sec zr-home" data-zr><div class="sec-h"><h2>Let the game pick</h2></div><div class="zr-grid">' + ['speaking', 'writing', 'listening', 'reading'].map(function (s, i) {
      var G = GAMES[s]; return '<button class="zr-tile zr-' + s + '" data-rnd="' + s + '" style="--i:' + i + '"><span class="zr-ic">' + svg(G.icon) + '</span><b>' + G.name + '</b><span>' + G.verb + '</span></button>';
    }).join('') + '</div><div class="zr-more"><a class="zr-tile zr-wide" href="/vocab"><span class="zr-ic">' + svg('<rect x="2" y="6" width="14" height="15" rx="2.5"/><path d="M6 3h12.5A2.5 2.5 0 0 1 21 5.5V17"/><path d="M6 13.5h6M6 10h6"/>') + '</span><b>Vocabulary</b><span>Review your word cards</span></a><a class="zr-tile zr-wide" href="/leaderboard"><span class="zr-ic">' + svg('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>') + '</span><b>Leaderboard</b><span>See the top students</span></a></div></div>';
  }
  function inject() {
    var main = (window.ZI && ZI.main) || $('main'); if (!main) return;
    countUp(main);
    if (page !== 'account' && $('[data-zr]', main)) return;
    if (GAMES[page] && page !== 'speaking') {
      var head = $('.head', main); if (!head) return;
      head.insertAdjacentHTML('afterend', bar(page));
    } else if (page === 'account') {
      var f = $('.foot', main); if (!f || $('[data-zrv]', main)) return;
      f.insertAdjacentHTML('beforebegin', reviewCard()); bindReview($('[data-zrv]', main));
      return;
    } else if (page === 'home') {
      var secs = $$('.sec', main); if (secs.length < 2) return;
      var prac = secs.filter(function (s) { var h = $('h2', s); return h && /Practise/.test(h.textContent); })[0] || secs[1];
      prac.insertAdjacentHTML('afterend', homeBlock());
    }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-rnd]');
    if (b) { e.preventDefault(); openGame(b.getAttribute('data-rnd')); }
  });
  var mo = new MutationObserver(function () { inject(); });
  function ownerLink(n) {
    var me = window.ZI && ZI.me && ZI.me(), cached = false; try { cached = localStorage.getItem('zi-owner') === '1'; } catch (e) {}
    if (me) { try { localStorage.setItem('zi-owner', me.owner ? '1' : '0'); } catch (e) {} if (!me.owner) { ['zadm', 'zadm2'].forEach(function (id) { var x = document.getElementById(id); if (x) x.remove(); }); return; } }
    else { if ((n || 0) < 30) setTimeout(function () { ownerLink((n || 0) + 1); }, 400); if (!cached) return; }
    var svg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>';
    var nav = document.querySelector('.rail .nav');
    if (nav && !document.getElementById('zadm')) { var a = document.createElement('a'); a.id = 'zadm'; a.href = '/admin'; if (location.pathname === '/admin') a.setAttribute('aria-current', 'page'); a.innerHTML = svg + 'Owner panel'; nav.appendChild(a); }
    var topr = document.querySelector('.top .topr');
    if (topr && !document.getElementById('zadm2')) { var b = document.createElement('a'); b.id = 'zadm2'; b.className = 'icon-btn'; b.href = '/admin'; b.setAttribute('aria-label', 'Owner panel'); b.innerHTML = svg; topr.insertBefore(b, topr.firstChild); }
    if ((n || 0) < 30) setTimeout(function () { ownerLink(30 + (n || 0)); }, 1500);
  }
  function start() {
    ownerLink(0);
    if ((page === 'reading' || page === 'listening') && !window.ZI_QB && !document.getElementById('zqb')) { var qs = document.createElement('script'); qs.id = 'zqb'; qs.src = '/assets/practice.js?v=' + (function () { try { var s = document.querySelector('script[src*="/assets/fun.js"]'); return (s && s.src.split('?v=')[1]) || '1'; } catch (e) { return '1'; } })(); document.head.appendChild(qs); }
    if (page === 'home' && !window.ZI_WOTD && !document.getElementById('zwotd')) { var ws = document.createElement('script'); ws.id = 'zwotd'; ws.src = '/assets/wotd.js?v=' + (function () { try { var s = document.querySelector('script[src*="/assets/fun.js"]'); return (s && s.src.split('?v=')[1]) || '1'; } catch (e) { return '1'; } })(); document.head.appendChild(ws); }
    var main = (window.ZI && ZI.main) || $('main');
    if (main) mo.observe(main, { childList: true, subtree: true });
    inject(); applyPick();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.ZI_GAME = openGame;
})();

;(function () { /* stay in full screen when moving between sections */
  if (window.top !== window || window.ZI_FSNAV) return; window.ZI_FSNAV = 1;
  function isFs() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function hook(fr) {
    try {
      var d = fr.contentDocument; if (!d || d.__zfs) return; d.__zfs = 1;
      d.addEventListener('click', function (e) {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
        if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
        var u; try { u = new URL(a.getAttribute('href'), fr.contentWindow.location.href); } catch (x) { return; }
        if (u.origin !== location.origin || /^\/(files|api)\//.test(u.pathname)) return;
        if (u.pathname === fr.contentWindow.location.pathname && u.search === fr.contentWindow.location.search) return;
        e.preventDefault(); openFrame(u.href);
      }, true);
    } catch (x) {}
  }
  function openFrame(href) {
    /* load the next page in a hidden frame and only swap when it is ready, so no blank page is ever shown */
    var old = document.querySelectorAll('iframe.zfsfr');
    var fr = document.createElement('iframe'); fr.className = 'zfsfr'; fr.title = 'Zubayr IELTS';
    fr.allow = 'fullscreen; autoplay; clipboard-write; microphone';
    fr.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483000;background:transparent;opacity:0;pointer-events:none;color-scheme:' + (document.documentElement.classList.contains('zi-dk') ? 'dark' : 'light');
    fr.addEventListener('load', function () {
      var t = 0, show = function () {
        var ok = false; try { var dd = fr.contentDocument; ok = dd && dd.readyState !== 'loading' && dd.querySelector('main') && (!dd.documentElement.classList.contains('zi-dk') || dd.documentElement.classList.contains('zi-dk-ok')); } catch (x) { ok = true; }
        if (!ok && t++ < 40) return setTimeout(show, 25);
        fr.style.opacity = '1'; fr.style.pointerEvents = 'auto'; fr.id = 'zfsfr';
        Array.prototype.forEach.call(old, function (o) { o.removeAttribute('id'); o.remove(); });
        try { var w = fr.contentWindow; history.replaceState(null, '', w.location.href); document.title = w.document.title; } catch (x) {}
        hook(fr);
      };
      show();
    });
    fr.src = href; document.body.appendChild(fr);
  }
  document.addEventListener('click', function (e) {
    if (!isFs() || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    var u; try { u = new URL(a.getAttribute('href'), location.href); } catch (x) { return; }
    if (u.origin !== location.origin || /^\/(files|api)\//.test(u.pathname)) return;
    if (u.pathname === location.pathname && u.search === location.search) return;
    e.preventDefault(); openFrame(u.href);
  }, true);
  function onExit() { if (isFs()) return; var fr = document.getElementById('zfsfr') || document.querySelector('iframe.zfsfr'); if (!fr) return; var u = null; try { u = fr.contentWindow.location.href; } catch (x) {} if (u && u.indexOf(location.origin) === 0) location.replace(u); else fr.remove(); }
  document.addEventListener('fullscreenchange', onExit); document.addEventListener('webkitfullscreenchange', onExit);
})();
