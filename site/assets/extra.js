;(function(){/* batch page-change watchers to once per frame (smoother) */if(window.ZI_MOW||!window.MutationObserver||!window.requestAnimationFrame)return;window.ZI_MOW=1;var N=window.MutationObserver;function M(cb){var s=this,q=[],sch=false;s._d=false;s._o=new N(function(r){for(var i=0;i<r.length;i++)q.push(r[i]);if(sch)return;sch=true;requestAnimationFrame(function(){sch=false;var b=q;q=[];if(b.length&&!s._d)cb.call(s,b,s);});});}M.prototype.observe=function(t,o){this._d=false;this._o.observe(t,o);};M.prototype.disconnect=function(){this._d=true;this._o.disconnect();};M.prototype.takeRecords=function(){return this._o.takeRecords();};window.MutationObserver=M;})();
/* remember the last site page so the test page's back arrow returns there */
(function () { try { if (!/^\/(tests|login|signup|welcome)\//.test(location.pathname + '/')) sessionStorage.setItem('zi-last', location.pathname + location.search + location.hash); } catch (x) {} })();
/* ZI_HLC + ZI_WXPLUS: highlighter colours (tests sidebar) and writing focus mode, sidebar and highlighter (Nov 2026) */
(function () {
  if (window.ZI_HLC) return; window.ZI_HLC = 1;
  var COLS = [['y', 'Yellow', ''], ['g', 'Green', 'rgba(110,205,120,.45)'], ['b', 'Blue', 'rgba(100,165,255,.42)'], ['p', 'Pink', 'rgba(255,110,165,.38)'], ['o', 'Orange', 'rgba(255,165,60,.45)']];
  var YEL = 'rgba(255,214,0,.45)';
  function col(k, def) { for (var i = 0; i < COLS.length; i++) if (COLS[i][0] === k) return COLS[i][2] || def; return def; }
  function lsg(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function lss(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var cur = lsg('zi-hlc-cur', 'y');
  var setters = [];
  function setCur(k) { cur = k; lss('zi-hlc-cur', k); setters.forEach(function (f) { f(); }); }
  function swatches(onPick) {
    var w = document.createElement('div'); w.className = 'zhlc-sw';
    COLS.forEach(function (c) {
      var b = document.createElement('button'); b.type = 'button'; b.dataset.c = c[0]; b.title = c[1]; b.setAttribute('aria-label', c[1] + ' highlighter');
      b.style.background = c[2] || YEL;
      b.addEventListener('click', function (e) { e.preventDefault(); setCur(c[0]); if (onPick) onPick(c[0]); });
      w.appendChild(b);
    });
    function paint() { Array.prototype.forEach.call(w.children, function (b) { b.classList.toggle('on', b.dataset.c === cur); }); }
    setters.push(paint); paint();
    return w;
  }
  var css = '.zhlc{padding:12px 16px;border-bottom:1px solid #eceef1;display:flex;align-items:center;gap:10px;flex-wrap:wrap}.zhlc>b{font:600 13px Inter,system-ui,sans-serif;margin-right:auto;color:inherit}' +
    '.zhlc-sw{display:flex;gap:8px}.zhlc-sw button{width:28px;height:28px;border-radius:50%;border:0;cursor:pointer;box-shadow:inset 0 0 0 1px rgba(0,0,0,.14);padding:0;outline-offset:2px}.zhlc-sw button.on{box-shadow:inset 0 0 0 1px rgba(0,0,0,.14),0 0 0 2px #fff,0 0 0 4px #14171c}' +
    'html.zi-dk .zhlc{border-color:#2a2f37}html.zi-dk .zhlc-sw button.on{box-shadow:inset 0 0 0 1px rgba(0,0,0,.14),0 0 0 2px #14171c,0 0 0 4px #fff}' +
    '.zhlc-dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-left:6px;box-shadow:0 0 0 1.5px rgba(255,255,255,.7);vertical-align:middle}';
  function addCss(id, t) { if (document.getElementById(id)) return; var s = document.createElement('style'); s.id = id; s.textContent = t; (document.head || document.documentElement).appendChild(s); }
  addCss('zhlc-css', css);

  /* ---------- Listening & Reading tests: colour per highlight, picked in the Notes sidebar ---------- */
  if (/^\/tests\//.test(location.pathname)) {
    var K = 'zi-hlc:' + location.pathname, map = {}; try { map = JSON.parse(lsg(K, '{}')) || {}; } catch (e) { map = {}; }
    var armed = 0, pend = 0;
    function paintMarks() {
      pend = 0; var ms = document.querySelectorAll('mark.hl[data-h]'), ch = 0, fresh = armed && Date.now() - armed < 2000;
      for (var i = 0; i < ms.length; i++) {
        var id = ms[i].dataset.h;
        if (!(id in map)) { map[id] = fresh ? cur : 'y'; ch = 1; }
        var c = col(map[id], ''); if (ms[i].style.background !== c) ms[i].style.background = c;
      }
      if (ch) lss(K, JSON.stringify(map));
    }
    function soon() { if (!pend) { pend = 1; requestAnimationFrame(paintMarks); } }
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#sbHl')) armed = Date.now(); }, true);
    document.addEventListener('pointerdown', function (e) { if (e.target.closest && e.target.closest('#sbHl')) armed = Date.now(); }, true);
    function mount(last) {
      var zr = document.querySelector('.zr-dr .zr-bd'), box;
      if (zr) {
        if (!zr.querySelector('.zhlc-k')) {
          var ks = zr.querySelectorAll('.zr-k'), tk = null; for (var i = 0; i < ks.length; i++) if (/tools/i.test(ks[i].textContent)) tk = ks[i];
          var k = document.createElement('div'); k.className = 'zr-k zhlc-k'; k.textContent = 'Highlighter colour';
          box = document.createElement('div'); box.className = 'zhlc-zr'; box.appendChild(swatches());
          zr.insertBefore(k, tk); zr.insertBefore(box, tk);
        }
        return true;
      }
      if (!last) return false;
      var dr = document.getElementById('drawer'); if (!dr || dr.querySelector('.zhlc')) return true;
      box = document.createElement('div'); box.className = 'zhlc'; box.innerHTML = '<b>Highlighter colour</b>'; box.appendChild(swatches());
      var dh = dr.querySelector('.dh'); if (dh && dh.nextSibling) dr.insertBefore(box, dh.nextSibling); else dr.insertBefore(box, dr.firstChild);
      return true;
    }
    function boot() {
      var n = 0; (function w() { if (!mount(n >= 40) && n++ < 40) setTimeout(w, 250); })(); new MutationObserver(function () { if (document.querySelector('.zr-dr .zr-bd') && !document.querySelector('.zhlc-k')) mount(); }).observe(document.body, { childList: true });
      new MutationObserver(soon).observe(document.body, { childList: true, subtree: true });
      soon();
    }
    if (document.body) boot(); else document.addEventListener('DOMContentLoaded', boot);
    return;
  }

  /* ---------- Writing: focus mode, sidebar (notes + highlighter colour) and highlighting the question ---------- */
  var IC = {
    focus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };
  addCss('zwx-css',
    '.wx-fig img{width:100%!important}' +
    '.wx-split{width:14px}.wx-split::after{height:64px!important;margin-top:-32px!important;width:6px!important;left:4px!important;border-radius:6px!important}.wx-split::before{content:"";position:absolute;inset:0 -6px}' +
    '.zwx-b{width:38px;height:36px;border-radius:10px;border:1px solid #e3e6ea;background:#fff;color:#14171c;display:grid;place-items:center;cursor:pointer;flex:none;padding:0}.zwx-b:hover{background:#f4f5f7}.zwx-b svg{width:19px;height:19px}.zwx-b.on{background:#14171c;color:#fff;border-color:#14171c}' +
    'html.zwfocus #wx .wx-top,html.zwfocus #wx .wx-part,html.zwfocus #wx .wx-nav{display:none!important}html.zwfocus #wx .wx-stage{margin-top:0!important;border-top:0!important}html.zwfocus #wx .wx-q,html.zwfocus #wx .wx-a{padding-top:58px!important}' +
    '.zwf-pill{position:fixed;z-index:130;top:10px;left:50%;transform:translateX(-50%);display:none;align-items:center;gap:6px;background:#14171c;color:#fff;border-radius:999px;padding:5px 5px 5px 14px;box-shadow:0 8px 24px -10px rgba(0,0,0,.5);font:600 14px Inter,system-ui,sans-serif}' +
    'html.zwfocus.zwx-on .zwf-pill{display:flex}.zwf-pill .t{font-variant-numeric:tabular-nums;min-width:48px}.zwf-pill .t small{display:none}.zwf-pill button{border:0;border-radius:999px;background:rgba(255,255,255,.14);color:#fff;font:600 13px Inter,system-ui,sans-serif;height:30px;padding:0 12px;cursor:pointer;display:flex;align-items:center;gap:6px}.zwf-pill button:hover{background:rgba(255,255,255,.24)}.zwf-pill button svg{width:15px;height:15px}' +
    '.zwdr{position:fixed;z-index:140;top:0;right:0;bottom:0;width:min(360px,100vw);background:#fff;color:#14171c;border-left:1px solid #eceef1;box-shadow:-12px 0 32px rgba(20,23,28,.14);display:flex;flex-direction:column;transform:translateX(102%);visibility:hidden;transition:transform .2s,visibility 0s .2s;font-family:Inter,system-ui,sans-serif}' +
    '.zwdr.open{transform:none;visibility:visible;transition:transform .2s}.zwdr-h{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #eceef1}.zwdr-h b{font-size:16px}.zwdr-h button{width:34px;height:34px;border:0;border-radius:9px;background:#f3f4f6;color:#14171c;display:grid;place-items:center;cursor:pointer}.zwdr-h svg{width:16px;height:16px}' +
    '.zwdr-p{padding:4px 16px 12px;font-size:13px;color:#6b7280;border-bottom:1px solid #eceef1;display:flex;align-items:center;justify-content:space-between;gap:10px}.zwdr-p button{border:1px solid #e3e6ea;background:#fff;color:#14171c;border-radius:9px;height:32px;padding:0 10px;font:600 12.5px Inter,system-ui,sans-serif;cursor:pointer;flex:none}' +
    '.zwdr-n{flex:1;display:flex;flex-direction:column;padding:14px 16px;gap:8px;min-height:0}.zwdr-n b{font-size:13px}.zwdr-n textarea{flex:1;min-height:160px;resize:none;border:1.5px solid #dcdad3;border-radius:12px;padding:10px 12px;font:15px/1.5 Inter,system-ui,sans-serif;outline:none;background:#fff;color:#14171c}.zwdr-n textarea:focus{border-color:#14171c}.zwdr-n small{color:#8a9099}' +
    'html.zi-dk .zwdr{background:#14171c;color:#e6e8eb;border-color:#2a2f37}html.zi-dk .zwdr-h,html.zi-dk .zwdr-p{border-color:#2a2f37}html.zi-dk .zwdr-h button,html.zi-dk .zwdr-p button{background:#262b33;color:#e6e8eb;border-color:#3a404a}html.zi-dk .zwdr-n textarea{background:#1b1f25;color:#e6e8eb;border-color:#3a404a}html.zi-dk .zwx-b{background:#1b1f25;color:#e6e8eb;border-color:#3a404a}' +
    'mark.zwhl{color:inherit;border-radius:2px;padding:1px 0;-webkit-box-decoration-break:clone;box-decoration-break:clone;cursor:pointer}' +
    '.zwsb{position:fixed;z-index:150;display:flex;gap:2px;background:#14171c;border-radius:10px;padding:4px;box-shadow:0 8px 24px rgba(0,0,0,.28)}.zwsb[hidden]{display:none}.zwsb button{border:0;background:none;color:#fff;font:600 13px Inter,system-ui,sans-serif;height:34px;padding:0 12px;border-radius:7px;cursor:pointer;display:flex;align-items:center}.zwsb button:hover{background:rgba(255,255,255,.12)}' +
    '@media (max-width:900px){.zwx-b{width:34px;height:34px}html.zwfocus #wx .wx-tabs{margin-top:54px}html.zwfocus #wx .wx-q,html.zwfocus #wx .wx-a{padding-top:14px!important}}');

  var W = null, drawer = null, pill = null, sbar = null;
  function tkey() { var t = W && W.querySelector('.wx-ti span'); return location.pathname + '|' + (t ? t.textContent : ''); }
  function part() { var p = W && W.querySelector('.wx-part b'); return p ? p.textContent.replace(/\D/g, '') || '1' : '1'; }
  function hkey() { return 'zi-wxhl:' + tkey() + '|' + part(); }
  function getH() { try { return JSON.parse(lsg(hkey(), '[]')) || []; } catch (e) { return []; } }
  function setH(a) { lss(hkey(), JSON.stringify(a)); }
  function qEl() { return W && W.querySelector('.wx-q'); }
  function texts(root) { var out = [], tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n; while ((n = tw.nextNode())) out.push(n); return out; }
  function offOf(root, node, off) { var r = document.createRange(); r.setStart(root, 0); r.setEnd(node, off); return r.toString().length; }
  function unwrap(root) { var ms = root.querySelectorAll('mark.zwhl'); for (var i = 0; i < ms.length; i++) { var m = ms[i], p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize(); } }
  function applyH() {
    var q = qEl(); if (!q) return; unwrap(q);
    getH().forEach(function (h, idx) {
      var pos = 0, segs = [];
      texts(q).forEach(function (t) { var L = t.data.length, a = Math.max(h.s, pos), b = Math.min(h.e, pos + L); if (b > a) segs.push([t, a - pos, b - pos]); pos += L; });
      segs.forEach(function (sg) { try { var r = document.createRange(); r.setStart(sg[0], sg[1]); r.setEnd(sg[0], sg[2]); var m = document.createElement('mark'); m.className = 'zwhl'; m.dataset.i = idx; m.style.background = col(h.c, YEL); r.surroundContents(m); } catch (e) {} });
    });
  }
  function selIn() {
    var q = qEl(), s = getSelection(); if (!q || !s || !s.rangeCount || s.isCollapsed) return null;
    var r = s.getRangeAt(0); if (!q.contains(r.startContainer) || !q.contains(r.endContainer)) return null;
    var a = offOf(q, r.startContainer, r.startOffset), b = offOf(q, r.endContainer, r.endOffset);
    if (b - a < 1 || !r.toString().trim()) return null; return { s: a, e: b, r: r };
  }
  function bar() {
    if (sbar) return sbar;
    sbar = document.createElement('div'); sbar.className = 'zwsb'; sbar.hidden = true;
    sbar.innerHTML = '<button type="button" data-a="hl">Highlight<i class="zhlc-dot"></i></button><button type="button" data-a="rm">Remove</button>';
    var dot = sbar.querySelector('.zhlc-dot'), pd = function () { dot.style.background = col(cur, YEL); }; setters.push(pd); pd();
    sbar.addEventListener('mousedown', function (e) { e.preventDefault(); });
    sbar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var a = getH();
      if (sbar.__mark != null) { a.splice(+sbar.__mark, 1); }
      else { var x = selIn(); if (!x) { sbar.hidden = true; return; }
        a = a.filter(function (h) { return h.e <= x.s || h.s >= x.e; });
        if (b.dataset.a === 'hl') a.push({ s: x.s, e: x.e, c: cur }); }
      setH(a); applyH(); try { getSelection().removeAllRanges(); } catch (er) {} sbar.hidden = true;
    });
    document.body.appendChild(sbar); return sbar;
  }
  function place(rect, onlyRm) {
    var b = bar(); b.__mark = null; b.querySelector('[data-a="hl"]').style.display = onlyRm ? 'none' : ''; b.hidden = false;
    var w = b.offsetWidth, h = b.offsetHeight, x = rect.left + rect.width / 2 - w / 2; x = Math.max(8, Math.min(innerWidth - w - 8, x));
    var y = rect.top - h - 10; if (y < 60) y = rect.bottom + 12; y = Math.min(innerHeight - h - 8, y);
    b.style.left = x + 'px'; b.style.top = y + 'px';
  }
  var selT = 0;
  document.addEventListener('selectionchange', function () {
    if (!W || !document.body.contains(W)) return; clearTimeout(selT);
    selT = setTimeout(function () { var x = selIn(); if (x) place(x.r.getBoundingClientRect()); else if (sbar && sbar.__mark == null && !sbar.matches(':hover')) sbar.hidden = true; }, 220);
  });
  document.addEventListener('click', function (e) {
    var m = e.target.closest && e.target.closest('mark.zwhl');
    if (m && W && W.contains(m)) { var s = getSelection(); if (s && !s.isCollapsed) return; place(m.getBoundingClientRect(), true); sbar.__mark = m.dataset.i; return; }
    if (sbar && !sbar.hidden && !sbar.contains(e.target) && !(getSelection() && !getSelection().isCollapsed)) sbar.hidden = true;
  });

  function focusOn() { return document.documentElement.classList.contains('zwfocus'); }
  function setFocus(v) { try { var de = document.documentElement, fs = document.fullscreenElement || document.webkitFullscreenElement; if (v && !fs) { var rq = de.requestFullscreen || de.webkitRequestFullscreen; if (rq) { window.__zwfFs = true; var pr = rq.call(de); if (pr && pr.catch) pr.catch(function () { window.__zwfFs = false; }); } } else if (!v && fs && window.__zwfFs) { window.__zwfFs = false; var ex = document.exitFullscreen || document.webkitExitFullscreen; if (ex) { var pe = ex.call(document); if (pe && pe.catch) pe.catch(function () {}); } } } catch (er) {} document.documentElement.classList.toggle('zwfocus', v); lss('zi-wx-focus', v ? '1' : '0'); var b = W && W.querySelector('.zwx-f'); if (b) { b.classList.toggle('on', v); b.title = v ? 'Leave focus mode' : 'Focus mode: hide the bars'; } if (sbar) sbar.hidden = true; }
  function mkPill() {
    if (pill) return; pill = document.createElement('div'); pill.className = 'zwf-pill';
    pill.innerHTML = '<span class="t"></span><button type="button" data-a="m" aria-label="Notes and highlighter">' + IC.menu + '</button><button type="button" data-a="x">' + IC.x + 'Exit focus</button>';
    pill.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.a === 'x') setFocus(false); else openD(); });
    document.body.appendChild(pill);
    setInterval(function () { if (!focusOn() || !W) return; var t = W.querySelector('#wxTime'); var s = pill.querySelector('.t'); if (t && s && s.innerHTML !== t.innerHTML) s.innerHTML = t.innerHTML; }, 500);
  }
  function mkDrawer() {
    if (drawer) return; drawer = document.createElement('aside'); drawer.className = 'zwdr'; drawer.setAttribute('aria-label', 'Notes');
    drawer.innerHTML = '<div class="zwdr-h"><b>Notes</b><button type="button" aria-label="Close">' + IC.x + '</button></div><div class="zhlc"><b>Highlighter colour</b></div>' +
      '<div class="zwdr-p"><span>Select words in the question to highlight them.</span><button type="button" data-a="clr">Clear highlights</button></div>' +
      '<div class="zwdr-n"><b>Your notes</b><textarea placeholder="Plan your answer here: ideas, examples, key numbers…"></textarea><small>Saved in this browser. Notes are not counted or checked.</small></div>';
    drawer.querySelector('.zhlc').appendChild(swatches());
    drawer.querySelector('.zwdr-h button').addEventListener('click', closeD);
    drawer.querySelector('[data-a="clr"]').addEventListener('click', function () { setH([]); applyH(); });
    var ta = drawer.querySelector('textarea'); ta.addEventListener('input', function () { lss('zi-wxnote:' + tkey(), ta.value); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('open')) closeD(); });
    document.body.appendChild(drawer);
  }
  function openD() { mkDrawer(); drawer.querySelector('textarea').value = lsg('zi-wxnote:' + tkey(), ''); drawer.classList.add('open'); var b = W && W.querySelector('.zwx-m'); if (b) b.classList.add('on'); }
  function closeD() { if (!drawer) return; drawer.classList.remove('open'); var b = W && W.querySelector('.zwx-m'); if (b) b.classList.remove('on'); }

  function decorate() {
    if (!W) return;
    var tools = W.querySelector('.wx-tools');
    if (tools && !tools.querySelector('.zwx-f')) {
      var f = document.createElement('button'); f.type = 'button'; f.className = 'zwx-b zwx-f'; f.innerHTML = IC.focus; f.setAttribute('aria-label', 'Focus mode');
      f.addEventListener('click', function () { setFocus(!focusOn()); });
      var m = document.createElement('button'); m.type = 'button'; m.className = 'zwx-b zwx-m'; m.innerHTML = IC.menu; m.setAttribute('aria-label', 'Notes and highlighter'); m.title = 'Notes and highlighter';
      m.addEventListener('click', function () { if (drawer && drawer.classList.contains('open')) closeD(); else openD(); });
      tools.insertBefore(m, tools.firstChild); tools.insertBefore(f, tools.firstChild);
      setFocus(focusOn());
    }
    var sp = W.querySelector('#wxSplit');
    if (sp && !sp.__z) { sp.__z = 1; sp.title = 'Drag to resize (double-click to reset)'; sp.addEventListener('dblclick', function () { var st = W.querySelector('#wxStage'); if (st) st.style.setProperty('--split', '50%'); lss('zi-wx-split', '50%'); }); }
    var q = qEl(); if (q && !q.querySelector('mark.zwhl') && getH().length) applyH();
    if (drawer && drawer.classList.contains('open')) drawer.querySelector('textarea').value = lsg('zi-wxnote:' + tkey(), '');
  }
  function watch() {
    var cur2 = document.getElementById('wx');
    if (cur2 !== W) {
      W = cur2;
      document.documentElement.classList.toggle('zwx-on', !!W);
      if (W) { mkPill(); if (lsg('zi-wx-focus', '0') === '1') document.documentElement.classList.add('zwfocus'); new MutationObserver(function () { decorate(); }).observe(W, { childList: true }); decorate(); }
      else { closeD(); if (sbar) sbar.hidden = true; }
    }
  }
  function boot2() { watch(); new MutationObserver(watch).observe(document.body, { childList: true }); }
  if (document.body) boot2(); else document.addEventListener('DOMContentLoaded', boot2);
})();
;/* one shared sound engine for the whole site, woken on the first tap so sounds play on time */
(function () {
  if (window.ZI_AC) return;
  var C = window.AudioContext || window.webkitAudioContext, a = null, warmed = false;
  window.ZI_AC = function () {
    if (!a && C) { try { a = new C({ latencyHint: 'interactive' }); } catch (e) { try { a = new C(); } catch (e2) { return null; } } }
    if (a && a.state !== 'running') { try { a.resume(); } catch (e) {} }
    return a;
  };
  function warm() {
    var c = window.ZI_AC(); if (!c || warmed) return; warmed = true;
    try { var b = c.createBuffer(1, 1, 22050), s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(0); } catch (e) {}
  }
  ['pointerdown', 'touchstart', 'keydown'].forEach(function (ev) { addEventListener(ev, function () { if (!warmed || (a && a.state !== 'running')) warm(), window.ZI_AC(); }, { capture: true, passive: true }); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && a && a.state !== 'running') { try { a.resume(); } catch (e) {} } });
})();

/* ZI_CHIME: a soft two-note sound when the AI mentor finishes an answer */
window.ZI_CHIME = function () {
  try {
    if (document.hidden) return;
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    var c = window.__ziAC || (window.__ziAC = new AC()); if (c.state === 'suspended') c.resume();
    var t = c.currentTime + 0.02;
    [[784, 0], [1175, 0.11]].forEach(function (n) {
      var o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.value = n[0];
      g.gain.setValueAtTime(0.0001, t + n[1]); g.gain.exponentialRampToValueAtTime(0.05, t + n[1] + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + 0.32);
      o.connect(g); g.connect(c.destination); o.start(t + n[1]); o.stop(t + n[1] + 0.35);
    });
  } catch (e) {}
};

