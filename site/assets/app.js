/*zbfc*/window.addEventListener('pageshow',function(e){if(e.persisted)location.reload();});
(function () {
  'use strict';
  var S = window.SITE, T = window.TESTS || { listening: [], reading: [], pages: {} };
  var page = document.body.getAttribute('data-page');
  var main = document.getElementById('main');
  var ME = null;

  /* ---------- tiny helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function initials(n) { return String(n || '?').trim().split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); }
  function avatar(u, cls) { return '<span class="av ' + (cls || '') + '">' + (u && u.photo ? '<img src="' + esc(u.photo) + '" alt="">' : esc(initials(u && u.name))) + '</span>'; }
  function fmtDate(ms) { return new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }
  function band1(b) { return (Math.round(b * 2) / 2).toFixed(1); }
  function daysTo(d) { if (!d) return null; var t = new Date(d + 'T00:00:00'), n = new Date(); n.setHours(0, 0, 0, 0); return Math.round((t - n) / 864e5); }
  function toast(msg) {
    var t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }
  function api(path, opts) {
    opts = opts || {};
    var go = function (n) {
      return fetch(path, { method: opts.method || 'GET', headers: opts.body ? { 'content-type': 'application/json' } : {}, body: opts.body ? JSON.stringify(opts.body) : undefined, credentials: 'same-origin' })
        .then(function (r) { if ((r.status === 502 || r.status === 503 || r.status === 504) && n < 3) return new Promise(function (ok) { setTimeout(ok, 400 * (n + 1)); }).then(function () { return go(n + 1); }); return r; },
          function (e) { if (n < 3) return new Promise(function (ok) { setTimeout(ok, 400 * (n + 1)); }).then(function () { return go(n + 1); }); throw e; });
    };
    return go(0)
      .then(function (r) {
        if (r.status === 401) { location.href = '/login?next=' + encodeURIComponent(location.pathname + location.search); throw new Error('signin'); }
        return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.error || 'Something went wrong.'); return j; });
      });
  }
  function cacheMe(m) { try { sessionStorage.setItem('zi-me', JSON.stringify(m)); } catch (e) {} }
  function cachedMe() { try { return JSON.parse(sessionStorage.getItem('zi-me') || 'null'); } catch (e) { return null; } }

  var I = {
    ge: '<rect x="3.5" y="4" width="17" height="16" rx="2.5"/><path d="M7 16l2.6-7.5L12.2 16M7.9 13.6h3.4"/><circle cx="15.4" cy="14.3" r="1.7"/><path d="M17.1 12.4V16"/>',
    home: '<path d="M4 10.5 12 4l8 6.5V19a2 2 0 0 1-2 2h-3.5v-6h-5v6H6a2 2 0 0 1-2-2z"/>',
    listen: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4.5" height="7" rx="1.5"/><rect x="16.5" y="14" width="4.5" height="7" rx="1.5"/>',
    read: '<path d="M12 6c-2.5-2-6-2-9-1v14c3-1 6.5-1 9 1 2.5-2 6-2 9-1V5c-3-1-6.5-1-9 1z"/><path d="M12 6v14"/>',
    books: '<path d="M4 4h4v16H4zM10 4h4v16h-4z"/><path d="m16 5 3.8-1 2.2 15.5-3.8 1z"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    pfull: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9 4v16M5.5 8h1.5M5.5 11h1.5M5.5 14h1.5"/>',
    pmini: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7.5 4v16"/>',
    phide: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M13 9l-3 3 3 3"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    send: '<path d="M21 3 3 10.5l7 2.5 2.5 7z"/><path d="m10 13 4-4"/>',
    tracker: '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4M8 14l2.5 2.5L16 12"/>',
    cards: '<rect x="4" y="7" width="12" height="14" rx="2.5"/><path d="M8 7V5.5A2.5 2.5 0 0 1 10.5 3h7A2.5 2.5 0 0 1 20 5.5v9a2.5 2.5 0 0 1-2.5 2.5H16"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    mark: '<path d="M6 3h12v18l-6-4.5L6 21z"/>',
    dl: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
    out: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3"/>',
    flame: '<path d="M12 3c1 3.5 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.5 1 2.3 2 2.7C10.5 8.5 11 6 12 3z"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/>'
  };
  I.chat = '<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>';
  I.people = '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>';
  function ic(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[n] + '</svg>'; }

  /* ---------- data helpers ---------- */
  function allResults() { return (ME && ME.results) || []; }
  function isPart(id) { return /-p\dt?$/.test(id); }
  function results() { return allResults().filter(function (r) { return !isPart(r.test); }); }
  function saved() { return ((ME && ME.saved) || []).filter(function (x) { return x.indexOf('test:challenge-') !== 0; }); }
  function challengeStart() { var c = ((ME && ME.saved) || []).filter(function (x) { return x.indexOf('test:challenge-') === 0; })[0]; if (!c) return null; var d = c.slice(15); return d.slice(0, 4) + '-' + d.slice(4, 6) + '-' + d.slice(6, 8); }
  function isSaved(item) { return saved().indexOf(item) >= 0; }
  function testId(skill, vol, n) { return skill + '-' + vol + '-' + n; }
  function attUrl(r) { var u = testUrl(r.test); return u + (u.indexOf('?') < 0 ? '?' : '&') + 'attempt=' + r.finished; }
  function testUrl(id) { var p = id.split('-'); return '/tests/' + p[0] + '-' + p[1] + '/test-' + p[2] + (p[3] ? '?part=' + p[3].slice(1) : ''); }
  function partLabel(skill) { return skill === 'listening' ? 'Part' : 'Passage'; }
  function testName(id) { var p = id.split('-'); return (p[0] === 'listening' ? 'Listening' : 'Reading') + ' · Vol ' + p[1] + ', Test ' + p[2] + (p[3] ? ' · ' + partLabel(p[0]) + ' ' + p[3].slice(1) : ''); }
  function partTotal(id) { var p = id.split('-'), v = (T[p[0]] || []).filter(function (x) { return x.vol == p[1]; })[0]; return p[0] === 'listening' ? 10 : (v ? null : null); }
  function bestPart(id) { var b = null; allResults().forEach(function (r) { if (r.test === id && (!b || r.score > b.score)) b = r; }); return b; }
  function randomTest(skill, part) {
    var vols = T[skill] || [], all = [];
    vols.forEach(function (v) { v.tests.forEach(function (t) { if (part) t.parts.forEach(function (_, k) { all.push(testId(skill, v.vol, t.n) + '-p' + (k + 1)); }); else all.push(testId(skill, v.vol, t.n)); }); });
    var fresh = all.filter(function (id) { return !allResults().some(function (r) { return r.test === id; }); });
    var pool = fresh.length ? fresh : all;
    return pool[Math.floor(Math.random() * pool.length)];
  }
  function best(id) { var b = null; results().forEach(function (r) { if (r.test === id && (!b || r.score > b.score)) b = r; }); return b; }
  function attempts(id) { return results().filter(function (r) { return r.test === id; }).length; }
  function latestBand(skill) { var r = results().filter(function (x) { return x.skill === skill; }); if (!r.length) return null; var last = r.slice(0, 3); return last.reduce(function (a, x) { return a + x.band; }, 0) / last.length; }
  function bestBand(skill) { var b = null; results().forEach(function (r) { if (r.skill === skill && (b === null || r.band > b)) b = r.band; }); return b; }
  function doneCount(skill) { var s = {}; results().forEach(function (r) { if (!skill || r.skill === skill) s[r.test] = 1; }); return Object.keys(s).length; }
  function totalTests(skill) { return (T[skill] || []).reduce(function (a, v) { return a + v.tests.length; }, 0); }
  function nextTest(skill) { var vols = T[skill] || []; for (var i = 0; i < vols.length; i++) for (var j = 0; j < vols[i].tests.length; j++) { var id = testId(skill, vols[i].vol, vols[i].tests[j].n); if (!best(id)) return id; } return null; }
  function bookBySlug(s) { return S.books.filter(function (b) { return b.slug === s; })[0]; }
  function pagesOf(slug) { return T.pages && T.pages[slug] ? T.pages[slug] + ' pages' : 'PDF'; }

  function toggleSave(item, btn) {
    var on = !isSaved(item);
    ME.saved = on ? [item].concat(saved()) : saved().filter(function (x) { return x !== item; });
    cacheMe(ME);
    if (btn) { btn.setAttribute('aria-pressed', on); btn.setAttribute('aria-label', on ? 'Remove from saved' : 'Save'); }
    toast(on ? 'Saved to your profile' : 'Removed from saved');
    api('/api/saved', { method: 'POST', body: { item: item, on: on } }).catch(function (e) { toast(e.message); });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-save]');
    if (b) { e.preventDefault(); toggleSave(b.getAttribute('data-save'), b); }
  });
  function saveBtn(item) { var on = isSaved(item); return '<button class="icon-btn" data-save="' + item + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove from saved' : 'Save') + '" title="Save">' + ic('mark') + '</button>'; }

  /* ---------- shell ---------- */
  var NAV = [['index', '/', 'Home', 'home'], ['listening', '/listening', 'Listening', 'listen'], ['reading', '/reading', 'Reading', 'read'], ['writing', '/writing', 'Writing', 'pen'], ['speaking', '/speaking', 'Speaking', 'mic'], ['vocab', '/vocab', 'Vocabulary', 'cards'], ['english', '/english', 'General English', 'ge'], ['chat', '/chat', 'Chat', 'chat'], ['books', '/books', 'Books', 'books'], ['challenge', '/challenge', '30-day challenge', 'flame'], ['tracker', '/tracker', 'Study tracker', 'tracker'], ['leaderboard', '/leaderboard', 'Leaderboard', 'trophy'], ['account', '/account', 'Profile', 'user']];
  function shell() {
    var MORE = ['books', 'challenge', 'leaderboard'], PRACT = ['listening', 'reading', 'writing', 'speaking'];
    var navLink = function (n) { return '<a href="' + n[1] + '"' + (n[0] === page ? ' aria-current="page"' : '') + '>' + ic(n[3]) + n[2] + '</a>'; };
    var CHEV = '<svg class="nmore-c" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    var GRID = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/></svg>';
    var TGT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9.5 4V3h5v1M9 12.5l2 2 4-4"/></svg>';
    var grp = function (cls, label, icon, keys, lsk, def) {
      var open = false;
      if (keys.indexOf(page) >= 0) open = true;
      return '<div class="nmore ' + cls + (open ? ' open' : '') + '"><button type="button" class="nmore-b" data-ls="' + lsk + '" aria-expanded="' + open + '">' + icon + '<span>' + label + '</span>' + CHEV + '</button><div class="nmore-p"><div>' + NAV.filter(function (n) { return keys.indexOf(n[0]) >= 0; }).map(navLink).join('') + '</div></div></div>';
    };
    var byKey = function (k) { return NAV.filter(function (n) { return n[0] === k; })[0]; };
    var trk = byKey('tracker');
    var navHtml = navLink(byKey('index')) +
      grp('npr', 'Practice', TGT, PRACT, 'zi-nav-pr', true) +
      navLink(byKey('vocab')) + navLink(byKey('english')) + navLink(byKey('chat')) +
      grp('nmo', 'More', GRID, MORE, 'zi-nav-more', false) +
      '<a href="/tracker" class="ntrk"' + (page === 'tracker' ? ' aria-current="page"' : '') + '>' + ic(trk[3]) + '<span>Study tracker</span></a>' +
      '<a href="/chat#ai" class="nai"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>AI mentor</a>';
    if (!window.ZI_NAVG) { window.ZI_NAVG = 1;
      document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.nmore-b[data-ls]'); if (!b) return; var p = b.parentNode, o = p.classList.toggle('open'); b.setAttribute('aria-expanded', o); try { localStorage.setItem(b.getAttribute('data-ls'), o ? '1' : '0'); } catch (x) {} });
      var ncs = document.createElement('style'); ncs.textContent = '.rail a.ntrk{position:relative;margin:14px 0 6px;background:linear-gradient(135deg,rgba(200,16,46,.22),rgba(200,16,46,.08));border:1px solid rgba(200,16,46,.35);color:#fff!important;font-weight:700}.rail a.ntrk svg{color:#ff5a72}.rail a.ntrk span{flex:1}.rail a.ntrk em{font-style:normal;font:700 10px/1 Inter,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;background:#c8102e;color:#fff;border-radius:99px;padding:4px 7px}.rail a.nai{margin:0 0 6px;border:1px solid rgba(200,16,46,.55);background:rgba(255,255,255,.04);font-weight:700;color:#fff!important}.rail a.nai svg{color:#ff5a72}.rail a.nai:hover{background:rgba(200,16,46,.12)}html:not(.zi-dk) .rail a.nai{color:inherit}.rail a.ntrk:hover{background:linear-gradient(135deg,rgba(200,16,46,.3),rgba(200,16,46,.12))}html:not(.zi-dk) .rail a.ntrk{color:inherit}'; document.head.appendChild(ncs);
    }
    var rail = document.createElement('aside');
    rail.className = 'rail';
    var RM = ['full', 'hidden'];
    rail.innerHTML = '<div class="rhead"><a class="brand" href="/"><i>Z</i><span class="bt">ZUBAYR IELTS</span></a><button type="button" class="rtog" title="Hide menu" aria-label="Hide menu">' + ic('phide') + '</button></div><nav class="nav" aria-label="Main">' + navHtml + '</nav>' +
      '<a class="me" role="button" tabindex="0" aria-haspopup="menu" id="railMe">' + avatar(ME && ME.user) + '<span style="min-width:0"><b>' + esc(ME ? ME.user.name : '…') + '</b><span>' + esc(ME ? ME.user.email : '') + '</span></span></a>' +
      '<div class="credit">By ' + esc(S.author) + ' · <a href="' + S.telegram + '" target="_blank" rel="noopener">Telegram</a></div>';
    var top = document.createElement('header');
    top.className = 'top';
    top.innerHTML = '<a class="brand" href="/"><i>Z</i>ZUBAYR IELTS</a><span class="topr"><a class="icon-btn" href="/chat" aria-label="Chat">' + ic('chat') + '</a><a class="icon-btn" href="/books" aria-label="Books">' + ic('books') + '</a><a class="icon-btn" href="/challenge" aria-label="30-day challenge">' + ic('flame') + '</a><a class="icon-btn" href="/tracker" aria-label="Study tracker">' + ic('tracker') + '</a><button type="button" class="icon-btn zi-mb" aria-label="Menu" aria-expanded="false"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><a href="/account" aria-label="Profile" id="topMe">' + avatar(ME && ME.user) + '</a></span>';
    var tabs = document.createElement('nav');
    tabs.className = 'tabs-m'; tabs.setAttribute('aria-label', 'Main');
    tabs.innerHTML = NAV.filter(function (n) { return ['index', 'listening', 'reading', 'speaking', 'writing'].indexOf(n[0]) >= 0; }).map(function (n) { return '<a href="' + n[1] + '"' + (n[0] === page ? ' aria-current="page"' : '') + '>' + ic(n[3]) + n[2] + '</a>'; }).join('');
    var show = document.createElement('button');
    show.className = 'rshow'; show.type = 'button'; show.title = 'Show menu'; show.setAttribute('aria-label', 'Show menu'); show.innerHTML = ic('menu');
    document.body.insertBefore(top, main); document.body.insertBefore(rail, top); document.body.appendChild(tabs); document.body.appendChild(show);
    var setRM = function (m) { RM.forEach(function (x) { document.documentElement.classList.toggle('rm-' + x, x === m); }); try { localStorage.setItem('zi-rail', m); } catch (e) {} Array.prototype.forEach.call(rail.querySelectorAll('[data-rm]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-rm') === m)); }); };
    var cur = 'full'; try { cur = localStorage.getItem('zi-rail') || 'full'; } catch (e) {} if (RM.indexOf(cur) < 0) cur = 'full';
    setRM(cur);
    rail.querySelector('.rtog').addEventListener('click', function () { setRM('hidden'); });
    show.addEventListener('click', function () { setRM('full'); });
    Array.prototype.forEach.call(rail.querySelectorAll('.nav a'), function (a) { a.title = a.textContent; });
  }
  function refreshShell() {
    var r = $('#railMe'); if (r) r.innerHTML = avatar(ME.user) + '<span style="min-width:0"><b>' + esc(ME.user.name) + '</b><span>' + esc(ME.user.email) + '</span></span>';
    var t = $('#topMe'); if (t) t.innerHTML = avatar(ME.user);
  }
  function foot() { return '<div class="foot"><span>© ' + new Date().getFullYear() + ' Zubayr IELTS · Independent practice material, not affiliated with the official IELTS partners.</span><a href="' + S.telegram + '" target="_blank" rel="noopener">Telegram</a></div>'; }

  /* ---------- pages ---------- */
  var R = {};

  R.index = function () {
    var u = ME.user, first = esc(String(u.name).split(' ')[0]);
    var h = new Date().getHours(), hi = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
    var lb = latestBand('listening'), rb = latestBand('reading');
    var d = daysTo(u.exam_date);
    var goal;
    if (u.target) {
      var cur = [lb, rb].filter(function (x) { return x !== null; });
      var avg = cur.length ? cur.reduce(function (a, b) { return a + b; }, 0) / cur.length : null;
      var pct = avg === null ? 0 : Math.max(4, Math.min(100, (avg - 4) / (u.target - 4) * 100));
      goal = '<div class="goal"><div class="l"><small>Target band</small><div class="big">' + band1(u.target) + '</div>' +
        '<div class="bar" aria-hidden="true"><i style="width:' + pct.toFixed(0) + '%"></i></div>' +
        '<p>' + (avg === null ? 'Take a Listening or Reading test to see how close you are.' : 'Your recent Listening and Reading average is <b style="color:#fff">' + band1(avg) + '</b>.') + '</p></div>' +
        '<div class="r"><small>Exam date</small>' + (d === null ? '<div class="big" style="font-size:30px;margin-top:6px">Not set</div><a class="btn ghost sm" href="/account#goal">Add your exam date</a>'
          : d >= 0 ? '<div class="big"><em>' + d + '</em></div><p>' + (d === 1 ? 'day' : 'days') + ' left · ' + fmtDate(new Date(u.exam_date + 'T00:00:00')) + '</p>'
            : '<div class="big" style="font-size:30px;margin-top:6px">Exam passed</div><a class="btn ghost sm" href="/account#goal">Set a new date</a>') + '</div></div>';
    } else {
      goal = '<div class="goal"><div class="l"><small>Your goal</small><div class="big" style="font-size:34px;margin-top:6px">Set your target band</div><p>Add your target band and exam date, and your home page will count down and track your progress.</p><a class="btn ghost sm" href="/account#goal">Set a goal</a></div>' +
        '<div class="r"><small>Tests done</small><div class="big">' + doneCount() + '</div><p>of ' + (totalTests('listening') + totalTests('reading')) + ' Listening and Reading tests</p></div></div>';
    }
    var stat = function (v, l, s) { return '<div class="card stat"><span>' + l + '</span><b>' + v + '</b><small>' + s + '</small></div>'; };
    var nl = nextTest('listening'), nr = nextTest('reading');
    var recent = (function () { var seen = {}; return allResults().filter(function (r) { if (seen[r.test]) return false; seen[r.test] = 1; return true; }).slice(0, 5); })();
    var sv = saved().slice(0, 4);
    main.innerHTML =
      '<div class="hello"><div><p class="muted small" style="font-weight:600">' + new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) + '</p><h1>' + hi + ', ' + first + '</h1></div>' +
      '</div>' +
      goal +
      '<div class="grid g4 sec">' +
      stat(doneCount('listening') + '<span class="muted" style="font-size:16px;font-weight:600"> / ' + totalTests('listening') + '</span>', 'Listening tests', 'done') +
      stat(doneCount('reading') + '<span class="muted" style="font-size:16px;font-weight:600"> / ' + totalTests('reading') + '</span>', 'Reading tests', 'done') +
      stat(bestBand('listening') === null ? '–' : band1(bestBand('listening')), 'Best Listening band', bestBand('listening') === null ? 'no tests yet' : 'from your tests') +
      stat(bestBand('reading') === null ? '–' : band1(bestBand('reading')), 'Best Reading band', bestBand('reading') === null ? 'no tests yet' : 'from your tests') + '</div>' +
      '<div class="grid g2 sec" style="align-items:start">' +
      '<div class="card"><div class="sec-h"><h2>Your progress</h2><div class="legend"><span><i style="background:var(--red)"></i>Listening</span><span><i style="background:var(--ink)"></i>Reading</span></div></div>' +
      (results().length ? '<div class="chart" id="chart" role="img" aria-label="Band scores over time"></div>' : '<div class="empty"><b>No scores yet</b>Finish a test and your band will appear here.</div>') + '</div>' +
      '<div><div class="sec-h"><h2>Recent results</h2>' + (allResults().length ? '<a href="/account#history">All results</a>' : '') + '</div>' +
      (recent.length ? '<div class="rows">' + recent.map(resultRow).join('') + '</div>' : '<div class="empty"><b>Nothing here yet</b>Your finished tests will be listed here.</div>') + '</div></div>' +
      '<div class="sec"><div class="sec-h"><h2>Practise</h2></div><div class="grid g3">' +
      skillTile('listening', 'Listening', '4 parts · 40 questions · about 30 minutes', 'listen') +
      skillTile('reading', 'Reading', '3 passages · 40 questions · 60 minutes', 'read') +
      '<a class="skill" href="/speaking"><span class="ico">' + ic('mic') + '</span><h3>Speaking</h3><p>Random Part 1, 2 and 3 questions from the current exam season, with timers.</p><span class="go">Practise speaking →</span></a>' +
      '<a class="skill" href="/writing"><span class="ico">' + ic('pen') + '</span><h3>Writing</h3><p>Task 1 and Task 2 questions with a timer and word counter.</p><span class="go">Practise writing →</span></a>' +
      challengeTile() + '</div></div>' +
      '<div class="sec"><div class="grid g2">' + randomTile() + '<a class="skill" href="/tracker"><span class="ico">' + ic('tracker') + '</span><h3>Study tracker</h3><p>Tick off your daily habits and keep your streak going.</p><span class="go">Open the tracker →</span></a></div></div>' +
      (sv.length ? '<div class="sec"><div class="sec-h"><h2>Saved</h2><a href="/account#saved">See all</a></div><div class="rows">' + sv.map(savedRow).join('') + '</div></div>' : '') +
      foot();
    drawChart();
  };
  function skillTile(skill, name, sub, icon) {
    var done = doneCount(skill), tot = totalTests(skill);
    return '<a class="skill" href="/' + skill + '"><span class="ico">' + ic(icon) + '</span><h3>' + name + '</h3><p>' + sub + '</p><div class="meter" aria-hidden="true"><i style="width:' + (tot ? done / tot * 100 : 0) + '%"></i></div><span class="small muted">' + done + ' of ' + tot + ' done</span><span class="go">See the tests →</span></a>';
  }
  function resultRow(r) {
    return '<a class="row" href="' + attUrl(r) + '"><span class="ic' + (r.skill === 'listening' ? ' l' : '') + '">' + ic(r.skill === 'listening' ? 'listen' : 'read') + '</span>' +
      '<span class="t"><b>' + esc(testName(r.test)) + '</b><span>' + fmtDate(r.finished) + (r.mode === 'practice' ? ' · Practice' : '') + '</span></span>' +
      (isPart(r.test) ? '<span class="sc"><b>' + r.score + '</b><span>part score</span></span></a>' : '<span class="sc"><b>' + band1(r.band) + '</b><span>' + r.score + ' / 40</span></span></a>');
  }
  function savedRow(item) {
    var kind = item.split(':')[0], id = item.slice(kind.length + 1);
    if (kind === 'book') {
      var b = bookBySlug(id); if (!b) return '';
      return '<div class="row"><span class="ic">' + ic('books') + '</span><a class="t" style="text-decoration:none" href="/files/pdf/' + b.slug + '.pdf" target="_blank" rel="noopener"><b>' + esc(b.title) + '</b><span>' + esc(b.skill) + ' · ' + pagesOf(b.slug) + '</span></a>' + saveBtn(item) + '</div>';
    }
    var bt = best(id);
    return '<div class="row"><span class="ic' + (id.indexOf('listening') === 0 ? ' l' : '') + '">' + ic(id.indexOf('listening') === 0 ? 'listen' : 'read') + '</span><a class="t" style="text-decoration:none" href="' + testUrl(id) + '"><b>' + esc(testName(id)) + '</b><span>' + (bt ? 'Best ' + bt.score + ' / 40' : 'Not done yet') + '</span></a>' + saveBtn(item) + '</div>';
  }
  function drawChart() {
    var el = $('#chart'); if (!el) return;
    var rs = results().slice().reverse();
    function draw() {
      var W = el.clientWidth, H = el.clientHeight, pl = 30, pr = 10, pt = 10, pb = 22;
      var y = function (b) { b = Math.max(3, Math.min(9, b)); return pt + (1 - (b - 3) / 6) * (H - pt - pb); };
      var x = function (i) { return pl + (rs.length < 2 ? (W - pl - pr) / 2 : i / (rs.length - 1) * (W - pl - pr)); };
      var g = '';
      [4, 5, 6, 7, 8, 9].forEach(function (b) { g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(b) + '" y2="' + y(b) + '" stroke="#ecebe6"/><text x="' + (pl - 8) + '" y="' + (y(b) + 4) + '" text-anchor="end" font-size="11" fill="#8a9099">' + b + '</text>'; });
      ['listening', 'reading'].forEach(function (sk) {
        var pts = []; rs.forEach(function (r, i) { if (r.skill === sk) pts.push([x(i), y(r.band), r]); });
        if (!pts.length) return;
        var col = sk === 'listening' ? '#c8102e' : '#14171c';
        if (pts.length > 1) g += '<path d="' + pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ') + '" fill="none" stroke="' + col + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
        pts.forEach(function (p) { g += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4.5" fill="#fff" stroke="' + col + '" stroke-width="2.5"><title>' + esc(testName(p[2].test)) + ': ' + band1(p[2].band) + '</title></circle>'; });
      });
      if (rs.length) { g += '<text x="' + pl + '" y="' + (H - 4) + '" font-size="11" fill="#8a9099">' + fmtDate(rs[0].finished) + '</text>'; if (rs.length > 1) g += '<text x="' + (W - pr) + '" y="' + (H - 4) + '" font-size="11" fill="#8a9099" text-anchor="end">' + fmtDate(rs[rs.length - 1].finished) + '</text>'; }
      el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '">' + g + '</svg>';
    }
    var ro = new ResizeObserver(draw); ro.observe(el);
  }

  function testsPage(skill) {
    var vols = T[skill], label = skill === 'listening' ? 'Part' : 'Passage', name = skill === 'listening' ? 'Listening' : 'Reading';
    var start = 0, m = location.hash.match(/vol(\d)/);
    if (m) start = Math.max(0, vols.findIndex(function (v) { return v.vol == m[1]; }));
    else { try { start = +localStorage.getItem('zi-vol-' + skill) || 0; } catch (e) {} }
    main.innerHTML = '<div class="head"><div><h1>' + name + ' tests</h1><p class="sub">' + (skill === 'listening' ? 'Each test has 4 parts and 40 questions. Use headphones and type your answers as you listen.' : 'Each test has 3 passages, 40 questions and 60 minutes, with the passage and questions side by side.') + '</p></div>' +
      '<div class="card stat" style="padding:14px 18px"><span>Done</span><b>' + doneCount(skill) + ' <span class="muted" style="font-size:16px">/ ' + totalTests(skill) + '</span></b></div></div>' +
      '<div class="seg" role="tablist">' + vols.map(function (v, i) { return '<button role="tab" data-i="' + i + '" aria-selected="false">Volume ' + v.vol + '</button>'; }).join('') + '</div>' +
      '<div class="ts-srch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="tsQ" type="search" autocomplete="off" placeholder="Search all ' + name + ' tests by ' + (skill === 'listening' ? 'part' : 'passage') + ' name, e.g. ' + (skill === 'listening' ? 'zoo, hotel, museum' : 'silk, mammoth, Mozart') + '"></div>' +
      '<div class="volbar" id="volbar"></div><div class="grid g2" id="list"></div>' + foot();
    if (!document.getElementById('ts-css')) { var tcs = document.createElement('style'); tcs.id = 'ts-css'; tcs.textContent = '.ts-srch{display:flex;align-items:center;gap:8px;border:1.5px solid #dcdad3;border-radius:12px;background:#fff;padding:0 12px;height:46px;margin:18px 0 16px}.ts-srch:focus-within{border-color:#14171c}.ts-srch svg{width:18px;height:18px;fill:none;stroke:#8a9099;stroke-width:2;stroke-linecap:round;flex:none}.ts-srch input{flex:1;border:0;outline:0;background:none;font:500 15px Inter,system-ui,sans-serif;color:inherit;min-width:0}.ts-hit mark{background:#fff1a8;color:inherit;border-radius:3px;padding:0 1px}.zi-dk .ts-srch{background:#1d2128;border-color:#2c313a}'; document.head.appendChild(tcs); }
    var curI = 0;
    function hl(s, words) { var out = esc(s); words.forEach(function (w) { if (w.length < 2) return; out = out.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); }); return out; }
    function search(raw) {
      var qs = String(raw || '').trim().toLowerCase();
      if (!qs) { $('.seg').style.display = ''; show(curI); return; }
      var words = qs.split(/\s+/), hits = [];
      vols.forEach(function (v) { v.tests.forEach(function (t) { t.parts.forEach(function (p, k) {
        var hay = (p + ' volume ' + v.vol + ' vol ' + v.vol + ' test ' + t.n + ' ' + label + ' ' + (k + 1)).toLowerCase();
        if (words.every(function (w) { return hay.indexOf(w) >= 0; })) hits.push({ v: v, t: t, p: p, k: k });
      }); }); });
      $('.seg').style.display = 'none';
      $('#volbar').innerHTML = '<p class="p"><b>' + hits.length + ' ' + (hits.length === 1 ? 'match' : 'matches') + '</b> in all ' + name + ' volumes</p>';
      $('#list').innerHTML = hits.length ? hits.slice(0, 60).map(function (h) {
        var pid = testId(skill, h.v.vol, h.t.n) + '-p' + (h.k + 1), pb = bestPart(pid);
        return '<article class="test ts-hit"><div class="hd"><span class="num">' + (h.k + 1) + '</span><span class="t"><b>' + hl(h.p, words) + '</b><span class="chip grey">Volume ' + h.v.vol + ' · Test ' + h.t.n + ' · ' + label + ' ' + (h.k + 1) + '</span>' + (pb ? ' <span class="chip green">✓ ' + pb.score + '</span>' : '') + '</span></div>' +
          '<div class="btns"><a class="btn red sm" href="' + h.t.online + '?part=' + (h.k + 1) + '">Practise this ' + label.toLowerCase() + '</a><a class="btn ghost sm" href="' + h.t.online + '">Full test</a></div></article>';
      }).join('') : '<div class="empty" style="grid-column:1/-1"><b>Nothing found</b>Try another word from the ' + label.toLowerCase() + ' title.</div>';
    }
    var tsT; $('#tsQ').addEventListener('input', function () { var el = this; clearTimeout(tsT); tsT = setTimeout(function () { search(el.value); }, 200); });
    function show(i) {
      curI = i;
      var v = vols[i], slug = skill + '-volume-' + v.vol;
      $$('.seg button').forEach(function (b, j) { b.setAttribute('aria-selected', j === i); });
      $('#volbar').innerHTML = !(T.pages||{})[slug] ? '<p class="p"><b>' + name + ' Volume ' + v.vol + '</b> · ' + v.tests.length + ' tests, online only</p>' : '<p class="p"><b>' + name + ' Volume ' + v.vol + '</b> · the whole book with all 10 tests and answer keys · ' + pagesOf(slug) + '</p>' +
        '<div class="btns"><a class="btn ghost sm" href="/files/pdf/' + slug + '.pdf" target="_blank" rel="noopener">Open the book</a>' + saveBtn('book:' + slug) + '</div>';
      $('#list').innerHTML = v.tests.map(function (t) {
        var id = testId(skill, v.vol, t.n), b = best(id), a = attempts(id);
        return '<article class="test' + (b ? ' done' : '') + '"><div class="hd"><span class="num">' + t.n + '</span><span class="t"><b>Test ' + t.n + '</b>' +
          (b ? '<span class="chip green">Best ' + b.score + ' / 40 · ' + band1(b.band) + '</span>' + (a > 1 ? ' <span class="small muted">' + a + ' tries</span>' : '') : '<span class="chip grey">Not started</span>') + '</span>' + saveBtn('test:' + id) + '</div>' +
          '<ol>' + t.parts.map(function (p, k) { var pid = id + '-p' + (k + 1), pb = bestPart(pid); return '<li><em>' + label + ' ' + (k + 1) + '</em><span class="pt">' + esc(p) + '</span><a class="pgo' + (pb ? ' done' : '') + '" href="' + t.online + '?part=' + (k + 1) + '" aria-label="Practise ' + label + ' ' + (k + 1) + ' only">' + (pb ? '✓ ' + pb.score : 'Practise') + '</a></li>'; }).join('') + '</ol>' +
          '<div class="btns"><a class="btn ' + (b ? '' : 'red') + ' sm" href="' + t.online + '">' + (b ? 'Take again' : 'Start test') + '</a>' + (t.pdf ? '<a class="btn ghost sm" href="' + t.pdf + '" target="_blank" rel="noopener" aria-label="Test ' + t.n + ' as PDF">PDF</a>' : '') + '</div></article>';
      }).join('');
      try { localStorage.setItem('zi-vol-' + skill, i); } catch (e) {}
    }
    $('.seg').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show(+b.getAttribute('data-i')); });
    show(Math.min(Math.max(0, start), vols.length - 1));
  }
  R.listening = function () { testsPage('listening'); };
  R.reading = function () { testsPage('reading'); };

  R.books = function () {
    var cats = ['All', 'Listening', 'Reading', 'Writing', 'Speaking', 'Saved'];
    var cur = 'All'; try { cur = sessionStorage.getItem('zi-bookcat') || 'All'; } catch (e) {}
    main.innerHTML = '<div class="head"><div><h1>Books</h1><p class="sub">' + S.books.length + ' books as PDF. Open them here or download them to your phone.</p></div></div>' +
      '<div class="seg" role="tablist" style="flex-wrap:wrap">' + cats.map(function (c) { return '<button role="tab" data-c="' + c + '">' + c + '</button>'; }).join('') + '</div>' +
      '<div class="books sec" id="books"></div>' + foot();
    function show(c) {
      cur = c; try { sessionStorage.setItem('zi-bookcat', c); } catch (e) {}
      $$('.seg button').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-c') === c); });
      var list = S.books.filter(function (b) { return c === 'All' || b.skill === c || (c === 'Saved' && isSaved('book:' + b.slug)); });
      $('#books').innerHTML = list.length ? list.map(function (b) {
        var f = '/files/pdf/' + b.slug + '.pdf';
        return '<div class="book"><a class="cover" href="' + f + '" target="_blank" rel="noopener" aria-label="Open ' + esc(b.title) + '"><img src="/img/' + b.slug + '.jpg?c=2" alt="" loading="lazy" width="420" height="594"></a>' +
          '<h3>' + esc(b.title) + '</h3><p>' + esc(b.text) + '</p><div class="meta">' + esc(b.skill) + ' · ' + pagesOf(b.slug) + '</div>' +
          '<div class="btns"><a class="btn sm" href="' + f + '" target="_blank" rel="noopener">Open</a><a class="icon-btn" href="' + f + '" download aria-label="Download" title="Download">' + ic('dl') + '</a>' + saveBtn('book:' + b.slug) + '</div></div>';
      }).join('') : '<div class="empty" style="grid-column:1/-1"><b>No saved books yet</b>Tap the bookmark on any book to keep it here.</div>';
    }
    $('.seg').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show(b.getAttribute('data-c')); });
    show(cats.indexOf(cur) >= 0 ? cur : 'All');
  };

  R.account = function () {
    var u = ME.user, opts = '<option value="">No target yet</option>';
    for (var b = 9; b >= 4; b -= 0.5) opts += '<option value="' + b + '"' + (Number(u.target) === b ? ' selected' : '') + '>' + b.toFixed(1) + '</option>';
    var rs = allResults();
    main.innerHTML =
      '<div class="head"><div class="prof"><button type="button" id="photoBtn" style="border:0;background:none;padding:0;cursor:pointer;position:relative" aria-label="Change photo">' + avatar(u, 'lg') + '</button>' +
      '<div class="who"><b>' + esc(u.name) + '</b><span>' + esc(u.email) + ' · member since ' + fmtDate(u.created) + '</span><div class="btns" style="margin-top:10px"><button class="btn ghost sm" id="photoBtn2" type="button">' + (u.photo ? 'Change photo' : 'Add a photo') + '</button>' + (u.photo ? '<button class="btn ghost sm" id="photoDel" type="button">Remove photo</button>' : '') + '</div></div></div>' +
      '<button class="btn ghost" id="logout" type="button">' + ic('out') + 'Log out</button></div>' +
      '<input type="file" id="photoIn" accept="image/*" hidden>' +
      '<div class="grid g2" style="align-items:start">' +
      '<form class="card" id="goal"><h2 style="margin-bottom:16px">Profile and goal</h2>' +
      '<div class="field"><label class="f" for="pName">Name</label><input class="in" id="pName" maxlength="60" value="' + esc(u.name) + '" autocomplete="name" required></div>' +
      '<div class="grid g2" style="gap:12px"><div class="field"><label class="f" for="pTarget">Target band</label><select class="in" id="pTarget">' + opts + '</select></div>' +
      '<div class="field"><label class="f" for="pExam">Exam date</label><input class="in" type="date" id="pExam" value="' + esc(u.exam_date || '') + '"></div></div>' +
      '<p class="err" id="pErr" hidden></p><button class="btn red" type="submit">Save changes</button></form>' +
      '<div id="saved"><div class="sec-h"><h2>Saved</h2></div>' + (saved().length ? '<div class="rows">' + saved().map(savedRow).join('') + '</div>' : '<div class="empty"><b>Nothing saved yet</b>Tap the bookmark on a test or book to keep it here.</div>') + '</div></div>' +
      '<div class="sec" id="history"><div class="sec-h"><h2>Test history</h2><span class="muted small">' + rs.length + ' result' + (rs.length === 1 ? '' : 's') + '</span></div>' +
      (rs.length ? '<div class="card scroll" style="padding:6px 10px"><table class="tbl"><thead><tr><th>Date</th><th>Test</th><th>Mode</th><th style="text-align:right">Score</th><th style="text-align:right">Band</th><th></th></tr></thead><tbody>' +
        rs.map(function (r) { var pt = isPart(r.test); return '<tr><td style="white-space:nowrap">' + fmtDate(r.finished) + '</td><td><a href="' + attUrl(r) + '" style="text-decoration:none;font-weight:600">' + esc(testName(r.test)) + '</a></td><td class="muted">' + (r.mode === 'practice' ? 'Practice' : 'Exam') + '</td><td class="num">' + r.score + (pt ? '' : ' / 40') + '</td><td class="num"><b>' + (pt ? '–' : band1(r.band)) + '</b></td><td class="num"><button class="del" type="button" data-del="' + r.test + '|' + r.finished + '" aria-label="Remove this result">Remove</button></td></tr>'; }).join('') + '</tbody></table></div>' +
        '<div class="resetbox"><div><b>Start again from zero</b><p class="sub small">Removes every test and part score from your profile. Saved books, words and your goal stay.</p></div><button class="btn danger sm" type="button" id="resetAll">Reset all progress</button></div>'
        : '<div class="empty"><b>No tests yet</b>When you finish a test, its score is saved here automatically.</div>') + '</div>' +
      '<div class="grid g2 sec" style="align-items:start">' +
      '<form class="card" id="pwForm"><h2 style="margin-bottom:16px">Change password</h2>' +
      '<div class="field"><label class="f" for="pwCur">Current password</label><input class="in" type="password" id="pwCur" autocomplete="current-password" required></div>' +
      '<div class="field"><label class="f" for="pwNew">New password</label><input class="in" type="password" id="pwNew" minlength="8" autocomplete="new-password" required></div>' +
      '<p class="err" id="pwErr" hidden></p><button class="btn" type="submit">Change password</button></form>' +
      '<form class="card danger-zone" id="delForm"><h2 style="margin-bottom:6px">Delete account</h2><p class="sub" style="margin-bottom:16px">This removes your profile, scores and saved items for good.</p>' +
      '<div class="field"><label class="f" for="delPw">Type your password to confirm</label><input class="in" type="password" id="delPw" autocomplete="current-password" required></div>' +
      '<p class="err" id="delErr" hidden></p><button class="btn danger" type="submit">Delete my account</button></form></div>' + foot();

    function err(id, msg) { var e = $('#' + id); e.textContent = msg || ''; e.hidden = !msg; }
    $('#goal').addEventListener('submit', function (e) {
      e.preventDefault(); err('pErr');
      var body = { name: $('#pName').value, target: $('#pTarget').value, exam_date: $('#pExam').value };
      api('/api/profile', { method: 'POST', body: body }).then(function () {
        u.name = body.name.trim(); u.target = body.target ? Number(body.target) : null; u.exam_date = body.exam_date || null;
        cacheMe(ME); refreshShell(); $('.who b').textContent = u.name; toast('Saved');
      }).catch(function (x) { err('pErr', x.message); });
    });
    $('#pwForm').addEventListener('submit', function (e) {
      e.preventDefault(); err('pwErr');
      api('/api/password', { method: 'POST', body: { current: $('#pwCur').value, password: $('#pwNew').value } })
        .then(function () { e.target.reset(); toast('Password changed'); }).catch(function (x) { err('pwErr', x.message); });
    });
    $('#delForm').addEventListener('submit', function (e) {
      e.preventDefault(); err('delErr');
      api('/api/account', { method: 'DELETE', body: { password: $('#delPw').value } })
        .then(function () { try { sessionStorage.clear(); } catch (x) {} location.href = '/login'; }).catch(function (x) { err('delErr', x.message); });
    });
    $('#logout').addEventListener('click', logout);
    $$('[data-del]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.getAttribute('data-armed') !== '1') { b.setAttribute('data-armed', '1'); b.textContent = 'Tap again'; setTimeout(function () { b.removeAttribute('data-armed'); b.textContent = 'Remove'; }, 3000); return; }
        var p = b.getAttribute('data-del').split('|');
        api('/api/results', { method: 'DELETE', body: { test: p[0], finished: Number(p[1]) } }).then(function () {
          ME.results = allResults().filter(function (r) { return !(r.test === p[0] && String(r.finished) === p[1]); }); cacheMe(ME); R.account(); toast('Result removed');
        }).catch(function (x) { toast(x.message); });
      });
    });
    if ($('#resetAll')) $('#resetAll').addEventListener('click', function () {
      var b = this;
      if (b.getAttribute('data-armed') !== '1') { b.setAttribute('data-armed', '1'); b.textContent = 'Tap again to delete everything'; setTimeout(function () { b.removeAttribute('data-armed'); b.textContent = 'Reset all progress'; }, 4000); return; }
      api('/api/results', { method: 'DELETE', body: { all: true } }).then(function () { ME.results = []; cacheMe(ME); R.account(); toast('All progress reset'); }).catch(function (x) { toast(x.message); });
    });
    function pick() { $('#photoIn').click(); }
    $('#photoBtn').addEventListener('click', pick); $('#photoBtn2').addEventListener('click', pick);
    if ($('#photoDel')) $('#photoDel').addEventListener('click', function () { savePhoto(null); });
    $('#photoIn').addEventListener('change', function () {
      var f = this.files && this.files[0]; if (!f) return;
      var img = new Image(), url = URL.createObjectURL(f);
      img.onload = function () {
        var s = 256, c = document.createElement('canvas'); c.width = c.height = s;
        var k = Math.max(s / img.width, s / img.height), w = img.width * k, h = img.height * k;
        c.getContext('2d').drawImage(img, (s - w) / 2, (s - h) / 2, w, h);
        URL.revokeObjectURL(url); savePhoto(c.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = function () { toast('That file is not a picture we can use.'); };
      img.src = url;
    });
    function savePhoto(data) {
      api('/api/profile', { method: 'POST', body: { name: u.name, target: u.target == null ? '' : u.target, exam_date: u.exam_date || '', photo: data } })
        .then(function () { u.photo = data; cacheMe(ME); refreshShell(); R.account(); toast(data ? 'Photo updated' : 'Photo removed'); })
        .catch(function (x) { toast(x.message); });
    }
    if (location.hash) { var t = $(location.hash); if (t) setTimeout(function () { t.scrollIntoView({ block: 'start' }); }, 50); }
  };

  /* ---------- 30-day challenge ---------- */
  function ymdLocal(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function addDays(ymd, n) { var d = new Date(ymd + 'T00:00:00'); d.setDate(d.getDate() + n); return ymdLocal(d); }
  function seeded(seed) { var x = 0; for (var i = 0; i < seed.length; i++) x = (x * 31 + seed.charCodeAt(i)) >>> 0; return function () { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; }
  function challengePlan(start, inc) {
    /* a challenge keeps the tests that existed when it started: Volume 3 Reading from 25 Nov 2026, Volume 3 Listening from 26 Nov 2026 */
    inc = inc || { l3: start >= '2026-11-26', r3: start >= '2026-11-25' };
    var rnd = seeded(start), L = [], Rd = [];
    (T.listening || []).filter(function (v) { return v.vol < 3 || inc.l3; }).forEach(function (v) { v.tests.forEach(function (t) { L.push(testId('listening', v.vol, t.n)); }); });
    (T.reading || []).filter(function (v) { return v.vol < 3 || inc.r3; }).forEach(function (v) { v.tests.forEach(function (t) { t.parts.forEach(function (_, k) { Rd.push(testId('reading', v.vol, t.n) + '-p' + (k + 1)); }); }); });
    [L, Rd].forEach(function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } });
    var plan = [];
    for (var d = 0; d < 30; d++) plan.push({ l: L[d % L.length], r: Rd[d % Rd.length], again: d >= L.length });
    return plan;
  }
  /* a challenge test only counts when enough questions were answered (owner panel → Settings) */
  function chReq(r) { var st = (ME && ME.settings) || {}, part = isPart(r.test), min = st.chMinListening == null ? 40 : +st.chMinListening, t = r.total || (part ? 0 : 40); return part ? (st.chReadingAll !== false ? t : Math.min(t, min)) : Math.min(t, min); }
  function chOk(r) { if (r.answered == null) return r.finished < 1795586400000; return r.answered >= chReq(r); }
  function chUrl(id) { var u = testUrl(id); return u + (u.indexOf('?') < 0 ? '?' : '&') + 'ch=1'; }
  var CH_WS_FROM = '2026-11-26';
  function chxDone(start, i, k) { var m = ME && ME.chx && ME.chx[start]; if (m && String(m[i] || '').indexOf(k) >= 0) return true; try { return localStorage.getItem('zi-chx-' + start + '-' + i + '-' + k + '-done') === '1'; } catch (e) { return false; } }
  function challengeState() {
    var start = challengeStart(); if (!start) return null;
    var plan = challengePlan(start), alts = [challengePlan(start, { l3: false, r3: true }), challengePlan(start, { l3: true, r3: true })], today = ymdLocal(new Date()), days = [], done = 0, since = new Date(start + 'T00:00:00').getTime();
    var fin = {};
    allResults().forEach(function (r) { if (r.finished >= since && chOk(r)) fin[r.test] = true; });
    for (var i = 0; i < 30; i++) {
      var date = addDays(start, i), t = plan[i], lDone = !!fin[t.l] || alts.some(function (a) { return fin[a[i].l] && a[i].l !== t.l && date < '2026-11-27'; }), rDone = !!fin[t.r] || alts.some(function (a) { return fin[a[i].r] && a[i].r !== t.r && date < '2026-11-27'; }), isDone = lDone && rDone;
      var ws = date >= CH_WS_FROM, wDone = chxDone(start, i, 'w'), sDone = chxDone(start, i, 's');
      if (ws) isDone = isDone && wDone && sDone;
      if (isDone) done++;
      days.push({ ws: ws, wDone: wDone, sDone: sDone, i: i, date: date, task: t, lDone: lDone, rDone: rDone, done: isDone, today: date === today, future: date > today });
    }
    var ti = days.findIndex(function (d) { return d.today; });
    var streak = 0, k = ti >= 0 ? ti : (today > addDays(start, 29) ? 29 : -1);
    if (k >= 0 && !days[k].done) k--;
    while (k >= 0 && days[k].done) { streak++; k--; }
    return { start: start, days: days, done: done, todayIndex: ti, streak: streak, over: today > addDays(start, 29) };
  }
  function challengeTile() {
    var c = challengeState();
    if (!c) return '<a class="skill" href="/challenge"><span class="ico">' + ic('flame') + '</span><h3>30-day challenge</h3><p>Every day for 30 days: Listening, Reading, Writing and Speaking.</p><span class="go">Start the challenge →</span></a>';
    var d = c.todayIndex >= 0 ? c.days[c.todayIndex] : null;
    return '<a class="skill" href="/challenge"><span class="ico">' + ic('flame') + '</span><h3>30-day challenge</h3><p>' + (d ? 'Day ' + (d.i + 1) + ' of 30 · ' + c.streak + '-day streak' : (c.over ? 'Finished · ' + c.done + ' of 30 days done' : 'Starts soon')) + '</p><div class="meter" aria-hidden="true"><i style="width:' + (c.done / 30 * 100) + '%"></i></div><span class="small muted">' + c.done + ' of 30 days done</span><span class="go">' + (d && !d.done ? 'Do today’s tasks →' : 'Open the challenge →') + '</span></a>';
  }
  function randomTile() { return ''; }
  R.challenge = function () {
    var c = challengeState();
    if (!c) {
      main.innerHTML = '<div class="head"><div><h1>30-day challenge</h1><p class="sub">Every day for 30 days: a full Listening test, a Reading passage, a Writing task and one Speaking part. About 1½ hours a day.</p></div></div>' +
        '<div class="card ch-intro"><ol class="ch-rules"><li><b>Every day</b> you get four tasks, picked for you: a full Listening test (4 parts), one Reading passage, one Writing task and one Speaking part.</li><li><b>Finish all four</b> to tick the day off. A test only counts when you answer at least ' + (((ME && ME.settings) || {}).chMinListening == null ? 40 : ME.settings.chMinListening) + ' Listening questions, and every question of the Reading passage.</li><li><b>No leaving halfway.</b> Every task works like the real exam: once you start, there is no back button until you finish it.</li><li><b>Keep your streak</b> going. Miss a day and the streak starts again, but the challenge goes on.</li><li><b>Finish all 30</b> to complete the challenge.</li></ol>' +
        '<button class="btn red" type="button" id="chStart">Start today</button></div>' + foot();
      $('#chStart').addEventListener('click', function () { setChallenge(ymdLocal(new Date())); });
      return;
    }
    var td = c.todayIndex >= 0 ? c.days[c.todayIndex] : null;
    var taskRow = function (id, isDone, kind, again) {
      return '<a class="ch-task' + (isDone ? ' done' : '') + '" href="' + chUrl(id) + '"><span class="ch-tk">' + (isDone ? '✓' : '') + '</span><span class="ch-tt"><b>' + esc(testName(id)) + '</b><span>' + (kind === 'l' ? 'Full test · 4 parts · about 30 minutes' + (again ? ' · second try' : '') : 'One passage · about 20 minutes') + '</span></span><span class="ch-go">' + (isDone ? 'Again' : 'Start') + ' →</span></a>';
    };
    main.innerHTML = '<div class="head"><div><h1>30-day challenge</h1><p class="sub">Started ' + fmtDate(new Date(c.start + 'T00:00:00')) + ' · Listening, Reading, Writing and Speaking every day</p></div>' +
      '<div class="grid g3" style="gap:10px;min-width:min(100%,420px)"><div class="card stat" style="padding:14px"><span>Day</span><b>' + (td ? td.i + 1 : (c.over ? 30 : 0)) + '<span class="muted" style="font-size:15px"> / 30</span></b></div><div class="card stat" style="padding:14px"><span>Streak</span><b>' + c.streak + '</b></div><div class="card stat" style="padding:14px"><span>Done</span><b>' + c.done + '</b></div></div></div>' +
      (td ? (function () { var tot = td.ws ? 4 : 2, n = (td.lDone ? 1 : 0) + (td.rDone ? 1 : 0) + (td.ws ? (td.wDone ? 1 : 0) + (td.sDone ? 1 : 0) : 0); return '<div class="card ch-todaybox"><div class="ch-th"><small>Today · day ' + (td.i + 1) + '</small><b>' + (td.done ? 'All done. See you tomorrow!' : (n ? n + ' of ' + tot + ' done' : tot + ' tasks today')) + '</b></div>' + (td.ws ? '<div id="chLrRows" hidden>' : '') + taskRow(td.task.l, td.lDone, 'l', td.task.again) + taskRow(td.task.r, td.rDone, 'r') + (td.ws ? '</div><div id="chWsRows"><div class="skel" style="height:250px;margin-top:10px"></div></div>' : '') + '</div>'; })()
        : (c.over ? '<div class="card"><h2>' + (c.done === 30 ? 'Challenge complete! All 30 days done.' : 'The 30 days are over: ' + c.done + ' of 30 done.') + '</h2></div>' : '')) +
      '<div class="sec"><div class="sec-h"><h2>Your 30 days</h2></div><div class="ch-grid">' + c.days.map(function (d) {
        var cls = d.done ? 'done' : d.today ? 'today' : d.future ? 'future' : 'missed';
        return '<a class="ch-day ' + cls + '" href="' + testUrl(d.task.l) + '" title="Day ' + (d.i + 1) + ' · Listening ' + (d.lDone ? '✓' : '–') + ' · Reading ' + (d.rDone ? '✓' : '–') + (d.ws ? ' · Writing ' + (d.wDone ? '✓' : '–') + ' · Speaking ' + (d.sDone ? '✓' : '–') : '') + '"><b>' + (d.i + 1) + '</b>' + (d.done ? '<span class="ch-ok">✓</span>' : '<span class="ch-dots" aria-hidden="true">' + [d.lDone, d.rDone].concat(d.ws ? [d.wDone, d.sDone] : []).map(function (x) { return '<i' + (x ? ' class="on"' : '') + '></i>'; }).join('') + '</span>') + '</a>';
      }).join('') + '</div><p class="small muted" style="margin-top:10px">The dots under each day are its four tasks: Listening, Reading, Writing and Speaking. A filled dot means that task is done. ✓ = done · red outline = today · faded = missed.</p></div>' +
      '<div class="sec"><button class="btn ghost sm" type="button" id="chRestart">Restart the challenge</button></div>' + foot();
    if (td) chWS(c, td);
    $('#chRestart').addEventListener('click', function () {
      var b = this;
      if (b.getAttribute('data-armed') !== '1') { b.setAttribute('data-armed', '1'); b.textContent = 'Tap again to restart from day 1'; setTimeout(function () { b.removeAttribute('data-armed'); b.textContent = 'Restart the challenge'; }, 4000); return; }
      setChallenge(ymdLocal(new Date()));
    });
  };
  /* Today's Writing & Speaking rows (assets/chx.js) and the warning before any challenge task */
  function chWarn(kind, go) {
    var names = { l: 'Listening test', r: 'Reading passage', w: 'Writing task', s: 'Speaking part' };
    var info = { l: 'about 30 minutes', r: 'about 20 minutes', w: '20 or 40 minutes', s: '3–5 minutes, one part' };
    var v = document.createElement('div'); v.className = 'chw-veil';
    v.innerHTML = '<div class="chw" role="dialog" aria-modal="true"><div class="chw-ic"><svg class="zic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div><h2>Ready for the ' + names[kind] + '?</h2><p>This works like the real exam. <b>Once you start, there is no back button</b>: you can only leave after you ' + (kind === 's' ? 'finish all three parts' : 'submit your answers') + '.</p><p class="chw-t">It takes ' + info[kind] + '. Find a quiet place' + (kind === 'l' || kind === 's' ? ' and use headphones' : '') + ' before you start.</p><div class="chw-a"><button type="button" class="btn ghost" data-n>Not now</button><button type="button" class="btn red" data-y>Start</button></div></div>';
    if (!document.getElementById('chw-css')) { var st = document.createElement('style'); st.id = 'chw-css'; st.textContent = '.chw-veil{position:fixed;inset:0;z-index:300;display:grid;place-items:center;padding:16px;background:rgba(20,23,28,.35);-webkit-backdrop-filter:blur(10px) saturate(1.2);backdrop-filter:blur(10px) saturate(1.2);animation:chwIn .2s ease}@keyframes chwIn{from{opacity:0}}.chw{background:#fff;border-radius:20px;padding:24px;max-width:420px;width:100%;box-shadow:0 30px 70px -20px rgba(20,23,28,.5);text-align:center;animation:chwPop .25s cubic-bezier(.22,1,.36,1)}@keyframes chwPop{from{transform:scale(.94);opacity:0}}.chw-ic{width:54px;height:54px;border-radius:16px;background:#fff1f3;display:grid;place-items:center;font-size:26px;margin:0 auto 12px}.chw h2{margin:0 0 8px;font-size:20px}.chw p{margin:0 0 8px;color:#4b515a;line-height:1.55}.chw .chw-t{font-size:13.5px;color:#68707b}.chw-a{display:flex;gap:10px;justify-content:center;margin-top:16px}.zi-dk .chw{background:#1c2027;color:#eef0f3}.zi-dk .chw p{color:#c4c9d0}'; document.head.appendChild(st); }
    document.body.appendChild(v);
    v.querySelector('[data-n]').onclick = function () { v.remove(); };
    v.addEventListener('click', function (e) { if (e.target === v) v.remove(); });
    v.querySelector('[data-y]').onclick = function () { v.remove(); go(); };
  }
  function chWS(c, td) {
    var box = document.querySelector('.ch-todaybox');
    if (box) box.querySelectorAll('a.ch-task').forEach(function (a, k) {
      a.addEventListener('click', function (e) { if (a.classList.contains('done')) return; e.preventDefault(); chWarn(k === 0 ? 'l' : 'r', function () { location.href = a.getAttribute('href'); }); });
    });
    if (!td.ws) return;
    ['w', 's'].forEach(function (k) { var m = ME && ME.chx && ME.chx[c.start]; if (!(m && String(m[td.i] || '').indexOf(k) >= 0) && chxDone(c.start, td.i, k)) api('/api/chx', { method: 'POST', body: { start: c.start, day: td.i, kind: k } }).then(function (j) { ME.chx = j.chx; cacheMe(ME); }).catch(function () {}); });
    var load = function () { return window.ZI_CHX ? Promise.resolve() : new Promise(function (res, rej) { var s = document.createElement('script'); s.src = '/assets/chx.js?v=' + Date.now().toString(36).slice(-5); s.onload = res; s.onerror = rej; document.head.appendChild(s); }); };
    load().then(function () { return ZI_CHX.tasks(c.start, td.i); }).then(function (t) {
      var row = function (k, done, title, sub) { return '<button type="button" class="ch-task' + (done ? ' done' : '') + '" data-chx="' + k + '" style="width:100%;text-align:left;font:inherit;color:inherit;background:none;cursor:' + (done ? 'default' : 'pointer') + '"><span class="ch-tk">' + (done ? '✓' : '') + '</span><span class="ch-tt"><b>' + esc(title) + '</b><span>' + esc(sub) + '</span></span><span class="ch-go">' + (done ? 'Done' : 'Start →') + '</span></button>'; };
      var rows = document.getElementById('chWsRows'); if (!rows) return;
      var lr = document.getElementById('chLrRows'); if (lr) lr.hidden = false;
      var PT = (td.i % 3) + 1;
      rows.innerHTML = row('w', td.wDone, 'Writing · Task ' + t.w.task + ': ' + t.w.title, t.w.min + ' minutes · at least ' + t.w.words + ' words · AI band estimate at the end') +
        row('s', td.sDone, 'Speaking · Part ' + PT, PT === 1 ? 'Topic: ' + t.s.p1.topic + ' · 6 questions · about 3 minutes' : PT === 2 ? 'Topic card: ' + t.s.p2.topic + ' · 1 minute to prepare, 2 minutes to talk' : 'Discussion: ' + (t.s.p2.p3topic || t.s.p2.topic) + ' · 5 questions · about 4 minutes');
      rows.querySelectorAll('[data-chx]').forEach(function (b) {
        b.addEventListener('click', function () {
          var k = b.getAttribute('data-chx'); if (chxDone(c.start, td.i, k)) return;
          chWarn(k, function () { ZI_CHX.open(k, c.start, td.i, function () { if (ZI_CHX.state) { ME.chx = ZI_CHX.state; cacheMe(ME); } R.challenge(); }); });
        });
      });
    }).catch(function () { var lr = document.getElementById('chLrRows'); if (lr) lr.hidden = false; var rows = document.getElementById('chWsRows'); if (rows) rows.innerHTML = '<p class="small muted" style="margin:10px 0 0">Could not load today’s Writing and Speaking. Refresh the page to try again.</p>'; });
  }
  function setChallenge(start) {
    var old = ((ME && ME.saved) || []).filter(function (x) { return x.indexOf('test:challenge-') === 0; });
    var item = 'test:challenge-' + start.replace(/-/g, '');
    Promise.all(old.map(function (o) { return api('/api/saved', { method: 'POST', body: { item: o, on: false } }); }))
      .then(function () { return api('/api/saved', { method: 'POST', body: { item: item, on: true } }); })
      .then(function () { ME.saved = [item].concat(((ME && ME.saved) || []).filter(function (x) { return x.indexOf('test:challenge-') !== 0; })); cacheMe(ME); R.challenge(); toast('Challenge started. Good luck!'); })
      .catch(function (x) { toast(x.message); });
  }

  function logout() {
    api('/api/logout', { method: 'POST', body: {} }).catch(function () {}).then(function () { try { sessionStorage.clear(); } catch (e) {} location.href = '/login'; });
  }

  /* ---------- start ---------- */
  function contact(kind) { return '';
    var w = kind === 'writing';
    return '<div class="card zc"><span class="zc-i">' + ic(w ? 'pen' : 'mic') + '</span><div class="zc-t"><h3>' + (w ? 'Get your writing checked by an IELTS expert' : 'Get your speaking checked by an IELTS expert') + '</h3>' +
      '<p>' + (w ? 'Send your essay to Zubayr Nosirov, an experienced IELTS teacher, for a band score and personal feedback on what to fix.' : 'Book a speaking check with Zubayr Nosirov, an experienced IELTS teacher. You get a band score and clear advice on fluency, vocabulary, grammar and pronunciation.') + '</p></div>' +
      '<a class="btn red" href="https://t.me/zubayrnosirov" target="_blank" rel="noopener">' + ic('send') + 'Message Zubayr on Telegram</a></div>';
  }
  window.ZI = { esc: esc, ic: ic, toast: toast, api: api, contact: contact, foot: function () { return foot(); }, main: main, me: function () { return ME; } };
  function render() { if (R[page]) R[page](); else if (window.ZI_PAGES && ZI_PAGES[page]) ZI_PAGES[page](window.ZI); extras(); }
  var extrasDone = false;
  function extras() {
    try {
      var st = (ME && ME.settings) || {};
      if (st.notice && page === 'index' && !document.getElementById('ziNotice')) {
        var k = 'zi-notice-' + st.notice.length + '-' + st.notice.slice(0, 20); var hid = false; try { hid = localStorage.getItem('zi-notice-x') === k; } catch (e) {}
        if (!hid) { var nb = document.createElement('div'); nb.id = 'ziNotice'; nb.className = 'card'; nb.style.cssText = 'display:flex;gap:12px;align-items:flex-start;margin:0 0 18px;border-left:4px solid var(--red,#c8102e);padding:14px 16px'; nb.innerHTML = '<span style="font-size:20px;display:flex"><svg class="zic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M19 6a8 8 0 0 1 0 12"/></svg></span><p style="margin:0;flex:1;white-space:pre-wrap">' + esc(st.notice) + '</p><button type="button" class="icon-btn" aria-label="Hide" style="flex:none">×</button>'; nb.querySelector('button').onclick = function () { nb.remove(); try { localStorage.setItem('zi-notice-x', k); } catch (e) {} }; main.insertBefore(nb, main.firstChild); }
      }
    } catch (e) {}
    if (extrasDone) return; extrasDone = true;
    if (!document.getElementById('zi-ub-css')) { var c = document.createElement('style'); c.id = 'zi-ub-css'; c.textContent = '.zi-ub{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 6px;margin-left:auto;border-radius:99px;background:#c8102e;color:#fff;font:800 11px Inter,system-ui,sans-serif;box-shadow:0 0 0 2px #fff;animation:ziPulse 2s ease-out infinite}.zi-ub.dot{min-width:10px;width:10px;height:10px;padding:0}' +
   '@keyframes ziPulse{0%{box-shadow:0 0 0 2px #fff,0 0 0 2px rgba(200,16,46,.55)}70%{box-shadow:0 0 0 2px #fff,0 0 0 9px rgba(200,16,46,0)}100%{box-shadow:0 0 0 2px #fff,0 0 0 2px rgba(200,16,46,0)}}' +
   '@media (prefers-reduced-motion:reduce){.zi-ub{animation:none}}.icon-btn{position:relative}.icon-btn .zi-ub{position:absolute;top:-3px;right:-3px;margin:0}.icon-btn .zi-ub.dot{top:1px;right:1px}.zi-dk .zi-ub{box-shadow:0 0 0 2px #14171c}'; document.head.appendChild(c); }
    var badge = function () {
      api('/api/inbox').then(function (j) {
        var n = (j && j.unread) || 0, seen = 0; try { seen = +localStorage.getItem('zi-chat-seen') || 0; } catch (e) {}
        var dot = !n && page !== 'chat' && j && j.gLast > seen;
        $$('a[href="/chat"]').forEach(function (a) {
          var b = a.querySelector('.zi-ub');
          if (!n && !dot) { if (b) b.remove(); return; }
          if (!b) { b = document.createElement('span'); a.appendChild(b); }
          b.className = 'zi-ub' + (n ? '' : ' dot'); b.textContent = n ? (n > 9 ? '9+' : n) : '';
          b.setAttribute('aria-label', n ? n + ' unread message' + (n > 1 ? 's' : '') : 'New in the chat');
        });
      }).catch(function () {});
    };
    window.ZI_BADGE = badge;
    badge(); setInterval(function () { if (!document.hidden) badge(); }, 20000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) badge(); });
  }
  ME = cachedMe();
  shell();
  if (ME) render(); else main.innerHTML = '<div class="skel" style="height:44px;width:50%;margin-bottom:22px"></div><div class="skel" style="height:190px"></div><div class="grid g4 sec"><div class="skel" style="height:100px"></div><div class="skel" style="height:100px"></div><div class="skel" style="height:100px"></div><div class="skel" style="height:100px"></div></div>';
  api('/api/me').then(function (m) {
    var changed = JSON.stringify(m) !== JSON.stringify(ME);
    ME = m; cacheMe(m); refreshShell();
    if (changed) render();
  }).catch(function (e) { if (e.message !== 'signin') main.innerHTML = '<div class="empty"><b>Could not load your profile</b>' + esc(e.message) + ' <a href="" style="color:var(--red)">Try again</a></div>'; });
})();
