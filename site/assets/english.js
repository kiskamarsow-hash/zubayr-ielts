/* General English: reading articles (Dictation, Spelling and Grammar fix come next). */
(function () {
  'use strict';
  var P = window.ZI_PAGES = window.ZI_PAGES || {};
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var CSS = '.ge-art{max-width:760px}.ge-meta{font:500 13px "JetBrains Mono",ui-monospace,monospace;color:#68707b;margin:0 0 6px}' +
    '.ge-lv{display:inline-block;font:800 11.5px Inter,system-ui,sans-serif;color:#fff;border-radius:6px;padding:3px 7px;margin-right:8px;vertical-align:1px}.ge-lv.B1{background:#1f5fbf}.ge-lv.B2{background:#17784a}.ge-lv.C1{background:#c8102e}' +
    '.ge-body{padding:22px 24px;font-size:17px;line-height:1.75}.ge-body p{margin:0 0 14px}.ge-body .w{cursor:pointer;border-radius:4px}.ge-body .w:hover{background:rgba(200,16,46,.08)}.ge-body .w.on{background:#ffe9a8}' +
    '.ge-aud{display:flex;align-items:center;gap:10px;padding:12px 14px;margin:0 0 16px}.ge-aud audio{width:100%;height:36px}' +
    '.ge-pop{position:fixed;z-index:9000;width:min(340px,calc(100vw - 24px));padding:14px 16px}.ge-pop b{font-size:18px}.ge-pop .ge-ipa{color:#68707b;font-size:13px;margin-left:6px}.ge-pop ol{margin:8px 0 10px;padding-left:18px;font-size:14px;line-height:1.5}.ge-pop .btns{display:flex;gap:8px;justify-content:flex-end}' +
    '.ge-q{padding:12px 0;border-top:1px dashed #dde0e5}.ge-q:first-child{border-top:0}.ge-q p{margin:0 0 8px}.ge-q .seg{margin:0}.ge-q .seg button.ok{background:#17784a!important;color:#fff!important}.ge-q .seg button.no{background:#c8102e!important;color:#fff!important}' +
    '.ge-ph{margin:0;padding-left:18px;line-height:1.9}.ge-src{font:500 12.5px "JetBrains Mono",ui-monospace,monospace;color:#68707b;margin:18px 0 0}.ge-src a{color:inherit}' +
    '.ge-soon{padding:28px;text-align:center}.ge-add label{display:block;font-weight:600;font-size:13px;margin:12px 0 5px}.ge-add .in,.ge-add textarea,.ge-add select{width:100%}.ge-add textarea{min-height:220px;border:1.5px solid #dde0e5;border-radius:10px;padding:10px 12px;font:inherit}' +
    '.ge-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media (max-width:600px){.ge-body{padding:16px;font-size:16px}.ge-row{grid-template-columns:1fr}}' +
    '.ge-th{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px;border:1.5px solid #14171c;margin:10px 0 12px}.ge-vid{position:relative;padding:0;overflow:hidden;aspect-ratio:16/9;margin:0 0 14px;background:#000;max-width:560px}.ge-vid iframe,#geYT{position:absolute;inset:0;width:100%;height:100%}.ge-cover{position:absolute;inset:0;display:grid;place-items:center;background:#14171c;color:#fff;font:700 16px Inter,system-ui,sans-serif}.ge-panel{padding:16px 18px}.ge-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 12px}.ge-cnt{font:600 13px "JetBrains Mono",ui-monospace,monospace;color:#68707b}.ge-in{width:100%;border:1.5px solid #14171c;border-radius:10px;padding:10px 12px;font:16px/1.5 Inter,system-ui,sans-serif;resize:vertical}.ge-diff{margin:12px 0 0;font-size:17px;line-height:1.8}.ge-diff .ok{color:#17784a}.ge-diff .sp{color:#b05f00;text-decoration:underline wavy}.ge-diff .miss{color:#c8102e;text-decoration:line-through}.ge-k{font-weight:700}.ge-k.ok{color:#17784a}.ge-k.sp{color:#b05f00}.ge-k.miss{color:#c8102e}.ge-say{font-size:19px;line-height:1.6;font-weight:600;margin:4px 0 0}.ge-panel [data-rec].on{background:#14171c!important;border-color:#14171c!important}' +
    '.ge-chips{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 10px;margin:0 0 6px;scrollbar-width:none}.ge-chips button{flex:none;border:1.5px solid #14171c;background:#fff;color:#14171c;border-radius:999px;padding:7px 14px;font:700 13.5px Inter,system-ui,sans-serif;cursor:pointer;white-space:nowrap}.ge-chips button[aria-pressed=true]{background:#14171c;color:#fff}.ge-wgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px}.ge-wv{display:block;text-decoration:none;color:#14171c;background:#fff;border:2px solid #14171c;border-radius:14px;box-shadow:4px 4px 0 #14171c;overflow:hidden;transition:transform .12s}.ge-wv:hover{transform:translate(-1px,-1px)}.ge-wv img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-bottom:2px solid #14171c}.ge-wv b{display:block;padding:10px 12px 2px;font-size:14.5px;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.ge-wv span{display:block;padding:0 12px 12px;font:500 12px "JetBrains Mono",ui-monospace,monospace;color:#68707b}.ge-vid-w{max-width:900px}.ge-ath{display:flex!important;align-items:center;justify-content:center;gap:10px;background:#14171c;color:#fff;font:700 14px Inter,system-ui,sans-serif}.ge-ath span{font-size:26px;color:#ff5a72}.ge-vid.ge-audio{aspect-ratio:auto;height:90px}.ge-panel [data-loop].on{background:#14171c!important;color:#fff!important}' +
    '.ge-ib{display:inline-flex!important;align-items:center;gap:7px}.ge-ib svg{width:15px;height:15px;flex:none}.ge-ath svg{width:24px;height:24px;color:#ff5a72}@media (min-width:700px){.ge-chips{flex-wrap:wrap;overflow:visible}}.ge-typ{display:flex;flex-wrap:wrap;gap:12px 16px;padding:14px 4px 6px;cursor:text;outline:0}.ge-tw{display:inline-flex;gap:4px}.ge-typ i{font-style:normal;display:inline-grid;place-items:center;width:28px;height:38px;border-radius:8px;font:700 19px/1 Inter,system-ui,sans-serif;color:#14171c;text-transform:lowercase;position:relative}.ge-typ i.c{background:#fff;border:1.5px solid #cfd3d9;box-shadow:0 2px 0 #cfd3d9;transition:border-color .12s,box-shadow .12s,transform .12s}.ge-typ i.c.f{border-color:#14171c;box-shadow:0 2px 0 #14171c}.ge-typ i.c.on{border-color:#c8102e;box-shadow:0 0 0 3px rgba(200,16,46,.15),0 2px 0 #c8102e}.ge-typ i.c.on::after{content:\"\";position:absolute;bottom:7px;left:50%;width:12px;height:2px;margin-left:-6px;background:#c8102e;border-radius:2px;animation:geBl 1s steps(2) infinite}@keyframes geBl{50%{opacity:0}}.ge-typ i.pop{animation:gePop .16s cubic-bezier(.3,1.6,.5,1)}@keyframes gePop{from{transform:scale(.82)}to{transform:none}}.ge-typ i.fx{width:auto;min-width:8px;color:#68707b}.ge-typ i.ok{background:#eaf7ef!important;border-color:#17784a!important;box-shadow:0 2px 0 #17784a!important;color:#17784a}.ge-typ i.no,.ge-typ i.mi{background:#fdecee!important;border-color:#c8102e!important;box-shadow:0 2px 0 #c8102e!important;color:#c8102e}.ge-typ i.no::before,.ge-typ i.mi::before{content:attr(data-k);position:absolute;top:-17px;font-size:12px;font-weight:800;color:#17784a}.ge-hid{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none;font-size:16px}#geTy{position:relative}.ge-full{margin:10px 0 0;font-size:16px;line-height:1.6;color:#4b515a}@media (max-width:600px){.ge-typ i{width:23px;height:33px;font-size:16px}.ge-typ{gap:10px 12px}.ge-tw{gap:3px}}.ge-spl{display:flex;flex-wrap:wrap;gap:8px}.ge-spl span{display:inline-flex;align-items:center;gap:8px;border:1.5px solid #14171c;border-radius:10px;padding:6px 10px;font-weight:700;background:#fff}.ge-spl em{display:inline-flex;gap:3px}.ge-spl em i{width:7px;height:7px;border-radius:50%;background:#dde0e5}.ge-spl em i.on{background:#17784a}.ge-gs{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 0}.ge-gs button{border:1.5px solid #dde0e5;background:#fff;border-radius:9px;padding:6px 10px;font:600 17px Inter,system-ui,sans-serif;color:#14171c;cursor:pointer;box-shadow:0 2px 0 #dde0e5}.ge-gs button:hover{border-color:#14171c}.ge-gs button.err{background:#fdecee;border-color:#c8102e;color:#c8102e;text-decoration:line-through}.ge-gs button.miss{background:#f1f2f4}.ge-gc{margin:14px 0 0;font-size:17px;line-height:1.6}html.zi-dk .ge-typ i.c,html.zi-dk .ge-gs button,html.zi-dk .ge-spl span{background:#171a20;color:#e6e8eb;border-color:#3a414b}html.zi-dk .ge-typ i.c.f{border-color:#e6e8eb}' +
    '.ge-typ i.rv{background:#fff6e0!important;border-color:#c98a00!important;box-shadow:0 2px 0 #c98a00!important;color:#9a6a00}.ge-typ i.sh{animation:geSh .3s}@keyframes geSh{20%{transform:translateX(-4px)}40%{transform:translateX(4px)}60%{transform:translateX(-3px)}80%{transform:translateX(2px)}}.ge-tip{margin:10px 0 0}html.ge-focus .ge-art{max-width:820px;margin-left:auto;margin-right:auto}html.ge-focus .ge-vid{max-width:100%;margin:0 auto 16px}html.ge-focus .ge-art>h1,html.ge-focus .ge-art>.ge-meta{text-align:center}html.ge-focus .ge-art>.ge-meta{justify-content:center}.ge-art{transition:max-width .35s ease}html.zi-dk .ge-typ i.rv{background:#2b2410!important}' +
    '.ge-cover{cursor:pointer}.ge-cover.ge-clear{background:transparent!important}.ge-cover.ge-clear>*{display:none!important}' +
    '.ge-sx{border:0;background:none;color:#9aa0a8;font:700 16px/1 Inter,sans-serif;cursor:pointer;padding:0 0 0 2px}.ge-sx:hover{color:#c8102e}' +
    '@media (max-width:700px){body[data-page=english] .seg{display:flex;flex-wrap:nowrap;overflow-x:auto;max-width:100%;scrollbar-width:none;-webkit-overflow-scrolling:touch}body[data-page=english] .seg::-webkit-scrollbar{display:none}body[data-page=english] .seg>button{flex:none;white-space:nowrap;padding-left:14px;padding-right:14px}.ge-chips{flex-wrap:nowrap!important;overflow-x:auto!important}.ge-art h1{font-size:26px;line-height:1.2}.ge-panel{padding:14px 12px!important}.ge-bar{flex-wrap:wrap;gap:6px}}' +
    'html.ge-focus .ge-art~*,html.ge-focus body>*:not(main):not(script):not(style):not(.zvr-bg):not(iframe):not(.zfs):not(dialog){filter:blur(4px);opacity:.45;pointer-events:none;transition:filter .3s,opacity .3s}html.ge-focus .ge-vid{max-width:560px}.ge-typ{justify-content:center}.ge-dicv::after{content:"";position:absolute;left:0;right:0;bottom:0;height:24%;background:rgba(10,12,16,.55);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);pointer-events:none;z-index:3}@media (max-width:600px){.ge-typ{gap:8px 9px;padding:10px 0 4px}.ge-tw{gap:2px}.ge-typ i{width:19px;height:27px;font-size:14px;border-radius:6px}.ge-typ i.no::before,.ge-typ i.mi::before{top:-14px;font-size:10px}html.ge-focus .ge-vid{max-width:100%}}' +
    '@media (max-width:600px){body[data-page=english] .head{display:flex;align-items:flex-start;gap:12px}body[data-page=english] .head>div:first-child{flex:1;min-width:0}body[data-page=english] .head h1{font-size:30px}body[data-page=english] .head .sub{font-size:15px}body[data-page=english] .head .card.stat{flex:none;padding:8px 12px!important;margin:0;border-radius:12px}body[data-page=english] .head .card.stat b{font-size:22px!important}body[data-page=english] article.test .btns{flex-wrap:wrap;gap:8px}body[data-page=english] article.test .btns>.red{flex:1 0 100%;justify-content:center;text-align:center;white-space:nowrap}body[data-page=english] article.test .btns>:not(.red){flex:1 1 auto;text-align:center;justify-content:center}}' +
    'html.ge-focus :is(header,footer,.tabs-m,.rshow,.zai-b,#top,.top,.topbar),html.ge-focus .ge-clipv>:not(.ge-vid):not(.ge-panel):not([data-back]){filter:blur(3px);opacity:.4;transition:filter .3s,opacity .3s}html.ge-focus .ge-clipv>:not(.ge-vid):not(.ge-panel):not([data-back]):hover{filter:none;opacity:1}' +
    '.ge-art>[data-back]{display:inline-flex!important;align-items:center;gap:6px;background:#14171c!important;color:#fff!important;border:2px solid #14171c!important;box-shadow:3px 3px 0 #c8102e;padding:9px 16px 9px 11px!important;font-weight:700!important;border-radius:12px!important;font-size:14px!important}.ge-art>[data-back] svg{width:18px;height:18px}.ge-art>[data-back]:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #c8102e}.ge-rec{display:flex;align-items:center;gap:10px;margin:10px 0;font-weight:600}.ge-dot{width:10px;height:10px;border-radius:50%;background:#c8102e;animation:geDot 1s infinite}@keyframes geDot{50%{opacity:.25}}.ge-lvl{flex:1;max-width:220px;height:8px;border-radius:8px;background:#ece8e1;overflow:hidden}.ge-lvl u{display:block;height:100%;width:0;background:#c8102e;border-radius:8px;transition:width .06s}.ge-score{display:inline-flex;align-items:baseline;gap:10px;margin:10px 0 4px;padding:8px 14px;border:2px solid #14171c;border-radius:12px;box-shadow:3px 3px 0 #14171c;animation:gePop2 .35s cubic-bezier(.3,1.6,.5,1)}.ge-score b{font-size:24px}.ge-score.hi{background:#eaf7ef;color:#17784a}.ge-score.mid{background:#fff6e0;color:#9a6a00}.ge-score.lo{background:#fdecee;color:#c8102e}@keyframes gePop2{from{transform:scale(.7);opacity:0}}.ge-diff span{display:inline-block;animation:geUp .3s both}@keyframes geUp{from{opacity:0;transform:translateY(6px)}}' +
    '@media (max-width:760px){html.ge-focus body>*,html.ge-focus .ge-art~*,html.ge-focus :is(header,footer,.tabs-m,.rshow,.zai-b,#top,.top,.topbar),html.ge-focus .ge-clipv>*{filter:none!important;opacity:1!important;pointer-events:auto!important}.ge-dicv::after{height:20%}}' +
    '.ge-cover{pointer-events:auto!important;z-index:4}.ge-typ i.ok.fun{background:hsl(var(--h) 70% 94%)!important;border-color:hsl(var(--h) 55% 45%)!important;box-shadow:0 2px 0 hsl(var(--h) 55% 45%),0 0 12px hsl(var(--h) 75% 55% / .45)!important;color:hsl(var(--h) 60% 28%)!important;transition:box-shadow .6s}.ge-typ i.c[data-k]:not(.ok):not(.rv)::before{content:attr(data-k);position:absolute;top:-15px;font-size:11px;font-weight:800;color:#c98a00}' +
    '.ge-dicv::after{height:17%!important;background:#0b0d11!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border-top:1px solid #222}html.ge-focus .ge-vid,html.ge-focus .ge-vid *{filter:none!important;opacity:1!important}' +
    '.ge-dicv::after{display:none!important}' +
    '.ge-heard{margin:6px 0 4px;font-size:16px;line-height:1.6}.ge-heard b{font-weight:700;color:#14171c;margin-right:4px}.ge-heard span.ok{color:#17784a;font-weight:600}.ge-heard span.no{color:#c8102e;font-weight:600;text-decoration:underline wavy rgba(200,16,46,.5)}.ge-heard i{color:#68707b}html.zi-dk .ge-heard b{color:#e6e8eb}' +
    'html.zi-dk .ge-chips button{background:#171a20;color:#e6e8eb;border-color:#e6e8eb}html.zi-dk .ge-chips button[aria-pressed=true]{background:#e6e8eb;color:#14171c}html.zi-dk .ge-wv{background:#171a20;color:#e6e8eb;border-color:#e6e8eb;box-shadow:4px 4px 0 #000}html.zi-dk .ge-body .w.on{background:#5a4a12}html.zi-dk .ge-q{border-color:#2d333c}';
  /* typing micro-interactions: spring letters, backspace contraction, shake, merge + checkmark */
  var FX_CSS = '.ge-typ{position:relative}.ge-typ i.c{transition:border-color .12s,box-shadow .14s,transform .14s cubic-bezier(.34,1.56,.64,1)}.ge-typ i.c.on{transform:translateY(-2px)}.ge-typ i.c b{display:inline-block;font:inherit;color:inherit}.ge-typ i.pop{animation:geFxCell .14s cubic-bezier(.34,1.56,.64,1)}.ge-typ i.pop b{animation:geFxIn .14s cubic-bezier(.34,1.56,.64,1) both}@keyframes geFxIn{0%{transform:scale(.88);opacity:0}60%{transform:scale(1.03);opacity:1}100%{transform:scale(1);opacity:1}}@keyframes geFxCell{0%{transform:scale(.96)}60%{transform:scale(1.02)}100%{transform:none}}.ge-typ i.del{animation:geFxDel .16s cubic-bezier(.34,1.56,.64,1)}@keyframes geFxDel{45%{transform:scale(.9)}100%{transform:none}}.ge-typ i .ge-gh{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;animation:geFxOut .14s ease-in forwards}@keyframes geFxOut{to{transform:scale(.55);opacity:0}}.ge-typ i.sh{animation:geFxSh .3s cubic-bezier(.36,.07,.19,.97)}@keyframes geFxSh{0%,100%{transform:none}15%{transform:translateX(-5px)}30%{transform:translateX(4.5px)}45%{transform:translateX(-3px)}60%{transform:translateX(2px)}75%{transform:translateX(-1px)}}.ge-typ .ge-ring{position:absolute;inset:-4px;border-radius:11px;pointer-events:none;opacity:0;box-shadow:0 0 0 3px rgba(200,16,46,.26);animation:geFxRing .32s ease-out}@keyframes geFxRing{0%{opacity:0;transform:scale(.94)}35%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.06)}}.ge-typ.ge-err{animation:geFxSh .3s cubic-bezier(.36,.07,.19,.97)}.ge-typ::before{content:"";position:absolute;inset:-4px -6px;border-radius:14px;background:rgba(23,120,74,.08);opacity:0;pointer-events:none}.ge-typ.ge-win::before{animation:geFxGlow 1.1s ease-out .12s}@keyframes geFxGlow{25%{opacity:1}100%{opacity:0}}.ge-typ.ge-win .ge-tw{animation:geFxMerge .52s cubic-bezier(.34,1.2,.64,1)}@keyframes geFxMerge{35%{transform:translate(var(--dx,0),var(--dy,0)) scale(.86);opacity:.5;filter:blur(1.5px)}100%{transform:none;opacity:1;filter:none}}.ge-chk{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;pointer-events:none;z-index:2;animation:geFxChk 1.15s ease both}@keyframes geFxChk{0%{opacity:0;transform:scale(.7)}22%{opacity:1;transform:scale(1.04)}30%{transform:scale(1)}78%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.96)}}.ge-chk circle{fill:#e5f3eb;stroke:#17784a;stroke-width:1.5}.ge-chk path{fill:none;stroke:#17784a;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:27;stroke-dashoffset:27;animation:geFxDraw .28s cubic-bezier(.65,0,.35,1) .2s forwards}@keyframes geFxDraw{to{stroke-dashoffset:0}}.ge-mute svg{width:15px;height:15px}@media (prefers-reduced-motion:reduce){.ge-typ i.c,.ge-typ i.c b,.ge-typ .ge-tw,.ge-typ.ge-err,.ge-typ::before,.ge-typ .ge-ring,.ge-typ i .ge-gh{animation:none!important;transition:none!important}.ge-typ i.c.on{transform:none}.ge-typ .ge-gh{display:none}.ge-chk{animation:geFxFade 1.15s linear both}.ge-chk path{animation:none;stroke-dashoffset:0}@keyframes geFxFade{0%{opacity:0}12%{opacity:1}80%{opacity:1}100%{opacity:0}}}';
  if (!document.getElementById('geCss')) { var st = document.createElement('style'); st.id = 'geCss'; st.textContent = CSS + FX_CSS; document.head.appendChild(st); }

  P.english = function (Z) {
    var main = Z.main, esc = Z.esc, me = Z.me() || {}, owner = !!me.owner;
    var tab = 'wat', lvl = ls('zi-ge-lvl') || '', items = null;
    var done = {}; try { done = JSON.parse(ls('zi-ge-done') || '{}') || {}; } catch (e) {}
    function head(sub) {
      var n = items ? items.filter(function (x) { return done[x.id]; }).length : 0;
      return '<div class="head"><div><h1>General English</h1><p class="sub">' + (sub || 'Short daily practice beyond the IELTS tests: read, listen, spell and fix grammar.') + '</p></div>' +
        (items ? '<div class="card stat" style="padding:14px 18px"><span>Read</span><b>' + n + ' <span class="muted" style="font-size:16px">/ ' + items.length + '</span></b></div>' : '') + '</div>';
    }
    function tabs() {
      return '<div style="display:flex;flex-wrap:wrap;gap:10px;margin:0 0 16px"><div class="seg" role="tablist" style="margin:0">' + [['wat', 'Watch'], ['art', 'Articles'], ['dic', 'Dictation'], ['shd', 'Shadowing'], ['spl', 'Spelling'], ['gra', 'Grammar']].map(function (t) { return '<button role="tab" data-t="' + t[0] + '" aria-selected="' + (tab === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>' +
        ((tab === 'art' || tab === 'dic' || tab === 'gra') ? '<div class="seg" role="tablist" style="margin:0">' + [['', 'All levels'], ['B1', 'B1'], ['B2', 'B2'], ['C1', 'C1']].map(function (t) { return '<button role="tab" data-l="' + t[0] + '" aria-selected="' + (lvl === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>' : '') + '</div>';
    }
    function list() {
      var L = items.filter(function (x) { return !lvl || x.level === lvl; });
      var h = '<div class="volbar"><p class="p"><b>' + L.length + ' article' + (L.length === 1 ? '' : 's') + '</b> · from VOA Learning English and The Conversation, with questions and key phrases</p>' + (owner ? '<div class="btns"><button class="btn ghost sm" data-add>+ Add an article</button></div>' : '') + '</div>';
      if (!L.length) return h + '<div class="empty"><b>No articles yet</b>' + (owner ? 'Add the first one with "+ Add an article".' : 'New articles are coming soon.') + '</div>';
      return h + '<div class="grid g2">' + L.map(function (x, i) {
        var d = done[x.id];
        return '<article class="test"><div class="hd"><span class="num">' + (i + 1) + '</span><span class="t"><b>' + esc(x.title) + '</b><span class="chip grey">' + (d ? 'Read · ' + d : 'Not read') + '</span></span></div>' +
          '<ol><li><em><span class="qdot"></span></em><span class="pt">' + x.mins + ' min read' + (x.audio ? ' · audio' : '') + '</span></li><li><em><span class="qdot"></span></em><span class="pt">' + (x.q || 0) + ' questions</span></li><li><em><span class="qdot"></span></em><span class="pt">' + (x.p || 0) + ' key phrases</span></li></ol>' +
          '<div class="btns"><a class="btn red sm" href="#a=' + x.id + '">Read</a><span class="btn ghost sm" style="pointer-events:none">' + x.level + ' · ' + (x.source === 'The Conversation' ? 'The Conversation' : 'VOA') + '</span>' + (owner ? '<button class="btn ghost sm" data-del="' + x.id + '">Delete</button>' : '') + '</div></article>';
      }).join('') + '</div>';
    }
    function soon(t) { return '<div class="card ge-soon"><h2 class="tk-h2">' + t + '</h2><p class="muted">This part is being built. Articles are ready now.</p></div>'; }
    function draw() {
      if (/^#(a|c|w)=/.test(location.hash)) focusOn(); else focusOff();
      if (/^#a=/.test(location.hash)) return article(location.hash.slice(3));
      var cm = location.hash.match(/^#c=([a-z0-9-]+)&m=(dic|shd)/i); if (cm) return clipView(cm[1], cm[2]);
      var wm = location.hash.match(/^#w=([A-Za-z0-9_-]{11})/); if (wm) { if (!watch) { Z.api('/api/ge/watch').then(function (r) { watch = r.cats || []; watchView(wm[1]); }); return; } return watchView(wm[1]); }
      main.innerHTML = head() + tabs() + (tab === 'art' ? (items ? list() : '<div class="skel" style="height:240px"></div>') : (tab === 'dic' || tab === 'shd') ? clipList(tab) : tab === 'wat' ? watchList() : tab === 'spl' ? spellHome() : grammarHome()) + Z.foot();
      if (tab === 'dic' || tab === 'shd') bindClipList();
      if (tab === 'wat') bindWatch();
      main.querySelectorAll('[data-acc]').forEach(function (b) { b.onclick = function () { ls('zi-ge-acc', b.getAttribute('data-acc')); draw(); }; });
      var sg = main.querySelector('[data-sgo]'); if (sg) sg.onclick = spellRun;
      main.querySelectorAll('[data-sdel]').forEach(function (b) { b.onclick = function () { var w = b.getAttribute('data-sdel'); ls('zi-ge-spell', JSON.stringify(getSpell().filter(function (x) { return x.w !== w; }))); SND.tap(); draw(); }; });
      var gg = main.querySelector('[data-ggo]'); if (gg) gg.onclick = function () { gset = 0; grammarRun(); };
      main.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { tab = b.getAttribute('data-t'); ls('zi-ge-tab', tab); draw(); }; });
      main.querySelectorAll('[data-l]').forEach(function (b) { b.onclick = function () { lvl = b.getAttribute('data-l'); ls('zi-ge-lvl', lvl); draw(); }; });
      var ad = main.querySelector('[data-add]'); if (ad) ad.onclick = addForm;
      main.querySelectorAll('[data-del]').forEach(function (b) { b.onclick = function () { if (!confirmDel(b)) return; Z.api('/api/ge/del', { method: 'POST', body: { id: b.getAttribute('data-del') } }).then(load).catch(function (e) { Z.toast(e.message); }); }; });
    }
    function confirmDel(b) { if (b.getAttribute('data-sure')) return true; b.setAttribute('data-sure', '1'); b.textContent = 'Tap again to delete'; setTimeout(function () { b.removeAttribute('data-sure'); b.textContent = 'Delete'; }, 3000); return false; }
    function load() { Z.api('/api/ge/list').then(function (r) { items = r.items || []; if (!/^#a=/.test(location.hash)) draw(); }).catch(function (e) { items = []; draw(); Z.toast(e.message); }); }

    /* ---------- article ---------- */
    function wrapWords(t) { return esc(t).replace(/([A-Za-z][A-Za-z'’-]*)/g, '<span class="w">$1</span>'); }
    function article(id) {
      main.innerHTML = '<div class="skel" style="height:320px"></div>' + Z.foot();
      Z.api('/api/ge/a?id=' + encodeURIComponent(id)).then(function (a) {
        var src = a.source === 'The Conversation' ? 'The Conversation' : 'VOA Learning English';
        main.innerHTML = '<div class="ge-art"><a class="btn ghost sm" href="#" data-back style="margin:0 0 14px">' + IC.back + 'Articles</a>' +
          '<p class="ge-meta"><span class="ge-lv ' + a.level + '">' + a.level + '</span>' + a.mins + ' min read · ' + src + '</p><h1 style="margin:0 0 16px">' + esc(a.title) + '</h1>' +
          (a.audio ? '<div class="card ge-aud"><audio controls preload="none" src="' + esc(a.audio) + '"></audio></div>' : '') +
          '<div class="card ge-body" id="geBody">' + a.paras.map(function (p) { return '<p>' + wrapWords(p) + '</p>'; }).join('') + '</div>' +
          '<p class="small muted" style="margin:8px 2px 18px">Tap any word to see its meaning and add it to your vocabulary.</p>' +
          (a.questions && a.questions.length ? '<div class="card" style="padding:16px 20px;margin:0 0 16px"><h2 class="tk-h2" style="margin:0 0 6px">Check your understanding</h2>' + a.questions.map(function (q, i) {
            return '<div class="ge-q" data-a="' + q.a + '"><p><b>' + (i + 1) + '</b>&nbsp; ' + esc(q.q) + '</p><div class="seg">' + ['TRUE', 'FALSE', 'NOT GIVEN'].map(function (o) { return '<button data-o="' + o + '">' + o + '</button>'; }).join('') + '</div></div>';
          }).join('') + '</div>' : '') +
          (a.phrases && a.phrases.length ? '<div class="card" style="padding:16px 20px"><h2 class="tk-h2" style="margin:0 0 8px">Key phrases</h2><ul class="ge-ph">' + a.phrases.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div>' : '') +
          '<p class="ge-src">' + (a.credit ? esc(a.credit) + ' · ' : '') + 'Source: ' + (a.url ? '<a href="' + esc(a.url) + '" target="_blank" rel="noopener">' + src + '</a>' : src) + (a.source === 'The Conversation' ? ' · Republished under Creative Commons (CC BY-ND 4.0).' : ' · Public domain.') + '</p></div>' + Z.foot();
        main.querySelector('[data-back]').onclick = function (e) { e.preventDefault(); history.pushState(null, '', location.pathname); draw(); window.scrollTo(0, 0); };
        var got = 0, tot = (a.questions || []).length;
        main.querySelectorAll('.ge-q').forEach(function (q) {
          q.querySelectorAll('[data-o]').forEach(function (b) {
            b.onclick = function () {
              if (q.getAttribute('data-done')) return; q.setAttribute('data-done', '1');
              var ok = b.getAttribute('data-o') === q.getAttribute('data-a'); if (ok) got++;
              b.classList.add(ok ? 'ok' : 'no'); if (!ok) q.querySelector('[data-o="' + q.getAttribute('data-a') + '"]').classList.add('ok');
              if (main.querySelectorAll('.ge-q[data-done]').length === tot) { done[a.id] = got + '/' + tot; ls('zi-ge-done', JSON.stringify(done)); Z.toast('You got ' + got + ' of ' + tot + '.'); }
            };
          });
        });
        if (!tot) { done[a.id] = 'done'; ls('zi-ge-done', JSON.stringify(done)); }
        main.querySelector('#geBody').addEventListener('click', function (e) { var w = e.target.closest('.w'); if (w) define(w); });
        window.scrollTo(0, 0);
      }).catch(function (e) { main.innerHTML = '<div class="empty"><b>Could not open this article</b>' + esc(e.message) + '</div>' + Z.foot(); });
    }
    var pop = null;
    function closePop() { if (pop) { pop.remove(); pop = null; } var o = document.querySelector('.ge-body .w.on'); if (o) o.classList.remove('on'); }
    function define(w) {
      try { var sl = getSelection(); if (sl && !sl.isCollapsed && /\s/.test(sl.toString().trim())) return; } catch (e) {}
      closePop(); w.classList.add('on');
      var word = w.textContent.replace(/[’']s$/, '').toLowerCase(), para = w.closest('p').textContent;
      var sent = (para.match(/[^.!?]*[.!?]?/g) || []).filter(function (s) { return s.indexOf(w.textContent) >= 0; })[0] || para;
      pop = document.createElement('div'); pop.className = 'card ge-pop'; pop.innerHTML = '<b>' + esc(word) + '</b><p class="muted small" style="margin:8px 0">Looking up…</p>';
      document.body.appendChild(pop);
      var r = w.getBoundingClientRect(), ph = 190, top = r.bottom + 8; if (top + ph > innerHeight - 10) top = Math.max(10, r.top - ph - 8);
      pop.style.top = top + 'px'; pop.style.left = Math.min(Math.max(12, r.left - 20), innerWidth - pop.offsetWidth - 12) + 'px';
      Z.api('/api/dict?w=' + encodeURIComponent(word)).then(function (d) {
        if (!pop) return;
        pop.innerHTML = '<b>' + esc(word) + '</b>' + (d.pos ? '<span class="ge-ipa">' + esc(d.pos) + (d.ipa ? ' · /' + esc(d.ipa) + '/' : '') + '</span>' : '') +
          (d.def && d.def.length ? '<ol>' + d.def.slice(0, 2).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' : '<p class="muted small" style="margin:8px 0">No dictionary entry. You can still add it.</p>') +
          '<div class="btns"><button class="btn ghost sm" data-x>Close</button><button class="btn red sm" data-v>+ Vocabulary</button></div>';
        bindPop(word, sent);
      }).catch(function () { if (!pop) return; pop.innerHTML = '<b>' + esc(word) + '</b><div class="btns" style="margin-top:10px"><button class="btn ghost sm" data-x>Close</button><button class="btn red sm" data-v>+ Vocabulary</button></div>'; bindPop(word, sent); });
    }
    function bindPop(word, sent) {
      pop.querySelector('[data-x]').onclick = closePop;
      var v = pop.querySelector('[data-v]');
      v.onclick = function () { v.disabled = true; v.textContent = 'Adding…'; Z.api('/api/vocab/add', { method: 'POST', body: { word: word, context: sent.trim(), source: 'General English article' } }).then(function (r) { v.textContent = r.dup ? 'Already in your cards' : '✓ Added'; setTimeout(closePop, 900); }).catch(function (e) { v.disabled = false; v.textContent = '+ Vocabulary'; Z.toast(e.message); }); };
    }
    document.addEventListener('click', function (e) { if (pop && !e.target.closest('.ge-pop') && !e.target.closest('.w')) closePop(); });
    window.addEventListener('scroll', function () { if (pop) closePop(); }, { passive: true });

    /* ---------- owner: add an article ---------- */
    function addForm() {
      main.innerHTML = head('Add an article. Paste the full text; questions and key phrases are written for you.') +
        '<div class="card ge-add" style="padding:18px 20px;max-width:760px"><div class="ge-row"><div><label>Source</label><select class="in" id="gS"><option>VOA Learning English</option><option>The Conversation</option></select></div><div><label>Level</label><select class="in" id="gL"><option>B1</option><option>B2</option><option>C1</option></select></div></div>' +
        '<label>Link to the original article</label><div style="display:flex;gap:8px"><input class="in" id="gU" placeholder="https://learningenglish.voanews.com/a/…" style="flex:1"><button class="btn ghost" data-imp>Fill from VOA link</button></div><p class="small muted" id="gW" style="margin:6px 0 0"></p>' +
        '<label>Title</label><input class="in" id="gT" maxlength="140">' +
        '<label>Credit line (author, as the source asks)</label><input class="in" id="gC" maxlength="200" placeholder="By … for VOA Learning English">' +
        '<label>Audio MP3 link (VOA only, optional)</label><input class="in" id="gA" placeholder="https://….mp3">' +
        '<label>Full article text (one paragraph per line)</label><textarea id="gX"></textarea>' +
        '<p class="small muted">Only add VOA stories written by VOA staff (not ones marked AP or Reuters), and The Conversation articles unedited, with their credit.</p>' +
        '<div class="btns" style="margin-top:12px"><button class="btn ghost" data-c>Cancel</button><button class="btn red" data-s>Add article</button></div></div>' + Z.foot();
      main.querySelector('[data-c]').onclick = draw;
      var imp = main.querySelector('[data-imp]');
      imp.onclick = function () {
        var u = main.querySelector('#gU').value.trim(), wn = main.querySelector('#gW'); imp.disabled = true; imp.textContent = 'Loading…'; wn.textContent = '';
        Z.api('/api/ge/import', { method: 'POST', body: { url: u } }).then(function (r) {
          main.querySelector('#gS').value = 'VOA Learning English'; main.querySelector('#gT').value = r.title || ''; main.querySelector('#gC').value = r.credit || ''; main.querySelector('#gA').value = r.audio || ''; main.querySelector('#gX').value = r.text || '';
          wn.textContent = r.wire ? 'Careful: this story comes from a news agency (AP, Reuters or AFP), so it is not public domain. Better not to add it.' : 'Filled in. Check the text, choose a level, then add it.';
          wn.style.color = r.wire ? '#c8102e' : '';
        }).catch(function (e) { wn.textContent = e.message; wn.style.color = '#c8102e'; }).then(function () { imp.disabled = false; imp.textContent = 'Fill from VOA link'; });
      };
      var s = main.querySelector('[data-s]');
      s.onclick = function () {
        var g = function (i) { return main.querySelector('#' + i).value; };
        s.disabled = true; s.textContent = 'Writing questions…';
        Z.api('/api/ge/add', { method: 'POST', body: { source: g('gS'), level: g('gL'), title: g('gT'), url: g('gU'), credit: g('gC'), audio: g('gA'), text: g('gX') } })
          .then(function (r) { Z.toast('Article added.'); location.hash = 'a=' + r.article.id; load(); })
          .catch(function (e) { s.disabled = false; s.textContent = 'Add article'; Z.toast(e.message); });
      };
    }
    /* ---------- sounds: tiny Web Audio synth (no audio files) ---------- */
    var AC = null, NZ = null, MUTE = ls('zi-ge-mute') === '1';
    function ac() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { AC = null; } return AC; }
    (function () { function wake() { ac(); window.removeEventListener('pointerdown', wake, true); window.removeEventListener('keydown', wake, true); } window.addEventListener('pointerdown', wake, true); window.addEventListener('keydown', wake, true); })();
    function vary(x) { return x * (0.96 + Math.random() * 0.08); }
    function noiseBuf(A) { if (NZ && NZ.sampleRate === A.sampleRate) return NZ; var n = Math.floor(A.sampleRate * 0.06), b = A.createBuffer(1, n, A.sampleRate), d = b.getChannelData(0); for (var k = 0; k < n; k++) d[k] = Math.random() * 2 - 1; return (NZ = b); }
    function sEnv(g, t, v, a, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v), t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
    function tone(f, d, v, type, at, f2) { if (MUTE) return; var A = ac(); if (!A) return; var t = A.currentTime + (at || 0), o = A.createOscillator(), g = A.createGain(), lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400; o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); sEnv(g, t, v, 0.004, d); o.connect(lp); lp.connect(g); g.connect(A.destination); o.start(t); o.stop(t + d + 0.03); }
    function sBurst(d, v, fc, q, at) { if (MUTE) return; var A = ac(); if (!A) return; var t = A.currentTime + (at || 0), src = A.createBufferSource(), bp = A.createBiquadFilter(), g = A.createGain(); src.buffer = noiseBuf(A); bp.type = 'bandpass'; bp.frequency.value = fc; bp.Q.value = q || 0.8; sEnv(g, t, v, 0.0015, d); src.connect(bp); bp.connect(g); g.connect(A.destination); src.start(t, Math.random() * 0.02); src.stop(t + d + 0.02); }
    /* original creamy click voice (unchanged from before), now respecting mute */
    function toneC(f, d, v, type, at, f2) { if (MUTE) return; var A = ac(); if (!A) return; var t = A.currentTime + (at || 0), o = A.createOscillator(), g = A.createGain(), lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200; o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.min(0.6, v * 1.25), t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(lp); lp.connect(g); g.connect(A.destination); o.start(t); o.stop(t + d + 0.02); }
    /* warm thock: low-mid triangle transient + short filtered noise, +-4% pitch/velocity */
    function thock(f, v, d) { var ff = vary(f), vv = vary(v); tone(ff, d, vv, 'triangle', 0, ff * 0.7); tone(ff * 2.01, d * 0.5, vv * 0.18, 'sine'); sBurst(d * 0.7, vv * 0.5, vary(1500), 0.8); }
    var SND = {
      key: function () { toneC(400 + Math.random() * 30, 0.075, 0.2, 'sine', 0, 270); toneC(190, 0.045, 0.12, 'sine', 0, 130); toneC(800 + Math.random() * 40, 0.012, 0.012, 'sine'); },
      del: function () { toneC(340, 0.06, 0.12, 'sine', 0, 260); },
      tap: function () { toneC(760, 0.05, 0.12, 'sine', 0, 560); },
      ok: function () { tone(587.33, 0.24, 0.12, 'sine'); tone(1174.66, 0.14, 0.02, 'sine'); tone(880, 0.26, 0.11, 'triangle', 0.09); tone(1760, 0.16, 0.015, 'sine', 0.09); },
      bad: function () { tone(110, 0.06, 0.2, 'sine', 0, 82); sBurst(0.02, 0.04, 420, 0.7); tone(106, 0.07, 0.15, 'sine', 0.1, 80); sBurst(0.02, 0.03, 400, 0.7, 0.1); },
      muted: function () { return MUTE; },
      mute: function (m) { MUTE = !!m; ls('zi-ge-mute', MUTE ? '1' : '0'); }
    };
    var IC = {
      back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
      play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
      loop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/></svg>',
      mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
      stop: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>',
      wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2"/></svg>',
      spk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
      spkx: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>'
    };
    function muteSet(b) { var m = SND.muted(); b.innerHTML = m ? IC.spkx : IC.spk; b.setAttribute('aria-pressed', String(m)); b.setAttribute('aria-label', m ? 'Turn sounds on' : 'Turn sounds off'); b.title = m ? 'Sounds off' : 'Sounds on'; }
    function meter(stream, host) { try { var A = ac(), src = A.createMediaStreamSource(stream), an = A.createAnalyser(); an.fftSize = 256; src.connect(an); var d = new Uint8Array(an.fftSize); (function f() { var u = host.querySelector('.ge-lvl u'); if (!u) return; an.getByteTimeDomainData(d); var m = 0; for (var k = 0; k < d.length; k++) m = Math.max(m, Math.abs(d[k] - 128)); u.style.width = Math.min(100, m * 1.4) + '%'; requestAnimationFrame(f); })(); } catch (e) {} }
    function ib(name, label, attr, cls) { return '<button class="btn ' + (cls || 'ghost') + ' sm ge-ib" ' + attr + '>' + IC[name] + '<span>' + label + '</span></button>'; }
    function typer(host, target, opt) {
      if (typeof opt === 'function') opt = { onChange: opt }; opt = opt || {};
      var strict = !!opt.strict;
      var toks = String(target).split(/\s+/).filter(Boolean).map(function (w) { return { raw: w, letters: w.split('').map(function (ch) { return { ch: ch, fixed: !/[A-Za-z0-9]/.test(ch) }; }) }; });
      var cells = []; toks.forEach(function (t, wi) { t.letters.forEach(function (l, li) { if (!l.fixed) cells.push({ w: wi, l: li, ch: l.ch, v: '', m: 0 }); }); });
      var pos = 0, locked = false;
      host.innerHTML = '<div class="ge-typ" tabindex="-1">' + toks.map(function (t, wi) { return '<span class="ge-tw">' + t.letters.map(function (l, li) { return l.fixed ? '<i class="fx">' + esc(l.ch) + '</i>' : '<i class="c" data-w="' + wi + '" data-l="' + li + '"></i>'; }).join('') + '</span>'; }).join('') + '</div><input class="ge-hid" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" inputmode="text" aria-label="Type what you hear">';
      var box = host.querySelector('.ge-typ'), inp = host.querySelector('.ge-hid'), els = Array.prototype.slice.call(host.querySelectorAll('i.c'));
      function paint() { els.forEach(function (e, k) { var cv = cells[k].v; if (e._v !== cv) { e._v = cv; e.innerHTML = cv ? '<b>' + esc(cv) + '</b>' : ''; } e.classList.toggle('on', k === pos && !locked); e.classList.toggle('f', !!cells[k].v); }); if (opt.onChange) opt.onChange(); }
      function wordStart(k) { var w = cells[k] && cells[k].w; while (k > 0 && cells[k - 1].w === w) k--; return k; }
      function nextWord() { if (pos >= cells.length) return; var w = cells[pos].w; while (pos < cells.length && cells[pos].w === w) pos++; }
      function bump(e, cls) { e.classList.remove('pop', 'sh', 'del'); void e.offsetWidth; e.classList.add(cls); }
      function fxRing(e) { var r = document.createElement('span'); r.className = 'ge-ring'; r.setAttribute('aria-hidden', 'true'); e.appendChild(r); setTimeout(function () { if (r.parentNode) r.parentNode.removeChild(r); }, 380); }
      function done() { locked = true; paint(); if (opt.onDone) opt.onDone(); }
      function put(ch) {
        if (locked) return;
        if (ch === ' ') { if (!strict && pos > 0 && pos < cells.length && pos !== wordStart(pos)) { nextWord(); SND.tap(); paint(); } return; }
        if (!/[A-Za-z0-9]/.test(ch) || pos >= cells.length) return;
        var c = cells[pos], e = els[pos];
        if (strict) {
          if (ch.toLowerCase() === c.ch.toLowerCase()) { c.v = c.ch.toLowerCase(); e.style.setProperty('--h', Math.round(150 + (pos / Math.max(1, cells.length - 1)) * 70)); e.classList.add(c.m ? 'rv' : 'ok', 'fun'); pos++; SND.key(); paint(); bump(e, 'pop'); }
          else {
            c.m++; SND.bad();
            if (c.m >= 3) { c.v = c.ch.toLowerCase(); e.classList.add('rv'); pos++; paint(); bump(e, 'pop'); }
            else { e.textContent = ch.toLowerCase(); e.classList.add('no'); bump(e, 'sh'); fxRing(e); if (c.m === 2) e.setAttribute('data-k', c.ch.toLowerCase()); setTimeout(function () { e.classList.remove('no'); if (!c.v) e.textContent = ''; }, 380); return; }
          }
          if (pos >= cells.length) done();
          return;
        }
        c.v = ch.toLowerCase(); pos++; SND.key(); paint(); bump(e, 'pop');
      }
      function back() { if (locked || strict || pos === 0) return; pos--; var was = cells[pos].v, e = els[pos]; cells[pos].v = ''; SND.del(); paint(); if (was) { var g = document.createElement('span'); g.className = 'ge-gh'; g.setAttribute('aria-hidden', 'true'); g.textContent = was; e.appendChild(g); setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 200); } bump(e, 'del'); }
      inp.addEventListener('input', function () { var v = inp.value; inp.value = ''; for (var k = 0; k < v.length; k++) put(v[k]); });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Backspace') { e.preventDefault(); back(); } else if (e.key === 'Enter') { e.preventDefault(); host.dispatchEvent(new CustomEvent('ge-enter')); } else if (e.key === ' ') { e.preventDefault(); put(' '); } });
      box.addEventListener('click', function (e) { var c = e.target.closest('i.c'); if (c && !locked && !strict) { var k = els.indexOf(c), filled = cells.filter(function (x) { return x.v; }).length; pos = Math.min(k, filled); paint(); } focus(); });
      function focus() { try { inp.focus({ preventScroll: true }); } catch (e) { inp.focus(); } }
      var gbar = host.parentNode && host.parentNode.querySelector('.ge-bar');
      if (gbar && !gbar.querySelector('[data-mute]')) { gbar.insertAdjacentHTML('beforeend', '<button type="button" class="btn ghost sm ge-ib ge-mute" data-mute></button>'); var mb = gbar.querySelector('[data-mute]'); muteSet(mb); mb.onclick = function () { SND.mute(!SND.muted()); muteSet(mb); if (!SND.muted()) SND.tap(); focus(); }; }
      paint();
      return {
        focus: focus,
        fx: function (kind) {
          box.classList.remove('ge-win', 'ge-err'); var old = box.querySelector('.ge-chk'); if (old) old.parentNode.removeChild(old); void box.offsetWidth;
          if (kind === 'ok') {
            var bc = box.getBoundingClientRect(), cx = bc.left + bc.width / 2, cy = bc.top + bc.height / 2;
            Array.prototype.forEach.call(box.querySelectorAll('.ge-tw'), function (w) { var r = w.getBoundingClientRect(); w.style.setProperty('--dx', ((cx - r.left - r.width / 2) * 0.45).toFixed(1) + 'px'); w.style.setProperty('--dy', ((cy - r.top - r.height / 2) * 0.45).toFixed(1) + 'px'); });
            box.insertAdjacentHTML('beforeend', '<svg class="ge-chk" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/><path d="M15 24.5l6 6 12-13"/></svg>');
            box.classList.add('ge-win'); setTimeout(SND.ok, 180);
            setTimeout(function () { box.classList.remove('ge-win'); var s = box.querySelector('.ge-chk'); if (s) s.parentNode.removeChild(s); }, 1250);
          } else { box.classList.add('ge-err'); SND.bad(); setTimeout(function () { box.classList.remove('ge-err'); }, 400); }
        },
        hint: function () { if (locked || pos >= cells.length) return; var c = cells[pos]; c.m = Math.max(c.m, 2); c.v = c.ch.toLowerCase(); els[pos].classList.add('rv'); pos++; paint(); if (pos >= cells.length) done(); },
        check: function () {
          locked = true; var right = 0, words = [];
          toks.forEach(function (t, wi) {
            var cs = cells.filter(function (c) { return c.w === wi; }), bad = 0, empty = 0;
            cs.forEach(function (c) {
              var e = els[cells.indexOf(c)];
              if (strict) { if (!c.m && c.v) right++; else { bad++; if (!c.v) { empty++; c.v = c.ch.toLowerCase(); e.classList.add('rv'); } } return; }
              var ok = c.v && c.v === c.ch.toLowerCase(); if (ok) right++; else { if (!c.v) empty++; bad++; e.setAttribute('data-k', c.ch.toLowerCase()); } e.classList.add(ok ? 'ok' : c.v ? 'no' : 'mi');
            });
            words.push({ w: t.raw.replace(/[^A-Za-z0-9'’-]/g, '').toLowerCase(), bad: bad, empty: empty, len: cs.length });
          });
          paint(); return { pct: Math.round(right / Math.max(1, cells.length) * 100), words: words };
        }
      };
    }
    /* ---------- spelling ---------- */
    function today() { return new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10); }
    function getSpell() { try { return JSON.parse(ls('zi-ge-spell') || '[]') || []; } catch (e) { return []; } }
    function sayW(w, slow) { try { var u = new SpeechSynthesisUtterance(w); u.lang = 'en-GB'; u.rate = slow ? 0.6 : 0.85; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }
    function spellHome() {
      var S = getSpell();
      var h = '<div class="volbar"><p class="p"><b>' + S.length + ' word' + (S.length === 1 ? '' : 's') + '</b> · words you misspelled in Listening tests and Dictation. Spell each one right on 3 different days to clear it.</p></div>';
      if (!S.length) return h + '<div class="empty"><b>Nothing to practise yet</b>When you misspell a word in a Listening test or in Dictation, it appears here.</div>';
      return h + '<div class="card" style="padding:16px 20px"><div class="btns" style="margin:0 0 12px"><button class="btn red" data-sgo>Practise ' + Math.min(10, S.length) + ' words</button></div><div class="ge-spl">' + S.slice(0, 60).map(function (x) { var c = x.c || 0; return '<span title="' + esc(x.from || '') + '">' + esc(x.w) + '<em>' + '<i class="on"></i>'.repeat(c) + '<i></i>'.repeat(3 - c) + '</em><button class="ge-sx" data-sdel="' + esc(x.w) + '" aria-label="Remove ' + esc(x.w) + '">×</button></span>'; }).join('') + '</div></div>';
    }
    function spellRun() {
      var S = getSpell(), d = today();
      var q = S.filter(function (x) { return x.d !== d; }).sort(function (a, b) { return (a.c || 0) - (b.c || 0); }).slice(0, 10);
      if (!q.length) { Z.toast('All done for today. Come back tomorrow.'); return; }
      var i = 0, got = 0;
      main.innerHTML = head() + tabs() + '<div class="card ge-panel" id="geSp" style="max-width:760px"></div>' + Z.foot(); bindTabs();
      var box = main.querySelector('#geSp');
      function step() {
        if (i >= q.length) { box.innerHTML = '<h2 class="tk-h2" style="margin:0 0 6px">Done: ' + got + ' / ' + q.length + '</h2><p class="muted" style="margin:0 0 14px">Words you spelled right move one step closer to being cleared.</p><div class="btns"><button class="btn red" data-sb>Back to Spelling</button></div>'; box.querySelector('[data-sb]').onclick = draw; return; }
        var w = q[i];
        box.innerHTML = '<div class="ge-bar"><span class="ge-cnt">' + (i + 1) + ' / ' + q.length + '</span><span style="flex:1"></span>' + ib('spk', 'Listen', 'data-say') + ib('spk', 'Slowly', 'data-slow') + '</div><div id="geTy"></div><p class="small muted" id="geFrom" style="margin:10px 0 0">From: ' + esc(w.from || 'your practice') + '</p><div class="btns" style="margin-top:12px"><button class="btn red" data-chk>Check</button></div>';
        var host = box.querySelector('#geTy'), T = typer(host, w.w), chk = box.querySelector('[data-chk]');
        box.querySelector('[data-say]').onclick = function () { sayW(w.w); T.focus(); };
        box.querySelector('[data-slow]').onclick = function () { sayW(w.w, true); T.focus(); };
        host.addEventListener('ge-enter', function () { chk.click(); });
        chk.onclick = function () {
          if (chk.getAttribute('data-next')) { i++; step(); return; }
          var r = T.check(), ok = r.pct === 100, all = getSpell(), it = all.filter(function (x) { return x.w === w.w; })[0];
          if (it) { if (ok) { it.c = (it.c || 0) + 1; it.d = d; } else { it.c = 0; it.d = d; } all = all.filter(function (x) { return (x.c || 0) < 3; }); ls('zi-ge-spell', JSON.stringify(all)); }
          if (ok) got++; T.fx(ok ? 'ok' : 'bad');
          box.querySelector('#geFrom').innerHTML = ok ? '<b style="color:#17784a">Correct.</b>' + (it && it.c >= 3 ? ' Cleared from your list.' : '') : '<b style="color:#c8102e">Correct spelling: ' + esc(w.w) + '</b>';
          chk.textContent = i + 1 < q.length ? 'Next word' : 'Finish'; chk.setAttribute('data-next', '1');
        };
        setTimeout(function () { sayW(w.w); T.focus(); }, 250);
      }
      step();
    }
    /* ---------- grammar fix ---------- */
    var gset = 0;
    function grammarHome() {
      return '<div class="volbar"><p class="p"><b>Grammar</b> · every sentence has one typical mistake. Tap the wrong word, then see the fix and why.</p></div>' +
        '<div class="card" style="padding:18px 20px"><p style="margin:0 0 12px">10 new sentences every day for each level' + (lvl ? ' (' + lvl + ')' : ' (choose a level above, B1 by default)') + '.</p><div class="btns"><button class="btn red" data-ggo>Start</button></div></div>';
    }
    function grammarRun() {
      main.innerHTML = head() + tabs() + '<div class="card ge-panel" id="geGr" style="max-width:760px"><p class="muted" style="margin:0">Preparing today’s sentences…</p></div>' + Z.foot(); bindTabs();
      var box = main.querySelector('#geGr');
      Z.api('/api/ge/grammar?l=' + (lvl || 'B1') + '&n=' + gset).then(function (r) {
        var it = r.items || [], i = 0, got = 0;
        function toks(s) { return s.split(/\s+/).filter(Boolean); }
        function norm(t) { return t.toLowerCase().replace(/[^a-z0-9'’-]/g, ''); }
        function step() {
          if (i >= it.length) { box.innerHTML = '<h2 class="tk-h2" style="margin:0 0 6px">Done: ' + got + ' / ' + it.length + '</h2><p class="muted" style="margin:0 0 14px">Come back tomorrow for new sentences, or try another set now.</p><div class="btns"><button class="btn red" data-gn>Another set</button><button class="btn ghost" data-gb>Back</button></div>'; box.querySelector('[data-gn]').onclick = function () { gset = (gset + 1) % 5; grammarRun(); }; box.querySelector('[data-gb]').onclick = draw; return; }
          var x = it[i], T = toks(x.s), W = toks(x.w).map(norm), span = [-1, -1];
          for (var k = 0; k + W.length <= T.length; k++) { var m = true; for (var j = 0; j < W.length; j++) if (norm(T[k + j]) !== W[j]) { m = false; break; } if (m) { span = [k, k + W.length - 1]; break; } }
          box.innerHTML = '<div class="ge-bar"><span class="ge-cnt">' + (i + 1) + ' / ' + it.length + '</span><span style="flex:1"></span><span class="small muted">Tap the mistake</span></div><p class="ge-gs">' + T.map(function (t, k) { return '<button data-k="' + k + '">' + esc(t) + '</button>'; }).join(' ') + '</p><div id="geGx"></div>';
          var done = false;
          box.querySelectorAll('[data-k]').forEach(function (b) {
            b.onclick = function () {
              if (done) return; done = true; var k = +b.getAttribute('data-k'), ok = k >= span[0] && k <= span[1];
              if (ok) { got++; SND.ok(); } else SND.bad();
              box.querySelectorAll('[data-k]').forEach(function (e) { var kk = +e.getAttribute('data-k'); if (kk >= span[0] && kk <= span[1]) e.classList.add('err'); });
              if (!ok) b.classList.add('miss');
              box.querySelector('#geGx').innerHTML = '<p class="ge-gc"><b>' + (ok ? 'Right.' : 'Not quite.') + '</b> ' + esc(x.c) + '</p><p class="small muted" style="margin:4px 0 12px">' + esc(x.why) + '</p><div class="btns"><button class="btn red" data-gnx>' + (i + 1 < it.length ? 'Next' : 'Finish') + '</button></div>';
              box.querySelector('[data-gnx]').onclick = function () { i++; step(); };
            };
          });
        }
        step();
      }).catch(function (e) { box.innerHTML = '<p style="color:#c8102e;margin:0">' + esc(e.message) + '</p>'; });
    }
    function bindTabs() {
      main.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { tab = b.getAttribute('data-t'); ls('zi-ge-tab', tab); draw(); }; });
      main.querySelectorAll('[data-l]').forEach(function (b) { b.onclick = function () { lvl = b.getAttribute('data-l'); ls('zi-ge-lvl', lvl); draw(); }; });
    }
    /* ---------- watch collection ---------- */
    var watch = null, wcat = +(ls('zi-ge-wcat') || 0);
    function loadWatch() { Z.api('/api/ge/watch').then(function (r) { watch = r.cats || []; if (!/^#[acw]=/.test(location.hash)) draw(); }).catch(function () { watch = []; }); }
    function watchList() {
      if (!watch) { loadWatch(); return '<div class="skel" style="height:240px"></div>'; }
      if (!watch.length) return '<div class="empty"><b>No videos yet</b>The collection is coming soon.</div>';
      if (wcat >= watch.length) wcat = 0;
      var c = watch[wcat], vids = [];
      c.ch.forEach(function (h) { h.v.forEach(function (v) { vids.push({ id: v[0], t: v[1], ch: h.n }); }); });
      return '<div class="volbar"><p class="p"><b>Watch English every day</b> · real shows and channels with English subtitles. Loop a line, slow it down, record yourself.</p></div>' +
        '<div class="ge-chips">' + watch.map(function (x, i) { return '<button data-wc="' + i + '" aria-pressed="' + (i === wcat) + '">' + esc(x.n) + '</button>'; }).join('') + '</div>' +
        '<div class="ge-wgrid">' + vids.map(function (v) { return '<a class="ge-wv" href="#w=' + v.id + '"><img src="https://i.ytimg.com/vi/' + v.id + '/mqdefault.jpg" alt="" loading="lazy"><b>' + esc(v.t) + '</b><span>' + esc(v.ch) + '</span></a>'; }).join('') + '</div>';
    }
    function bindWatch() { main.querySelectorAll('[data-wc]').forEach(function (b) { b.onclick = function () { wcat = +b.getAttribute('data-wc'); ls('zi-ge-wcat', String(wcat)); draw(); }; }); }
    function watchView(id) {
      var info = null; (watch || []).forEach(function (c) { c.ch.forEach(function (h) { h.v.forEach(function (v) { if (v[0] === id) info = { t: v[1], ch: h.n }; }); }); });
      main.innerHTML = '<div class="ge-art"><a class="btn ghost sm" href="#" data-back style="margin:0 0 14px">' + IC.back + 'Watch</a>' +
        '<h1 style="margin:0 0 6px;font-size:26px">' + esc(info ? info.t : 'Video') + '</h1><p class="ge-meta">' + esc(info ? info.ch : 'YouTube') + ' · subtitles on</p>' +
        '<div class="card ge-vid ge-vid-w"><div id="geYT"></div></div>' +
        '<div class="card ge-panel"><div class="ge-bar">' + ib('loop', 'Loop last 5 s', 'data-loop') + '<button class="btn ghost sm" data-wslow>1×</button>' + ib('mic', 'Record yourself', 'data-wrec', 'red') + '</div><p class="small muted" id="geWt" style="margin:0">Shadowing: pause on a line you like, tap “Loop last 5 s”, repeat it out loud with the speaker, then record yourself and compare.</p></div>' +
        '<p class="ge-src">Video from ' + esc(info ? info.ch : 'YouTube') + ', played with YouTube’s own player.</p></div>' + Z.foot();
      main.querySelector('[data-back]').onclick = function (e) { e.preventDefault(); stopW(); history.pushState(null, '', location.pathname); draw(); window.scrollTo(0, 0); };
      var p = null, loop = null, lt = null, rate = 1, note = main.querySelector('#geWt');
      function stopW() { clearInterval(lt); try { if (p && p.pauseVideo) p.pauseVideo(); } catch (e) {} }
      yt().then(function () { p = new YT.Player('geYT', { videoId: id, playerVars: { rel: 0, modestbranding: 1, playsinline: 1, cc_load_policy: 1, cc_lang_pref: 'en', hl: 'en', iv_load_policy: 3 } }); });
      var lb = main.querySelector('[data-loop]');
      lb.onclick = function () {
        if (!p || !p.getCurrentTime) return;
        if (loop) { loop = null; clearInterval(lt); lb.innerHTML = IC.loop + '<span>Loop last 5 s</span>'; lb.classList.remove('on'); return; }
        var t = p.getCurrentTime(); loop = { a: Math.max(0, t - 5), b: t }; lb.innerHTML = IC.stop + '<span>Stop loop</span>'; lb.classList.add('on');
        p.seekTo(loop.a, true); p.playVideo();
        lt = setInterval(function () { if (loop && p.getCurrentTime() >= loop.b) p.seekTo(loop.a, true); }, 100);
      };
      var sb = main.querySelector('[data-wslow]');
      sb.onclick = function () { rate = rate === 1 ? 0.75 : 1; sb.textContent = rate === 1 ? '1×' : '0.75×'; try { p.setPlaybackRate(rate); } catch (e) {} };
      var rb = main.querySelector('[data-wrec]'), rec = null, chunks = [];
      rb.onclick = function () {
        if (rec && rec.state === 'recording') { rec.stop(); return; }
        if (!navigator.mediaDevices || !window.MediaRecorder) { Z.toast('Recording is not supported in this browser.'); return; }
        try { p.pauseVideo(); } catch (e) {}
        navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(function (stream) {
          chunks = []; try { rec = new MediaRecorder(stream, { audioBitsPerSecond: 32000 }); } catch (e) { rec = new MediaRecorder(stream); }
          rec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
          rec.onstop = function () {
            stream.getTracks().forEach(function (t) { t.stop(); }); rb.innerHTML = IC.mic + '<span>Record again</span>'; rb.classList.remove('on');
            var url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }));
            note.innerHTML = 'Original, then you. ' + ib('play', 'Compare again', 'data-cmp') + '';
            var cmp = function () {
              var a = loop || (p && p.getCurrentTime ? { a: Math.max(0, p.getCurrentTime() - 5), b: p.getCurrentTime() } : null); if (!a) return;
              clearInterval(lt); p.seekTo(a.a, true); p.playVideo();
              var w = setInterval(function () { if (p.getCurrentTime() >= a.b) { clearInterval(w); p.pauseVideo(); new Audio(url).play().catch(function () {}); if (loop) lt = setInterval(function () { if (loop && p.getCurrentTime() >= loop.b) p.seekTo(loop.a, true); }, 100); } }, 80);
            };
            note.querySelector('[data-cmp]').onclick = cmp; cmp();
          };
          rec.start(); rb.innerHTML = IC.stop + '<span>Stop</span>'; rb.classList.add('on'); note.textContent = 'Recording… say the line now.';
          setTimeout(function () { if (rec && rec.state === 'recording') rec.stop(); }, 15000);
        }).catch(function () { Z.toast('Allow the microphone to record.'); });
      };
      window.addEventListener('hashchange', stopW, { once: true });
    }
    /* ---------- video clips: dictation and shadowing ---------- */
    var clips = null, clipsLoading = false;
    function loadClips() { if (clipsLoading) return; clipsLoading = true; Z.api('/api/ge/clips').then(function (r) { clips = r.items || []; clipsLoading = false; if (!/^#[ac]=/.test(location.hash)) draw(); }).catch(function (e) { clips = []; clipsLoading = false; Z.toast(e.message); }); }
    var cdone = {}; try { cdone = JSON.parse(ls('zi-ge-cdone') || '{}') || {}; } catch (e) {}
    function clipList(mode) {
      if (!clips) { loadClips(); return '<div class="skel" style="height:240px"></div>'; }
      var acc = ls('zi-ge-acc') || '';
      var L = clips.filter(function (x) { return (mode === 'shd' ? x.k === 'shd' && (!acc || x.acc === acc) : x.k !== 'shd') && (mode === 'shd' || !lvl || x.level === lvl); });
      var what = mode === 'dic' ? 'Hear a sentence, type what you hear.' : 'Watch a sentence, say it the same way, see which words were clear.';
      var accs = [['', 'All accents'], ['us', 'American'], ['gb', 'British'], ['au', 'Australian']];
      var h = (mode === 'shd' ? '<div class="ge-chips">' + accs.map(function (a) { return '<button data-acc="' + a[0] + '" class="' + (a[0] === acc ? 'on' : '') + '">' + a[1] + '</button>'; }).join('') + '</div>' : '') + '<div class="volbar"><p class="p"><b>' + L.length + ' clip' + (L.length === 1 ? '' : 's') + '</b> · ' + what + '</p>' + (owner ? '<div class="btns"><button class="btn ghost sm" data-cadd>+ Add a clip</button></div>' : '') + '</div>';
      if (!L.length) return h + '<div class="empty"><b>No clips yet</b>' + (owner ? 'Add the first one with "+ Add a clip".' : 'New clips are coming soon.') + '</div>';
      return h + '<div class="grid g2">' + L.map(function (x, i) {
        var d = cdone[mode + ':' + x.id];
        return '<article class="test"><div class="hd"><span class="num">' + (i + 1) + '</span><span class="t"><b>' + esc(x.title) + '</b><span class="chip grey">' + (d ? 'Done · ' + d : 'Not started') + '</span></span></div>' +
          (x.vid ? '<img class="ge-th" src="https://i.ytimg.com/vi/' + x.vid + '/hq720.jpg" onerror="this.onerror=null;this.src=this.src.replace(/hq720/,&quot;hqdefault&quot;)" onload="if(this.naturalWidth&lt;200&amp;&amp;/hq720/.test(this.src))this.src=this.src.replace(/hq720/,&quot;hqdefault&quot;)" alt="" loading="lazy">' : '<div class="ge-th ge-ath">' + IC.wave + 'Audio</div>') +
          '<div class="btns"><a class="btn red sm" href="#c=' + x.id + '&m=' + mode + '">' + (mode === 'dic' ? 'Start dictation' : 'Start shadowing') + '</a><span class="btn ghost sm" style="pointer-events:none">' + x.level + ' · ' + esc(x.channel || 'YouTube') + ' · ' + x.n + '</span>' + (owner ? '<button class="btn ghost sm" data-cdel="' + x.id + '">Delete</button>' : '') + '</div></article>';
      }).join('') + '</div>';
    }
    function bindClipList() {
      var ad = main.querySelector('[data-cadd]'); if (ad) ad.onclick = clipForm;
      main.querySelectorAll('[data-cdel]').forEach(function (b) { b.onclick = function () { if (!confirmDel(b)) return; Z.api('/api/ge/clip/del', { method: 'POST', body: { id: b.getAttribute('data-cdel') } }).then(function () { clips = null; loadClips(); }).catch(function (e) { Z.toast(e.message); }); }; });
    }
    function clipForm() {
      main.innerHTML = head('Add a YouTube clip for Dictation and Shadowing.') +
        '<div class="card ge-add" style="padding:18px 20px;max-width:760px"><label>YouTube link</label><input class="in" id="cU" placeholder="https://www.youtube.com/watch?v=…">' +
        '<div class="ge-row"><div><label>Title</label><input class="in" id="cT" maxlength="120" placeholder="e.g. Why we sleep"></div><div><label>Channel</label><input class="in" id="cC" maxlength="60" placeholder="e.g. Kurzgesagt"></div></div>' +
        '<label>Level</label><select class="in" id="cL"><option>B1</option><option>B2</option><option>C1</option></select>' +
        '<label>Transcript lines with timestamps</label><textarea id="cX" placeholder="0:12&#10;So, what happens when we sleep?&#10;0:15&#10;Scientists have been asking this for years."></textarea>' +
        '<p class="small muted">On YouTube: open the video, tap ⋯ › Show transcript, then copy 8–15 lines with their times and paste them here. Use official uploads and keep it to a short part of the video.</p>' +
        '<div class="btns" style="margin-top:12px"><button class="btn ghost" data-c>Cancel</button><button class="btn red" data-s>Add clip</button></div></div>' + Z.foot();
      main.querySelector('[data-c]').onclick = draw;
      var s = main.querySelector('[data-s]');
      s.onclick = function () {
        var g = function (i) { return main.querySelector('#' + i).value; };
        s.disabled = true; s.textContent = 'Adding…';
        Z.api('/api/ge/clip/add', { method: 'POST', body: { url: g('cU'), title: g('cT'), channel: g('cC'), level: g('cL'), transcript: g('cX') } })
          .then(function (r) { Z.toast('Clip added: ' + r.clip.segs.length + ' sentences.'); clips = null; location.hash = 'c=' + r.clip.id + '&m=' + (tab === 'shd' ? 'shd' : 'dic'); })
          .catch(function (e) { s.disabled = false; s.textContent = 'Add clip'; Z.toast(e.message); });
      };
    }
    /* YouTube player */
    var ytReady = null;
    function yt() {
      if (ytReady) return ytReady;
      ytReady = new Promise(function (res) {
        var pl = setInterval(function () { if (window.YT && YT.loaded && YT.Player) { clearInterval(pl); res(); } }, 100);
        if (window.YT) return;
        var prev = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = function () { if (prev) try { prev(); } catch (e) {} res(); };
        var sc = document.createElement('script'); sc.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(sc);
      });
      return ytReady;
    }
    function words(t) { return String(t || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean).map(function (w) { return w.replace(/^'+|'+$/g, ''); }).filter(Boolean); }
    function lev(a, b) { var d = []; for (var i = 0; i <= a.length; i++) { d[i] = [i]; } for (var j = 1; j <= b.length; j++) d[0][j] = j; for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; }
    function align(target, typed) {
      var T = target, U = typed, n = T.length, m = U.length, L = [];
      for (var i = 0; i <= n; i++) { L[i] = []; for (var j = 0; j <= m; j++) L[i][j] = 0; }
      for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) L[i][j] = T[i] === U[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
      var out = [], gapT = [], gapU = [];
      function flush() { gapT.forEach(function (w, k) { var u = gapU[k]; if (u && lev(w, u) <= Math.max(1, Math.floor(w.length / 4))) out.push({ w: w, st: 'sp', typed: u }); else out.push({ w: w, st: 'miss' }); }); gapT = []; gapU = []; }
      i = 0; j = 0;
      while (i < n && j < m) { if (T[i] === U[j]) { flush(); out.push({ w: T[i], st: 'ok' }); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) { gapT.push(T[i]); i++; } else { gapU.push(U[j]); j++; } }
      while (i < n) gapT.push(T[i++]); while (j < m) gapU.push(U[j++]); flush();
      return out;
    }
    function addSpell(list, from) {
      if (!list.length) return; var S = []; try { S = JSON.parse(ls('zi-ge-spell') || '[]') || []; } catch (e) {}
      list.forEach(function (w) { if (w.length > 2 && !S.some(function (x) { return x.w === w; })) S.unshift({ w: w, from: from, at: Date.now() }); });
      ls('zi-ge-spell', JSON.stringify(S.slice(0, 300)));
    }
    var player = null, segTimer = null;
    var rmPrev = null;
    function focusOn() { var h = document.documentElement; if (rmPrev === null) { rmPrev = (h.className.match(/\brm-[a-z]+\b/) || [''])[0]; if (rmPrev && rmPrev !== 'rm-hidden') { h.classList.remove(rmPrev); h.classList.add('rm-hidden'); } } h.classList.add('ge-focus'); }
    function focusOff() { var h = document.documentElement; h.classList.remove('ge-focus'); if (rmPrev !== null) { if (rmPrev && rmPrev !== 'rm-hidden') { h.classList.remove('rm-hidden'); h.classList.add(rmPrev); } rmPrev = null; } }
    function clipView(id, mode) {
      main.innerHTML = '<div class="skel" style="height:320px"></div>' + Z.foot();
      Z.api('/api/ge/clip?id=' + encodeURIComponent(id)).then(function (c) {
        var i = 0, score = [], showVid = true, rate = 1; focusOn();
        main.innerHTML = '<div class="ge-art ge-clipv"><a class="btn ghost sm" href="#" data-back style="margin:0 0 14px">' + IC.back + '' + (mode === 'dic' ? 'Dictation' : 'Shadowing') + '</a>' +
          '<p class="ge-meta"><span class="ge-lv ' + c.level + '">' + c.level + '</span>' + esc(c.channel || 'YouTube') + ' · ' + c.segs.length + ' sentences</p><h1 style="margin:0 0 14px">' + esc(c.title) + '</h1>' +
          '<div class="card ge-vid' + (mode === 'dic' ? ' ge-dicv' : '') + '"><div id="geYT"></div><div class="ge-cover" id="geCover"><span>Listen carefully</span></div></div>' +
          '<div class="card ge-panel" id="gePanel"></div><p class="ge-src">Video: ' + esc(c.channel || 'YouTube') + ' on YouTube · played with YouTube’s own player.</p></div>' + Z.foot();
        main.querySelector('[data-back]').onclick = function (e) { e.preventDefault(); stopAll(); focusOff(); history.pushState(null, '', location.pathname); draw(); window.scrollTo(0, 0); };
        window.addEventListener('hashchange', function () { if (!/^#(a|c|w)=/.test(location.hash)) focusOff(); });
        var cover = main.querySelector('#geCover'), panel = main.querySelector('#gePanel');
        cover.classList.toggle('ge-clear', showVid); cover.onclick = function () { play(); refocus(); };
        function refocus() { var h = panel.querySelector('.ge-hid'); if (h) try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); } }
        if (c.audio) {
          var au = new Audio(c.audio); au.preload = 'auto'; main.querySelector('.ge-vid').classList.add('ge-audio'); cover.innerHTML = IC.wave + '<span>Audio · ' + esc(c.channel || 'VOA') + '</span>'; cover.style.display = ''; var vb = null;
          player = { seekTo: function (t) { au.currentTime = t; }, playVideo: function () { au.play().catch(function () {}); }, pauseVideo: function () { au.pause(); }, getCurrentTime: function () { return au.currentTime; }, setPlaybackRate: function (r) { au.playbackRate = r; } };
          window.addEventListener('hashchange', function () { au.pause(); }, { once: true }); paint();
        } else yt().then(function () {
          var rdy = false, tries = 0;
          function mk() {
            tries++; var old = document.getElementById('geYT'); if (!old) return;
            if (old.tagName === 'IFRAME') { var d = document.createElement('div'); d.id = 'geYT'; old.parentNode.replaceChild(d, old); }
            player = new YT.Player('geYT', { videoId: c.vid, playerVars: { controls: 0, disablekb: 1, rel: 0, modestbranding: 1, playsinline: 1, cc_load_policy: 0, iv_load_policy: 3, fs: 0 }, events: { onReady: function () { rdy = true; try { player.unloadModule('captions'); } catch (e) {} } } });
          }
          setTimeout(mk, 450);
          paint();
        });
        function stopAll() { clearInterval(segTimer); try { if (player && player.pauseVideo) player.pauseVideo(); } catch (e) {} }
        function play(cb) {
          var s = c.segs[i]; if (!player || !player.seekTo) return;
          clearInterval(segTimer); try { player.setPlaybackRate(rate); } catch (e) {}
          player.seekTo(Math.max(0, s.s - 0.15), true); player.playVideo();
          try { player.unloadModule('captions'); player.setOption('captions', 'track', {}); } catch (e) {}
          var t0 = 0, dur = ((s.e - s.s) / rate + 0.25) * 1000, w0 = Date.now();
          segTimer = setInterval(function () { var st = player.getPlayerState ? player.getPlayerState() : 1; if (!t0) { if (st === 1 || Date.now() - w0 > 2500) t0 = Date.now(); return; } var t = player.getCurrentTime ? player.getCurrentTime() : 0; if ((t >= s.e + 0.1 && t <= s.e + 30) || Date.now() - t0 > dur) { clearInterval(segTimer); player.pauseVideo(); if (cb) cb(); } }, 50);
        }
        function finish() {
          stopAll(); var avg = score.length ? Math.round(score.reduce(function (a, b) { return a + b; }, 0) / score.length) : 0;
          cdone[mode + ':' + c.id] = avg + '%'; ls('zi-ge-cdone', JSON.stringify(cdone));
          panel.innerHTML = '<h2 class="tk-h2" style="margin:0 0 6px">Done: ' + avg + '%</h2><p class="muted" style="margin:0 0 14px">' + (mode === 'dic' ? 'Words you misspelled were added to your Spelling list.' : 'Repeat the clip tomorrow: shadowing works best with the same sentences a few times.') + '</p><div class="btns"><button class="btn red" data-again>Do it again</button><a class="btn ghost" href="#" data-list>More clips</a></div>';
          panel.querySelector('[data-again]').onclick = function () { i = 0; score = []; paint(); };
          panel.querySelector('[data-list]').onclick = function (e) { e.preventDefault(); focusOff(); history.pushState(null, '', location.pathname); draw(); };
        }
        function bar() { return '<div class="ge-bar"><span class="ge-cnt">' + (i + 1) + ' / ' + c.segs.length + '</span><span style="flex:1"></span>' + ib('play', 'Play', 'data-play') + '<button class="btn ghost sm" data-slow aria-pressed="' + (rate < 1) + '">' + (rate < 1 ? '0.75×' : '1×') + '</button>' + '<button class="btn ghost sm ge-ib" data-fs title="Full screen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>' + (mode === 'dic' && !c.audio ? '<button class="btn ghost sm" data-vid>' + (showVid ? 'Hide video' : 'Show video') + '</button>' : '') + '</div>'; }
        function bindBar() {
          panel.querySelector('[data-play]').onclick = function () { play(); refocus(); };
          panel.querySelector('[data-slow]').onclick = function () { rate = rate < 1 ? 1 : 0.75; this.textContent = rate < 1 ? '0.75×' : '1×'; this.setAttribute('aria-pressed', String(rate < 1)); play(); var h = panel.querySelector('.ge-hid'); if (h) h.focus({ preventScroll: true }); };
          var fs = panel.querySelector('[data-fs]'); if (fs) fs.onclick = function () { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch (e) {} var h = panel.querySelector('.ge-hid'); if (h) setTimeout(function () { h.focus({ preventScroll: true }); }, 150); };
          var v = panel.querySelector('[data-vid]'); if (v) v.onclick = function () { showVid = !showVid; cover.classList.toggle('ge-clear', showVid); v.textContent = showVid ? 'Hide video' : 'Show video'; };
        }
        function next() { i++; if (i >= c.segs.length) finish(); else { paint(); play(); } }
        function paint(keep) {
          var s = c.segs[i];
          if (mode === 'dic') {
            panel.innerHTML = bar() + '<div id="geTy"></div><div id="geRes"></div><div class="btns" style="margin-top:12px"><button class="btn red" data-chk hidden>Next sentence</button><button class="btn ghost" data-hint>Show next letter</button></div><p class="small muted ge-tip">Type what you hear. A wrong letter shakes: try again. You get 3 tries per letter: after 2 a small hint appears above it.</p>';
            bindBar();
            var tyHost = panel.querySelector('#geTy'), res = panel.querySelector('#geRes'), chk = panel.querySelector('[data-chk]'), hintB = panel.querySelector('[data-hint]'), finished = false, T;
            var onDone = function () {
              if (finished) return; finished = true;
              var r = T.check(); score.push(r.pct);
              var sp = r.words.filter(function (w) { return w.bad > 0 && w.bad <= Math.max(1, Math.floor(w.len / 3)) && w.w.length > 2; }).map(function (w) { return w.w; });
              addSpell(sp, c.title);
              if (r.pct >= 90) T.fx('ok');
              res.innerHTML = '<p class="small muted" style="margin:8px 0 0">' + r.pct + '% right first time' + (sp.length ? ' · ' + sp.length + ' word' + (sp.length > 1 ? 's' : '') + ' added to Spelling' : '') + '</p>';
              chk.hidden = false; hintB.hidden = true; chk.textContent = i + 1 < c.segs.length ? 'Next sentence' : 'Finish'; chk.focus();
            };
            T = typer(tyHost, s.x, { strict: true, onDone: onDone });
            tyHost.addEventListener('ge-enter', function () { if (finished) next(); });
            hintB.onclick = function () { T.hint(); SND.tap(); T.focus(); };
            chk.onclick = function () { next(); };
            if (!keep) setTimeout(function () { T.focus(); }, 60);
          } else {
            panel.innerHTML = bar() + '<p class="ge-say" id="geSay">' + esc(s.x) + '</p><div id="geRes"></div><div class="btns" style="margin-top:10px"><button class="btn red ge-ib" data-rec>' + IC.mic + '<span>Record</span></button><button class="btn ghost" data-skip hidden>Next</button><span class="small muted ge-need">Record yourself to unlock the next line.</span></div>';
            bindBar();
            var rb = panel.querySelector('[data-rec]'), res2 = panel.querySelector('#geRes'), rec = null, chunks = [], stopT = null;
            panel.querySelector('[data-skip]').onclick = function () { if (rec && rec.state === 'recording') rec.stop(); next(); };
            rb.onclick = function () {
              if (rec && rec.state === 'recording') { rec.stop(); return; }
              if (!navigator.mediaDevices || !window.MediaRecorder) { Z.toast('Recording is not supported in this browser.'); return; }
              stopAll();
              navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(function (stream) {
                chunks = []; try { rec = new MediaRecorder(stream, { audioBitsPerSecond: 32000 }); } catch (e) { rec = new MediaRecorder(stream); }
                rec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
                rec.onstop = function () {
                  clearTimeout(stopT); stream.getTracks().forEach(function (t) { t.stop(); }); rb.innerHTML = IC.mic + '<span>Record again</span>'; rb.classList.remove('on');
                  var blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' }), url = URL.createObjectURL(blob);
                  res2.innerHTML = '<p class="small muted" style="margin:8px 0">Checking…</p>';
                  play(function () { var a = new Audio(url); a.play().catch(function () {}); });
                  var fr = new FileReader(); fr.onload = function () {
                    Z.api('/api/ge/shadow', { method: 'POST', body: { audio: String(fr.result).split(',')[1], text: s.x } }).then(function (r) {
                      var al = align(words(s.x), words(r.heard)), ok = al.filter(function (x) { return x.st === 'ok'; }).length, pct = Math.round(ok / Math.max(1, al.length) * 100);
                      score.push(pct); var nxB = panel.querySelector('[data-skip]'); if (nxB) { nxB.hidden = false; nxB.classList.add('red'); nxB.classList.remove('ghost'); } var nd = panel.querySelector('.ge-need'); if (nd) nd.remove();
                      res2.innerHTML = '<p class="ge-diff">' + al.map(function (x) { return '<span class="' + (x.st === 'ok' ? 'ok' : 'miss') + '">' + esc(x.w) + '</span>'; }).join(' ') + '</p><p class="small muted" style="margin:4px 0 0">' + pct + '% clear · red words were unclear or missed · <a href="' + url + '" download="my-shadowing.webm">your recording</a></p>';
                      res2.insertAdjacentHTML('afterbegin', '<div class="ge-score ' + (pct >= 80 ? 'hi' : pct >= 50 ? 'mid' : 'lo') + '"><b>' + pct + '%</b><span>' + (pct >= 80 ? 'Excellent!' : pct >= 50 ? 'Good. Once more?' : 'Try again') + '</span></div>'); res2.querySelectorAll('.ge-diff span').forEach(function (e, k) { e.style.animationDelay = (k * 70) + 'ms'; }); var tw = words(s.x), hd = String(r.heard || '').trim(), dfe = res2.querySelector('.ge-diff'); if (dfe) dfe.insertAdjacentHTML('afterend', '<p class="ge-heard"><b>You said:</b> ' + (hd ? hd.split(/\s+/).map(function (w) { var n = words(w)[0]; return '<span class="' + (n && tw.indexOf(n) >= 0 ? 'ok' : 'no') + '">' + esc(w) + '</span>'; }).join(' ') : '<i>Nothing was heard. Check your microphone and speak a little louder.</i>') + '</p>'); setTimeout(function () { if (pct >= 80) SND.ok(); else if (pct >= 50) SND.tap(); else SND.bad(); }, 120);
                    }).catch(function (e) { res2.innerHTML = '<p class="small" style="color:#c8102e;margin:8px 0">' + esc(e.message) + '</p>'; });
                  }; fr.readAsDataURL(blob);
                };
                rec.start(); rb.innerHTML = IC.stop + '<span>Stop</span>'; rb.classList.add('on'); res2.innerHTML = '<div class="ge-rec"><i class="ge-dot"></i><span>Recording… say it now</span><b class="ge-lvl"><u></u></b></div>'; SND.tap(); meter(stream, res2);
                stopT = setTimeout(function () { if (rec && rec.state === 'recording') rec.stop(); }, Math.min(30000, (s.e - s.s) * 2500 + 2500));
              }).catch(function () { Z.toast('Allow the microphone to record.'); });
            };
          }
        }
        window.addEventListener('hashchange', stopAll, { once: true });
      }).catch(function (e) { main.innerHTML = '<div class="empty"><b>Could not open this clip</b>' + esc(e.message) + '</div>' + Z.foot(); });
    }
    window.addEventListener('hashchange', function () { closePop(); draw(); });
    draw(); load();
  };
})();