/* ZI_TYPE: reveal an AI answer as if it is being typed */
window.ZI_TYPE = function (el, onTick) {
  if (!el) return;
  var nodes = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n;
  while ((n = w.nextNode())) { if (n.nodeValue) nodes.push({ n: n, t: n.nodeValue }); }
  var total = nodes.reduce(function (a, x) { return a + x.t.length; }, 0); if (!total) return;
  var blocks = el.querySelectorAll('p,li,h4,ul,ol,div,b,code');
  blocks.forEach(function (b) { b.style.display = 'none'; b.setAttribute('data-zt', '1'); });
  nodes.forEach(function (x) { x.n.nodeValue = ''; });
  var per = Math.max(2, Math.ceil(total / 260)), i = 0, k = 0;
  function show(node) { var p = node.parentNode; while (p && p !== el) { if (p.getAttribute && p.getAttribute('data-zt')) { p.style.display = ''; p.removeAttribute('data-zt'); } p = p.parentNode; } }
  (function step() {
    var left = per;
    while (left > 0 && i < nodes.length) {
      var x = nodes[i]; if (k === 0) show(x.n);
      var take = Math.min(left, x.t.length - k); k += take; left -= take; x.n.nodeValue = x.t.slice(0, k);
      if (k >= x.t.length) { i++; k = 0; }
    }
    if (onTick) onTick();
    if (i < nodes.length) setTimeout(step, 22); else { el.querySelectorAll('[data-zt]').forEach(function (b) { b.style.display = ''; b.removeAttribute('data-zt'); }); if (window.ZI_CHIME) ZI_CHIME(); }
  })();
};
/* Load fun.js (motion + randomizers) on the site pages. */
(function () { var f = /^\/tests\//.test(location.pathname) ? 'wordpick' : 'fun'; if (f === 'fun' && window.ZI_FUN) return; var s = document.currentScript, v = (s && s.src.split('?v=')[1]) || ''; var e = document.createElement('script'); e.src = '/assets/' + f + '.js?v=' + v; document.head.appendChild(e); if (/^\/tests\//.test(location.pathname) && !window.ZI_EXPLAIN) { var x2 = document.createElement('script'); x2.src = '/assets/explain.js?v=' + v; document.head.appendChild(x2); } if (/^\/tests\/listening-/.test(location.pathname) && !window.ZI_DDQ) { var d2 = document.createElement('script'); d2.src = '/assets/ddq.js?v=' + v; document.head.appendChild(d2); } })();
/* Extra behaviour for the online tests: wider Listening speed range and single-part practice (?part=N). */
(function () {
  'use strict';
  var m = location.pathname.match(/\/tests\/(listening|reading)-(\d+)\/test-(\d+)/);
  if (!m || typeof PARTS === 'undefined') return;
  var skill = m[1], vol = m[2], num = m[3];
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* ---- Listening speed: 0.2× to 2.5× ---- */
  var rate = $('#pRate');
  if (rate) {
    var cur = rate.value, html = '';
    for (var r = 2; r <= 25; r++) { var v = String(r / 10); html += '<option value="' + v + '">' + v + '×</option>'; }
    rate.innerHTML = html; rate.value = cur || '1';
  }

  /* ---- Single part ---- */
  if (typeof ZI_PART === 'undefined' || ZI_PART === null || !PARTS[ZI_PART]) return;
  var PI = ZI_PART, pn = PI + 1, P = PARTS[PI], label = skill === 'listening' ? 'Part' : 'Passage';
  var total = P.range[1] - P.range[0] + 1;
  var inRange = function (n) { return n >= P.range[0] && n <= P.range[1]; };
  /* one question type only (?q=14-18,22-26&t=Matching headings) */
  var QP = new URLSearchParams(location.search), QS = (QP.get('q') || '').split(',').map(function (r) { var a = r.split('-'); return [parseInt(a[0], 10), parseInt(a[1] || a[0], 10)]; }).filter(function (r) { return r[0] >= P.range[0] && r[1] <= P.range[1] && r[0] <= r[1]; });
  var QT = (QP.get('t') || '').slice(0, 60);
  if (QS.length) {
    inRange = function (n) { return QS.some(function (r) { return n >= r[0] && n <= r[1]; }); };
    total = 0; for (var qn = P.range[0]; qn <= P.range[1]; qn++) if (inRange(qn)) total++;
  }
  window.ZI_IN = inRange;
  document.body.classList.add('zi-part');

  var res = $('#resume'); if (res) res.hidden = true;
  var form = $('#startForm'); if (form) form.hidden = false;
  var sub = $('.card .sub'); if (sub) sub.textContent = 'Volume ' + vol + ' · Test ' + num + ' · ' + label + ' ' + pn + (QS.length ? ' · ' + (QT || 'selected questions') + ' only' : ' only');
  var meta = $('.card .meta');
  var EXM = skill === 'reading' && !QS.length ? ({ 0: 15, 1: 20, 2: 25 })[PI] || 20 : 0;
  function paintMeta() { if (!meta) return; var ex = EXM && $('#modeExam') && $('#modeExam').checked; meta.innerHTML = '<div><b>' + total + '</b><span>Questions</span></div><div><b>' + label + ' ' + pn + '</b><span>of ' + PARTS.length + '</span></div><div><b>' + (ex ? EXM + ' min' : 'No limit') + '</b><span>' + (ex ? 'Exam mode' : 'Practice mode') + '</span></div>'; }
  if (EXM) {
    var me = $('#modeExam'), mp2 = $('#modePrac');
    if (me && me.parentNode) { var sp1 = me.parentNode.querySelector('span'); if (sp1) sp1.textContent = EXM + ' minutes for this passage. It submits itself when time runs out.'; }
    if (mp2 && mp2.parentNode) { var sp2 = mp2.parentNode.querySelector('span'); if (sp2) sp2.textContent = 'No time limit. Take as long as you need and submit when ready.'; }
    var fine = $('#startForm .fine'); if (fine) fine.textContent = 'In Exam mode, the ' + EXM + ' minutes begin when you press Start.';
    if (mp2) mp2.checked = true;
    [me, mp2].forEach(function (r) { if (r) r.addEventListener('change', paintMeta); });
    window.ZI_PART_MIN = EXM;
    var sb = $('#startBtn');
    if (sb) sb.addEventListener('click', function () {
      if (!(me && me.checked)) return;
      var tries = 0, h = setInterval(function () {
        var S = window.ZI_CTX && window.ZI_CTX.S; tries++;
        if (S && S.startedAt && S.mode === 'exam') { var want = S.startedAt + EXM * 60000; if (!S.endsAt || S.endsAt > want) S.endsAt = want; clearInterval(h); try { document.dispatchEvent(new Event('visibilitychange')); } catch (e) {} }
        if (tries > 60) clearInterval(h);
      }, 100);
    });
    document.body.classList.add('zi-part-exam');
    var cs = document.createElement('style'); cs.textContent = 'body.zi-part-exam #paceChip{display:none!important}'; document.head.appendChild(cs);
    new MutationObserver(function () { var mb = document.getElementById('mBody'); if (mb && /60 minutes/.test(mb.textContent)) mb.innerHTML = mb.innerHTML.replace(/Your 60 minutes have ended/g, 'Your ' + EXM + ' minutes have ended'); }).observe(document.body, { childList: true, subtree: true });
  } else if (skill === 'listening' && !QS.length && typeof BOUNDS !== 'undefined' && BOUNDS[PI] !== undefined) {
    var lme = $('#modeExam'), lmp = $('#modePrac');
    if (lme && lme.parentNode) { var ls1 = lme.parentNode.querySelector('span'); if (ls1) ls1.textContent = 'Part ' + pn + ' plays once and cannot be paused, like the real test. 2 minutes to check at the end.'; }
    if (lmp) lmp.checked = true;
    var lfine = $('#startForm .fine'); if (lfine) lfine.textContent = 'In Exam mode, Part ' + pn + ' starts playing when you press Start.';
    window.ZI_LEXAM = function () { return !!(lme && lme.checked); };
    var lsb = $('#startBtn');
    if (lsb) lsb.addEventListener('click', function () {
      if (!(lme && lme.checked)) return;
      var a0 = document.getElementById('aud'); if (!a0) return;
      var go = function () { try { if (a0.currentTime < BOUNDS[PI] - 1) a0.currentTime = BOUNDS[PI]; } catch (e) {} };
      a0.addEventListener('play', go); a0.addEventListener('loadedmetadata', go); setTimeout(go, 300); setTimeout(go, 1200);
    });
    var lms = function () { var m2 = $('.card .meta'); if (!m2) return; var ex = lme && lme.checked; var c = m2.children[2]; if (c) c.innerHTML = '<b>' + (ex ? 'Plays once' : 'No limit') + '</b><span>' + (ex ? 'Exam mode' : 'Practice mode') + '</span>'; };
    [lme, lmp].forEach(function (r) { if (r) r.addEventListener('change', lms); });
    setTimeout(lms, 0);
  } else {
    var prac = $('#modePrac'); if (prac) prac.checked = true;
    var modeBox = $('.mode'); if (modeBox) { modeBox.style.display = 'none'; var ml = $('#modeLbl'); if (ml) ml.style.display = 'none'; }
  }
  paintMeta();
  var nameIn = $('#nameIn'); if (nameIn && !nameIn.value) { nameIn.value = 'Student'; }

  function qgRange(sec) {
    var h = sec.querySelector('.qh'); if (!h) return null;
    var m = h.textContent.match(/(\d+)(?:\D+(\d+))?/); if (!m) return null;
    var a = +m[1], b = m[2] ? +m[2] : a; return [a, Math.max(a, b)];
  }
  function hideGroups() {
    if (!QS.length) return;
    $$('#questions .qg, .qpane .qg, .qg').forEach(function (sec) {
      var r = qgRange(sec); if (!r) return;
      var any = false; for (var n = r[0]; n <= r[1]; n++) if (inRange(n)) { any = true; break; }
      sec.style.display = any ? '' : 'none';
    });
  }
  new MutationObserver(function () { clearTimeout(hideGroups.t); hideGroups.t = setTimeout(hideGroups, 30); }).observe(document.body, { childList: true, subtree: true });
  function hideOthers() {
    hideGroups();
    $$('.pj').forEach(function (b) { b.hidden = +b.getAttribute('data-pj') !== PI; });
    $$('button[data-n],a[data-n],button[data-q],button[data-goto]').forEach(function (b) {
      var n = +(b.getAttribute('data-goto') || b.getAttribute('data-q') || b.getAttribute('data-n'));
      if (n && !inRange(n) && !b.closest('#questions')) b.style.display = 'none';
    });
  }
  new MutationObserver(function () { if (document.body.dataset.screen === 'test') hideOthers(); }).observe(document.body, { attributes: true, attributeFilter: ['data-screen'] });
  if (document.body.dataset.screen === 'test') hideOthers();

  /* stop the recording at the end of this part */
  var aud = document.getElementById('aud');
  if (skill === 'listening' && aud && typeof BOUNDS !== 'undefined' && BOUNDS[PI + 1]) {
    var end = BOUNDS[PI + 1], warned = false;
    aud.addEventListener('timeupdate', function () {
      if (aud.currentTime >= end - 0.3 && !aud.paused && document.body.dataset.screen === 'test') {
        if (window.ZI_LEXAM && window.ZI_LEXAM()) { try { aud.currentTime = aud.duration; } catch (e) {} return; }
        aud.pause();
        if (!warned) { warned = true; alertBar(label + ' ' + pn + ' has finished. Check your answers, then press Submit.'); }
      }
    });
  }
  function alertBar(msg) {
    var d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:99;background:#14171c;color:#fff;font:600 14px Inter,system-ui,sans-serif;padding:12px 16px;border-radius:10px;box-shadow:3px 3px 0 #c8102e;max-width:90vw';
    d.textContent = msg; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 6000);
  }

  var ctx = null;
  var partScore = function () { if (!ctx) return 0; var s = 0; for (var n = P.range[0]; n <= P.range[1]; n++) if (ctx.checkQ(n)) s++; return s; };
  window.ZI_afterResults = function (c) {
    ctx = c;
    var s = partScore(), box = $('#rScoreBox');
    if (box) box.innerHTML = '<div class="score"><div class="big"><b>' + s + '</b><span>/ ' + total + '</span></div><div class="band"><small>' + label + ' ' + pn + '</small><b>' + Math.round(s / total * 100) + '%</b></div></div>';
    $$('#rTable tr').forEach(function (tr, i) {
      if (i === 0) return;
      if (tr.classList.contains('sep')) { tr.style.display = tr.textContent.indexOf('Part ' + pn + ' ') === 0 ? '' : 'none'; return; }
      var cl = tr.querySelector('.n'), n = cl ? +cl.textContent : 0;
      tr.style.display = inRange(n) ? '' : 'none';
    });
  };
  window.zReport = function (score, band, parts, mode, finished) {
    if (!finished || window.__ziSent === finished) return;
    window.__ziSent = finished;
    try { sessionStorage.removeItem('zi-me'); } catch (e) {}
    fetch('/api/results', {
      method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ test: skill + '-' + vol + '-' + num + '-p' + pn + (QS.length ? 't' : ''), title: label + ' ' + pn + (QS.length ? ' · ' + (QT || 'selected questions') : ''), score: partScore(), band: 0, parts: [partScore()], mode: 'practice', finished: finished })
    }).then(function (r) {
      var rs = document.getElementById('rSub');
      if (r.ok && rs && !document.getElementById('zSaved')) {
        var p = document.createElement('p'); p.id = 'zSaved';
        p.style.cssText = 'margin:8px 0 0;font:600 13.5px Inter,system-ui,sans-serif;color:#17784a';
        p.textContent = '✓ Saved to your profile'; rs.parentNode.insertBefore(p, rs.nextSibling);
      }
    }).catch(function () { window.__ziSent = 0; });
    /* keep the answers too, so this short test can be opened again from the profile */
    try {
      var S0 = ctx && ctx.S;
      if (S0 && !window.ZI_ATT) {
        var st = JSON.parse(JSON.stringify(S0)); st.submitted = true; st.finishedAt = finished;
        fetch('/api/attempt', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ test: skill + '-' + vol + '-' + num, finished: finished, state: JSON.stringify(st) }) }).catch(function () {});
      }
    } catch (e) {}
  };
})();

;(function () {
  if (!/^\/(account|profile)/.test(location.pathname)) return;
  var t = setInterval(function () {
    var d = document.getElementById('delForm'); if (!d) return; clearInterval(t);
    if (document.getElementById('ziLegal')) return;
    var g = d.closest('.grid') || d;
    g.insertAdjacentHTML('afterend', '<div class="card sec" id="ziLegal" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px"><div><h2 style="margin-bottom:4px">Policies</h2><p class="sub small" style="margin:0">How we handle your data and the rules for using the website.</p></div><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn sm" href="/privacy">Privacy Policy</a><a class="btn sm" href="/terms">Terms of Use</a></div></div>');
  }, 300);
  setTimeout(function () { clearInterval(t); }, 20000);
})();

;(function () {
  if (!/^\/(account|profile)/.test(location.pathname)) return;
  var t = setInterval(function () {
    var legal = document.getElementById('ziLegal'); if (!legal) return; clearInterval(t);
    if (document.getElementById('ziTheme')) return;
    var cur = document.documentElement.classList.contains('zi-dk') ? 'dark' : 'light';
    legal.insertAdjacentHTML('beforebegin', '<div class="card sec" id="ziTheme" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px"><div><h2 style="margin-bottom:4px">Appearance</h2><p class="sub small" style="margin:0">Choose how the website looks on this device.</p></div><div role="group" aria-label="Colour mode" style="display:flex;gap:4px;padding:3px;border:1.5px solid var(--line2,#14171c);border-radius:999px"><button type="button" data-th="light" style="border:0;border-radius:999px;padding:8px 18px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer">Light</button><button type="button" data-th="dark" style="border:0;border-radius:999px;padding:8px 18px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer">Dark</button></div></div>');
    var box = document.getElementById('ziTheme');
    function paint(v) { Array.prototype.forEach.call(box.querySelectorAll('[data-th]'), function (b) { var on = b.dataset.th === v; b.style.background = on ? (v === 'dark' ? '#e6e8eb' : '#14171c') : 'transparent'; b.style.color = on ? (v === 'dark' ? '#14171c' : '#fff') : 'inherit'; b.setAttribute('aria-pressed', String(on)); }); }
    paint(cur);
    box.addEventListener('click', function (e) { var b = e.target.closest('[data-th]'); if (!b) return; var v = b.dataset.th; document.documentElement.classList.toggle('zi-dk', v === 'dark'); try { localStorage.setItem('zi-theme', v); } catch (er) {} paint(v); });
  }, 300);
  setTimeout(function () { clearInterval(t); }, 20000);
})();

;(function () { /* zadm-early: show the Owner panel link at once for the owner, so the menu does not jump */
  if (/^\/tests\//.test(location.pathname)) return;
  var own = false; try { own = localStorage.getItem('zi-owner') === '1'; } catch (e) {} if (!own) return;
  var svg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>';
  function put() { var nav = document.querySelector('.rail .nav'); if (!nav) return false; if (!document.getElementById('zadm')) { var a = document.createElement('a'); a.id = 'zadm'; a.href = '/admin'; a.style.display = 'none'; a.setAttribute('aria-hidden', 'true'); a.tabIndex = -1; if (location.pathname === '/admin') a.setAttribute('aria-current', 'page'); a.innerHTML = svg + 'Owner panel'; nav.appendChild(a); } return true; }
  if (!put()) { var mo = new MutationObserver(function () { if (put()) mo.disconnect(); }); mo.observe(document.documentElement, { childList: true, subtree: true }); setTimeout(function () { mo.disconnect(); }, 10000); }
})();

;(function () { /* site dark sweep: in Dark mode, any light box becomes dark and any dark text becomes light */
  if (/^\/tests\//.test(location.pathname) || window.ZI_DKS) return; window.ZI_DKS = 1;
  var D = document.documentElement, busy = false, T = null;
  var st = document.createElement('style'); st.textContent = 'html.zi-dk,html.zi-dk body{background:#0f1115!important;color:#e6e8eb;color-scheme:dark}html.zi-dk .rail{background:#0b0d10!important;color:#e6e8eb!important;border-color:#1f232b!important}html.zi-dk .rail a{color:#b9bec6!important}html.zi-dk .rail a[aria-current=page]{color:#fff!important}html.zi-dk ::placeholder{color:#6b7380!important}html.zi-dk input,html.zi-dk textarea,html.zi-dk select{caret-color:#e6e8eb}html.zi-dk ::-webkit-scrollbar{width:10px;height:10px}html.zi-dk ::-webkit-scrollbar-thumb{background:#2a2f38;border-radius:8px}html.zi-dk ::-webkit-scrollbar-track{background:transparent}html.zi-dk img{opacity:.94}';
  document.head.appendChild(st);
  function rgb(s) { var m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/.exec(s || ''); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : null; }
  function lum(c) { return (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255; }
  function skip(el) { return el.closest('svg,mark,.hl,.qft>i,.zs-dr,.zfs,#zfsfr,.zam-sw,#wxDone,.zad,.zpl-c,.zhlc,.zhl,mark,.zwdr-th') || /^(IMG|VIDEO|CANVAS|SVG|PATH|MARK|IFRAME)$/i.test(el.tagName); }
  function restore() { Array.prototype.forEach.call(document.querySelectorAll('[data-zd2]'), function (el) { el.style.backgroundColor = el.dataset.zb2 || ''; el.style.color = el.dataset.zc2 || ''; el.style.borderColor = el.dataset.zr2 || ''; el.style.removeProperty('background-image'); el.style.removeProperty('box-shadow'); ['zd2', 'zb2', 'zc2', 'zr2'].forEach(function (k) { delete el.dataset[k]; }); }); }
  function sweep() {
    if (busy) return; busy = true;
    try {
      if (!D.classList.contains('zi-dk')) { restore(); return; }
      var all = document.body.getElementsByTagName('*');
      for (var i = 0; i < all.length; i++) one(all[i]);
    } finally { busy = false; }
  }
  function one(el) {
        if (!el.dataset || el.dataset.zd2 || skip(el)) return;
        var cs = getComputedStyle(el), bg = rgb(cs.backgroundColor), fg = rgb(cs.color), hit = false;
        var keep = function () { if (!hit) { hit = true; el.dataset.zd2 = '1'; el.dataset.zb2 = el.style.backgroundColor; el.dataset.zc2 = el.style.color; el.dataset.zr2 = el.style.borderColor; } };
        if (cs.backgroundImage && cs.backgroundImage !== 'none' && /gradient/.test(cs.backgroundImage)) { var gl = (cs.backgroundImage.match(/rgba?\([^)]*\)/g) || []).map(rgb).filter(Boolean); if (gl.length && gl.every(function (c) { return lum(c) > 0.72 || c[3] < 0.2; })) { keep(); el.style.setProperty('background-image', 'none', 'important'); el.style.setProperty('background-color', '#1b1f25', 'important'); } } if (bg && bg[3] > 0.35 && lum(bg) > 0.7 && !(bg[0] > 230 && bg[1] > 200 && bg[2] < 140)) { keep(); el.style.setProperty('background-color', el === document.body || el.tagName === 'MAIN' ? '#0f1115' : (lum(bg) > 0.95 ? '#171a20' : '#1f232b'), 'important'); }
        if (cs.boxShadow && cs.boxShadow !== 'none') { var sc = rgb(cs.boxShadow); if (sc && lum(sc) > 0.75 && sc[3] > 0.3) { keep(); el.style.setProperty('box-shadow', cs.boxShadow.replace(/rgba?\([^)]*\)/, '#05070a'), 'important'); } }
        var bc = rgb(cs.borderTopColor); if (bc && parseFloat(cs.borderTopWidth) > 0 && lum(bc) > 0.6) { keep(); el.style.setProperty('border-color', lum(bc) > 0.85 ? '#262b33' : '#323843', 'important'); }
        if (fg && lum(fg) < 0.35 && !(fg[0] > 150 && fg[1] < 80) && !(fg[1] > 100 && fg[0] < 60)) { keep(); el.style.setProperty('color', '#e6e8eb', 'important'); }
        else if (fg && lum(fg) >= 0.35 && lum(fg) < 0.62 && Math.max(fg[0], fg[1], fg[2]) - Math.min(fg[0], fg[1], fg[2]) < 40) { keep(); el.style.setProperty('color', '#9aa2ad', 'important'); }
  }
  function soon() { clearTimeout(T); T = setTimeout(function () { sweep(); D.classList.add('zi-dk-ok'); }, 0); }
  new MutationObserver(function (recs) { var full = false; for (var r = 0; r < recs.length; r++) { var m = recs[r]; if (m.type === 'attributes') { if (m.target === D || m.attributeName === 'hidden') full = true; } else if (!full && D.classList.contains('zi-dk')) { for (var a = 0; a < m.addedNodes.length; a++) if (m.addedNodes[a].nodeType === 1 && m.addedNodes[a].isConnected) sweepIn(m.addedNodes[a]); } } if (full) soon(); }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });
  function sweepIn(root) { var list = [root].concat(Array.prototype.slice.call(root.getElementsByTagName('*'))); for (var i = 0; i < list.length; i++) one(list[i]); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', soon); else soon();
})();

;(function () {
  /* keep every finished Listening/Reading attempt on the server so it can be reviewed later */
  if (window.ZI_ATTSAVE) return; window.ZI_ATTSAVE = 1;
  var RX = /^ielts-(listening|reading)-vol(\d+)-test(\d+)$/, sent = {};
  try { sent = JSON.parse(localStorage.getItem('zi-att-sent') || '{}') || {}; } catch (e) {}
  function mark() { try { localStorage.setItem('zi-att-sent', JSON.stringify(sent)); } catch (e) {} }
  function send(base, S) {
    var id = base + ':' + S.finishedAt; if (sent[id]) return; sent[id] = 2;
    fetch('/api/attempt', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ test: base, finished: S.finishedAt, state: JSON.stringify(S) }) })
      .then(function (r) { if (!r.ok) throw 0; sent[id] = 1; mark(); }).catch(function () { delete sent[id]; });
  }
  function scan() {
    if (window.ZI_ATT || /^\/(login|signup|welcome)/.test(location.pathname)) return;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i), m = RX.exec(k || ''); if (!m) continue;
        var S = JSON.parse(localStorage.getItem(k) || 'null');
        if (S && S.submitted && S.finishedAt) send(m[1] + '-' + m[2] + '-' + m[3], S);
      }
    } catch (e) {}
  }
  setTimeout(scan, 1200);
  if (/^\/tests\//.test(location.pathname)) setInterval(scan, 4000);
})();


;(function () {
  /* results: also send how many questions were answered (the 30-day challenge needs it) */
  if (!/^\/tests\//.test(location.pathname) || window.ZI_ANSW) return; window.ZI_ANSW = 1;
  function rng() { try { if (typeof ZI_PART !== 'undefined' && ZI_PART !== null && typeof PARTS !== 'undefined') return PARTS[ZI_PART].range; } catch (e) {} return [1, 40]; }
  function isA(n) {
    try { if (typeof isAns === 'function') return !!isAns(n); } catch (e) {}
    try { var A = window.ZI_CTX && ZI_CTX.S && ZI_CTX.S.answers, x = A && A[n]; return Array.isArray(x) ? x.length > 0 : (x != null && String(x).trim() !== ''); } catch (e) { return false; }
  }
  window.ZI_answered = function () { var r = rng(), a = 0, t = 0; for (var n = r[0]; n <= r[1]; n++) { try { if (window.ZI_IN && !window.ZI_IN(n)) continue; } catch (e) {} t++; if (isA(n)) a++; } return { a: a, t: t }; };
  var of = window.fetch;
  window.fetch = function (u, o) {
    try {
      if (typeof u === 'string' && u.indexOf('/api/results') === 0 && o && o.method === 'POST' && typeof o.body === 'string') {
        var b = JSON.parse(o.body); if (b.answered == null) { var c = window.ZI_answered(); b.answered = c.a; b.total = c.t; o = Object.assign({}, o, { body: JSON.stringify(b) }); }
      }
    } catch (e) {}
    return of.call(this, u, o);
  };
})();

;(function () {
  /* 30-day challenge tests (?ch=1): answer enough questions before submitting, and stay until the test is submitted */
  if (!/^\/tests\//.test(location.pathname) || window.ZI_CHG) return; window.ZI_CHG = 1;
  if (new URLSearchParams(location.search).get('ch') !== '1' || window.ZI_ATT) return;
  function submitted() { try { return !!(window.ZI_CTX && ZI_CTX.S && ZI_CTX.S.submitted); } catch (e) { return false; } }
  function say(t, h) {
    try {
      var vl = document.getElementById('veil'), mt = document.getElementById('mTitle'), mb = document.getElementById('mBody'), ma = document.getElementById('mActs');
      if (vl && mt && mb && ma) {
        mt.textContent = t; mb.innerHTML = '<p>' + h + '</p>'; ma.innerHTML = '';
        var bt = document.createElement('button'); bt.className = 'btn'; bt.textContent = 'OK, keep going'; bt.onclick = function () { vl.hidden = true; }; ma.appendChild(bt);
        vl.dataset.dismiss = '1'; vl.hidden = false; bt.focus(); return;
      }
    } catch (e) {}
    alert(t + '\n\n' + h.replace(/<[^>]+>/g, ''));
  }
  function init(S) {
    var part = typeof ZI_PART !== 'undefined' && ZI_PART !== null;
    function need() { var c = window.ZI_answered ? window.ZI_answered() : { a: 0, t: 40 }; var min = S.chMinListening == null ? 40 : +S.chMinListening; var req = part ? (S.chReadingAll !== false ? c.t : Math.min(c.t, min)) : Math.min(c.t, min); return { a: c.a, t: c.t, req: req }; }
    var st = document.createElement('style');
    st.textContent = '.zch{position:fixed;left:12px;bottom:12px;max-width:calc(100vw - 24px);z-index:60;display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;background:#14171c;color:#fff;font:600 12.5px Inter,system-ui,sans-serif;box-shadow:0 8px 20px -8px rgba(0,0,0,.4)}.zch b{color:#ffd27a}.zch.ok b{color:#7be3a0}.zch i{font-style:normal}';
    document.head.appendChild(st);
    var bn = document.createElement('div'); bn.className = 'zch'; document.body.appendChild(bn);
    function lift() { try { var h = 0, H = innerHeight; document.querySelectorAll('body *').forEach(function (el) { if (el === bn || bn.contains(el)) return; var cs = getComputedStyle(el); if (cs.position !== 'fixed' && cs.position !== 'sticky') return; if (cs.display === 'none' || cs.visibility === 'hidden') return; var r = el.getBoundingClientRect(); if (r.height > 0 && r.height < 220 && r.bottom >= H - 2 && r.top > H / 2) h = Math.max(h, H - r.top); }); bn.style.bottom = (h ? h + 8 : 12) + 'px'; } catch (e) {} }
    function paint() { if (submitted()) { bn.remove(); return; } lift(); var c = need(); bn.className = 'zch' + (c.a >= c.req ? ' ok' : ''); bn.innerHTML = '<i><svg class="zic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .5 2 1.5 3 2.5 3 0-3-1-5 0-8z"/></svg></i>30-day challenge · answered <b>' + c.a + ' / ' + c.req + '</b>'; setTimeout(paint, 1500); }
    paint();
    window.ZI_CH_BLOCK = function () {
      if (submitted()) return false; var c = need(); if (c.a >= c.req) return false;
      say('Not finished yet', 'This test is part of your 30-day challenge. Answer at least <b>' + c.req + '</b> questions before you submit. You have answered <b>' + c.a + '</b> so far.');
      return true;
    };
    if (S.chLock === false) return;
    var msg = function () { say('Finish the test first', 'This is a 30-day challenge test. You can leave after you have answered at least <b>' + need().req + '</b> questions and submitted it.'); };
    addEventListener('beforeunload', function (e) { if (submitted()) return; e.preventDefault(); e.returnValue = ''; });
    document.addEventListener('click', function (e) {
      if (submitted()) return; var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
      var h = a.getAttribute('href') || ''; if (!h || h.charAt(0) === '#' || a.target === '_blank' || /^javascript:/i.test(h)) return;
      e.preventDefault(); e.stopPropagation(); msg();
    }, true);
    try { history.pushState({ zch: 1 }, ''); addEventListener('popstate', function () { if (submitted()) { history.back(); return; } history.pushState({ zch: 1 }, ''); msg(); }); } catch (e) {}
  }
  var go = function () { fetch('/api/settings', { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (j) { init((j && j.settings) || {}); }).catch(function () { init({}); }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

;(function () {
  /* comments under every test: open after the test is submitted, so nobody sees answers early */
  if (!/^\/tests\//.test(location.pathname) || window.ZI_CMT) return; window.ZI_CMT = 1;
  var m = location.pathname.match(/^\/tests\/(listening|reading)-(\d+)\/test-(\d+)/); if (!m) return;
  var room = 'c:' + m[1] + '-' + m[2] + '-' + m[3], me = 0, owner = 0, list = [], open = false;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function when(t) { var d = new Date(t); return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ' ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); }
  function done() { try { return !!(window.ZI_ATT || (window.ZI_CTX && ZI_CTX.S && ZI_CTX.S.submitted)); } catch (e) { return false; } }
  var st = document.createElement('style');
  st.textContent = '.zcm-b{position:fixed;right:14px;bottom:14px;z-index:70;display:none;align-items:center;gap:7px;height:42px;padding:0 16px;border:0;border-radius:999px;background:#c8102e;color:#fff;font:700 13.5px Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 10px 24px -10px rgba(200,16,46,.7)}.zcm-b.on{display:inline-flex}.zcm-b span{background:rgba(255,255,255,.25);border-radius:99px;padding:1px 7px;font-size:12px}' +
    '.zcm{position:fixed;top:0;right:0;bottom:0;width:min(420px,100vw);z-index:80;background:#fff;color:#14171c;box-shadow:-20px 0 40px -20px rgba(0,0,0,.35);display:flex;flex-direction:column;transform:translateX(105%);transition:transform .3s cubic-bezier(.22,1,.36,1);font:14.5px/1.5 Inter,system-ui,sans-serif}.zcm.open{transform:none}' +
    '.zcm-h{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e3e5e8}.zcm-h b{font-size:16px}.zcm-x{border:0;background:#f1f2f4;border-radius:10px;width:34px;height:34px;font-size:18px;cursor:pointer}' +
    '.zcm-l{flex:1;overflow:auto;padding:12px 16px;display:flex;flex-direction:column;gap:10px}.zcm-m{background:#f6f7f9;border-radius:12px;padding:8px 11px}.zcm-m.o{background:#fff4f6;border:1px solid #f6c9d1}.zcm-m .n{font-weight:700;font-size:13px}.zcm-m .n em{font-style:normal;font-weight:600;color:#c8102e;font-size:11px;margin-left:5px}.zcm-m .t{color:#8a9099;font-size:11.5px;margin-left:6px}.zcm-m p{margin:3px 0 0;white-space:pre-wrap;word-wrap:break-word}.zcm-m .d{float:right;border:0;background:none;color:#8a9099;cursor:pointer;font-size:12px}' +
    '.zcm-f{display:flex;gap:8px;padding:12px 16px;border-top:1px solid #e3e5e8}.zcm-f textarea{flex:1;resize:none;height:44px;border:1.5px solid #dcdad3;border-radius:12px;padding:10px 12px;font:inherit;outline:none}.zcm-f textarea:focus{border-color:#14171c}.zcm-f button{border:0;border-radius:12px;background:#14171c;color:#fff;font:700 14px Inter,system-ui,sans-serif;padding:0 16px;cursor:pointer}.zcm-e{color:#8a9099;text-align:center;margin:30px 0}';
  document.head.appendChild(st);
  var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'zcm-b'; btn.innerHTML = '<svg class="zic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg> Comments <span>0</span>';
  var pan = document.createElement('aside'); pan.className = 'zcm'; pan.setAttribute('aria-label', 'Comments');
  pan.innerHTML = '<div class="zcm-h"><b>Comments on this test</b><button class="zcm-x" type="button" aria-label="Close">×</button></div><div class="zcm-l"></div><form class="zcm-f"><textarea maxlength="1000" placeholder="Your comment"></textarea><button type="submit">Send</button></form>';
  function mount() { document.body.appendChild(btn); document.body.appendChild(pan); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  var L = pan.querySelector('.zcm-l'), TA = pan.querySelector('textarea'), REP = null;
  var rcs = document.createElement('style'); rcs.textContent = '.zcm-m .r{border:0;background:none;color:#c8102e;font:600 12px Inter,system-ui,sans-serif;cursor:pointer;padding:4px 0 0}.zcm-m .r:hover{text-decoration:underline}.zcm-q{margin:5px 0 2px;padding:5px 9px;border-left:3px solid #c8102e;background:rgba(200,16,46,.06);border-radius:0 8px 8px 0;font-size:12.5px;color:#5b6270}.zcm-q b{color:#14171c}.zcm-rp{display:none;align-items:center;justify-content:space-between;gap:8px;margin:0 16px -4px;padding:7px 10px;border-radius:10px;background:rgba(200,16,46,.07);font:600 12.5px Inter,system-ui,sans-serif;color:#14171c}.zcm-rp.on{display:flex}.zcm-rp button{border:0;background:none;cursor:pointer;font-size:15px;color:#8a9099}html.zi-dk .zcm-q b,html.zi-dk .zcm-rp{color:#e6e8eb}'; document.head.appendChild(rcs);
  var RPB = document.createElement('div'); RPB.className = 'zcm-rp'; RPB.innerHTML = '<span></span><button type="button" aria-label="Cancel reply">×</button>'; pan.insertBefore(RPB, pan.querySelector('.zcm-f'));
  RPB.querySelector('button').onclick = function () { REP = null; RPB.classList.remove('on'); };
  function zq(body) { var m = /^\u21aa @([^:\n]{1,60}): \u201c([^\u201d]{0,120})\u201d\n/.exec(body || ''); return m ? '<div class="zcm-q"><b>' + esc(m[1]) + '</b>: ' + esc(m[2]) + '</div><p>' + esc(body.slice(m[0].length)) + '</p>' : '<p>' + esc(body) + '</p>'; }
  function paint() {
    btn.querySelector('span').textContent = list.length;
    L.innerHTML = list.length ? list.map(function (x) { return '<div class="zcm-m' + (x.o ? ' o' : '') + '">' + ((x.uid === me || me === owner) ? '<button class="d" data-d="' + x.id + '">Delete</button>' : '') + '<span class="n">' + esc(x.name) + (x.o ? '<em>Teacher</em>' : '') + '</span><span class="t">' + when(x.at) + '</span>' + zq(x.body) + '<button class="r" type="button" data-r="' + x.id + '">Reply</button></div>'; }).join('') : '<p class="zcm-e">No comments yet. Be the first!</p>';
    L.scrollTop = L.scrollHeight;
  }
  function load() { return fetch('/api/msgs?room=' + encodeURIComponent(room), { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (j) { if (j && j.msgs) { me = j.me; owner = j.owner; list = j.msgs; paint(); } }).catch(function () {}); }
  btn.addEventListener('click', function () { open = true; pan.classList.add('open'); load(); setTimeout(function () { TA.focus(); }, 300); });
  pan.querySelector('.zcm-x').addEventListener('click', function () { open = false; pan.classList.remove('open'); });
  L.addEventListener('click', function (e) { var rb = e.target.closest('[data-r]'); if (rb) { var it = list.filter(function (y) { return String(y.id) === rb.getAttribute('data-r'); })[0]; if (it) { var sn = String(it.body || '').replace(/^\u21aa @[^\n]*\n/, '').replace(/\s+/g, ' ').trim(); if (sn.length > 70) sn = sn.slice(0, 70) + '\u2026'; REP = { n: it.name, s: sn }; RPB.querySelector('span').textContent = 'Replying to ' + it.name; RPB.classList.add('on'); TA.focus(); } return; } var d = e.target.closest('[data-d]'); if (!d) return; fetch('/api/msgs/delete', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: +d.getAttribute('data-d') }) }).then(load); });
  pan.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault(); var t = TA.value.trim(); if (!t) return; if (REP) { t = '\u21aa @' + REP.n + ': \u201c' + REP.s + '\u201d\n' + t; REP = null; RPB.classList.remove('on'); }
    var b = pan.querySelector('.zcm-f button'); b.disabled = true;
    fetch('/api/msgs', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ room: room, body: t }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'Could not send.'); }); })
      .then(function () { TA.value = ''; return load(); }).catch(function (x) { alert(x.message); }).then(function () { b.disabled = false; });
  });
  TA.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); pan.querySelector('form').requestSubmit(); } });
  var loaded = false;
  (function watch() { var d = done(); btn.classList.toggle('on', d && !open); if (d && !loaded) { loaded = true; load(); } if (open && !d) pan.classList.remove('open'); setTimeout(watch, 1500); })();
  setInterval(function () { if (open) load(); }, 15000);
})();

/* ZI_TOPMENU: on phones the top bar keeps only the logo, Community, a menu button and the profile picture */
(function () {
  if (window.ZI_TOPMENU) return; window.ZI_TOPMENU = 1;
  var css = '@media (max-width:760px){.top .topr{display:flex;align-items:center;gap:8px}.top .topr a.icon-btn:not([href="/chat"]){display:none!important}.top .brand{white-space:nowrap;font-size:15px}.zi-mb{display:inline-flex!important;align-items:center;justify-content:center;padding:0!important;font:inherit;cursor:pointer}.zi-mb svg{display:block;margin:0 auto}' +
    '.zi-mp{position:fixed;top:64px;right:10px;left:10px;z-index:60;background:#fff;border:1.5px solid #14171c;border-radius:16px;box-shadow:4px 4px 0 #14171c;padding:8px;display:grid;grid-template-columns:1fr 1fr;gap:6px;max-height:calc(100dvh - 160px);overflow:auto}' +
    '.zi-mp[hidden]{display:none}.zi-mp a{display:flex;align-items:center;gap:10px;min-height:48px;padding:8px 12px;border-radius:12px;text-decoration:none;color:#14171c;font:600 15px Inter,system-ui,sans-serif;background:#f6f4ef}.zi-mp a[aria-current]{background:#14171c;color:#fff}.zi-mp a svg{width:20px;height:20px;flex:none}' +
    '.zi-mbg{position:fixed;inset:0;z-index:59;background:rgba(0,0,0,.25)}.zi-mbg[hidden]{display:none}' +
    '.zi-dk .zi-mp{background:#171a1f;border-color:#3a3f48}.zi-dk .zi-mp a{background:#22262d;color:#eef0f3}}' +
    '.zi-mb{display:none}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var tries = 0;
  (function wait() {
    var r = document.querySelector('header.top .topr');
    if (!r) { if (++tries < 40) setTimeout(wait, 150); return; }
    var me = r.querySelector('#topMe');
    var b = r.querySelector('.zi-mb'), nb = !b; if (nb) { b = document.createElement('button'); b.type = 'button'; } b.className = 'icon-btn zi-mb'; b.setAttribute('aria-label', 'Menu'); b.setAttribute('aria-expanded', 'false');
    b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    if (nb) r.insertBefore(b, me || null);
    var bg = document.createElement('div'); bg.className = 'zi-mbg'; bg.hidden = true;
    var p = document.createElement('nav'); p.className = 'zi-mp'; p.hidden = true; p.setAttribute('aria-label', 'More pages');
    document.body.appendChild(bg); document.body.appendChild(p);
    var skip = { '/': 1, '/listening': 1, '/reading': 1, '/writing': 1, '/speaking': 1, '/chat': 1 };
    function build() {
      var seen = {}, html = '';
      function add(href, label, svg) {
        href = (href || '').replace(location.origin, ''); var k = href.split('?')[0].split('#')[0].replace(/\.html$/, '') || '/';
        if (!href || skip[k] || seen[k] || /^https?:/.test(href) || !label) return; seen[k] = 1;
        html += '<a href="' + href + '"' + (location.pathname.replace(/\.html$/, '') === k ? ' aria-current="page"' : '') + '>' + (svg || '') + '<span>' + label.replace(/</g, '&lt;') + '</span></a>';
      }
      Array.prototype.forEach.call(r.querySelectorAll('a.icon-btn'), function (a) { var s = a.querySelector('svg'); add(a.getAttribute('href'), a.getAttribute('aria-label') || a.title, s ? s.outerHTML : ''); });
      Array.prototype.forEach.call(document.querySelectorAll('.rail .nav a[href]'), function (a) { var s = a.querySelector('svg'); add(a.getAttribute('href'), (a.textContent || '').trim(), s ? s.outerHTML : ''); });
      add('/account', 'My account', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>');
      p.innerHTML = html;
    }
    function set(o) { if (o) build(); p.hidden = bg.hidden = !o; b.setAttribute('aria-expanded', String(o)); }
    b.addEventListener('click', function () { set(p.hidden); });
    bg.addEventListener('click', function () { set(false); });
    p.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  })();
})();

/* ZI_REVCOL: in review, correct options green, wrong chosen options red; keep Comments above the bottom bar */
(function () {
  if (!/^\/tests\//.test(location.pathname)) return;
  function paint() {
    var Q = document.getElementById('questions'); if (!Q || !document.body.classList.contains('review')) return;
    Q.querySelectorAll('.fb').forEach(function (fb) {
      var box = fb.closest('.qi') || fb.parentElement; if (!box) return;
      var opts = box.querySelectorAll('label.opt, label.pill'); if (!opts.length) return;
      var fc = fb.cloneNode(true); fc.querySelectorAll('button,a,.zx,[class*="tr"]').forEach(function (x) { x.remove(); }); var t = (fc.textContent || '').trim(), good = null, m = t.match(/Answer:\s*([A-Z](?:\s*,\s*[A-Z])*)(?![a-z])/);
      if (m) good = m[1].split(/\s*,\s*/);
      else { var m2 = t.match(/Correct answer:\s*(.+?)\s*$/); if (m2) good = [m2[1].toUpperCase()]; else if (/^Correct\b/.test(t)) { good = []; opts.forEach(function (l) { var i = l.querySelector('input'); if (i && i.checked) good.push(String(i.value).toUpperCase()); }); } }
      if (!good) return;
      opts.forEach(function (l) {
        var i = l.querySelector('input'); if (!i) return;
        var v = String(i.value).toUpperCase(), tx = (l.textContent || '').trim().toUpperCase();
        var ok = good.indexOf(v) >= 0 || good.indexOf(tx) >= 0;
        l.classList.remove('zi-ok', 'zi-no', 'zi-miss');
        if (ok) { l.classList.add('zi-ok'); if (!i.checked) l.classList.add('zi-miss'); } else if (i.checked) l.classList.add('zi-no');
      });
    });
  }
  function lift() {
    var b = document.querySelector('.zcm-b'); if (!b) return;
    var n = document.getElementById('nav'), h = 0;
    if (n && n.offsetParent !== null) { var r = n.getBoundingClientRect(); if (r.bottom > window.innerHeight - 4) h = r.height; }
    b.style.bottom = (h ? h + 12 : 14) + 'px';
  }
  var tm = 0;
  function go() { clearTimeout(tm); tm = setTimeout(function () { paint(); lift(); }, 120); }
  function start() { new MutationObserver(go).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'data-screen'] }); window.addEventListener('resize', go); go(); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

/* ZI_AIFAB: floating AI mentor on every page */
(function () {
  var p = location.pathname;
  if (/^\/(tests\/|chat|login|signup|verify|welcome|admin|privacy|terms)/.test(p)) return;
  var css = '.zai-b{position:fixed;right:18px;bottom:18px;z-index:60;width:56px;height:56px;border:0;border-radius:50%;background:#14171c;color:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:0 12px 28px -10px rgba(20,23,28,.6);transition:transform .2s}.zai-b:hover{transform:translateY(-2px) scale(1.04)}.zai-b svg{width:30px;height:30px}.zai-b i{position:absolute;top:3px;right:3px;width:12px;height:12px;border-radius:50%;background:#c8102e;border:2px solid #fff}' +
    '.zai{position:fixed;right:18px;bottom:86px;z-index:61;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100dvh - 120px));background:#fff;border:1px solid #e3e5e8;border-radius:20px;box-shadow:0 30px 60px -20px rgba(20,23,28,.45);display:flex;flex-direction:column;overflow:hidden;transform-origin:bottom right;animation:zaiIn .22s ease}.zai[hidden]{display:none}@keyframes zaiIn{from{opacity:0;transform:scale(.92) translateY(10px)}to{opacity:1;transform:none}}' +
    '.zai-h{display:flex;align-items:center;gap:10px;padding:12px 14px;background:#14171c;color:#fff}.zai-h b{font-size:15px}.zai-h small{display:block;font-size:11.5px;color:#9aa0a8}.zai-h a,.zai-h button{margin-left:auto;color:#fff;background:rgba(255,255,255,.12);border:0;border-radius:99px;padding:5px 10px;font:600 12px Inter,system-ui,sans-serif;text-decoration:none;cursor:pointer}.zai-h button.x{margin-left:6px;width:30px;height:30px;padding:0;font-size:18px}' +
    '.zai-l{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:8px;background:#fafafa}.zai-m{max-width:86%;align-self:flex-start;background:#fff;border:1px solid #eceef1;border-radius:14px 14px 14px 4px;padding:8px 12px;font-size:14px;line-height:1.5}.zai-m p{margin:0 0 6px}.zai-m p:last-child{margin:0}.zai-m ul,.zai-m ol{margin:4px 0;padding-left:18px}.zai-m.me{align-self:flex-end;background:#14171c;color:#fff;border-color:#14171c;border-radius:14px 14px 4px 14px;white-space:pre-wrap}' +
    '.zai-e{margin:auto 0;text-align:center;color:#4b5058;font-size:14px}.zai-e b{display:block;font-size:16px;color:#14171c;margin-bottom:4px}.zai-s{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:12px}.zai-s button{border:1px solid #e3e5e8;background:#fff;border-radius:99px;padding:6px 11px;font:500 12.5px Inter,system-ui,sans-serif;cursor:pointer}.zai-s button:hover{border-color:#14171c}' +
    '.zai-t{color:#8a9099;font-size:13px;font-style:italic}.zai-f{display:flex;gap:8px;padding:10px;border-top:1px solid #eceef1}.zai-f textarea{flex:1;resize:none;height:42px;max-height:120px;border:1.5px solid #dcdad3;border-radius:12px;padding:10px 12px;font:15px/1.4 Inter,system-ui,sans-serif;outline:none}.zai-f textarea:focus{border-color:#14171c}.zai-f button{border:0;border-radius:12px;background:#c8102e;color:#fff;font:700 14px Inter,system-ui,sans-serif;padding:0 14px;cursor:pointer}.zai-f button:disabled{opacity:.5}' +
    '@media (max-width:900px){.zai-b{bottom:calc(80px + env(safe-area-inset-bottom));right:14px;width:52px;height:52px}.zai{right:12px;bottom:calc(142px + env(safe-area-inset-bottom));height:min(520px,calc(100dvh - 170px))}}' +
    'body.wx-on .zai-b,body.wx-on .zai{display:none!important}';
  var robot = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4v4"/><circle cx="16" cy="3.5" r="1.5" fill="currentColor" stroke="none"/><rect x="6" y="8" width="20" height="16" rx="5"/><circle cx="12" cy="15" r="2" fill="currentColor" stroke="none"/><circle cx="20" cy="15" r="2" fill="currentColor" stroke="none"/><path d="M12.5 20h7"/><path d="M3 14v5M29 14v5"/><path d="M11 24v3M21 24v3"/></svg>';
  var H = []; try { H = JSON.parse(sessionStorage.getItem('zi-ai-chat') || '[]'); } catch (e) {}
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function md(t) { var out = '', inL = ''; esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').split(/\n/).forEach(function (ln) { var ul = ln.match(/^\s*[-•*]\s+(.*)/), ol = ln.match(/^\s*\d+[.)]\s+(.*)/); if (ul || ol) { var k = ul ? 'ul' : 'ol'; if (inL !== k) { if (inL) out += '</' + inL + '>'; out += '<' + k + '>'; inL = k; } out += '<li>' + (ul || ol)[1] + '</li>'; return; } if (inL) { out += '</' + inL + '>'; inL = ''; } if (ln.trim()) out += '<p>' + ln + '</p>'; }); if (inL) out += '</' + inL + '>'; return out; }
  function save() { try { sessionStorage.setItem('zi-ai-chat', JSON.stringify(H.slice(-30))); } catch (e) {} }
  function mount() {
    if (document.querySelector('.zai-b') || !document.querySelector('.rail')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var b = document.createElement('button'); b.type = 'button'; b.className = 'zai-b'; b.setAttribute('aria-label', 'Ask the AI mentor'); b.title = 'Ask the AI mentor'; b.innerHTML = robot + (H.length ? '' : '<i></i>');
    var w = document.createElement('section'); w.className = 'zai'; w.hidden = true; w.setAttribute('aria-label', 'AI mentor');
    w.innerHTML = '<div class="zai-h"><div><b><svg class="zic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z"/></svg> AI mentor</b><small>IELTS mentor · English, Uzbek or Russian</small></div><a href="/chat#ai">Full screen</a><button type="button" class="x" aria-label="Close">×</button></div><div class="zai-l"></div><form class="zai-f"><textarea maxlength="2500" placeholder="Ask anything about IELTS"></textarea><button type="submit">Ask</button></form>';
    document.body.appendChild(b); document.body.appendChild(w);
    var L = w.querySelector('.zai-l'), F = w.querySelector('form'), TA = F.querySelector('textarea'), SB = F.querySelector('button'), busy = false, fresh = false;
    function paint(typing) {
      if (!H.length) L.innerHTML = '<div class="zai-e"><b>Hi! I\'m your AI mentor</b>I know your recent test results, so ask me what to practise next.<div class="zai-s">' + ['What should I practise today?', 'Why did I lose marks in my last test?', 'Explain TRUE vs NOT GIVEN', 'Give me 5 C1 words for Task 2'].map(function (s) { return '<button type="button" data-s="' + esc(s) + '">' + esc(s) + '</button>'; }).join('') + '</div></div>';
      else L.innerHTML = H.map(function (m) { return '<div class="zai-m' + (m.role === 'user' ? ' me' : '') + '">' + (m.role === 'user' ? esc(m.content) : md(m.content)) + '</div>'; }).join('') + (typing ? '<div class="zai-t">Thinking…</div>' : '');
      L.scrollTop = L.scrollHeight;
    }
    function ask(t) {
      if (busy || !t) return; busy = true; SB.disabled = true;
      H.push({ role: 'user', content: t }); save(); paint(true); TA.value = ''; TA.style.height = '';
      fetch('/api/ai-chat', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: H.slice(-12) }) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'Something went wrong. Please try again.'); return j; }); })
        .then(function (j) { H.push({ role: 'assistant', content: j.reply }); save(); fresh = true; })
        .catch(function (e) { H.pop(); save(); TA.value = t; L.insertAdjacentHTML('beforeend', ''); alertMsg(e.message); })
        .then(function () { busy = false; SB.disabled = false; paint(); if (fresh && window.ZI_TYPE) { fresh = false; var ms = L.querySelectorAll('.zai-m:not(.me)'); ZI_TYPE(ms[ms.length - 1], function () { L.scrollTop = L.scrollHeight; }); } TA.focus(); });
    }
    function alertMsg(m) { var d = document.createElement('div'); d.className = 'zai-t'; d.style.color = '#c8102e'; d.textContent = m; setTimeout(function () { L.appendChild(d); L.scrollTop = L.scrollHeight; }, 0); }
    function open(o) { w.hidden = !o; b.setAttribute('aria-expanded', String(o)); if (o) { var dot = b.querySelector('i'); if (dot) dot.remove(); paint(); setTimeout(function () { TA.focus(); }, 50); } }
    b.addEventListener('click', function () { open(w.hidden); });
    w.querySelector('.x').addEventListener('click', function () { open(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !w.hidden) open(false); });
    L.addEventListener('click', function (e) { var s = e.target.closest('[data-s]'); if (s) ask(s.getAttribute('data-s')); });
    F.addEventListener('submit', function (e) { e.preventDefault(); ask(TA.value.trim()); });
    TA.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && window.innerWidth > 700) { e.preventDefault(); ask(TA.value.trim()); } });
    TA.addEventListener('input', function () { TA.style.height = ''; TA.style.height = Math.min(120, TA.scrollHeight) + 'px'; });
  }
  function boot() { mount(); if (!document.querySelector('.zai-b')) setTimeout(mount, 1500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* ZI_VREMIND: once a day, remind students who have vocabulary due */
(function () {
  var p = location.pathname;
  if (/^\/(tests\/|vocab|login|signup|verify|welcome|admin|privacy|terms)/.test(p)) return;
  function day() { return new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10); }
  var KEY = 'zi-vr-' + day();
  try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }
  function post(off) { return fetch('/api/vocab-remind', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ off: off }) }).then(function (r) { return r.json(); }); }
  function show(d) {
    if (!document.querySelector('.rail') || document.querySelector('.zvr')) return;
    var st = document.createElement('style');
    st.textContent = '.zvr{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:65;width:min(420px,calc(100vw - 24px));background:#14171c;color:#fff;border-radius:22px;box-shadow:0 28px 60px -20px rgba(20,23,28,.6);overflow:hidden;font-family:Inter,system-ui,sans-serif;animation:zvrIn .4s cubic-bezier(.22,1,.36,1)}@keyframes zvrIn{from{opacity:0;transform:translate(-50%,18px) scale(.97)}to{opacity:1;transform:translate(-50%,0)}}' +
      '.zvr:before{content:"";position:absolute;right:-40px;top:-60px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,rgba(200,16,46,.55),transparent 70%);pointer-events:none}' +
      '.zvr .zvr-hd{position:relative;display:flex;gap:14px;align-items:center;padding:18px 18px 14px}' +
      '.zvr .zvr-ic{flex:none;width:52px;height:52px;border-radius:16px;background:linear-gradient(145deg,#e0314f,#a50d26);display:grid;place-items:center;box-shadow:0 10px 20px -8px rgba(200,16,46,.7)}.zvr .zvr-ic svg{width:26px;height:26px;color:#fff}' +
      '.zvr .zvr-n{font-size:28px;font-weight:800;letter-spacing:-.03em;line-height:1}.zvr .zvr-t{display:block;font-size:15px;font-weight:700;margin-top:3px}.zvr .zvr-p{margin:4px 0 0;font-size:13px;line-height:1.45;color:#b8bdc5}' +
      '.zvr .zvr-x{position:absolute;z-index:5;right:10px;top:10px;width:30px;height:30px;border:0;border-radius:50%;background:rgba(255,255,255,.08);color:#c9ccd2;font-size:15px;cursor:pointer;display:grid;place-items:center}.zvr .zvr-x:hover{background:rgba(255,255,255,.16)}' +
      '.zvr .zvr-ac{position:relative;display:grid;grid-template-columns:1fr auto;gap:8px;padding:0 18px 16px}.zvr .zvr-ac a,.zvr .zvr-ac button{height:44px;border:0;border-radius:13px;font:700 14.5px Inter,system-ui,sans-serif;cursor:pointer;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:8px}' +
      '.zvr .zvr-go{background:#fff;color:#14171c}.zvr .zvr-go:hover{background:#f1f1f1}.zvr .zvr-lt{background:rgba(255,255,255,.08);color:#fff;padding:0 18px}.zvr .zvr-lt:hover{background:rgba(255,255,255,.14)}' +
      '.zvr .zvr-tg{position:relative;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 18px;border-top:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03);font-size:12.5px;color:#9ba1aa}.zvr .zvr-tg span{display:flex;align-items:center;gap:7px}.zvr .zvr-tg svg{width:15px;height:15px;color:#4aa3df;flex:none}.zvr .zvr-tg b{color:#fff}' +
      '.zvr .zvr-tg a,.zvr .zvr-tg button{flex:none;border:1px solid rgba(255,255,255,.16);background:none;color:#fff;border-radius:99px;padding:5px 12px;font:600 12px Inter,system-ui,sans-serif;cursor:pointer;text-decoration:none;white-space:nowrap}.zvr .zvr-tg a:hover,.zvr .zvr-tg button:hover{background:rgba(255,255,255,.08)}' +
      '.zvr,.zvr *{box-sizing:border-box}.zvr div,.zvr span,.zvr p{border:0;height:auto;min-height:0;background-color:transparent}.zvr .zvr-ic{background:linear-gradient(145deg,#e0314f,#a50d26)!important}.zvr .zvr-go{background:#fff!important;color:#14171c!important}.zvr .zvr-lt{background:rgba(255,255,255,.08)!important;color:#fff!important}.zvr .zvr-x{background:rgba(255,255,255,.08)!important;color:#c9ccd2!important}.zvr .zvr-tg{background:rgba(255,255,255,.03)!important;border-top:1px solid rgba(255,255,255,.08)!important}.zvr .zvr-tg a,.zvr .zvr-tg button{background:none!important;color:#fff!important;border:1px solid rgba(255,255,255,.16)!important}.zvr{background:#14171c!important;color:#fff!important;border:1px solid rgba(255,255,255,.06)!important}html.zi-dk .zvr{box-shadow:0 28px 60px -20px rgba(0,0,0,.8),0 0 0 1px rgba(255,255,255,.08)}' +
      '@media (max-width:900px){.zvr{bottom:calc(84px + env(safe-area-inset-bottom))}}@media (prefers-reduced-motion:reduce){.zvr{animation:none}}';
    document.head.appendChild(st);
    var w = document.createElement('div'); w.className = 'zvr'; w.setAttribute('role', 'status');
    function tgLine() { var ti = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.3 13 1.5 11.5c-1-.3-1-1 .2-1.5L20.6 2.9c.9-.3 1.6.2 1.3 1.4z"/></svg>'; return d.tg ? '<span>' + ti + 'Telegram reminder: <b>' + (d.off ? 'off' : 'on') + '</b></span><button type="button" data-t>' + (d.off ? 'Turn on' : 'Turn off') + '</button>' : '<span>' + ti + 'Get a reminder every evening</span><a href="/leaderboard">Link Telegram</a>'; }
    w.innerHTML = '<button type="button" class="zvr-x" data-x aria-label="Close">✕</button><div class="zvr-hd"><div class="zvr-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><path d="m8.5 13 3.5-7 3.5 7M9.6 11h4.8"/></svg></div><div><span class="zvr-n">' + d.due + '</span><span class="zvr-t">word' + (d.due === 1 ? '' : 's') + ' to review today</span><p class="zvr-p">5 minutes now keeps them in your memory.</p></div></div><div class="zvr-ac"><a class="zvr-go" href="/vocab">Review now →</a><button type="button" class="zvr-lt" data-x>Later</button></div><div class="zvr-tg">' + tgLine() + '</div>';
    document.body.appendChild(w);
    function close() { try { localStorage.setItem(KEY, '1'); } catch (e) {} w.remove(); }
    w.querySelectorAll('[data-x]').forEach(function (b) { b.addEventListener('click', close); });
    w.querySelector('.zvr-go').addEventListener('click', function () { try { localStorage.setItem(KEY, '1'); } catch (e) {} });
    w.addEventListener('click', function (e) { if (e.target.closest('[data-t]')) post(!d.off).then(function (j) { d = j; w.querySelector('.zvr-tg').innerHTML = tgLine(); }).catch(function () {}); });
  }
  function run() {
    fetch('/api/vocab-remind', { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d) return;
      if (d.reviewedToday || !d.due) { try { localStorage.setItem(KEY, '1'); } catch (e) {} return; }
      setTimeout(function () { show(d); }, 2500);
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

/* ZI_FSICON: one screen-mode button. Exam: full screen -> focus. Practice on phones: full screen on/off only. */
(function () {
  if (!/^\/tests\//.test(location.pathname)) return;
  var FS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4"/></svg>';
  var FSX = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
  var FOCUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  var D = document.documentElement;
  function isFs() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function phone() { return window.innerWidth <= 760; }
  function practice() {
    try { if (window.ZI_CTX && ZI_CTX.S && ZI_CTX.S.mode) return ZI_CTX.S.mode === 'practice'; } catch (e) {}
    var p = document.getElementById('prac'); return !!(p && !p.hidden && p.offsetParent);
  }
  function fsSet(on) { try { if (on) (D.requestFullscreen || D.webkitRequestFullscreen).call(D); else (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {} }
  function noFocusHere() { return phone() && practice(); }
  function paint() {
    var b = document.getElementById('zfBtn'); if (!b) return;
    var fs = isFs(), nf = noFocusHere(), want = !fs ? 'fs' : (nf ? 'fsx' : 'focus');
    if (b.getAttribute('data-ic') !== want) {
      var sv = b.querySelector('svg'), tmp = document.createElement('div'); tmp.innerHTML = want === 'fs' ? FS : want === 'fsx' ? FSX : FOCUS;
      if (sv) sv.replaceWith(tmp.firstChild); else b.insertBefore(tmp.firstChild, b.firstChild);
      b.setAttribute('data-ic', want);
    }
    b.title = want === 'fs' ? 'Full screen' : want === 'fsx' ? 'Leave full screen' : 'Focus mode: hide the bars'; b.setAttribute('aria-label', b.title);
    if (nf && D.classList.contains('zfocus')) { D.classList.remove('zfocus', 'zpeekT', 'zpeekB'); try { localStorage.setItem('zi-focus', '0'); } catch (e) {} }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#zfBtn'); if (!b || !noFocusHere()) return;
    e.preventDefault(); e.stopImmediatePropagation(); fsSet(!isFs()); setTimeout(paint, 300);
  }, true);
  document.addEventListener('fullscreenchange', paint); document.addEventListener('webkitfullscreenchange', paint); window.addEventListener('resize', paint);
  setInterval(paint, 1000);
})();

/* ZI_ACCMENU: account menu when you press your name (sidebar) or your photo (top bar on phones) */
(function () {
  if (/^\/(tests\/|login|signup|verify)/.test(location.pathname)) return;
  var NEWS_VER = 1;
  var NEWS = [
    ['<svg class="zic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></svg>', 'Listening & Reading Volume 3', '10 new Listening tests with audio and 10 new Reading tests.'],
    ['<svg class="zic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .5 2 1.5 3 2.5 3 0-3-1-5 0-8z"/></svg>', '30-day challenge: Writing & Speaking', 'Every day now has a Writing task and a full Speaking test as well.'],
    ['<svg class="zic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01"/></svg>', 'AI mentor on every page', 'Tap the robot in the corner to ask a question about IELTS any time.'],
    ['<svg class="zic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>', 'Writing timer', 'Choose your own time and pause the timer when you need to.'],
    ['<svg class="zic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/></svg>', 'Daily vocabulary reminder', 'A reminder when you have words to review, on the site and in Telegram.'],
    ['<svg class="zic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>', 'Fairer marking', 'Answers like "8" now count for "8:00", and review shows right answers in green.']
  ];
  var IC = {
    user: '<path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>'
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[n] + '</svg>'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function seen() { try { return +localStorage.getItem('zi-news') || 0; } catch (e) { return 0; } }
  var css = '.zam{position:fixed;z-index:250;width:300px;background:rgba(255,255,255,.96);-webkit-backdrop-filter:blur(16px) saturate(1.4);backdrop-filter:blur(16px) saturate(1.4);border:1px solid rgba(20,23,28,.08);border-radius:20px;box-shadow:0 1px 2px rgba(20,23,28,.06),0 28px 60px -20px rgba(20,23,28,.45);padding:8px;font-family:Inter,system-ui,sans-serif;color:#14171c;transform-origin:bottom left;animation:zamIn .18s cubic-bezier(.22,1,.36,1)}@keyframes zamIn{from{opacity:0;transform:translateY(8px) scale(.97)}}' +
    '.zam-h{display:flex;align-items:center;gap:12px;padding:12px 12px 14px;margin:-2px -2px 6px;border-radius:14px;background:linear-gradient(135deg,#fff1f3,#f6f7f9 70%)}.zam-av{width:44px;height:44px;border-radius:50%;flex:none;display:grid;place-items:center;background:#14171c;color:#fff;font:800 15px Inter,system-ui,sans-serif;overflow:hidden;box-shadow:0 0 0 3px #fff}.zam-av img{width:100%;height:100%;object-fit:cover}.zam-h div{min-width:0}.zam-h b{display:block;font-size:15.5px;font-weight:800;letter-spacing:-.01em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.zam-h span{display:block;font-size:12.5px;color:#68707b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:1px}' +
    '.zam hr{border:0;border-top:1px solid #eef0f2;margin:6px 8px}' +
    '.zam-i{display:flex;align-items:center;gap:12px;width:100%;padding:7px 8px;border:0;background:none;border-radius:12px;font:600 14px Inter,system-ui,sans-serif;color:inherit;text-decoration:none;cursor:pointer;text-align:left;transition:background .12s}.zam-i:hover,.zam-i:focus-visible{background:#f4f5f7;outline:none}' +
    '.zam-i svg{width:32px;height:32px;padding:7px;box-sizing:border-box;flex:none;color:#14171c;background:#f3f4f6;border-radius:10px;transition:background .12s,color .12s}.zam-i:hover svg{background:#fff;color:#c8102e;box-shadow:0 1px 3px rgba(20,23,28,.12)}' +
    '.zam-i small{display:block;font-size:11.5px;color:#8a9099;font-weight:500;margin-top:1px}.zam-i .zam-r{margin-left:auto}.zam-badge{min-width:20px;height:20px;border-radius:99px;background:#c8102e;color:#fff;font:800 11px Inter,system-ui,sans-serif;display:grid;place-items:center;padding:0 6px;box-shadow:0 4px 10px -4px rgba(200,16,46,.7)}' +
    '.zam-sw{width:40px;height:24px;border-radius:99px;background:#dcdfe4;position:relative;transition:background .2s;flex:none}.zam-sw i{position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:left .22s cubic-bezier(.22,1,.36,1)}.zam-sw.on{background:#c8102e}.zam-sw.on i{left:19px}' +
    '.zam-i.out{color:#c8102e}.zam-i.out svg{color:#c8102e;background:#fff1f3}.zam-i.out:hover{background:#fff1f3}' +
    '.zam-f{display:flex;justify-content:center;gap:6px;padding:8px 12px 4px;font-size:12px;color:#9aa0a8}.zam-f a{color:inherit;text-decoration:none}.zam-f a:hover{color:#14171c}' +
    '.zam-nw{position:fixed;inset:0;z-index:260;background:rgba(20,23,28,.35);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);display:grid;place-items:center;padding:16px;animation:zamF .2s ease}@keyframes zamF{from{opacity:0}}.zam-nb{background:#fff;border-radius:22px;max-width:460px;width:100%;max-height:80vh;overflow:auto;padding:22px;box-shadow:0 30px 70px -20px rgba(20,23,28,.5);animation:zamIn .22s cubic-bezier(.22,1,.36,1)}.zam-nb h2{margin:0 0 4px;font-size:22px;font-weight:800}.zam-nb>p{margin:0 0 12px;color:#68707b;font-size:13.5px}.zam-n{display:flex;gap:14px;padding:12px 0;border-bottom:1px solid #f0f1f3}.zam-n:last-of-type{border:0}.zam-n i{font-style:normal;font-size:20px;width:40px;height:40px;display:grid;place-items:center;background:#f6f7f9;border-radius:12px;flex:none}.zam-n b{display:block;font-size:14.5px;margin-bottom:2px}.zam-n span{font-size:13.5px;color:#4b515a;line-height:1.45}' +
    'html.zi-dk .zam{background:rgba(28,32,39,.96);border-color:#2d333c;color:#eef0f3}html.zi-dk .zam-nb{background:#1c2027;color:#eef0f3}html.zi-dk .zam-h{background:linear-gradient(135deg,#2a1b20,#22262d 70%)}html.zi-dk .zam-av{box-shadow:0 0 0 3px #1c2027}html.zi-dk .zam-i:hover{background:#262b33}html.zi-dk .zam-i svg{color:#eef0f3;background:#262b33}html.zi-dk .zam-i:hover svg{background:#2d333c}html.zi-dk .zam hr{border-color:#2d333c}html.zi-dk .zam-n{border-color:#2d333c}html.zi-dk .zam-n i{background:#262b33}html.zi-dk .zam-n span{color:#c4c9d0}html.zi-dk .zam-sw{background:#3a414b}html.zi-dk .zam-sw.on{background:#c8102e}html.zi-dk .zam-i.out svg{background:#2a1b20}html.zi-dk .zam-i.out:hover{background:#2a1b20}';
  var menu = null;
  function closeMenu() { if (menu) { menu.remove(); menu = null; document.removeEventListener('click', outside, true); document.removeEventListener('keydown', onKey); } }
  function outside(e) { if (menu && !menu.contains(e.target) && !e.target.closest('#railMe,#topMe')) closeMenu(); }
  function onKey(e) { if (e.key === 'Escape') closeMenu(); }
  function dark() { return document.documentElement.classList.contains('zi-dk'); }
  function news() {
    closeMenu(); try { localStorage.setItem('zi-news', String(NEWS_VER)); } catch (e) {} badge();
    var v = document.createElement('div'); v.className = 'zam-nw';
    v.innerHTML = '<div class="zam-nb" role="dialog" aria-modal="true"><h2>What’s new</h2><p>The latest updates to Zubayr IELTS.</p>' + NEWS.map(function (n) { return '<div class="zam-n"><i>' + n[0] + '</i><div><b>' + esc(n[1]) + '</b><span>' + esc(n[2]) + '</span></div></div>'; }).join('') + '<div style="text-align:right;margin-top:12px"><button class="btn sm" type="button">Got it</button></div></div>';
    document.body.appendChild(v); v.addEventListener('click', function (e) { if (e.target === v || e.target.closest('button')) v.remove(); });
  }
  function open(anchor) {
    if (menu) { closeMenu(); return; }
    if (!document.getElementById('zam-css')) { var st = document.createElement('style'); st.id = 'zam-css'; st.textContent = css; document.head.appendChild(st); }
    var rm = document.getElementById('railMe'), nm = rm && rm.querySelector('b'), em = rm && rm.querySelector('span span');
    var owner = !!document.querySelector('a[href="/admin"]');
    var unseen = seen() < NEWS_VER;
    menu = document.createElement('div'); menu.className = 'zam'; menu.setAttribute('role', 'menu');
    var avEl = rm && rm.querySelector('.av'), avH = avEl ? avEl.innerHTML.replace(/<i class="zam-dot"[^>]*><\/i>/g, '') : esc((nm ? nm.textContent : '?').split(' ').map(function (x) { return x[0] || ''; }).join('').slice(0, 2));
    menu.innerHTML = '<div class="zam-h"><span class="zam-av">' + avH + '</span><div><b>' + esc(nm ? nm.textContent : 'My account') + '</b><span>' + esc(em ? em.textContent : '') + '</span></div></div>' +
      '<a class="zam-i" href="/account" role="menuitem">' + ic('user') + 'My account</a>' +
      '<button class="zam-i" type="button" data-a="dark" role="menuitemcheckbox" aria-checked="' + dark() + '">' + ic('moon') + 'Dark mode<span class="zam-r zam-sw' + (dark() ? ' on' : '') + '"><i></i></span></button>' +
      '<button class="zam-i" type="button" data-a="news" role="menuitem">' + ic('bell') + 'What’s new' + (unseen ? '<span class="zam-r zam-badge">' + NEWS.length + '</span>' : '') + '</button>' +
      (owner ? '<a class="zam-i" href="/admin" role="menuitem">' + ic('shield') + 'Owner panel</a>' : '') +
      '<a class="zam-i" href="/account#review" data-a="review" role="menuitem">' + ic('star') + 'Leave a review</a>' +
      '<button class="zam-i" type="button" data-a="report" role="menuitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4m0 0h11l-2 4 2 4H5"/></svg><span>Report a problem<small>Wrong answer, audio or website issue</small></span></button>' +
      '<button class="zam-i" type="button" data-a="tour" role="menuitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg><span>Site tour<small>See what is where on the website</small></span></button><hr>' +
      '<button class="zam-i out" type="button" data-a="out" role="menuitem">' + ic('out') + 'Sign out</button>' +
      '<div class="zam-f"><a href="/privacy">Privacy</a><span>·</span><a href="/terms">Terms</a></div>';
    document.body.appendChild(menu);
    var r = anchor.getBoundingClientRect(), mw = 300, mh = menu.offsetHeight;
    if (r.top > mh + 16) { menu.style.left = Math.max(8, Math.min(r.left, innerWidth - mw - 8)) + 'px'; menu.style.top = (r.top - mh - 8) + 'px'; }
    else { menu.style.left = Math.max(8, Math.min(r.right - mw, innerWidth - mw - 8)) + 'px'; menu.style.top = (r.bottom + 8) + 'px'; }
    menu.style.maxHeight = (innerHeight - 16) + 'px'; menu.style.overflowY = 'auto'; mh = Math.min(mh, innerHeight - 16); var mt = parseFloat(menu.style.top) || 0; if (mt < 8 || mt + mh > innerHeight - 8) menu.style.top = Math.max(8, innerHeight - mh - 8) + 'px';
    menu.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'); if (!b) { if (e.target.closest('a')) closeMenu(); return; }
      var a = b.getAttribute('data-a');
      if (a === 'dark') { var on = !dark(); document.documentElement.classList.toggle('zi-dk', on); try { localStorage.setItem('zi-theme', on ? 'dark' : 'light'); } catch (er) {} b.querySelector('.zam-sw').classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); }
      else if (a === 'news') news();
      else if (a === 'report') { closeMenu(); if (window.ZI_REPORT) window.ZI_REPORT(); }
      else if (a === 'tour') { closeMenu(); if (window.ZI_TOUR) window.ZI_TOUR(true); }
      else if (a === 'review') { closeMenu(); if (location.pathname === '/account') { e.preventDefault(); var c = document.querySelector('[data-zrv]'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }
      else if (a === 'out') { closeMenu(); fetch('/api/logout', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: '{}' }).catch(function () {}).then(function () { try { sessionStorage.clear(); } catch (er) {} location.href = '/login'; }); }
    });
    setTimeout(function () { document.addEventListener('click', outside, true); document.addEventListener('keydown', onKey); }, 0);
  }
  function badge() {
    var unseen = seen() < NEWS_VER;
    ['railMe', 'topMe'].forEach(function (id) { var el = document.getElementById(id); if (!el) return; var d = el.querySelector('.zam-dot'); if (unseen && !d) { d = document.createElement('i'); d.className = 'zam-dot'; d.style.cssText = 'position:absolute;width:9px;height:9px;border-radius:50%;background:#c8102e;border:2px solid #fff;margin-left:26px;margin-top:-30px;pointer-events:none'; var av = el.querySelector('.av') || el.firstElementChild; if (av) { av.style.position = 'relative'; d.style.cssText = 'position:absolute;right:-1px;top:-1px;width:10px;height:10px;border-radius:50%;background:#c8102e;border:2px solid #fff;pointer-events:none'; av.appendChild(d); } } else if (!unseen && d) d.remove(); });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('#railMe,#topMe'); if (!a || e.ctrlKey || e.metaKey) return;
    e.preventDefault(); e.stopPropagation(); open(a);
  }, true);
  if (location.hash === '#review') setTimeout(function () { var c = document.querySelector('[data-zrv]'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 1200);
  var n = 0, iv = setInterval(function () { badge(); if (++n > 20) clearInterval(iv); }, 500);
})();

;(function () { /* ZI_TLOCK: strict Exam mode for Listening and Reading tests */
  var m = location.pathname.match(/^\/tests\/(listening|reading)-\d+\/test-\d+/); if (!m || window.ZI_TLOCK) return; window.ZI_TLOCK = 1;
  var READING = m[1] === 'reading', FK = 'zi-tlock:' + m[0], VK = FK + ':left', MAX = 3, on = false, ov = null, lastHit = 0, inCopy = '';
  var st = document.createElement('style'); st.textContent = '.zl-ov{position:fixed;inset:0;z-index:2147483600;background:rgba(14,16,20,.5);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);display:grid;place-items:center;padding:20px;animation:zlIn .25s ease}@keyframes zlIn{from{opacity:0}to{opacity:1}}.zl-ov>div{background:#fff;color:#14171c;border-radius:20px;padding:26px 26px 22px;max-width:400px;text-align:center;font-family:Inter,system-ui,sans-serif;box-shadow:0 30px 70px -30px rgba(0,0,0,.6)}.zl-ov ul{text-align:left;margin:0 0 18px;padding-left:20px;color:#3b424c;line-height:1.5;font-size:14.5px}.zl-ov ul li{margin:0 0 6px}.zl-ov .zl-a{display:flex;gap:10px;justify-content:center}.zl-ov .zl-a .gh{background:#fff;color:#14171c;border:1.5px solid #dcdfe4}.zl-ov .zl-i{font-size:34px;line-height:1;margin-bottom:8px}.zl-ov h2{margin:0 0 8px;font-size:20px}.zl-ov p{margin:0 0 16px;color:#4b515a;line-height:1.5}.zl-ov button{border:0;background:#c8102e;color:#fff;border-radius:12px;padding:11px 18px;font:700 15px Inter,sans-serif;cursor:pointer}.zl-nt{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:2147483601;background:#c8102e;color:#fff;font:600 14px Inter,system-ui,sans-serif;padding:10px 16px;border-radius:12px;box-shadow:0 10px 24px -10px rgba(0,0,0,.5)}';
  document.head.appendChild(st);
  function g(k) { try { return localStorage.getItem(k); } catch (e) { return null; } } function sv(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
  function isFs() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function goFs() { try { var de = document.documentElement, p = (de.requestFullscreen || de.webkitRequestFullscreen).call(de); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
  function note(t) { var n = document.createElement('div'); n.className = 'zl-nt'; n.textContent = t; document.body.appendChild(n); setTimeout(function () { n.remove(); }, 2600); }
  function zIc(t){t=String(t||'').toLowerCase();var p=/submitted|time/.test(t)?'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>':/exam|leave|full/.test(t)?'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>':'<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>';return '<div class="zl-i"><svg class="zic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg></div>';} function show(title, msg, btn, fn) { if (ov) ov.remove(); ov = document.createElement('div'); ov.className = 'zl-ov'; ov.innerHTML = '<div role="dialog" aria-modal="true">' + zIc(title) + '<h2>' + title + '</h2><p>' + msg + '</p><div class="zl-a"><button type="button">' + btn + '</button></div></div>'; document.body.appendChild(ov); ov.querySelector('button').onclick = function () { ov.remove(); ov = null; if (fn) fn(); }; }
  /* the lock turns on when an Exam-mode test starts, and off when it is submitted */
  var pass = false;
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#startBtn'); if (!b) return;
    var ex = document.getElementById('modeExam');
    if (!(ex && ex.checked)) { sv(FK, null); return; }
    if (pass) { pass = false; return; }
    e.preventDefault(); e.stopImmediatePropagation();
    if (ov) ov.remove(); ov = document.createElement('div'); ov.className = 'zl-ov';
    ov.innerHTML = '<div role="dialog" aria-modal="true"><div class="zl-i"><svg class="zic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.3 3.9 1.8 18.5A2 2 0 0 0 3.5 21.5h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v5"/><path d="M12 17.5h.01"/></svg></div><h2>You are starting the exam</h2><p>Once it starts, you cannot leave this ' + (READING ? 'Reading' : 'Listening') + ' test until you submit it.</p><ul><li>The test opens in full screen.</li><li>Do not switch tabs or apps, leave full screen or go back. You get 2 warnings, and the 3rd time your test is submitted automatically.</li>' + (READING ? '<li>You can copy words only from the passage. Pasting from anywhere else is blocked.</li>' : '<li>Copying and pasting are switched off.</li><li>The recording plays once and cannot be paused.</li>') + '<li>Saving words to your vocabulary is available after you finish.</li></ul><div class="zl-a"><button type="button" class="gh" data-no>Cancel</button><button type="button" data-yes>I understand, start</button></div></div>';
    document.body.appendChild(ov);
    ov.querySelector('[data-no]').onclick = function () { ov.remove(); ov = null; };
    ov.querySelector('[data-yes]').onclick = function () { ov.remove(); ov = null; sv(FK, '1'); sv(VK, null); goFs(); pass = true; b.click(); };
  }, true);
  function active() { return g(FK) === '1' && document.body.dataset.screen === 'test' && !document.body.classList.contains('review'); }
  function submitNow() {
    var sb = document.getElementById('submitBtn'); if (!sb) return; sb.click();
    setTimeout(function () { var a = document.querySelectorAll('#mActs button'); if (a.length) a[a.length - 1].click(); }, 250);
  }
  function hit(why) {
    if (!on || Date.now() - lastHit < 1500) return; lastHit = Date.now();
    var n = (+(g(VK) || 0)) + 1; sv(VK, String(n));
    if (n >= MAX) { show('Test submitted', 'You left the exam ' + n + ' times, so your test has been submitted.', 'See my results'); sv(FK, null); submitNow(); return; }
    show('Stay in the exam', why + ' This is warning ' + n + ' of ' + (MAX - 1) + '. If you leave ' + MAX + ' times, your test will be submitted automatically.', 'Back to the exam', goFs);
  }
  document.addEventListener('visibilitychange', function () { if (on && document.visibilityState === 'hidden') hit('You switched to another tab or app.'); });
  addEventListener('blur', function () { setTimeout(function () { if (on && !document.hasFocus() && document.visibilityState === 'visible' && !(document.activeElement && document.activeElement.tagName === 'IFRAME')) hit('You clicked outside the exam window.'); }, 300); });
  function onFs() { if (on && !isFs()) hit('You left full screen.'); } document.addEventListener('fullscreenchange', onFs); document.addEventListener('webkitfullscreenchange', onFs);
  addEventListener('beforeunload', function (e) { if (on) { e.preventDefault(); e.returnValue = ''; return ''; } });
  addEventListener('popstate', function () { if (on) { history.pushState({ zl: 1 }, ''); hit('You tried to go back.'); } });
  document.addEventListener('click', function (e) { if (!on) return; var a = e.target.closest && e.target.closest('a[href]'); if (a && !a.closest('.zl-ov')) { e.preventDefault(); e.stopImmediatePropagation(); note('You cannot leave the test until you submit it.'); } }, true);
  /* copying: Listening blocks it; Reading allows copying from the test and pasting it back in, but nothing from outside */
  document.addEventListener('copy', function (e) { if (!on) return; if (!READING) { e.preventDefault(); note('Copying is switched off in the exam.'); return; } inCopy = String(getSelection() || '').replace(/\s+/g, ' ').trim(); }, true);
  document.addEventListener('cut', function (e) { if (!on) return; if (!READING) { e.preventDefault(); return; } inCopy = String(getSelection() || '').replace(/\s+/g, ' ').trim(); }, true);
  document.addEventListener('paste', function (e) { if (!on) return; var t = ''; try { t = (e.clipboardData || window.clipboardData).getData('text'); } catch (x) {} t = String(t || '').replace(/\s+/g, ' ').trim(); if (READING && t && inCopy && (t === inCopy || inCopy.indexOf(t) >= 0)) return; e.preventDefault(); note(READING ? 'You can only paste words you copied from this test.' : 'Pasting is switched off in the exam.'); }, true);
  document.addEventListener('drop', function (e) { if (on) e.preventDefault(); }, true);
  document.addEventListener('contextmenu', function (e) { if (on) e.preventDefault(); }, true);
  document.addEventListener('keydown', function (e) { if (!on) return; var k = (e.key || '').toLowerCase(); if (e.key === 'F12' || e.key === 'PrintScreen' || ((e.ctrlKey || e.metaKey) && 'psu'.indexOf(k) >= 0 && k.length === 1) || ((e.ctrlKey || e.metaKey) && e.shiftKey && 'ijc'.indexOf(k) >= 0)) e.preventDefault(); if (!READING && (e.ctrlKey || e.metaKey) && 'cvx'.indexOf(k) >= 0 && k.length === 1 && !(e.target && /INPUT|TEXTAREA/.test(e.target.tagName) && k === 'c')) e.preventDefault(); }, true);
  function harden() { document.querySelectorAll('input[type=text],input:not([type]),textarea').forEach(function (t) { if (t.__zh) return; t.__zh = 1; ['autocomplete', 'autocorrect'].forEach(function (a) { t.setAttribute(a, 'off'); }); t.setAttribute('spellcheck', 'false'); t.setAttribute('data-gramm', 'false'); t.setAttribute('data-gramm_editor', 'false'); t.setAttribute('data-enable-grammarly', 'false'); t.setAttribute('data-lt-active', 'false'); }); }
  setInterval(function () {
    var a = active(); window.ZI_EXAM_ON = a;
    if (a && !on) { on = true; history.pushState({ zl: 1 }, ''); harden(); if (!isFs() && document.fullscreenEnabled) show('Exam mode', 'This test runs in full screen. Do not switch tabs or apps: you can leave only ' + (MAX - 1) + ' times before your test is submitted automatically.', 'Continue in full screen', goFs); }
    else if (!a && on) { on = false; if (ov) { ov.remove(); ov = null; } try { if (isFs()) (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (x) {} }
    if (on) harden();
    if (g(FK) === '1' && (document.body.dataset.screen === 'results' || document.body.classList.contains('review'))) { sv(FK, null); sv(VK, null); }
  }, 400);
})();

;(function () { /* ZI_REPORT: "Report a problem" form, opened from the profile menu */
  if (window.ZI_REPORT) return;
  var st = document.createElement('style');
  st.textContent = '.zrp-v{position:fixed;inset:0;z-index:2147483000;background:rgba(14,16,20,.45);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);display:grid;place-items:center;padding:16px}.zrp{width:min(460px,100%);background:#fff;color:#14171c;border-radius:20px;padding:22px 22px 18px;box-shadow:0 30px 70px -30px rgba(0,0,0,.55);font-family:Inter,system-ui,sans-serif;max-height:92vh;overflow:auto}' +
    '.zrp h2{margin:0 0 4px;font-size:20px}.zrp>p{margin:0 0 14px;color:#5b616b;font-size:14px}.zrp label.l{display:block;font-weight:600;font-size:13px;margin:12px 0 6px}.zrp .ty{display:grid;grid-template-columns:1fr 1fr;gap:8px}.zrp .ty button{border:1.5px solid #dcdfe4;background:#fff;border-radius:12px;padding:9px 10px;font:600 13.5px Inter,sans-serif;color:#14171c;cursor:pointer;text-align:left}.zrp .ty button.on{border-color:#c8102e;box-shadow:0 0 0 2px rgba(200,16,46,.15)}' +
    '.zrp input,.zrp textarea{width:100%;box-sizing:border-box;border:1.5px solid #dcdfe4;border-radius:12px;padding:10px 12px;font:15px/1.45 Inter,system-ui,sans-serif;color:#14171c;background:#fff}.zrp textarea{min-height:120px;resize:vertical}.zrp .er{color:#c8102e;font-size:13.5px;margin:8px 0 0}.zrp .ac{display:flex;gap:10px;justify-content:flex-end;margin-top:16px}.zrp .ac button{border:0;border-radius:12px;padding:11px 18px;font:700 14.5px Inter,sans-serif;cursor:pointer}.zrp .ac .no{background:#fff;border:1.5px solid #dcdfe4;color:#14171c}.zrp .ac .go{background:#c8102e;color:#fff}.zrp .ac .go:disabled{opacity:.6}.zrp .ok{text-align:center;padding:10px 0}.zrp .ok i{font-size:40px;font-style:normal}' +
    'html.zi-dk .zrp{background:#1d2128;color:#eef0f3}html.zi-dk .zrp>p{color:#aab1bb}html.zi-dk .zrp .ty button,html.zi-dk .zrp input,html.zi-dk .zrp textarea,html.zi-dk .zrp .ac .no{background:#22272f;border-color:#3a404a;color:#eef0f3}';
  document.head.appendChild(st);
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  window.ZI_REPORT = function (pre) {
    pre = pre || {}; var type = pre.type || (/^\/tests\//.test(location.pathname) ? 'answer' : 'bug');
    var where = pre.page || ((document.title || '').replace(/\s*·\s*Zubayr IELTS\s*$/, '') + ' (' + location.pathname + ')');
    var v = document.createElement('div'); v.className = 'zrp-v';
    v.innerHTML = '<div class="zrp" role="dialog" aria-modal="true" aria-label="Report a problem"><h2>Report a problem</h2><p>Tell us what went wrong and we will fix it. Your teacher gets your report straight away.</p>' +
      '<label class="l">What kind of problem?</label><div class="ty">' + [['answer', 'Wrong answer or question'], ['audio', 'Audio or recording'], ['bug', 'Website problem'], ['other', 'Other']].map(function (t) { return '<button type="button" data-t="' + t[0] + '"' + (t[0] === type ? ' class="on"' : '') + '>' + t[1] + '</button>'; }).join('') + '</div>' +
      '<label class="l" for="zrpW">Where?</label><input id="zrpW" maxlength="200" value="' + esc(where) + '">' +
      '<label class="l" for="zrpT">What happened?</label><textarea id="zrpT" maxlength="3000" placeholder="For example: Test 3, question 14 says the answer is B, but the recording says C."></textarea>' +
      '<label class="l">Screenshot (optional)</label><div class="zrp-sh"><input type="file" accept="image/*" id="zrpF" hidden><button type="button" class="zrp-add">Add a screenshot</button><span class="zrp-pv" hidden><img alt="Screenshot preview"><button type="button" class="zrp-x" aria-label="Remove screenshot">✕</button></span></div><p class="zrp-tip">You can also paste a screenshot here (Ctrl+V).</p><p class="er" hidden></p>' +
      '<div class="ac"><button type="button" class="no">Cancel</button><button type="button" class="go">Send report</button></div></div>';
    document.body.appendChild(v);
    var box = v.querySelector('.zrp'), er = v.querySelector('.er');
    function close() { v.remove(); }
    v.addEventListener('click', function (e) { if (e.target === v) close(); });
    v.querySelector('.no').onclick = close;
    v.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { type = b.dataset.t; v.querySelectorAll('[data-t]').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
    var go = v.querySelector('.go'); setTimeout(function () { v.querySelector('#zrpT').focus(); }, 50);
    var img = '', fi = v.querySelector('#zrpF'), pv = v.querySelector('.zrp-pv'), addB = v.querySelector('.zrp-add');
    if (!document.getElementById('zrp-sh-css')) { var sc = document.createElement('style'); sc.id = 'zrp-sh-css'; sc.textContent = '.zrp-sh{display:flex;align-items:center;gap:10px;margin:2px 0 4px}.zrp-add{border:1.5px dashed #b9bec6;background:#fafafb;border-radius:10px;padding:9px 14px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;color:#14171c}.zrp-add:hover{border-color:#c8102e}.zrp-pv{position:relative;display:inline-block}.zrp-pv img{max-height:84px;max-width:160px;border-radius:8px;border:1px solid #d6d9de;display:block}.zrp-x{position:absolute;top:-8px;right:-8px;width:24px;height:24px;border-radius:50%;border:0;background:#14171c;color:#fff;font-size:12px;cursor:pointer}.zrp-tip{margin:2px 0 0;font-size:12px;color:#8a8f99}@media (pointer:coarse){.zrp-tip{display:none}}html.zi-dk .zrp-add{background:#1e2229;color:#e8e9eb;border-color:#3a404a}'; document.head.appendChild(sc); }
    function useFile(f) {
      if (!f || !/^image\//.test(f.type)) return; var rd = new FileReader();
      rd.onload = function () { var im = new Image(); im.onload = function () { var mx = 1600, sc2 = Math.min(1, mx / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * sc2); c.height = Math.round(im.height * sc2); var cx = c.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, c.width, c.height); cx.drawImage(im, 0, 0, c.width, c.height); var q2 = 0.82, d = c.toDataURL('image/jpeg', q2); while (d.length > 1400000 && q2 > 0.4) { q2 -= 0.12; d = c.toDataURL('image/jpeg', q2); } img = d; pv.querySelector('img').src = d; pv.hidden = false; addB.textContent = 'Change screenshot'; }; im.src = rd.result; };
      rd.readAsDataURL(f);
    }
    addB.onclick = function () { fi.click(); };
    fi.onchange = function () { useFile(fi.files && fi.files[0]); fi.value = ''; };
    v.querySelector('.zrp-x').onclick = function () { img = ''; pv.hidden = true; addB.textContent = 'Add a screenshot'; };
    v.addEventListener('paste', function (e) { var it = (e.clipboardData && e.clipboardData.items) || []; for (var i = 0; i < it.length; i++) if (it[i].type && it[i].type.indexOf('image/') === 0) { e.preventDefault(); useFile(it[i].getAsFile()); return; } });
    go.onclick = function () {
      var text = v.querySelector('#zrpT').value.trim(); if (text.length < 5) { er.textContent = 'Please describe the problem in a few words.'; er.hidden = false; return; }
      go.disabled = true; go.textContent = 'Sending…'; er.hidden = true;
      fetch('/api/report', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ type: type, page: v.querySelector('#zrpW').value, text: text, img: img }) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'Could not send.'); return j; }); })
        .then(function () { box.innerHTML = '<div class="ok"><i><svg class="zic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg></i><h2>Thank you!</h2><p style="color:#5b616b">Your report has been sent. We will look at it soon.</p><div class="ac" style="justify-content:center"><button type="button" class="go">Close</button></div></div>'; box.querySelector('.go').onclick = close; })
        .catch(function (e) { er.textContent = e.message || 'Could not send. Please try again.'; er.hidden = false; go.disabled = false; go.textContent = 'Send report'; });
    };
  };
})();

/* ---------- welcome tour (skippable, reopen from the profile menu) + mock exam "coming soon" ---------- */
(function () {
  'use strict';
  if (window.ZI_TOUR) return;
  var KEY = 'zi-tour-done';
  function ukey() { try { var m = window.ZI && ZI.me && ZI.me(), em = m && m.user && m.user.email; return em ? KEY + ':' + em : KEY; } catch (x) { return KEY; } }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function vis(sel) {
    var list = sel.split('|'), i, j, els, r;
    for (i = 0; i < list.length; i++) { els = document.querySelectorAll(list[i]); for (j = 0; j < els.length; j++) { r = els[j].getBoundingClientRect(); if (r.width > 4 && r.height > 4 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && getComputedStyle(els[j]).visibility !== 'hidden') return els[j]; } }
    return null;
  }
  var STEPS = [
    { t: 'Welcome to Zubayr IELTS', d: 'Free IELTS practice that feels like the real exam. Want a 30-second tour of where everything is?', big: true },
    { s: '.npr .nmore-b', t: 'Practice', d: 'All four skills live here: Listening and Reading tests with real timing, Writing with band scores and corrections, Speaking with feedback, and the Mock exam.' },
    { s: 'a[href="/vocab"]', t: 'Vocabulary', d: 'Your own word cards. Review them with swipes, spin new words for Speaking and Writing, and practise using them.' },
    { s: '.rail a[href="/english"]|a[href="/english"]', t: 'General English', d: 'Short daily practice beyond the tests: real articles, 135 videos, dictation, shadowing, spelling and grammar.' },
    { s: '.rail a[href="/chat"]:not(.nai)', t: 'Chat', d: 'Ask questions, share results and talk to other students and your teacher.' },
    { s: '.nmo .nmore-b', t: 'More', d: 'Free books, the 30-day challenge and the leaderboard.' },
    { s: 'a.ntrk', t: 'Study tracker', d: 'Your daily plan. Answer a few quick questions and get a plan that fits your level, goal and time, with suggested tests for each day. Finished tests are ticked automatically.' },
    { s: 'a.nai', t: 'AI mentor', d: 'Ask anything about IELTS in English, Uzbek or Russian. It knows your recent results, so ask what to practise next.' },
    { s: '#railMe|.top .av|header .av|.av', t: 'Your profile menu', d: 'Dark mode, what’s new, messages to your teacher and Report a problem. You can open this tour again here any time.' },
    { t: 'You’re all set!', d: 'Open your Study tracker to get your daily plan, or start with a Listening test. Good luck with your IELTS!', big: true, last: true }
  ];
  var CSS = '.zt-ov{position:fixed;inset:0;z-index:2147483000;pointer-events:auto}' +
    '.zt-dim{position:fixed;inset:0;background:rgba(14,16,20,.62);backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px);opacity:0;transition:opacity .35s}.zt-ov.on .zt-dim{opacity:1}' +
    '.zt-spot{position:fixed;border-radius:14px;box-shadow:0 0 0 9999px rgba(14,16,20,.62),0 0 0 3px #c8102e,0 0 26px 6px rgba(200,16,46,.45);transition:all .55s cubic-bezier(.2,.9,.25,1);pointer-events:none}' +
    '.zt-card{position:fixed;width:min(360px,calc(100vw - 28px));background:#fff;color:#14171c;border-radius:18px;padding:20px 20px 16px;box-shadow:0 24px 60px -18px rgba(0,0,0,.55);font-family:Inter,system-ui,sans-serif;transition:top .45s cubic-bezier(.2,.9,.25,1),left .45s cubic-bezier(.2,.9,.25,1);animation:ztz .45s cubic-bezier(.2,1.3,.4,1)}' +
    '.zt-card.big{width:min(420px,calc(100vw - 28px));text-align:center;padding:30px 26px 22px}' +
    '@keyframes ztz{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}' +
    '.zt-card h3{margin:0 0 6px;font-size:19px;font-weight:800;letter-spacing:-.01em}.zt-card.big h3{font-size:24px}.zt-card p{margin:0;color:#4b515a;font-size:15px;line-height:1.5}' +
    '.zt-n{font:700 11px Inter,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#c8102e;margin-bottom:6px}' +
    '.zt-dots{display:flex;gap:5px;justify-content:center;margin:16px 0 12px}.zt-dots i{width:6px;height:6px;border-radius:9px;background:#d6d9de;transition:all .3s}.zt-dots i.on{width:18px;background:#c8102e}' +
    '.zt-b{display:flex;gap:8px;align-items:center;justify-content:space-between}.zt-card.big .zt-b{justify-content:center;flex-wrap:wrap}' +
    '.zt-b button{font:700 14px Inter,system-ui,sans-serif;border-radius:11px;padding:10px 16px;cursor:pointer;border:0}' +
    '.zt-go{background:#c8102e;color:#fff}.zt-bk{background:#f1f2f4;color:#14171c}.zt-sk{background:none;color:#6b7280;padding:10px 8px!important}.zt-sk:hover{color:#14171c;text-decoration:underline}' +
    'html.zi-dk .zt-card{background:#1e2229;color:#e8e9eb}html.zi-dk .zt-card p{color:#a8adb5}html.zi-dk .zt-bk{background:#2b3038;color:#e8e9eb}html.zi-dk .zt-dots i{background:#3a404a}html.zi-dk .zt-dots i.on{background:#c8102e}' +
    '.zt-spot::after{content:"";position:absolute;inset:-4px;border-radius:18px;border:2px solid #c8102e;animation:ztPulse 1.6s ease-out infinite}@keyframes ztPulse{0%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(1.18)}}.zt-hit{position:fixed;cursor:pointer;border-radius:14px;transition:all .55s cubic-bezier(.2,.9,.25,1)}.zt-card{animation:none}.zt-card.zt-in h3,.zt-card.zt-in p,.zt-card.zt-in .zt-n,.zt-card.zt-in .zt-hint{animation:ztUp .4s cubic-bezier(.2,.9,.25,1) both}.zt-card.zt-in p{animation-delay:.06s}.zt-card.zt-in .zt-hint{animation-delay:.12s}@keyframes ztUp{from{opacity:0;transform:translateY(8px)}}.zt-hint{display:flex;align-items:center;gap:8px;margin:12px 0 0;font:600 12.5px Inter,system-ui,sans-serif;color:#c8102e}.zt-hint span{width:8px;height:8px;border-radius:50%;background:#c8102e;animation:ztDot 1s ease-in-out infinite}@keyframes ztDot{50%{transform:scale(1.6);opacity:.4}}.zt-card{border:2px solid #14171c;box-shadow:6px 6px 0 #14171c,0 24px 60px -18px rgba(0,0,0,.55)}' +
    '@media (prefers-reduced-motion:reduce){.zt-spot,.zt-card{transition:none;animation:none}}' +
    '.zi-mock .zi-soon{margin-left:auto;font:800 9.5px Inter,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;background:#c8102e;color:#fff;border-radius:6px;padding:3px 6px}';
  var ov = null, idx = 0, onKey = null, onRs = null;
  function css() { if (document.getElementById('zt-css')) return; var st = document.createElement('style'); st.id = 'zt-css'; st.textContent = CSS; document.head.appendChild(st); }
  function end(done) { if (!ov) return; ls(ukey(), '1'); try { fetch('/api/prefs', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ tour: 1 }) }).catch(function () {}); } catch (x) {} var o = ov; ov = null; o.style.transition = 'opacity .25s'; o.style.opacity = '0'; setTimeout(function () { o.remove(); }, 260); removeEventListener('keydown', onKey, true); removeEventListener('resize', onRs); }
  function paint() {
    var st = STEPS[idx], el = st.s ? vis(st.s) : null;
    var spot = ov.querySelector('.zt-spot'), dim = ov.querySelector('.zt-dim'), old = ov.querySelector('.zt-card');
    var c = document.createElement('div'); c.className = 'zt-card' + (st.big || !el ? ' big' : ''); c.setAttribute('role', 'dialog'); c.setAttribute('aria-live', 'polite');
    var n = STEPS.length - 2, num = idx > 0 && !st.last ? '<div class="zt-n">' + idx + ' of ' + n + '</div>' : '';
    c.innerHTML = num + '<h3>' + st.t + '</h3><p>' + st.d + '</p><div class="zt-dots">' + STEPS.map(function (x, i) { return '<i' + (i === idx ? ' class="on"' : '') + '></i>'; }).join('') + '</div>' +
      '<div class="zt-b">' + (idx === 0 ? '<button class="zt-sk" data-z="skip">Skip</button><button class="zt-go" data-z="next">Show me around</button>'
        : st.last ? '<button class="zt-go" data-z="done">Let’s go</button>'
          : '<button class="zt-sk" data-z="skip">Skip tour</button><span style="display:flex;gap:8px"><button class="zt-bk" data-z="back">Back</button><button class="zt-go" data-z="next">' + (idx === STEPS.length - 2 ? 'Finish' : 'Next') + '</button></span>') + '</div>';
    if (old) { old.className = c.className; old.innerHTML = c.innerHTML; c = old; c.classList.remove('zt-in'); void c.offsetWidth; c.classList.add('zt-in'); } else ov.appendChild(c);
    var hit = ov.querySelector('.zt-hit'); if (!hit) { hit = document.createElement('div'); hit.className = 'zt-hit'; hit.setAttribute('data-z', 'next'); ov.appendChild(hit); } hit.style.display = el ? '' : 'none';
    if (el) {
      try { el.scrollIntoView({ block: 'nearest' }); } catch (e) {}
      var r = el.getBoundingClientRect(), p = 6;
      spot.style.display = ''; dim.style.opacity = '0';
      spot.style.left = (r.left - p) + 'px'; spot.style.top = (r.top - p) + 'px'; spot.style.width = (r.width + 2 * p) + 'px'; spot.style.height = (r.height + 2 * p) + 'px';
      hit.style.left = (r.left - p) + 'px'; hit.style.top = (r.top - p) + 'px'; hit.style.width = (r.width + 2 * p) + 'px'; hit.style.height = (r.height + 2 * p) + 'px';
      if (!st.last && idx > 0) c.querySelector('p').insertAdjacentHTML('afterend', '<div class="zt-hint"><span></span>Click the glowing item to continue</div>');
      var cw = c.offsetWidth, ch = c.offsetHeight, gap = 16, L, T;
      if (r.right + gap + cw < innerWidth - 8) { L = r.right + gap; T = Math.min(Math.max(8, r.top + r.height / 2 - ch / 2), innerHeight - ch - 8); }
      else if (r.top - gap - ch > 8) { T = r.top - gap - ch; L = Math.min(Math.max(8, r.left + r.width / 2 - cw / 2), innerWidth - cw - 8); }
      else { T = Math.min(r.bottom + gap, innerHeight - ch - 8); L = Math.min(Math.max(8, r.left + r.width / 2 - cw / 2), innerWidth - cw - 8); }
      c.style.left = L + 'px'; c.style.top = T + 'px';
    } else {
      spot.style.display = 'none'; dim.style.opacity = '1';
      c.style.left = Math.max(14, (innerWidth - c.offsetWidth) / 2) + 'px'; c.style.top = Math.max(14, (innerHeight - c.offsetHeight) / 2) + 'px';
    }
    var go = c.querySelector('.zt-go'); if (go) try { go.focus({ preventScroll: true }); } catch (e) {}
  }
  function start(manual) {
    if (ov || window.ZI_EXAM_ON) return; css();
    if (zqmOk()) return zqmStart(manual);
    ov = document.createElement('div'); ov.className = 'zt-ov';
    ov.innerHTML = '<div class="zt-dim"></div><div class="zt-spot" style="left:0;top:0;width:' + innerWidth + 'px;height:' + innerHeight + 'px;display:none"></div>';
    document.body.appendChild(ov); requestAnimationFrame(function () { ov.classList.add('on'); });
    idx = manual ? 1 : 0;
    ov.addEventListener('click', function (e) {
      var b = e.target.closest('[data-z]'); if (!b) return; var z = b.getAttribute('data-z');
      if (z === 'skip' || z === 'done') end(); else if (z === 'next') { idx = Math.min(STEPS.length - 1, idx + 1); paint(); } else if (z === 'back') { idx = Math.max(manual ? 1 : 0, idx - 1); paint(); }
    });
    onKey = function (e) { if (!ov) return; if (e.key === 'Escape') { e.stopPropagation(); end(); } else if (e.key === 'ArrowRight') { idx = Math.min(STEPS.length - 1, idx + 1); paint(); } else if (e.key === 'ArrowLeft') { idx = Math.max(manual ? 1 : 0, idx - 1); paint(); } };
    onRs = function () { if (ov) paint(); };
    addEventListener('keydown', onKey, true); addEventListener('resize', onRs);
    paint();
  }
  /* mobile: interactive tour, tap the real buttons */
  var zqMST = [
    { big: 1, t: 'Welcome to Zubayr IELTS', d: 'Free IELTS practice that feels like the real exam. Take a 30-second tour?' },
    { s: '.tabs-m', t: 'Practice', d: 'Listening, Reading, Writing and Speaking tests live down here.', a: 'Tap the bar' },
    { s: 'a.icon-btn[href="/chat"]', t: 'Chat', d: 'Ask questions and talk to other students and your teacher.', a: 'Tap the chat icon' },
    { s: 'button.zi-mb', t: 'Menu', d: 'Everything else is in here.', a: 'Tap the menu', pass: 1 },
    { s: 'nav.zi-mp a[href="/vocab"]', t: 'Vocabulary', d: 'Your own word cards. Review them with quick swipes.', a: 'Tap Vocabulary', menu: 1 },
    { s: 'nav.zi-mp a[href="/tracker"]', t: 'Study tracker', d: 'Your daily plan, with tests picked for each day.', a: 'Tap Study tracker', menu: 1 },
    { s: 'nav.zi-mp', t: 'More', d: 'Free books, the 30-day challenge and the leaderboard.', a: 'Tap the menu', menu: 1 },
    { s: 'a[href="/english"]', t: 'General English', d: 'Short daily practice: articles, videos, dictation, shadowing, spelling and grammar.', a: 'Tap General English', menu: 1 },
    { s: 'button.zai-b', t: 'AI mentor', d: 'Ask anything about IELTS in English, Uzbek or Russian.', a: 'Tap the mentor' },
    { s: '#topMe', t: 'Your profile', d: 'Dark mode, messages to your teacher, and this tour again.', a: 'Tap your picture' },
    { big: 1, last: 1, t: 'You’re all set!', d: 'Start your first Listening test now?' }
  ];
  var zqMCSS = '.zt-card.m{animation:none!important;transition:opacity .16s ease!important;left:12px!important;right:12px;width:auto!important;max-width:520px;margin:0 auto;text-align:left;padding:16px 16px 12px}.zt-card.m.big{text-align:center;padding:24px 18px 18px}' +
    '.zt-spot.pulse{animation:ztp 1.5s ease-out infinite}@keyframes ztp{0%{box-shadow:0 0 0 9999px rgba(14,16,20,.62),0 0 0 3px #c8102e,0 0 0 3px rgba(200,16,46,.55)}100%{box-shadow:0 0 0 9999px rgba(14,16,20,.62),0 0 0 3px #c8102e,0 0 0 18px rgba(200,16,46,0)}}' +
    '.zt-tap{display:flex;align-items:center;gap:8px;margin:10px 0 0;font:700 14px Inter,system-ui,sans-serif;color:#c8102e}.zt-tap i{width:9px;height:9px;border-radius:50%;background:#c8102e;animation:ztd .8s ease-in-out infinite alternate}@keyframes ztd{to{transform:scale(1.6);opacity:.5}}' +
    '.zt-card.m .zt-dots{margin:12px 0 10px}.zt-card.m .zt-b button{padding:9px 14px}';
  var zqmi = 0, zqmman = false, zqmt = 0;
  function zqmOk() { return innerWidth < 760 && !!document.querySelector('button.zi-mb'); }
  function zqmMenu(open) { var b = document.querySelector('button.zi-mb'); if (!b) return; var o = b.getAttribute('aria-expanded') === 'true'; if (o !== !!open) b.click(); }
  function zqmEl(st) { if (!st.s) return null; var e = document.querySelector(st.s); if (!e) return null; var r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 ? e : null; }
  function zqmEnd(go) { if (!ov) return; ls(ukey(), '1'); try { fetch('/api/prefs', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ tour: 1 }) }).catch(function () {}); } catch (x) {} zqmMenu(false); var o = ov; ov = null; o.style.transition = 'opacity .25s'; o.style.opacity = '0'; setTimeout(function () { o.remove(); if (go) location.href = '/listening'; }, 260); removeEventListener('resize', onRs); }
  function zqmGo(d) { var n = zqmi + d, lo = zqmman ? 1 : 0; if (n < lo) n = lo; if (n > zqMST.length - 1) n = zqMST.length - 1; if (n === zqmi) return; zqmi = n; zqmPaint(); }
  function zqmPaint() {
    var st = zqMST[zqmi]; clearTimeout(zqmt);
    setTimeout(function () { if (st.s === 'button.zi-mb' || !st.menu) zqmMenu(false); else zqmMenu(true); }, 30);
    var spot = ov.querySelector('.zt-spot'), dim = ov.querySelector('.zt-dim'), c = ov.querySelector('.zt-card'), first = !c;
    if (first) {
      c = document.createElement('div'); c.setAttribute('role', 'dialog'); c.setAttribute('aria-live', 'polite'); c.style.opacity = '0'; ov.appendChild(c);
      var sx = 0; c.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
      c.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50 && zqmi > 0 && !zqMST[zqmi].last) zqmGo(dx < 0 ? 1 : -1); }, { passive: true });
    } else c.style.opacity = '0';
    var n = zqMST.length - 2, num = zqmi > 0 && !st.last ? '<div class="zt-n">' + zqmi + ' of ' + n + '</div>' : '';
    var html = num + '<h3>' + st.t + '</h3><p>' + st.d + '</p>' + (st.a ? '<div class="zt-tap"><i></i>' + st.a + '</div>' : '') + '<div class="zt-dots">' + zqMST.map(function (x, i) { return '<i' + (i === zqmi ? ' class="on"' : '') + '></i>'; }).join('') + '</div>' +
      '<div class="zt-b">' + (zqmi === 0 ? '<button class="zt-sk" data-z="skip">Skip</button><button class="zt-go" data-z="next">Show me around</button>'
        : st.last ? '<button class="zt-sk" data-z="skip">Later</button><button class="zt-go" data-z="listen">Start a Listening test</button>'
          : '<button class="zt-sk" data-z="skip">Skip tour</button><span style="display:flex;gap:8px"><button class="zt-bk" data-z="back">Back</button><button class="zt-go" data-z="next">Next</button></span>') + '</div>';
    var me = zqmi;
    zqmt = setTimeout(function () {
      if (!ov || me !== zqmi) return; var el = zqmEl(st);
      c.className = 'zt-card m' + (st.big ? ' big' : ''); c.innerHTML = html;
      if (el) {
        var r = el.getBoundingClientRect(), p = 6;
        spot.style.display = ''; spot.classList.add('pulse'); dim.style.opacity = '0';
        spot.style.left = (r.left - p) + 'px'; spot.style.top = (r.top - p) + 'px'; spot.style.width = (r.width + 2 * p) + 'px'; spot.style.height = (r.height + 2 * p) + 'px';
        if (r.top + r.height / 2 > innerHeight / 2) { c.style.top = '14px'; c.style.bottom = 'auto'; }
        else { c.style.top = 'auto'; c.style.bottom = '88px'; }
      } else {
        spot.style.display = 'none'; spot.classList.remove('pulse'); dim.style.opacity = '1';
        c.style.bottom = 'auto'; c.style.top = Math.max(14, (innerHeight - c.offsetHeight) / 2) + 'px';
      }
      requestAnimationFrame(function () { c.style.opacity = '1'; });
    }, st.menu ? 330 : (first ? 20 : 160));
  }
  function zqmStart(manual) {
    css(); if (!document.getElementById('zt-cssm')) { var st = document.createElement('style'); st.id = 'zt-cssm'; st.textContent = zqMCSS; document.head.appendChild(st); }
    ov = document.createElement('div'); ov.className = 'zt-ov';
    ov.innerHTML = '<div class="zt-dim"></div><div class="zt-spot" style="left:0;top:0;width:0;height:0;display:none"></div>';
    document.body.appendChild(ov); requestAnimationFrame(function () { ov.classList.add('on'); });
    zqmman = !!manual; zqmi = manual ? 1 : 0;
    ov.addEventListener('click', function (e) {
      e.stopPropagation();
      var b = e.target.closest('[data-z]');
      if (b) { var z = b.getAttribute('data-z'); if (z === 'skip') zqmEnd(); else if (z === 'listen') zqmEnd(true); else if (z === 'next') zqmGo(1); else if (z === 'back') zqmGo(-1); return; }
      if (e.target.closest('.zt-card')) return;
      var st = zqMST[zqmi], el = zqmEl(st); if (!el) return; var r = el.getBoundingClientRect();
      if (e.clientX >= r.left - 8 && e.clientX <= r.right + 8 && e.clientY >= r.top - 8 && e.clientY <= r.bottom + 8) { if (st.pass) { zqmi++; zqmPaint(); } else zqmGo(1); }
    });
    ['pointerdown', 'mousedown', 'touchstart'].forEach(function (t) { ov.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true }); });
    var lw = innerWidth; onRs = function () { if (ov && innerWidth !== lw) { lw = innerWidth; zqmPaint(); } }; addEventListener('resize', onRs);
    zqmPaint();
  }
  window.ZI_TOUR = start;
  var appPage = function () { return !/^\/(tests|login|signup|privacy|terms)(\/|$|\.)/.test(location.pathname) && !!document.querySelector('a[href="/vocab"]'); };
  /* first visit only; never forced */
  (function wait(n) { var m = null; try { m = window.ZI && ZI.me && ZI.me(); } catch (x) {} if (!(m && m.user) && n < 20) return setTimeout(function () { wait(n + 1); }, 400); if (ls(ukey()) && !ls(ukey() + ':s')) { ls(ukey() + ':s', '1'); fetch('/api/prefs', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ tour: 1 }) }).catch(function () {}); }
    if (ls(ukey()) || !appPage()) return; fetch('/api/prefs', { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (pf) { if (pf && pf.tour) { ls(ukey(), '1'); return; } if (!document.querySelector('.zl-ov,.wx-on,.zpp,.tkm')) start(false); }).catch(function () {}); })(0);
  /* mock exam: shown in the menu as coming soon */
  function mock() {
    if (!appPage() || document.querySelector('.zi-mock')) return;
    var side = Array.prototype.slice.call(document.querySelectorAll('a[href="/vocab"]')).map(function (a) { return a.parentElement; }).filter(function (p) { return p && p.querySelector('a[href="/speaking"]'); })[0];
    if (!side) return; css();
    var adm = side.querySelector('a[href="/admin"]'); if (adm) adm.style.display = 'none';
    var bk = null, sp = side.querySelector('a[href="/speaking"]');
    var a = document.createElement('a'); a.href = '#mock'; a.className = 'zi-mock'; a.setAttribute('role', 'button');
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>Mock exam<span class="zi-soon">Soon</span>';
    a.addEventListener('click', function (e) { e.preventDefault(); soon(); });
    if (bk) bk.insertAdjacentElement('beforebegin', a); else sp.insertAdjacentElement('afterend', a);
  }
  function soon() {
    css(); var o = document.createElement('div'); o.className = 'zt-ov on';
    o.innerHTML = '<div class="zt-dim" style="opacity:1"></div><div class="zt-card big" role="dialog"><div class="zt-n">Coming soon</div><h3>Full mock exam</h3><p>A complete IELTS mock: Listening, Reading, Writing and Speaking with an examiner who asks you the questions, in real exam conditions. It is under development and will be ready soon.</p><div class="zt-b" style="margin-top:18px"><button class="zt-go" data-z="ok">OK</button></div></div>';
    document.body.appendChild(o); var c = o.querySelector('.zt-card'); c.style.left = Math.max(14, (innerWidth - c.offsetWidth) / 2) + 'px'; c.style.top = Math.max(14, (innerHeight - c.offsetHeight) / 2) + 'px';
    o.addEventListener('click', function (e) { if (e.target.closest('[data-z]') || e.target.classList.contains('zt-dim')) o.remove(); });
  }
  window.ZI_MOCK_SOON = soon;
  mock(); var mt = null; new MutationObserver(function () { clearTimeout(mt); mt = setTimeout(mock, 200); }).observe(document.body, { childList: true, subtree: true });
})();


;(function () {
  /* first visit: ask the student to choose a study plan */
  if (window.ZI_PLANPICK) return; window.ZI_PLANPICK = 1; return; /* plan questions now asked in the Study tracker */
  try { var st = JSON.parse(localStorage.getItem('ielts-habits-v2') || 'null'); if ((st && st.state && st.state.plan) || localStorage.getItem('zi-plan-ask') === '1') return; } catch (e) { return; }
  var P = [['light', 'Light', '1 h'], ['bal', 'Standard', '2 h', 1], ['stu', 'Studious', '3 h'], ['int', 'Intensive', '4 h'], ['beast', 'Beast', '6+ h'], ['exam', 'Exam soon', '3 h'], ['gen', 'General English', '1.5 h']];
  function show() {
    if (!document.querySelector('.rail') || document.querySelector('.zpp')) return;
    var cs = document.createElement('style'); cs.textContent = '.zpp{position:fixed;inset:0;z-index:3000;display:grid;place-items:center;padding:16px;background:rgba(20,23,28,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}.zpp-c{width:min(560px,100%);background:#fff;color:#14171c;border-radius:20px;padding:22px;font-family:Inter,system-ui,sans-serif;box-shadow:0 30px 70px -25px rgba(0,0,0,.5)}.zpp-c h2{margin:0 0 4px;font-size:21px}.zpp-c p{margin:0 0 16px;color:#6b7280;font-size:14px}.zpp-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}.zpp-g a{display:flex;justify-content:space-between;align-items:center;border:1.5px solid #e3e5e8;border-radius:12px;padding:12px 14px;text-decoration:none;color:inherit;font-weight:700;font-size:14.5px}.zpp-g a:hover{border-color:#c8102e}.zpp-g a em{font-style:normal;color:#c8102e;font-size:12.5px}.zpp-g a.rec{border-color:#c8102e;background:rgba(200,16,46,.05)}.zpp-l{display:block;margin:14px auto 0;border:0;background:none;color:#8a9099;font:600 13px Inter,system-ui,sans-serif;cursor:pointer}html.zi-dk .zpp-c{background:#1c2027;color:#e4e6ea}html.zi-dk .zpp-g a{border-color:#2d333c}';
    document.head.appendChild(cs);
    var o = document.createElement('div'); o.className = 'zpp'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
    var QQ = [
      ['f', 'What is your band now?', 'A guess is fine.', [['4_5', '4.5 or lower'], ['5_0', '5.0'], ['5_5', '5.5'], ['6_0', '6.0'], ['6_5', '6.5'], ['7_0', '7.0'], ['7_5', '7.5'], ['8_0', '8.0'], ['8_5', '8.5'], ['', 'Not sure']]],
      ['g', 'What band do you need?', '', [['5_5', '5.5'], ['6_0', '6.0'], ['6_5', '6.5'], ['7_0', '7.0'], ['7_5', '7.5'], ['8_0', '8.0'], ['8_5', '8.5'], ['9_0', '9.0']]],
      ['t', 'How much time can you study each day?', '', [['60', '1 hour'], ['120', '2 hours'], ['180', '3 hours'], ['240', '4 hours'], ['360', '6+ hours']]],
      ['w', 'Which part feels hardest?', '', [['L', 'Listening'], ['R', 'Reading'], ['W', 'Writing'], ['S', 'Speaking'], ['', 'Not sure']]],
      ['e', 'When is your exam?', '', [['1', 'Within a month'], ['0', 'In 1\u20133 months'], ['0', 'Later / not booked']]]
    ], step = 0, ans = {};
    function done() { try { localStorage.setItem('zi-plan-ask', '1'); } catch (x) {} location.href = '/tracker?q=' + ['f', 'g', 't', 'w', 'e'].map(function (k) { return ans[k] || ''; }).join('.'); }
    function later() { try { localStorage.setItem('zi-plan-ask', '1'); } catch (x) {} o.remove(); }
    function paint() {
      var Q = QQ[step];
      o.innerHTML = '<div class="zpp-c"><div class="zpp-top"><span>Your study plan \u00b7 ' + (step + 1) + ' of ' + QQ.length + '</span><button type="button" class="zpp-x" data-later>Later</button></div><div class="zpp-bar"><i style="width:' + Math.round(step / QQ.length * 100) + '%"></i></div><h2>' + Q[1] + '</h2>' + (Q[2] ? '<p>' + Q[2] + '</p>' : '<p>We\u2019ll build a daily plan from your answers.</p>') + '<div class="zpp-o">' + Q[3].map(function (op) { return '<button type="button" data-a="' + op[0] + '">' + op[1] + '</button>'; }).join('') + '</div><div class="zpp-f">' + (step ? '<button type="button" class="zpp-l" data-back>\u2190 Back</button>' : '<span></span>') + '<button type="button" class="zpp-l" data-skip>Skip this question</button></div></div>';
    }
    o.addEventListener('click', function (ev) {
      var t = ev.target.closest('button'); if (!t) return;
      if (t.hasAttribute('data-later')) return later();
      if (t.hasAttribute('data-back')) { step = Math.max(0, step - 1); return paint(); }
      if (t.hasAttribute('data-a')) ans[QQ[step][0]] = t.getAttribute('data-a');
      if (t.hasAttribute('data-a') || t.hasAttribute('data-skip')) { step++; if (step >= QQ.length) return done(); paint(); }
    });
    var cs2 = document.createElement('style'); cs2.textContent = '.zpp-top{display:flex;justify-content:space-between;align-items:center;font:600 12px Inter,system-ui,sans-serif;color:#8a9099;margin-bottom:8px}.zpp-x{border:0;background:none;color:#6b7280;font:600 13px Inter,system-ui,sans-serif;cursor:pointer;padding:4px 8px;border-radius:8px}.zpp-x:hover{color:#c8102e}.zpp-bar{height:4px;background:#eceef1;border-radius:99px;overflow:hidden;margin-bottom:16px}.zpp-bar i{display:block;height:100%;background:#c8102e;transition:width .3s}.zpp-o{display:flex;flex-wrap:wrap;gap:8px}.zpp-o button{border:1.5px solid #e3e5e8;background:#fff;border-radius:99px;padding:10px 16px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;color:#14171c}.zpp-o button:hover{border-color:#c8102e;color:#c8102e}.zpp-f{display:flex;justify-content:space-between;margin-top:16px}.zpp-f .zpp-l{margin:0}html.zi-dk .zpp-o button{background:#1c2027;color:#e4e6ea;border-color:#2d333c}html.zi-dk .zpp-bar{background:#2d333c}';
    document.head.appendChild(cs2);
    paint(); document.body.appendChild(o);
  }
  setTimeout(show, 1500);
})();

;(function () {
  /* owner panel: upload new tests (audio + PDF) as hidden drafts */
  if (!/^\/admin/.test(location.pathname) || window.ZI_UP) return; window.ZI_UP = 1;
  var CH = 1048576;
  function api(path, body) { return fetch(path, { method: body ? 'POST' : 'GET', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'Error'); return j; }); }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mb(n) { return (n / 1048576).toFixed(1) + ' MB'; }
  var cs = document.createElement('style'); cs.textContent = '.zup{margin:0 0 18px;border:1.5px solid #14171c;border-radius:16px;padding:16px;background:#fff;font-family:Inter,system-ui,sans-serif}.zup-h{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.zup-h b{font-size:16px}.zup-f{display:none;margin-top:14px;gap:10px;flex-wrap:wrap;align-items:flex-end}.zup.open .zup-f{display:flex}.zup label{display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:600;color:#6b7280}.zup input,.zup select{border:1.5px solid #dcdad3;border-radius:10px;padding:8px 10px;font:inherit;font-size:14px;background:#fff;color:#14171c}.zup-bar{height:6px;border-radius:99px;background:#eceef1;overflow:hidden;margin-top:12px;display:none}.zup-bar i{display:block;height:100%;width:0;background:#c8102e;transition:width .2s}.zup-msg{font-size:13px;color:#6b7280;margin-top:8px}.zup-l{margin-top:14px;display:grid;gap:8px}.zup-it{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border:1px solid #eceef1;border-radius:12px;font-size:13.5px}.zup-it a{color:#c8102e}.zup-it small{color:#8a9099}.zup-it button{border:0;background:none;color:#8a9099;cursor:pointer}html.zi-dk .zup,html.zi-dk .zup input,html.zi-dk .zup select{background:#1c2027;color:#e4e6ea;border-color:#2d333c}html.zi-dk .zup-it{border-color:#2d333c}';
  document.head.appendChild(cs);
  var box = document.createElement('section'); box.className = 'zup';
  box.innerHTML = '<div class="zup-h"><b>Upload a new test</b><button type="button" class="btn red sm" data-t>Upload new test</button></div>' +
    '<div class="zup-f"><label>Type<select data-k><option value="mixed">Full test (several skills)</option><option value="listening">Listening</option><option value="reading">Reading</option><option value="writing">Writing</option><option value="speaking">Speaking</option></select></label><label style="flex:1;min-width:180px">Name<input data-n placeholder="e.g. Cambridge 19 Test 2"></label><label style="flex:2;min-width:220px">Files (audio, PDF, images, Word)<input data-f type="file" multiple accept="audio/*,.pdf,image/*,.doc,.docx,.txt"></label><button type="button" class="btn sm" data-go>Upload</button></div>' +
    '<div class="zup-bar"><i></i></div><div class="zup-msg">Uploads stay hidden from students. Then tell Claude “build the new test” and attach the PDF in the chat.</div><div class="zup-l"></div>';
  box.querySelector('[data-t]').onclick = function () { box.classList.toggle('open'); };
  var bar = box.querySelector('.zup-bar'), bi = bar.querySelector('i'), msg = box.querySelector('.zup-msg'), L = box.querySelector('.zup-l');
  function list() { api('/api/admin/up/list').then(function (j) { L.innerHTML = (j.uploads || []).map(function (u) { return '<div class="zup-it"><span><b>' + esc(u.title) + '</b> <small>' + esc(u.kind) + ' · ' + new Date(u.at).toLocaleDateString('en-GB') + ' · ' + (u.status === 'live' ? 'live' : 'draft') + '</small><br>' + (u.files || []).map(function (f) { return '<a href="/up/' + u.id + '/' + esc(f.name) + '" target="_blank">' + esc(f.name) + '</a> <small>' + mb(f.size) + '</small>'; }).join(' · ') + '</span><button type="button" data-del="' + u.id + '" title="Delete">✕</button></div>'; }).join(''); }).catch(function () {}); }
  L.addEventListener('click', function (e) { var b = e.target.closest('[data-del]'); if (!b) return; if (b.getAttribute('data-arm') !== '1') { b.setAttribute('data-arm', '1'); b.textContent = 'Tap again to delete'; return; } api('/api/admin/up/delete', { id: b.getAttribute('data-del') }).then(list); });
  function b64(buf) { var s = '', u = new Uint8Array(buf); for (var i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); }
  box.querySelector('[data-go]').onclick = function () {
    var files = Array.prototype.slice.call(box.querySelector('[data-f]').files), title = box.querySelector('[data-n]').value.trim(), kind = box.querySelector('[data-k]').value;
    if (!files.length) { msg.textContent = 'Choose at least one file.'; return; }
    var total = files.reduce(function (a, f) { return a + f.size; }, 0), done = 0, btn = this; btn.disabled = true; bar.style.display = 'block';
    api('/api/admin/up/start', { kind: kind, title: title || files[0].name }).then(function (j) {
      var id = j.id, fi = 0;
      function nextFile() {
        if (fi >= files.length) { msg.textContent = '✓ Uploaded. Now tell Claude “build the new test” and attach the PDF in the chat.'; btn.disabled = false; bi.style.width = '100%'; list(); return; }
        var f = files[fi], n = Math.max(1, Math.ceil(f.size / CH)), i = 0, name = f.name.replace(/[^A-Za-z0-9._-]/g, '_');
        function nextChunk() {
          if (i >= n) { fi++; return nextFile(); }
          f.slice(i * CH, (i + 1) * CH).arrayBuffer().then(function (buf) {
            return api('/api/admin/up/chunk', { id: id, name: name, type: f.type, size: f.size, i: i, n: n, data: b64(buf) }).then(function () { done += buf.byteLength; bi.style.width = Math.round(done / total * 100) + '%'; msg.textContent = 'Uploading ' + f.name + ' … ' + Math.round(done / total * 100) + '%'; i++; nextChunk(); });
          }).catch(function (e) { msg.textContent = 'Upload failed: ' + e.message + '. Try again.'; btn.disabled = false; });
        }
        nextChunk();
      }
      nextFile();
    }).catch(function (e) { msg.textContent = 'Could not start: ' + e.message; btn.disabled = false; });
  };
  var listed = false;
  (window.ziObs=window.ziObs||function(f){f();new MutationObserver(f).observe(document.documentElement,{childList:true,subtree:true});})(function () { if (document.body.contains(box)) return; var mn = document.getElementById('main') || document.querySelector('main'); if (!mn || !mn.children.length) return; mn.insertBefore(box, mn.firstChild); if (!listed) { listed = true; list(); } });
})();

;(function () {
  /* owner panel: transcribe Listening audio with timestamps */
  if (!/^\/admin/.test(location.pathname) || window.ZI_TXB) return; window.ZI_TXB = 1;
  var box = document.createElement('section'); box.className = 'zup';
  box.innerHTML = '<div class="zup-h"><b>Transcribe Listening tests</b><span style="display:flex;gap:8px;align-items:center"><select data-v style="border:1.5px solid #dcdad3;border-radius:10px;padding:7px 10px;font:inherit"><option value="1">Volume 1</option><option value="2">Volume 2</option><option value="3">Volume 3</option></select><button type="button" class="btn red sm" data-go>Start</button></span></div><div class="zup-bar" style="display:block"><i></i></div><div class="zup-msg">Adds a timestamp to every line of the transcripts, so students can tap a line to play the recording from there. Keep this page open until it finishes (about 1–2 minutes per test).</div>';
  var bi = box.querySelector('.zup-bar i'), msg = box.querySelector('.zup-msg');
  function post(b) { return fetch('/api/admin/transcribe', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) }).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'Error'); return j; }); }); }
  box.querySelector('[data-go]').onclick = function () {
    var vol = box.querySelector('[data-v]').value, btn = this, tests = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], ti = 0; btn.disabled = true;
    function nextTest() {
      if (ti >= tests.length) { msg.textContent = '✓ Volume ' + vol + ' is transcribed. Open any test, finish or review it, and tap a line in the transcript.'; bi.style.width = '100%'; btn.disabled = false; return; }
      var t = 'listening-' + vol + '-' + tests[ti];
      (function step(from) {
        post({ test: t, from: from, per: 3 }).then(function (j) {
          var frac = (ti + (j.total ? j.next / j.total : 1)) / tests.length; bi.style.width = Math.round(frac * 100) + '%';
          msg.textContent = 'Test ' + tests[ti] + ': part ' + j.next + ' of ' + j.total + ' …';
          if (j.done) { ti++; nextTest(); } else step(j.next);
        }).catch(function (e) { msg.textContent = 'Test ' + tests[ti] + ': ' + e.message + ' — skipping.'; ti++; setTimeout(nextTest, 800); });
      })(0);
    }
    nextTest();
  };
  (window.ziObs=window.ziObs||function(f){f();new MutationObserver(f).observe(document.documentElement,{childList:true,subtree:true});})(function () { if (document.body.contains(box)) return; var up = document.querySelector('.zup'); var mn = document.getElementById('main'); if (up && up !== box) up.insertAdjacentElement('afterend', box); else if (mn && mn.children.length) mn.insertBefore(box, mn.firstChild); });
})();

;(function () {
  /* owner panel: collapsible boxes */
  if (!/^\/admin/.test(location.pathname) || window.ZI_ZUPC) return; window.ZI_ZUPC = 1;
  var cs = document.createElement('style');
  cs.textContent = '.zup .zup-h b{cursor:pointer;user-select:none;display:flex;align-items:center;gap:6px}.zup .zup-h b:after{content:"";width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);margin:0 0 4px 8px;transition:transform .2s;opacity:.55}.zup.zupc .zup-h b:after{transform:rotate(-45deg);margin:0 0 0 6px}.zup.zupc>*:not(.zup-h){display:none!important}.zup.zupc{padding-top:14px;padding-bottom:14px}';
  document.head.appendChild(cs);
  function key(b) { return 'zi-zupc:' + b.textContent.replace(/[^a-z]/gi, '').slice(0, 30); }
  (window.ziObs=window.ziObs||function(f){f();new MutationObserver(f).observe(document.documentElement,{childList:true,subtree:true});})(function () {
    document.querySelectorAll('.zup').forEach(function (bx) {
      if (bx.dataset.zc) return; var b = bx.querySelector('.zup-h b'); if (!b) return;
      bx.dataset.zc = 1; var k = key(b), v = null; try { v = localStorage.getItem(k); } catch (e) {}
      if (v !== '0') bx.classList.add('zupc');
      b.addEventListener('click', function () { var c = bx.classList.toggle('zupc'); try { localStorage.setItem(k, c ? '1' : '0'); } catch (e) {} });
    });
  });
})();

;(function () {
  /* before leaving a finished test: gently ask about the analysis (once) */
  if (!/^\/tests\//.test(location.pathname) || window.ZI_ANQ) return; window.ZI_ANQ = 1;
  var asked = false, armed = false, open = false;
  function done() { var b = Array.prototype.filter.call(document.querySelectorAll('button,a'), function (x) { return /^\s*Take again\s*$/.test(x.textContent); })[0]; return !!(b && b.offsetParent); }
  var st = document.createElement('style');
  st.textContent = '.zanq{position:fixed;inset:0;z-index:400;background:rgba(20,23,28,.38);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);display:grid;place-items:center;padding:18px;animation:zanqF .2s ease}@keyframes zanqF{from{opacity:0}}' +
    '.zanq-b{position:relative;background:#fffdf9;border:2px solid #14171c;border-radius:22px;box-shadow:0 5px 0 #14171c,0 30px 70px -20px rgba(20,23,28,.5);max-width:400px;width:100%;padding:26px 24px 20px;text-align:center;font-family:Inter,system-ui,sans-serif;color:#14171c;animation:zanqIn .25s cubic-bezier(.22,1,.36,1)}@keyframes zanqIn{from{opacity:0;transform:translateY(10px) scale(.97)}}' +
    '.zanq-i{width:58px;height:58px;margin:0 auto 14px;border-radius:18px;background:#f4f2ec;display:grid;place-items:center;font-size:28px}' +
    '.zanq-b h3{margin:0 0 8px;font-size:21px;font-weight:800;letter-spacing:-.01em}.zanq-b p{margin:0 0 18px;font-size:14.5px;line-height:1.55;color:#5b5850}' +
    '.zanq-a{display:grid;gap:8px}.zanq-a button{border:2px solid #14171c;border-radius:14px;padding:12px;font:700 15px Inter,system-ui,sans-serif;cursor:pointer}.zanq-y{background:#c8102e;border-color:#c8102e!important;color:#fff}.zanq-n{background:#fff;color:#14171c}.zanq-a button:hover{filter:brightness(.96)}' +
    '.zanq-x{position:absolute;top:10px;right:12px;border:0;background:none;font-size:20px;color:#9a968c;cursor:pointer}' +
    'html.zi-dk .zanq-b{background:#181b20;border-color:#3a414b;color:#eef0f3;box-shadow:0 5px 0 #0b0d10,0 30px 70px -20px rgba(0,0,0,.7)}html.zi-dk .zanq-i{background:#22262d}html.zi-dk .zanq-b p{color:#b8bdc5}html.zi-dk .zanq-n{background:#22262d;color:#eef0f3;border-color:#3a414b!important}' +
    '.zanq{background:rgba(14,16,20,.42);-webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2)}.zanq-b{max-width:380px;padding:28px 26px 22px;border:1px solid rgba(20,23,28,.1);border-radius:24px;box-shadow:0 1px 2px rgba(20,23,28,.06),0 30px 80px -24px rgba(20,23,28,.55);text-align:left}' +
    '.zanq-i{width:44px;height:44px;margin:0 0 16px;border-radius:14px;background:#fdecee;color:#c8102e;font-size:0}.zanq-i svg{width:22px;height:22px}' +
    '.zanq-b h3{font-size:19px;margin:0 0 6px}.zanq-b p{font-size:14px;color:#6b6860;margin:0 0 22px}' +
    '.zanq-a{grid-template-columns:1fr 1fr;gap:10px}.zanq-a button{border:1px solid #e3dfd6;border-radius:12px;padding:11px 12px;font-size:14px;font-weight:650;transition:background .15s,transform .1s}.zanq-a button:active{transform:scale(.98)}.zanq-a button:hover{filter:none}' +
    '.zanq-n{background:#fff;color:#14171c}.zanq-n:hover{background:#f4f2ec}.zanq-y{background:#14171c;border-color:#14171c!important;color:#fff}.zanq-y:hover{background:#c8102e;border-color:#c8102e!important}' +
    '.zanq-x{top:16px;right:16px;width:30px;height:30px;border-radius:50%;font-size:14px;color:#9a968c;display:grid;place-items:center}.zanq-x:hover{background:#f4f2ec;color:#14171c}' +
    'html.zi-dk .zanq-b{background:#181b20;border-color:#2d333c;box-shadow:0 30px 80px -24px rgba(0,0,0,.8)}html.zi-dk .zanq-i{background:#2a1b20;color:#ff5a6e}html.zi-dk .zanq-b p{color:#a9afb8}html.zi-dk .zanq-n{background:#22262d;border-color:#2d333c!important;color:#eef0f3}html.zi-dk .zanq-y{background:#eef0f3;color:#14171c;border-color:#eef0f3!important}html.zi-dk .zanq-y:hover{background:#c8102e;color:#fff;border-color:#c8102e!important}html.zi-dk .zanq-x:hover{background:#22262d;color:#eef0f3}';
  document.head.appendChild(st);
  function ask(go) {
    if (open) return; open = true; asked = true;
    var w = document.createElement('div'); w.className = 'zanq';
    w.innerHTML = '<div class="zanq-b" role="dialog" aria-modal="true"><button class="zanq-x" aria-label="Close">✕</button><div class="zanq-i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/><path d="M8.5 11h5M11 8.5v5"/></svg></div><h3>Have you done your analysis?</h3><p>This is where your band actually goes up: see why each wrong answer was wrong, find it in the transcript and save new words.</p><div class="zanq-a"><button class="zanq-n" data-go>Yes, I’m done</button><button class="zanq-y" data-stay>Not yet</button></div></div>';
    document.body.appendChild(w);
    function close() { open = false; w.remove(); }
    w.addEventListener('click', function (e) {
      if (e.target.closest('[data-go]')) { close(); go(); }
      else if (e.target === w || e.target.closest('[data-stay]') || e.target.closest('.zanq-x')) close();
    });
  }
  /* links that leave the test */
  document.addEventListener('click', function (e) {
    if (asked || !done()) return;
    var a = e.target.closest('a[href]'); if (!a || a.target === '_blank' || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var u; try { u = new URL(a.href, location.href); } catch (er) { return; }
    if (u.origin === location.origin && u.pathname === location.pathname) return;
    e.preventDefault(); e.stopPropagation(); ask(function () { location.href = u.href; });
  }, true);
  /* back button / back arrow */
  function arm() { if (armed || asked || !done()) return; armed = true; try { history.pushState({ zanq: 1 }, '', location.href); } catch (e) {} }
  new MutationObserver(arm).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(arm, 1500);
  window.addEventListener('popstate', function () {
    if (!armed || asked) return;
    ask(function () { history.go(-2); });
    try { history.pushState({ zanq: 1 }, '', location.href); } catch (e) {}
  });
})();

;(function () {
  /* icons for test dialogs + nicer confirm() everywhere */
  if (window.ZI_DLG) return; window.ZI_DLG = 1;
  var S = function (p) { return '<svg class="zic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var IC = { send: S('<path d="M4 12 20 4l-4 16-4-7z"/><path d="m12 13 8-9"/>'), pause: S('<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>'), clock: S('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'), again: S('<path d="M4 12a8 8 0 0 1 14-5.3L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5.3L4 15"/><path d="M4 20v-5h5"/>'), play: S('<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/>'), copy: S('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'), alert: S('<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>'), trash: S('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>') };
  function pick(t) { t = (t || '').toLowerCase(); return /submit/.test(t) ? 'send' : /paus/.test(t) ? 'pause' : /time/.test(t) ? 'clock' : /again|reset|restart/.test(t) ? 'again' : /play/.test(t) ? 'play' : /copy/.test(t) ? 'copy' : /delete|remove|clear/.test(t) ? 'trash' : 'alert'; }
  function decorate() { var m = document.getElementById('modal'), h = document.getElementById('mTitle'); if (!m || !h) return; var k = pick(h.textContent), ic = m.querySelector('.zd-i'); if (ic && ic.dataset.k === k) return; if (!ic) { ic = document.createElement('div'); ic.className = 'zd-i'; m.insertBefore(ic, m.firstChild); } ic.dataset.k = k; ic.innerHTML = IC[k]; }
  new MutationObserver(decorate).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
  /* confirm(): show our dialog; on Yes, repeat the same click */
  var last = null, lastT = 0, pass = false, nat = window.confirm.bind(window);
  document.addEventListener('click', function (e) { if (!pass) { last = e.target; lastT = Date.now(); } }, true);
  window.confirm = function (msg) {
    if (pass) { pass = false; return true; }
    var el = last; if (!el || Date.now() - lastT > 1500 || !el.isConnected) return nat(msg);
    var w = document.createElement('div'); w.className = 'zdlg'; w.style.cssText = 'position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:18px';
    var txt = String(msg || 'Are you sure?'), k = pick(txt);
    w.innerHTML = '<div class="zdlg-b" role="dialog" aria-modal="true"><div class="zd-i">' + IC[k] + '</div><h3></h3><div class="zdlg-a"><button type="button" class="gh" data-n>Cancel</button><button type="button" class="' + (k === 'trash' ? 'dg' : '') + '" data-y>' + (k === 'trash' ? 'Delete' : 'Yes, continue') + '</button></div></div>';
    w.querySelector('h3').textContent = txt;
    document.body.appendChild(w); w.querySelector('[data-y]').focus();
    w.addEventListener('click', function (e) {
      if (e.target.closest('[data-y]')) { w.remove(); pass = true; try { el.click(); } finally { setTimeout(function () { pass = false; }, 0); } }
      else if (e.target === w || e.target.closest('[data-n]')) w.remove();
    });
    return false;
  };
})();


;(function () { /* ZI_TGB: promote the Telegram bot in three places */
  if (window.ZI_TGB || !/^\/(writing)?$/.test(location.pathname)) return; window.ZI_TGB = 1;
  var BOT = 'https://t.me/zubayr_ielts_bot';
  var ICO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="9" width="16" height="11" rx="3"/><path d="M12 5.5v3.5"/><circle cx="12" cy="4.5" r="1"/><circle cx="9" cy="14" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="14" r="1.2" fill="currentColor" stroke="none"/><path d="M9.5 17.2h5"/></svg>';
  var st = document.createElement('style');
  st.textContent = '.ztgb{display:flex;align-items:center;gap:16px;margin:16px 0;padding:16px 18px;border:1px solid #e6e8eb;border-radius:16px;background:#fff;position:relative}' +
    '.ztgb-ic{width:46px;height:46px;border-radius:14px;background:#c8102e;color:#fff;display:grid;place-items:center;flex:none}.ztgb-ic svg{width:26px;height:26px}' +
    '.ztgb-t{flex:1;min-width:0}.ztgb-t b{display:block;font-size:16px;color:#14171c}.ztgb-t span{display:block;font-size:14px;color:#5b6270;margin-top:2px}' +
    '.ztgb-a{display:flex;gap:8px;flex:none}.ztgb-a a{display:inline-flex;align-items:center;height:38px;padding:0 14px;border-radius:10px;font:600 14px Inter,system-ui,sans-serif;text-decoration:none;white-space:nowrap}' +
    '.ztgb-a .p{background:#14171c;color:#fff}.ztgb-a .s{border:1px solid #d6d9de;color:#14171c;background:#fff}' +
    '.ztgb-x{position:absolute;top:6px;right:8px;border:0;background:none;color:#9aa2ad;font-size:18px;cursor:pointer;line-height:1}' +
    '@media (max-width:700px){.ztgb{flex-wrap:wrap}.ztgb-a{width:100%}.ztgb-a a{flex:1;justify-content:center}}' +
    'html.zi-dk .ztgb{background:#171a20!important;border-color:#262b33!important}html.zi-dk .ztgb-t b{color:#e6e8eb!important}html.zi-dk .ztgb-t span{color:#9aa2ad!important}html.zi-dk .ztgb-a .s{background:#1f232b!important;color:#e6e8eb!important;border-color:#323843!important}html.zi-dk .ztgb-a .p{background:#e6e8eb!important;color:#14171c!important}' +
    '.zad-tg{display:flex;align-items:center;gap:8px;margin:0 12px 10px;padding:8px 12px;border-radius:12px;background:#f6f7f8;font:13px/1.4 Inter,system-ui,sans-serif;color:#5b6270}.zad-tg a{color:#c8102e;font-weight:600;text-decoration:none}html.zwt-dark .zad-tg{background:#262b33!important;color:#9aa2ad!important}';
  document.head.appendChild(st);
  function banner(title, text, key) {
    var d = document.createElement('div'); d.className = 'ztgb' + (key ? ' ztgb-' + key : '');
    d.innerHTML = '<span class="ztgb-ic">' + ICO + '</span><div class="ztgb-t"><b>' + title + '</b><span>' + text + '</span></div><div class="ztgb-a"><a class="p" href="' + BOT + '" target="_blank" rel="noopener">Open the bot</a><a class="s" href="/leaderboard">Link my account</a></div>' + (key ? '<button class="ztgb-x" type="button" aria-label="Hide">×</button>' : '');
    var x = d.querySelector('.ztgb-x'); if (x) x.onclick = function () { try { localStorage.setItem('zi-tgb-' + key, '1'); } catch (e) {} d.remove(); };
    return d;
  }
  var NEWU = null; fetch('/api/me', { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (j) { var c = j && j.user && +j.user.created; NEWU = !!c && (Date.now() - c) < 7 * 86400000; place(); }).catch(function () { NEWU = false; });
  function hidden(k) { try { return localStorage.getItem('zi-tgb-' + k) === '1'; } catch (e) { return false; } }
  function place() {
    var path = location.pathname, m = document.querySelector('main');
    if (path === '/' && m && !m.querySelector('.ztgb') && !hidden('home') && NEWU === true) {
      var g = m.querySelector('.goal'); if (g) g.parentNode.insertBefore(banner('Your IELTS helper on Telegram', 'Ask the AI tutor any question, get your essay checked, see your scores, and get a daily word with a quiz.', 'home'), g.nextSibling);
    }
    if (false) {
      var f = m.firstElementChild; if (f) f.parentNode.insertBefore(banner('Review reminders on Telegram', 'Link your account and the bot will remind you when words are due, plus send a word of the day with a quick quiz.', 'vocab'), f.nextSibling);
    }
    var z = document.querySelector('.zad'); if (z && !z.querySelector('.zad-tg')) { var f2 = z.querySelector('.zad-pg[data-p="a"] .zad-f'); if (f2) { var n = document.createElement('div'); n.className = 'zad-tg'; n.innerHTML = 'Also on Telegram: <a href="' + BOT + '" target="_blank" rel="noopener">@zubayr_ielts_bot</a>'; f2.parentNode.insertBefore(n, f2); } }
  }
  var t = null; new MutationObserver(function () { clearTimeout(t); t = setTimeout(place, 300); }).observe(document.documentElement, { childList: true, subtree: true });
  place();
})();


;(function () {
  /* Skip the CD instructions at the start of some recordings */
  var SKIP = { 'listening-3/test-2': 15, 'listening-3/test-3': 18, 'listening-3/test-4': 22, 'listening-3/test-8': 12, 'listening-2/test-10': 12 };
  var mm = location.pathname.match(/^\/tests\/(listening-\d+\/test-\d+)/); if (!mm || !SKIP[mm[1]] || window.ZI_SKIP) return; window.ZI_SKIP = 1;
  var S = SKIP[mm[1]];
  function hook(a) { if (a.zskip) return; a.zskip = 1; var fix = function () { try { if (!a.paused && a.currentTime < S - 0.25 && a.readyState > 0) a.currentTime = S; } catch (e) {} }; a.addEventListener('playing', fix); a.addEventListener('timeupdate', fix); }
  var t = setInterval(function () { var a = document.getElementById('aud') || document.querySelector('audio'); if (a) hook(a); }, 500);
  setTimeout(function () { clearInterval(t); }, 120000);
})();

;(function () {
  /* Listening: "click Play to start" screen before the recording begins, like the computer-based exam */
  if (!/^\/tests\/listening-\d+\/test-\d+/.test(location.pathname) || window.ZI_PLAYGATE) return; window.ZI_PLAYGATE = 1;
  var ok = false;
  function show(go) {
    if (document.getElementById('ziGate')) return;
    var d = document.createElement('div'); d.id = 'ziGate';
    d.innerHTML = '<div class="zg-in"><svg width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>'
      + '<p>You will be listening to an audio clip during this test. You will not be permitted to pause or rewind the audio while answering the questions.</p>'
      + '<p class="zg-s">To continue, click Play.</p>'
      + '<button type="button" id="ziGateGo"><svg width="20" height="20" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#fff"/><path d="M10 8l6 4-6 4z" fill="#14171c"/></svg>Play</button></div>';
    document.body.appendChild(d);
    var exam = false; try { exam = /exam/i.test((document.querySelector('input[type=radio][value=exam]:checked') || {}).value || '') || document.body.classList.contains('exam'); } catch (e) {}
    if (!exam) d.querySelector('p').textContent = 'You will be listening to an audio clip during this test. In practice mode you can pause, rewind and change the speed at any time.';
    document.getElementById('ziGateGo').onclick = function () { ok = true; d.remove(); go(); };
  }
  function hook(a) {
    if (a.zgate) return; a.zgate = 1;
    var orig = a.play;
    a.play = function () {
      if (!ok && !document.body.classList.contains('review') && (a.currentTime || 0) < (function(){try{return (TRIM&&TRIM.s)||0}catch(e){return 0}})() + 25) { var self = this, args = arguments; show(function () { try { var p = orig.apply(self, args); if (p && p.catch) p.catch(function () {}); } catch (e) {} }); return Promise.resolve(); }
      ok = true; return orig.apply(this, arguments);
    };
  }
  var t = setInterval(function () { var a = document.getElementById('aud') || document.querySelector('audio'); if (a) { hook(a); clearInterval(t); } }, 100);
  setTimeout(function () { clearInterval(t); }, 20000);
  var st = document.createElement('style');
  st.textContent = '#ziGate{position:fixed;inset:0;z-index:2147483000;background:rgba(15,17,21,.74);display:flex;align-items:center;justify-content:center;padding:24px;animation:zgIn .2s ease}#ziGate .zg-in{max-width:760px;text-align:center;color:#fff;font:500 17px/1.55 Inter,system-ui,sans-serif}#ziGate svg{display:block;margin:0 auto 26px}#ziGate p{margin:0 0 14px}#ziGate .zg-s{margin-bottom:24px}#ziGateGo{display:inline-flex;align-items:center;gap:10px;height:46px;padding:0 22px;border-radius:10px;border:1.5px solid rgba(255,255,255,.25);background:#14171c;color:#fff;font:600 15px Inter,system-ui,sans-serif;cursor:pointer}#ziGateGo svg{margin:0}#ziGateGo:hover{background:#000}@keyframes zgIn{from{opacity:0}to{opacity:1}}';
  document.head.appendChild(st);
})();

;(function () { /* ZI_PLFIT: on phones keep the planning highlight above the guide card */
  if (window.ZI_PLFIT) return; window.ZI_PLFIT = 1;
  function sp(e) { for (var p = e.parentElement; p; p = p.parentElement) { var s = getComputedStyle(p); if (/(auto|scroll)/.test(s.overflowY) && p.scrollHeight > p.clientHeight) return p; } return document.scrollingElement; }
  function fit() { var c = document.querySelector('.zpl-c'), h = document.querySelector('.zpl-hi'); if (!c || !h || innerWidth > 900) return; var cr = c.getBoundingClientRect(), hr = h.getBoundingClientRect(), need = hr.bottom - (cr.top - 12); if (need <= 0) return; var d = Math.min(need, Math.max(0, hr.top - 64)); if (d > 0) sp(h).scrollBy({ top: d, behavior: 'smooth' }); }
  var t; new MutationObserver(function () { if (!document.querySelector('.zpl-c')) return; clearTimeout(t); t = setTimeout(fit, 500); }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
})();

;(function () { /* ZI_SHARE: share a result card (image) from the results screen */
  var mm = location.pathname.match(/^\/tests\/(listening|reading)-(\d+)\/test-(\d+)/); if (!mm || window.ZI_SHARE) return; window.ZI_SHARE = 1;
  var SK = mm[1] === 'listening' ? 'Listening' : 'Reading';
  var IC = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-right:6px;vertical-align:-3px"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>';
  function data() {
    var box = document.getElementById('rScoreBox'); if (!box) return null;
    var sc = box.querySelector('.big b'), bd = box.querySelector('.band b'); if (!sc || !bd) return null;
    var parts = Array.prototype.map.call(box.querySelectorAll('.pcards > div'), function (d) { var s = d.querySelector('small'), b = d.querySelector('b'); return [s ? s.textContent.trim() : '', b ? b.textContent.trim() : '']; });
    var t = (document.title || '').match(/Volume\s*(\d+)\s*[–-]\s*Test\s*(\d+)/i);
    var sub = (document.getElementById('rSub') || {}).textContent || '';
    var bits = sub.split(/\s+·\s+/).map(function (x) { return x.trim(); }).filter(Boolean);
    var name = bits.length >= 3 ? bits[0] : '';
    return { score: sc.textContent.trim(), band: bd.textContent.trim(), parts: parts, test: t ? 'Volume ' + t[1] + ' · Test ' + t[2] : '', name: name, date: bits.length >= 3 ? bits[1] : (bits.length === 2 ? bits[0] : '') };
  }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function draw(D) {
    var W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H; var c = cv.getContext('2d');
    var F = function (wt, sz, fam) { return wt + ' ' + sz + 'px ' + (fam || 'Inter, system-ui, sans-serif'); };
    var INK = '#14171c', RED = '#c8102e', MUT = '#5b6270';
    c.fillStyle = '#f4f1ea'; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(20,23,28,.05)'; for (var gx = 40; gx < W; gx += 40) for (var gy = 40; gy < H; gy += 40) c.fillRect(gx, gy, 3, 3);
    // header
    c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.arc(110, 110, 34, 0, Math.PI * 2); c.fillStyle = '#fff'; c.fill(); c.stroke();
    c.fillStyle = INK; c.font = F(800, 36); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Z', 110, 112);
    c.fillStyle = RED; c.beginPath(); c.arc(136, 136, 10, 0, Math.PI * 2); c.fill();
    c.textAlign = 'left';
    c.textAlign = 'right'; c.fillStyle = MUT; c.font = F(600, 26); c.fillText(D.date && /\d/.test(D.date) ? D.date : new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), W - 72, 112);
    // kicker + title
    c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.fillStyle = RED; c.font = F(700, 28, 'ui-monospace, Menlo, monospace'); try { c.letterSpacing = '5px'; } catch (e) {} c.fillText(('IELTS ' + SK + ' result').toUpperCase(), 72, 250); try { c.letterSpacing = '0px'; } catch (e) {}
    c.fillStyle = INK; c.font = F(800, 64); c.fillText(D.test || ('IELTS ' + SK), 72, 330);
    if (D.name) { c.fillStyle = MUT; c.font = F(600, 34); c.fillText(D.name, 72, 382); }
    // score card
    var cx = 72, cy = 430, cw = W - 144, ch = 520;
    c.fillStyle = INK; rr(c, cx + 12, cy + 12, cw, ch, 36); c.fill();
    c.fillStyle = '#fff'; rr(c, cx, cy, cw, ch, 36); c.fill(); c.lineWidth = 5; c.strokeStyle = INK; c.stroke();
    c.fillStyle = MUT; c.font = F(700, 28); try { c.letterSpacing = '3px'; } catch (e) {} c.fillText(SK === 'Listening' ? 'LISTENING BAND' : 'ACADEMIC READING BAND', cx + 56, cy + 86); try { c.letterSpacing = '0px'; } catch (e) {}
    c.fillStyle = INK; c.font = F(800, 270); c.fillText(D.band, cx + 44, cy + 330);
    var bw = c.measureText(D.band).width;
    c.fillStyle = RED; rr(c, cx + 56, cy + 360, Math.max(120, bw - 24), 14, 7); c.fill();
    c.textAlign = 'right'; c.fillStyle = INK; c.font = F(800, 96); var sc = D.score; c.fillText(sc, cx + cw - 56, cy + 300);
    c.fillStyle = MUT; c.font = F(600, 32); c.fillText('out of 40', cx + cw - 56, cy + 348); c.textAlign = 'left';
    // parts
    var P = D.parts.slice(0, 4);
    if (P.length) { var gap = 18, pw = (cw - 112 - gap * (P.length - 1)) / P.length, py = cy + 400;
      P.forEach(function (p, i) { var px = cx + 56 + i * (pw + gap); c.fillStyle = '#f4f1ea'; rr(c, px, py, pw, 92, 18); c.fill();
        c.textAlign = 'center'; c.fillStyle = MUT; c.font = F(600, 22); c.fillText(p[0], px + pw / 2, py + 34); c.fillStyle = INK; c.font = F(800, 34); c.fillText(p[1].replace(/\s/g, ''), px + pw / 2, py + 74); c.textAlign = 'left'; }); }
    // CTA
    var by = 1020, bh = 250;
    c.fillStyle = INK; rr(c, 72, by, W - 144, bh, 36); c.fill();
    c.fillStyle = '#9aa1ad'; c.font = F(600, 30); c.fillText('Practise for free on', 120, by + 74);
    c.fillStyle = '#fff'; c.font = F(800, 76); c.fillText('zubayr-ielts.com', 120, by + 160);
    var uw = c.measureText('zubayr-ielts.com').width; c.fillStyle = RED; c.beginPath(); c.arc(120 + uw + 22, by + 140, 12, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#c9ced6'; c.font = F(500, 27); c.fillText('Full IELTS tests · AI feedback for Writing and Speaking', 120, by + 212);
    return cv;
  }
  function overlay(url, text, file) {
    var o = document.createElement('div'); o.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(15,17,21,.6);display:flex;align-items:center;justify-content:center;padding:16px';
    var tg = 'https://t.me/share/url?url=' + encodeURIComponent('https://zubayr-ielts.com/') + '&text=' + encodeURIComponent(text.replace(/\s*https:\/\/zubayr-ielts\.com\/?$/, ''));
    o.innerHTML = '<div style="background:#fff;border:1.5px solid #14171c;border-radius:16px;box-shadow:4px 4px 0 #14171c;max-width:420px;width:100%;max-height:92vh;overflow:auto;padding:16px;font-family:Inter,system-ui,sans-serif;color:#14171c">' +
      '<b style="font-size:18px;display:block;margin-bottom:10px">Share your result</b><img src="' + url + '" alt="Your result card" style="width:100%;border-radius:12px;border:1px solid #e6e3dc;display:block">' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px">' +
      '<a class="btn" href="' + url + '" download="zubayr-ielts-result.png" style="text-align:center;text-decoration:none">Save image</a>' +
      '<a class="btn ghost" href="' + tg + '" target="_blank" rel="noopener" style="text-align:center;text-decoration:none">Telegram</a>' +
      '<button type="button" class="btn ghost" data-z="copy">Copy text</button><button type="button" class="btn ghost" data-z="x">Close</button></div>' +
      '<p style="font-size:13px;color:#5b6270;margin:10px 0 0">Save the image, then post it on Instagram, Telegram or anywhere you like.</p></div>';
    o.addEventListener('click', function (e) { if (e.target === o || (e.target.closest && e.target.closest('[data-z="x"]'))) o.remove(); if (e.target.closest && e.target.closest('[data-z="copy"]')) { try { navigator.clipboard.writeText(text); e.target.textContent = 'Copied'; } catch (er) {} } });
    document.body.appendChild(o);
  }
  function share() {
    var D = data(); if (!D) return;
    var go = function () {
      var cv = draw(D), text = 'I got band ' + D.band + ' in IELTS ' + SK + ' (' + D.score + '/40). Practise for free: https://zubayr-ielts.com/';
      cv.toBlob(function (blob) {
        if (!blob) return; var file = null; try { file = new File([blob], 'zubayr-ielts-result.png', { type: 'image/png' }); } catch (e) {}
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], text: text }).catch(function (e) { if (e && e.name !== 'AbortError') overlay(URL.createObjectURL(blob), text, file); }); }
        else overlay(URL.createObjectURL(blob), text, file);
      }, 'image/png');
    };
    try { Promise.all([document.fonts.load('800 100px Inter'), document.fonts.load('600 30px Inter')]).then(go, go); } catch (e) { go(); }
  }
  function add() {
    var cp = document.getElementById('copyBtn'); if (!cp || document.getElementById('shareBtn')) return;
    var b = document.createElement('button'); b.id = 'shareBtn'; b.type = 'button'; b.className = 'btn'; b.innerHTML = IC + 'Share result';
    b.addEventListener('click', share); cp.parentNode.insertBefore(b, cp);
  }
  add(); var n = 0, t = setInterval(function () { add(); if (document.getElementById('shareBtn') || ++n > 40) clearInterval(t); }, 500);
})();

;(function () { /* ZI_LSPLIT: draggable divider between transcript and questions in Listening review */
  if (!/^\/tests\/listening-/.test(location.pathname) || window.ZI_LSPLIT) return; window.ZI_LSPLIT = 1;
  var st = document.createElement('style');
  st.textContent = '#zsplit{display:none}@media (min-width:900px){body.review #stage{grid-template-columns:minmax(0,var(--zsp,50%)) 12px minmax(0,1fr)!important}body.review #zsplit{display:block;cursor:col-resize;position:relative;touch-action:none;background:transparent}body.review #zsplit::after{content:"";position:absolute;left:5px;top:50%;width:2px;height:44px;margin-top:-22px;background:#b9bec6;border-radius:2px}body.review #zsplit:hover::after,body.review #zsplit:focus-visible::after,body.review #zsplit.on::after{background:#c8102e}body.review.zsp-drag{user-select:none;cursor:col-resize}}';
  document.head.appendChild(st);
  function init() {
    var stage = document.getElementById('stage'), t = document.getElementById('tPane'), qp = document.getElementById('qPane');
    if (!stage || !t || !qp || document.getElementById('zsplit')) return !!document.getElementById('zsplit');
    var sp = document.createElement('div'); sp.id = 'zsplit'; sp.tabIndex = 0; sp.setAttribute('role', 'separator'); sp.setAttribute('aria-orientation', 'vertical'); sp.setAttribute('aria-label', 'Resize transcript and questions');
    stage.insertBefore(sp, qp);
    var v = 50; try { v = +localStorage.getItem('zi-lsplit') || 50; } catch (e) {}
    function set(p) { v = Math.min(72, Math.max(28, p)); stage.style.setProperty('--zsp', v + '%'); }
    function save() { try { localStorage.setItem('zi-lsplit', String(Math.round(v))); } catch (e) {} }
    set(v);
    sp.addEventListener('pointerdown', function (e) {
      e.preventDefault(); sp.setPointerCapture(e.pointerId); sp.classList.add('on'); document.body.classList.add('zsp-drag');
      function mv(ev) { var r = stage.getBoundingClientRect(); set((ev.clientX - r.left) / r.width * 100); }
      function up() { sp.removeEventListener('pointermove', mv); sp.removeEventListener('pointerup', up); sp.classList.remove('on'); document.body.classList.remove('zsp-drag'); save(); }
      sp.addEventListener('pointermove', mv); sp.addEventListener('pointerup', up);
    });
    sp.addEventListener('dblclick', function () { set(50); save(); });
    sp.addEventListener('keydown', function (e) { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); set(v + (e.key === 'ArrowLeft' ? -4 : 4)); save(); });
    return true;
  }
  if (!init()) { var n = 0, tm = setInterval(function () { if (init() || ++n > 40) clearInterval(tm); }, 500); }
})();

;(function () { /* ZI_PLAYLOAD: show loading on the play button and ignore taps while the audio loads */
  if (!/^\/tests\/listening-/.test(location.pathname) || window.ZI_PLAYLOAD) return; window.ZI_PLAYLOAD = 1;
  var st = document.createElement('style'); st.textContent = '#pPlay.zld{position:relative;color:transparent!important}#pPlay.zld svg{opacity:0}#pPlay.zld::after{content:"";position:absolute;left:50%;top:50%;width:16px;height:16px;margin:-8px 0 0 -8px;border:2px solid #d6d9de;border-top-color:#c8102e;border-radius:50%;animation:zld .7s linear infinite}@keyframes zld{to{transform:rotate(360deg)}}'; document.head.appendChild(st);
  function a() { return document.getElementById('aud'); }
  function paint() { var b = document.getElementById('pPlay'), x = a(); if (!b || !x) return; b.classList.toggle('zld', !x.paused && x.readyState < 3); }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('#pPlay'); if (!b) return; var x = a(); /* taps always go through: pausing while the recording buffers must work */ }, true);
  var t = setInterval(function () { var x = a(); if (!x) return; clearInterval(t); ['play', 'playing', 'waiting', 'canplay', 'pause', 'loadstart', 'stalled'].forEach(function (ev) { x.addEventListener(ev, paint); }); setInterval(paint, 400); }, 300);
})();

/*ZI_SELFIX*/(function(){if(window.ZI_SELFIX)return;window.ZI_SELFIX=1;
var touch=window.matchMedia&&matchMedia('(pointer:coarse)').matches;
function hook(){var sb=document.getElementById('selbar');if(!sb||sb._zf)return;sb._zf=1;
sb.addEventListener('touchstart',function(e){var b=e.target.closest&&e.target.closest('button');if(!b)return;e.preventDefault();b.click();},{passive:false});
if(touch){var busy=0;new MutationObserver(function(){if(busy||sb.hidden)return;var s=getSelection();if(!s||!s.rangeCount||s.isCollapsed)return;var r=s.getRangeAt(0).getBoundingClientRect(),t=parseFloat(sb.style.top)||0;if(t<r.top){busy=1;sb.style.top=Math.max(8,Math.min(innerHeight-sb.offsetHeight-8,r.bottom+44))+'px';setTimeout(function(){busy=0;},0);}}).observe(sb,{attributes:true,attributeFilter:['style','hidden']});}}
hook();document.addEventListener('DOMContentLoaded',hook);setTimeout(hook,1500);setTimeout(hook,4000);
if(false){
var inF=function(t,s){return t&&t.closest&&t.closest(s);};
['copy','cut'].forEach(function(ev){document.addEventListener(ev,function(e){if(touch)return;var t=e.target;if(t&&t.nodeType!==1)t=t.parentElement;if(inF(t,'input,textarea,[contenteditable=true]')&&!inF(t,'#wxTa,.wx-a textarea'))return;e.preventDefault();},true);});
document.addEventListener('paste',function(e){var t=e.target;if(inF(t,'#wxTa,.wx-a textarea,#questions input,#questions textarea'))e.preventDefault();},true);
}})();

/*ZI_WXPASTE*/(function(){if(window.ZI_WXPASTE)return;window.ZI_WXPASTE=1;
function exam(){var t=document.getElementById('wxTime');return !!(t&&/left/i.test(t.textContent));}
['paste','drop'].forEach(function(ev){document.addEventListener(ev,function(e){var t=e.target;if(t&&t.closest&&t.closest('#wxTa,.wx-a textarea')&&exam()){e.preventDefault();try{(window.ZI&&ZI.toast||function(){})('Pasting is not allowed in exam mode');}catch(er){}}},true);});
})();

/*ZI_CXFULL*/(function(){if(window.ZI_CXFULL)return;window.ZI_CXFULL=1;
function navH(){var h=0;document.querySelectorAll('nav,footer,.tabbar,.bnav,.mnav,[class*=bottom]').forEach(function(e){var s=getComputedStyle(e);if(s.position!=='fixed')return;var r=e.getBoundingClientRect();if(r.height>0&&r.bottom>=innerHeight-2&&r.top>innerHeight/2)h=Math.max(h,r.height);});return h;}
var t=0;function fit(){var b=document.querySelector('.cx-box');if(!b||b.classList.contains('zcx-max'))return;var top=b.getBoundingClientRect().top+(window.scrollY||0);var h=Math.max(360,Math.round(innerHeight-top-navH()-(innerWidth<=900?8:24)));if(Math.abs((parseFloat(b.style.height)||0)-h)>2)b.style.setProperty('height',h+'px','important');}
function sch(){clearTimeout(t);t=setTimeout(fit,60);}
addEventListener('resize',sch);addEventListener('load',sch);document.addEventListener('DOMContentLoaded',sch);
new MutationObserver(function(m){for(var i=0;i<m.length;i++){if(m[i].addedNodes.length){sch();break;}}}).observe(document.documentElement,{childList:true,subtree:true});
setTimeout(fit,300);setTimeout(fit,1200);})();

/*ZI_CXMAX*/(function(){if(window.ZI_CXMAX)return;window.ZI_CXMAX=1;
var EX='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
var CO='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/></svg>';
function set(b,btn,on){if(on){if(!b._ph){b._ph=document.createComment('cx');b.parentNode.insertBefore(b._ph,b);}document.body.appendChild(b);}else if(b._ph&&b._ph.parentNode){b._ph.parentNode.insertBefore(b,b._ph);b._ph.remove();b._ph=null;}b.classList.toggle('zcx-max',on);document.documentElement.classList.toggle('zcx-open',on);btn.innerHTML=on?CO:EX;btn.setAttribute('aria-label',on?'Exit full screen':'Full screen chat');btn.title=on?'Exit full screen':'Full screen';if(on){b.dataset.zh=b.style.cssText;b.style.setProperty('height','100dvh','important');}else{b.style.cssText=b.dataset.zh||'';try{dispatchEvent(new Event('resize'));}catch(e){}}var l=b.querySelector('.cx-l');if(l)setTimeout(function(){l.scrollTop=l.scrollHeight;},50);}
function add(){var b=document.querySelector('.cx-box');if(!b||b.querySelector('.zcx-mx'))return;var btn=document.createElement('button');btn.type='button';btn.className='zcx-mx';btn.innerHTML=EX;btn.setAttribute('aria-label','Full screen chat');btn.title='Full screen';btn.addEventListener('click',function(){set(b,btn,!b.classList.contains('zcx-max'));});b.appendChild(btn);}
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var b=document.querySelector('.cx-box.zcx-max');if(b){var btn=b.querySelector('.zcx-mx');if(btn)set(b,btn,false);}});
var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(add,80);}).observe(document.documentElement,{childList:true,subtree:true});setTimeout(add,500);})();

;(function () { /* ZI_NAVQ: in question-type practice (?q=31-37) show only those numbers in the bottom bar */
  if (!/^\/tests\//.test(location.pathname) || window.ZI_NAVQ) return; window.ZI_NAVQ = 1;
  setInterval(function () { if (typeof window.ZI_IN !== 'function') return; document.querySelectorAll('[data-go]').forEach(function (b) { var n = +b.getAttribute('data-go'); if (!n) return; var out = !window.ZI_IN(n); if (out !== (b.style.display === 'none')) b.style.display = out ? 'none' : ''; }); }, 400);
})();

;(function () { /* ZI_PARTTAP: tapping anywhere on another Part in the bottom bar opens that part */
  if (!/^\/tests\//.test(location.pathname) || window.ZI_PARTTAP) return; window.ZI_PARTTAP = 1;
  document.addEventListener('click', function (e) { var np = e.target.closest && e.target.closest('#parts .np'); if (!np || np.classList.contains('on') || e.target.closest('.pb,.nb2,a,input')) return; var pb = np.querySelector('.pb'); if (pb) pb.click(); });
})();

;(function () { /* ZI_BEGIN: "Your test will begin shortly" screen after pressing Start test (Listening and Reading) */
  if (!/^\/tests\/(listening|reading)-/.test(location.pathname) || window.ZI_BEGIN) return; window.ZI_BEGIN = 1;
  var lis = /^\/tests\/listening-/.test(location.pathname), MS = 2500;
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#startForm button'); if (!b || b.disabled || document.getElementById('zBegin')) return;
    var o = document.createElement('div'); o.id = 'zBegin'; o.setAttribute('role', 'status');
    o.innerHTML = '<div class="zb-in"><span class="zb-sp"></span><h2>Your test will begin shortly</h2><p>Please wait</p></div>';
    document.body.appendChild(o);
    var a = document.getElementById('aud'), played = false, held = false;
    if (lis && a) {
      a.muted = true;
      var onPlay = function () { played = true; if (window.ZI_PAUSE && window.ZI_PAUSE.pause) { held = true; window.ZI_PAUSE.pause(); } };
      a.addEventListener('playing', onPlay, { once: true });
      setTimeout(function () { a.removeEventListener('playing', onPlay); }, MS);
    }
    setTimeout(function () {
      if (lis && a) { a.muted = false; if (held && window.ZI_PAUSE && window.ZI_PAUSE.play) { try { a.currentTime = Math.max(0, a.currentTime - 0.5); } catch (x) {} window.ZI_PAUSE.play(); } }
      o.classList.add('out'); setTimeout(function () { o.remove(); }, 300);
    }, MS);
  }, true);
})();

/*zcmtop*/;(function(){function mv(){var b=document.querySelector('.zcm-b');if(!b)return;var t=document.querySelector('#test #top'),onT=t&&document.body&&document.body.getAttribute('data-screen')==='test';if(onT){var k=t.querySelector('.zback');if(k){if(b.previousElementSibling!==k)k.insertAdjacentElement('afterend',b);}else if(t.firstElementChild!==b)t.insertBefore(b,t.firstChild);b.classList.add('intop');}else if(b.parentNode!==document.body){document.body.appendChild(b);b.classList.remove('intop');}}setInterval(mv,700);document.addEventListener('DOMContentLoaded',mv);})();

/*zvrbg*/;(function(){setInterval(function(){var w=document.querySelector('.zvr'),b=document.querySelector('.zvr-bg');if(w&&!b){b=document.createElement('div');b.className='zvr-bg';b.addEventListener('click',function(){var l=document.querySelector('.zvr .zvr-lt');if(l)l.click();else{var x=document.querySelector('.zvr [data-x]');if(x)x.click();}});document.body.insertBefore(b,w);}else if(!w&&b)b.remove();},250);})();

/*zgespell*/;(function(){if(!/^\/tests\/listening-/.test(location.pathname))return;var seen='';function lev(a,b){var d=[],i,j;for(i=0;i<=a.length;i++)d[i]=[i];for(j=1;j<=b.length;j++)d[0][j]=j;for(i=1;i<=a.length;i++)for(j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length];}setInterval(function(){var t=document.getElementById('rTable');if(!t||!t.rows.length)return;var sig=t.rows.length+':'+t.textContent.length;if(sig===seen)return;seen=sig;var S=[];try{S=JSON.parse(localStorage.getItem('zi-ge-spell')||'[]')||[];}catch(e){}var src=(document.title||'Listening test').replace(/\s*[·|]\s*Zubayr IELTS.*$/i,''),n0=S.length;Array.prototype.forEach.call(t.querySelectorAll('tr.bad'),function(r){if(!r.cells[2])return;var a=(r.cells[1].textContent||'').trim().toLowerCase();if(!a||/no answer/.test(a)||!/^[a-z' -]+$/.test(a))return;var keys=(r.cells[2].textContent||'').toLowerCase().split(/\s*\/\s*|\s*,\s*|\s+or\s+/).map(function(x){return x.trim();}).filter(Boolean);keys.forEach(function(k){if(!/^[a-z' -]+$/.test(k))return;var aw=a.split(/\s+/),kw=k.split(/\s+/);if(aw.length!==kw.length)return;kw.forEach(function(w,i){var u=aw[i];if(u!==w&&w.length>2&&lev(u,w)<=Math.max(1,Math.floor(w.length/4))&&!S.some(function(x){return x.w===w;}))S.unshift({w:w,from:src+' · Q'+(r.cells[0].textContent||'').trim(),at:Date.now()});});});});if(S.length!==n0)localStorage.setItem('zi-ge-spell',JSON.stringify(S.slice(0,300)));},1500);})();

/*zhome3*/;(function(){if(location.pathname!=='/'&&location.pathname!=='/index.html')return;var n=0;(function go(){var m=document.querySelector('main');var cards=m?[].slice.call(m.querySelectorAll('a,article,div')).filter(function(e){var h=e.querySelector&&e.querySelector('h3,h2,b,strong');return h&&/^Writing$/.test(h.textContent.trim())&&e.parentElement&&e.parentElement.children.length>=3}):[];var w=cards[cards.length-1];if(!w){if(++n<40)setTimeout(go,250);return}if(document.getElementById('zgecard'))return;var c=w.cloneNode(true);c.id='zgecard';var h=c.querySelector('h3,h2,b,strong');h.textContent='General English';var ps=[].slice.call(c.querySelectorAll('p,span')).filter(function(e){return /Task 1/.test(e.textContent)});if(ps[0])ps[0].textContent='Articles, videos, dictation, shadowing, spelling and grammar.';var lk=c.tagName==='A'?c:c.querySelector('a');if(lk){lk.setAttribute('href','/english');}[].slice.call(c.querySelectorAll('a')).forEach(function(a){a.setAttribute('href','/english');if(/Practise writing/.test(a.textContent))a.innerHTML=a.innerHTML.replace('Practise writing','Open General English')});if(c.tagName==='A')c.innerHTML=c.innerHTML.replace('Practise writing','Open General English');var sv=c.querySelector('svg');if(sv)sv.outerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" width="'+(sv.getAttribute('width')||22)+'" height="'+(sv.getAttribute('height')||22)+'" class="'+(sv.getAttribute('class')||'')+'"><path d="M4 18l4-11 4 11M5.5 14h5"/><path d="M15 11.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM17.5 11v5.5"/></svg>';var last=w.parentElement.lastElementChild;w.parentElement.appendChild(c);})();})();

/*zhomechat*/;(function(){if(location.pathname!=='/'&&location.pathname!=='/index.html')return;var n=0;(function go(){var m=document.querySelector('main');var w=m?[].slice.call(m.querySelectorAll('a,article,div')).filter(function(e){var h=e.querySelector&&e.querySelector('h3,h2,b,strong');return h&&/^Study tracker$/.test(h.textContent.trim())&&e.parentElement&&e.parentElement.children.length>=1&&/Open the tracker/.test(e.textContent)}).pop():null;if(!w){if(++n<40)setTimeout(go,250);return}if(document.getElementById('zchatcard'))return;var c=w.cloneNode(true);c.id='zchatcard';c.querySelector('h3,h2,b,strong').textContent='Chat';[].slice.call(c.querySelectorAll('p,span')).forEach(function(e){if(/Tick off/.test(e.textContent))e.textContent='Talk with other students, share tips and ask questions.'});if(c.tagName==='A')c.setAttribute('href','/chat');[].slice.call(c.querySelectorAll('a')).forEach(function(a){a.setAttribute('href','/chat')});c.innerHTML=c.innerHTML.replace('Open the tracker','Open chat');var sv=c.querySelector('svg');if(sv)sv.innerHTML='<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>';w.parentNode.insertBefore(c,w.nextSibling);})();})();

/*zartnotes*/;(function(){if(!/^\/english/.test(location.pathname))return;
function J(k,d){try{return JSON.parse(localStorage.getItem(k)||'')||d}catch(e){return d}}
function S(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function aid(){var m=location.hash.match(/^#a=([^&]+)/);return m?m[1]:null}
function paras(){var b=document.querySelector('.ge-art .ge-body');return b?[].slice.call(b.children).filter(function(p){return p.tagName==='P'&&p.textContent.length>20}):[]}
function wrap(p,txt){var w=document.createTreeWalker(p,4),n,N=[],all='';while(n=w.nextNode()){N.push({n:n,a:all.length});all+=n.nodeValue}var norm=function(s){return s.replace(/\s+/g,' ')};var A=norm(all),T=norm(txt).trim();if(A.length!==all.length){A=all;T=txt}var i=A.indexOf(T);if(i<0)return false;var j=i+T.length,done=0;N.forEach(function(o){var s=Math.max(i,o.a),e=Math.min(j,o.a+o.n.nodeValue.length);if(e<=s||o.n.parentNode.closest('mark.zhl'))return;var r=document.createRange();r.setStart(o.n,s-o.a);r.setEnd(o.n,e-o.a);var mk=document.createElement('mark');mk.className='zhl';try{r.surroundContents(mk);done++}catch(x){}});return done>0}
var bar=null;
function setup(){var id=aid();if(!id)return;var art=document.querySelector('.ge-art');if(!art||art.getAttribute('data-zn')===id)return;var P=paras();if(!P.length)return;art.setAttribute('data-zn',id);
var H=J('zi-ge-hl:'+id,[]);H.forEach(function(h){if(P[h.p])wrap(P[h.p],h.t)});
var tb=document.createElement('div');tb.className='zart-tb';tb.innerHTML='<button data-zfs title="Full screen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg><span>Full screen</span></button><span class="zart-tip">Select text to highlight it or add a note</span>';
P[0].parentNode.insertBefore(tb,P[0]);
tb.querySelector('[data-zfs]').onclick=function(){try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen()}catch(e){}};
var nt=document.createElement('div');nt.className='znt';nt.innerHTML='<h3>My notes</h3><textarea placeholder="Write your notes about this article…"></textarea><small>Saved automatically on this device.</small>';
var bc=P[0].parentNode;bc.parentNode.insertBefore(nt,bc.nextSibling);var ta=nt.querySelector('textarea');ta.value=J('zi-ge-nt:'+id,'');var grow=function(){ta.style.height='auto';ta.style.height=Math.max(110,ta.scrollHeight)+'px'};grow();ta.oninput=function(){S('zi-ge-nt:'+id,ta.value);grow()};
art.addEventListener('click',function(e){var mk=e.target.closest('mark.zhl');if(mk&&e.altKey){var t=mk.textContent;mk.replaceWith(document.createTextNode(t));S('zi-ge-hl:'+id,J('zi-ge-hl:'+id,[]).filter(function(h){return h.t!==t}))}})}
var zsel=function(e){setTimeout(function(){if(bar&&!bar.contains(e.target)){bar.remove();bar=null}var id=aid();if(!id)return;var s=getSelection();if(!s||s.isCollapsed)return;var txt=s.toString().trim();if(txt.length<2||txt.length>400)return;var P=paras(),r=s.getRangeAt(0),p=r.startContainer.parentElement&&r.startContainer.parentElement.closest('p');var pi=P.indexOf(p);if(pi<0||!p.contains(r.endContainer))return;var b=r.getBoundingClientRect();bar=document.createElement('div');bar.className='zhl-bar';bar.innerHTML='<button data-h>Highlight</button><button data-n>Add to notes</button>';document.body.appendChild(bar);var crs=matchMedia('(pointer:coarse)').matches;bar.style.top=(crs?b.bottom+scrollY+38:b.top+scrollY-48)+'px';bar.style.left=Math.max(8,Math.min(innerWidth-bar.offsetWidth-8,b.left+b.width/2-bar.offsetWidth/2))+scrollX+'px';
bar.querySelector('[data-h]').onclick=function(){if(wrap(P[pi],s.toString())||wrap(P[pi],txt)){var H=J('zi-ge-hl:'+id,[]);H.push({p:pi,t:txt});S('zi-ge-hl:'+id,H)}s.removeAllRanges();bar.remove();bar=null};
var wb=bar.querySelector('[data-w]');if(wb)wb.onclick=function(){wb.textContent='Saving…';fetch('/api/vocab/add',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({word:txt.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g,''),context:P[pi].textContent.trim().slice(0,300),source:'General English article'})}).then(function(r){return r.json()}).then(function(r){wb.textContent=r.error?'Error':r.dup?'Already saved':'✓ Saved';setTimeout(function(){if(bar){bar.remove();bar=null}},900)}).catch(function(){wb.textContent='Error'})};bar.querySelector('[data-n]').onclick=function(){var ta=document.querySelector('.znt textarea');if(ta){ta.value=(ta.value?ta.value+'\n\n':'')+'“'+txt+'” — ';ta.dispatchEvent(new Event('input'));ta.focus();ta.scrollIntoView({block:'center',behavior:'smooth'})}s.removeAllRanges();bar.remove();bar=null};},10)};var zst=null,zlast='';document.addEventListener('selectionchange',function(){clearTimeout(zst);zst=setTimeout(function(){var s=getSelection(),t=s?s.toString().trim():'';if(t===zlast)return;zlast=t;if(!t){if(bar){bar.remove();bar=null}return}zsel({target:document.body});setTimeout(function(){if(bar){var pp=document.querySelector('.ge-pop');if(pp)pp.remove()}},30)},350)});
setInterval(setup,700);})();

/*zsmooth*/;(function(){var done={};function pf(e){var a=e.target.closest&&e.target.closest('a[href^="/"]');if(!a)return;var h=a.getAttribute('href').split('#')[0];if(!h||done[h]||h===location.pathname||/logout|\.pdf$/i.test(h))return;done[h]=1;var l=document.createElement('link');l.rel='prefetch';l.href=h;document.head.appendChild(l)}document.addEventListener('pointerover',pf,{passive:true});document.addEventListener('touchstart',pf,{passive:true});})();

/*zaimob*/;(function(){if(!window.visualViewport)return;function up(){var z=document.querySelector('.zai');if(!z||z.hidden||innerWidth>760)return;var v=visualViewport;document.documentElement.style.setProperty('--zvh',v.height+'px');document.documentElement.style.setProperty('--zvt',v.offsetTop+'px')}visualViewport.addEventListener('resize',up);visualViewport.addEventListener('scroll',up);setInterval(up,400);})();

/*zvcsok*/;(function(){if(!/^\/vocab/.test(location.pathname))return;var AC=null;function tn(f,d,v,at,f2){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();var t=AC.currentTime+(at||0),o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+0.008);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+0.02)}catch(e){}}
function ding(){tn(420,0.08,0.22,0,300);tn(660,0.12,0.12,0.06);tn(880,0.16,0.1,0.12)}
var mo=new MutationObserver(function(ms){ms.forEach(function(m){var el=m.target;if(!el.classList||!el.classList.contains('vcs-row')||el.__zok)return;if(el.classList.contains('ok')){el.__zok=1;ding();el.insertAdjacentHTML('afterbegin','<i class="zvok">✓</i>');el.classList.add('zvadd')}})});
mo.observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']});
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.vcs .btn.red,[data-vadd],button[type=submit]'))tn(400,0.06,0.15,0,280)},true);})();

/* ---------- Living Study v2: preview loader (opt-in: ?zi-v2=1, off: ?zi-v2=0) ---------- */
(function () {
  'use strict';
  var D = document.documentElement, ls = window.localStorage;
  try {
    var q = /[?&]zi-v2=([01])/.exec(location.search);
    if (q) { if (q[1] === '1') ls.setItem('zi-v2', '1'); else ls.removeItem('zi-v2'); }
    if (ls.getItem('zi-v2') !== '1') return;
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

  /* theme follows the device unless the student picked one with the switch */
  var mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function chosen() { try { var t = ls.getItem('zi-theme'); return t === 'dark' || t === 'light' ? t : null; } catch (e) { return null; } }
  function apply() {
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
    for (var i = 0; i < m.length; i++) if (m[i].oldValue !== null && (m[i].oldValue.indexOf('zi-dk') >= 0) !== D.classList.contains('zi-dk')) {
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
