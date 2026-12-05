/* Practise by question type and difficulty, on the Listening and Reading pages. Also adds a difficulty dot to every part in the test list. */
(function () {
  'use strict';
  if (window.ZI_QB) return;
  var QB = window.ZI_QB = {"listening-1-1-1":[1,[["completion",1,10]]],"listening-1-1-2":[2,[["mcq",11,14],["completion",15,17],["pick",18,20]]],"listening-1-1-3":[4,[["mcq",21,24],["match",25,30]]],"listening-1-1-4":[3,[["completion",31,40]]],"listening-1-2-1":[1,[["completion",1,10]]],"listening-1-2-2":[1,[["completion",11,20]]],"listening-1-2-3":[3,[["mcq",21,26],["pick",27,30]]],"listening-1-2-4":[4,[["completion",31,36],["match",37,40]]],"listening-1-3-1":[1,[["completion",1,10]]],"listening-1-3-2":[2,[["sentence",11,15],["mcq",16,20]]],"listening-1-3-3":[2,[["mcq",21,26],["pick",27,30]]],"listening-1-3-4":[3,[["sentence",31,33],["mcq",34,36],["completion",37,40]]],"listening-1-4-1":[1,[["completion",1,10]]],"listening-1-4-2":[1,[["mcq",11,14],["map",15,20]]],"listening-1-4-3":[3,[["mcq",21,26],["match",27,30]]],"listening-1-4-4":[4,[["completion",31,40]]],"listening-1-5-1":[1,[["sentence",1,4],["completion",5,10]]],"listening-1-5-2":[2,[["mcq",11,15],["completion",16,20]]],"listening-1-5-3":[4,[["pick",21,22],["mcq",23,26],["match",27,30]]],"listening-1-5-4":[4,[["completion",31,40]]],"listening-1-6-1":[2,[["completion",1,10]]],"listening-1-6-2":[2,[["pick",11,14],["map",15,20]]],"listening-1-6-3":[4,[["completion",21,22],["sentence",23,27],["pick",28,30]]],"listening-1-6-4":[4,[["completion",31,40]]],"listening-1-7-1":[1,[["completion",1,10]]],"listening-1-7-2":[1,[["mcq",11,16],["match",17,20]]],"listening-1-7-3":[3,[["pick",21,29],["completion",30,30]]],"listening-1-7-4":[3,[["completion",31,37],["mcq",38,40]]],"listening-1-8-1":[2,[["completion",1,10]]],"listening-1-8-2":[2,[["mcq",11,15],["match",16,20]]],"listening-1-8-3":[2,[["match",21,26],["mcq",27,30]]],"listening-1-8-4":[3,[["completion",31,40]]],"listening-1-9-1":[1,[["completion",1,10]]],"listening-1-9-2":[3,[["mcq",11,18],["sentence",19,20]]],"listening-1-9-3":[2,[["mcq",21,24],["pick",25,26],["match",27,30]]],"listening-1-9-4":[2,[["completion",31,40]]],"listening-1-10-1":[1,[["completion",1,10]]],"listening-1-10-2":[1,[["match",11,16],["pick",17,20]]],"listening-1-10-3":[2,[["completion",21,30]]],"listening-1-10-4":[4,[["mcq",31,32],["completion",33,40]]],"listening-2-1-1":[1,[["completion",1,10]]],"listening-2-1-2":[2,[["mcq",11,13],["sentence",14,17],["pick",18,20]]],"listening-2-1-3":[3,[["mcq",21,25],["match",26,30]]],"listening-2-1-4":[3,[["completion",31,40]]],"listening-2-2-1":[1,[["completion",1,6],["mcq",7,8],["pick",9,10]]],"listening-2-2-2":[2,[["mcq",11,16],["match",17,20]]],"listening-2-2-3":[3,[["mcq",21,30]]],"listening-2-2-4":[4,[["completion",31,40]]],"listening-2-3-1":[1,[["completion",1,7],["pick",8,10]]],"listening-2-3-2":[3,[["map",11,15],["mcq",16,20]]],"listening-2-3-3":[3,[["mcq",21,25],["match",26,30]]],"listening-2-3-4":[3,[["completion",31,40]]],"listening-2-4-1":[1,[["completion",1,4],["sentence",5,7],["pick",8,10]]],"listening-2-4-2":[2,[["mcq",11,16],["match",17,20]]],"listening-2-4-3":[3,[["mcq",21,24],["match",25,30]]],"listening-2-4-4":[4,[["completion",31,40]]],"listening-2-5-1":[1,[["completion",1,10]]],"listening-2-5-2":[3,[["mcq",11,15],["map",16,20]]],"listening-2-5-3":[2,[["mcq",21,25],["match",26,30]]],"listening-2-5-4":[4,[["completion",31,36],["match",37,40]]],"listening-2-6-1":[1,[["mcq",1,4],["sentence",5,6],["completion",7,10]]],"listening-2-6-2":[2,[["map",11,15],["sentence",16,20]]],"listening-2-6-3":[3,[["mcq",21,26],["match",27,30]]],"listening-2-6-4":[2,[["completion",31,40]]],"listening-2-8-1":[1,[["completion",1,10]]],"listening-2-8-2":[3,[["mcq",11,16],["pick",17,20]]],"listening-2-8-3":[2,[["mcq",21,25],["match",26,30]]],"listening-2-8-4":[3,[["sentence",31,36],["map",37,40]]],"reading-1-1-1":[1,[["completion",1,7],["tfng",8,13]]],"reading-1-1-2":[2,[["info",14,18],["features",19,23],["sentence",24,26]]],"reading-1-1-3":[4,[["mcq",27,30],["ynng",31,36],["sumlist",37,40]]],"reading-1-2-1":[1,[["tfng",1,6],["completion",7,13]]],"reading-1-2-2":[2,[["completion",14,18],["info",19,22],["features",23,26]]],"reading-1-2-3":[4,[["ynng",27,31],["endings",32,35],["mcq",36,40]]],"reading-1-3-1":[1,[["tfng",1,5],["completion",6,13]]],"reading-1-3-2":[4,[["info",14,18],["features",19,22],["completion",23,26]]],"reading-1-3-3":[4,[["mcq",27,31],["sumlist",32,35],["ynng",36,40]]],"reading-1-4-1":[1,[["tfng",1,5],["completion",6,13]]],"reading-1-4-2":[2,[["info",14,19],["pick",20,21],["sentence",22,26]]],"reading-1-4-3":[4,[["ynng",27,30],["sumlist",31,35],["mcq",36,40]]],"reading-1-5-1":[3,[["tfng",1,7],["completion",8,10],["short",11,13]]],"reading-1-5-2":[2,[["info",14,18],["features",19,23],["sentence",24,26]]],"reading-1-5-3":[3,[["tfng",27,32],["mcq",33,35],["endings",36,40]]],"reading-1-6-1":[1,[["sentence",1,7],["tfng",8,13]]],"reading-1-6-2":[3,[["tfng",14,20],["completion",21,26]]],"reading-1-6-3":[3,[["endings",27,30],["completion",31,34],["mcq",35,36],["pick",37,40]]],"reading-1-7-1":[2,[["headings",1,6],["short",7,13]]],"reading-1-7-2":[2,[["tfng",14,19],["diagram",20,26],["mcq",27,27]]],"reading-1-7-3":[2,[["completion",28,32],["short",33,35],["features",36,39],["mcq",40,40]]],"reading-1-8-1":[2,[["headings",1,8],["features",9,13]]],"reading-1-8-2":[1,[["completion",14,19],["tfng",20,23],["mcq",24,26]]],"reading-1-8-3":[4,[["completion",27,30],["tfng",31,37],["features",38,40]]],"reading-1-9-1":[1,[["tfng",1,6],["completion",7,13]]],"reading-1-9-2":[2,[["completion",14,18],["features",19,24],["mcq",25,26]]],"reading-1-9-3":[3,[["headings",27,33],["info",34,37],["sumlist",38,40]]],"reading-1-10-1":[1,[["tfng",1,4],["completion",5,10],["short",11,13]]],"reading-1-10-2":[4,[["headings",14,19],["sentence",20,22],["features",23,26]]],"reading-1-10-3":[4,[["mcq",27,31],["ynng",32,36],["endings",37,40]]],"reading-2-1-1":[2,[["info",1,5],["tfng",6,9],["sentence",10,13]]],"reading-2-1-2":[3,[["info",14,18],["completion",19,20],["pick",21,26]]],"reading-2-1-3":[3,[["mcq",27,30],["features",31,36],["sumlist",37,40]]],"reading-2-2-1":[1,[["completion",1,8],["tfng",9,13]]],"reading-2-2-2":[3,[["info",14,19],["tfng",20,25],["mcq",26,26]]],"reading-2-2-3":[3,[["tfng",27,31],["completion",32,34],["pick",35,37],["info",38,40]]],"reading-2-3-1":[2,[["completion",1,5],["tfng",6,10],["completion",11,13]]],"reading-2-3-2":[3,[["mcq",14,18],["features",19,21],["completion",22,26]]],"reading-2-3-3":[4,[["features",27,31],["short",32,35],["info",36,40]]],"reading-2-4-1":[2,[["features",1,4],["mcq",5,8],["tfng",9,13]]],"reading-2-4-2":[1,[["tfng",14,19],["short",20,21],["completion",22,25],["mcq",26,26]]],"reading-2-4-3":[3,[["features",27,32],["sumlist",33,37],["mcq",38,40]]],"reading-2-5-1":[1,[["tfng",1,7],["completion",8,13]]],"reading-2-5-2":[3,[["info",14,19],["features",20,22],["sentence",23,26]]],"reading-2-5-3":[3,[["mcq",27,31],["sumlist",32,36],["ynng",37,40]]],"reading-2-6-1":[1,[["features",1,4],["sumlist",5,9],["sentence",10,13]]],"reading-2-6-2":[4,[["headings",14,20],["completion",21,24],["pick",25,26]]],"reading-2-6-3":[4,[["ynng",27,34],["info",35,40]]],"reading-2-7-1":[2,[["tfng",1,6],["completion",7,13]]],"reading-2-7-2":[2,[["info",14,17],["completion",18,21],["features",22,26]]],"reading-2-7-3":[4,[["ynng",27,30],["mcq",31,35],["endings",36,40]]],"reading-2-8-1":[1,[["tfng",1,5],["completion",6,13]]],"reading-2-8-2":[2,[["completion",14,16],["info",17,20],["features",21,26]]],"reading-2-8-3":[4,[["mcq",27,30],["ynng",31,36],["sumlist",37,40]]],"reading-2-9-1":[1,[["ynng",1,6],["completion",7,13]]],"reading-2-9-2":[3,[["info",14,17],["features",18,21],["sentence",22,26]]],"reading-2-9-3":[4,[["mcq",27,31],["ynng",32,36],["endings",37,40]]],"reading-2-10-1":[1,[["tfng",1,7],["completion",8,13]]],"reading-2-10-2":[3,[["info",14,17],["ynng",18,21],["completion",22,26]]],"reading-2-10-3":[4,[["info",27,33],["features",34,37],["mcq",38,40]]],"reading-3-1-1":[1,[["tfng",1,6],["completion",7,13]]],"reading-3-1-2":[3,[["headings",14,19],["features",20,23],["completion",24,26]]],"reading-3-1-3":[3,[["info",27,33],["tfng",34,37],["mcq",38,40]]],"reading-3-2-1":[1,[["mcq",1,3],["features",4,8],["short",9,13]]],"reading-3-2-2":[2,[["info",14,19],["tfng",20,26]]],"reading-3-2-3":[4,[["headings",27,31],["tfng",32,36],["sumlist",37,40]]],"reading-3-3-1":[1,[["tfng",1,4],["completion",5,10],["short",11,13]]],"reading-3-3-2":[2,[["completion",14,19],["tfng",20,23],["mcq",24,26]]],"reading-3-3-3":[4,[["headings",27,32],["sentence",33,36],["tfng",37,40]]],"reading-3-4-1":[1,[["info",1,7],["features",8,11],["short",12,13]]],"reading-3-4-2":[2,[["tfng",14,20],["features",21,26]]],"reading-3-4-3":[4,[["info",27,32],["mcq",33,35],["ynng",36,40]]],"reading-3-5-1":[1,[["tfng",1,6],["completion",7,13]]],"reading-3-5-2":[3,[["headings",14,19],["pick",20,21],["completion",22,26]]],"reading-3-5-3":[4,[["endings",27,29],["features",30,35],["tfng",36,40]]],"reading-3-6-1":[2,[["features",1,6],["endings",7,10],["tfng",11,13]]],"reading-3-6-2":[3,[["headings",14,18],["sentence",19,25],["mcq",26,26]]],"reading-3-6-3":[4,[["info",27,35],["ynng",36,40]]],"reading-3-7-1":[1,[["features",1,6],["info",7,9],["tfng",10,13]]],"reading-3-7-2":[3,[["headings",14,21],["tfng",22,26]]],"reading-3-7-3":[4,[["mcq",27,31],["ynng",32,35],["endings",36,40]]],"reading-3-8-1":[1,[["tfng",1,6],["completion",7,13]]],"reading-3-8-2":[2,[["info",14,19],["mcq",20,22],["completion",23,26]]],"reading-3-8-3":[4,[["sumlist",27,32],["mcq",33,37],["ynng",38,40]]],"reading-3-9-1":[1,[["completion",1,6],["tfng",7,13]]],"reading-3-9-2":[2,[["info",14,20],["features",21,23],["sentence",24,26]]],"reading-3-9-3":[4,[["ynng",27,31],["mcq",32,36],["endings",37,40]]],"reading-3-10-1":[1,[["tfng",1,5],["completion",6,13]]],"reading-3-10-2":[2,[["info",14,18],["completion",19,22],["pick",23,24],["pick",25,26]]],"reading-3-10-3":[4,[["mcq",27,30],["sumlist",31,35],["ynng",36,40]]],"listening-3-1-1":[1,[["completion",1,10]]],"listening-3-1-2":[1,[["map",11,16],["pick",17,20]]],"listening-3-1-3":[3,[["mcq",21,25],["match",26,30]]],"listening-3-1-4":[2,[["completion",31,40]]],"listening-3-2-1":[1,[["completion",1,10]]],"listening-3-2-2":[2,[["mcq",11,16],["match",17,20]]],"listening-3-2-3":[2,[["completion",21,30]]],"listening-3-2-4":[3,[["completion",31,40]]],"listening-3-3-1":[1,[["completion",1,10]]],"listening-3-3-2":[1,[["completion",11,18],["mcq",19,20]]],"listening-3-3-3":[2,[["completion",21,30]]],"listening-3-3-4":[3,[["mcq",31,33],["match",34,40]]],"listening-3-4-1":[1,[["completion",1,10]]],"listening-3-4-2":[2,[["mcq",11,18],["sentence",19,20]]],"listening-3-4-3":[2,[["mcq",21,24],["match",25,30]]],"listening-3-4-4":[3,[["mcq",31,32],["completion",33,40]]],"listening-3-5-1":[1,[["mcq",1,8],["completion",9,10]]],"listening-3-5-2":[3,[["completion",11,16],["mcq",17,20]]],"listening-3-5-3":[2,[["completion",21,30]]],"listening-3-5-4":[3,[["completion",31,40]]],"listening-3-6-1":[1,[["completion",1,10]]],"listening-3-6-2":[3,[["mcq",11,14],["match",15,20]]],"listening-3-6-3":[4,[["match",21,25],["mcq",26,30]]],"listening-3-6-4":[2,[["completion",31,40]]],"listening-3-7-1":[1,[["completion",1,10]]],"listening-3-7-2":[1,[["mcq",11,15],["map",16,20]]],"listening-3-7-3":[2,[["mcq",21,26],["match",27,30]]],"listening-3-7-4":[2,[["completion",31,40]]],"listening-3-8-1":[1,[["completion",1,10]]],"listening-3-8-2":[2,[["match",11,15],["mcq",16,20]]],"listening-3-8-3":[2,[["mcq",21,26],["match",27,30]]],"listening-3-8-4":[2,[["completion",31,40]]],"listening-3-9-1":[1,[["completion",1,10]]],"listening-3-9-2":[2,[["mcq",11,15],["match",16,20]]],"listening-3-9-3":[2,[["mcq",21,25],["match",26,30]]],"listening-3-9-4":[3,[["completion",31,40]]],"listening-3-10-1":[1,[["completion",1,10]]],"listening-3-10-2":[2,[["mcq",11,15],["match",16,20]]],"listening-3-10-3":[3,[["mcq",21,25],["match",26,30]]],"listening-3-10-4":[2,[["completion",31,40]]]};
  var path = location.pathname.replace(/\/$/, '');
  var skill = path === '/reading' ? 'reading' : path === '/listening' ? 'listening' : null;
  if (!skill) return;
  var TYPES = {
    reading: [['tfng', 'True / False / Not Given'], ['ynng', 'Yes / No / Not Given'], ['headings', 'Matching headings'], ['info', 'Matching information'], ['features', 'Matching features'], ['endings', 'Sentence endings'], ['mcq', 'Multiple choice'], ['pick', 'Choose two or three'], ['completion', 'Summary, note & table completion'], ['sumlist', 'Summary with a word list'], ['sentence', 'Sentence completion']],
    listening: [['completion', 'Form, note & table completion'], ['sentence', 'Sentence completion'], ['mcq', 'Multiple choice'], ['pick', 'Choose two or three'], ['match', 'Matching'], ['map', 'Map & plan labelling']]
  }[skill];
  var TN = {}; TYPES.forEach(function (t) { TN[t[0]] = t[1]; });
  var DIFF = [null, ['Easy', '#1f9d55'], ['Medium', '#d4a017'], ['Hard', '#e2611b'], ['Nightmare', '#14171c']];
  var label = skill === 'reading' ? 'Passage' : 'Part';
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var st = { types: [], diff: [], part: [], more: false, open: false };
  try { st.open = localStorage.getItem('zi-qf-open-' + skill) === '1'; } catch (e) {}
  try { var sv = JSON.parse(localStorage.getItem('zi-qf-' + skill) || 'null'); if (sv) { st.types = sv.types || []; st.diff = sv.diff || []; st.part = sv.part || []; } } catch (e) {}
  function save() { try { localStorage.setItem('zi-qf-' + skill, JSON.stringify({ types: st.types, diff: st.diff, part: st.part })); } catch (e) {} }

  var css = '.qf{margin:0 0 22px;padding:20px 22px;background:#fff;border:1.5px solid #14171c;border-radius:18px;box-shadow:4px 4px 0 #14171c}' +
    '.qf{padding:0!important;overflow:hidden}.qf .qfb{padding:0 22px 20px;animation:qfIn .3s cubic-bezier(.22,1,.36,1)}' +
    '.qf .qft{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:16px 22px;border:0;background:none;text-align:left;cursor:pointer;color:#14171c;font:inherit}' +
    '.qf .qft b{display:block;font-size:17px;letter-spacing:-.02em}.qf .qft small{display:block;margin-top:2px;font-size:13px;color:#6b7280}' +
    '.qf .qft i{flex:none;width:32px;height:32px;border-radius:50%;border:1px solid #dde0e5;background:#fff center/14px no-repeat url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%2314171c%27 stroke-width=%272.5%27 stroke-linecap=%27round%27%3E%3Cpath d=%27M6 9l6 6 6-6%27/%3E%3C/svg%3E");transition:transform .3s cubic-bezier(.22,1,.36,1)}' +
    '.qf .qft[aria-expanded=true] i{transform:rotate(180deg)}' +
    '.qf .qfs{margin:0;font-size:13.5px;color:#6b7280}' +
    '.qf .qfl{margin:16px 0 7px;font:600 11px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;color:#8a919c}' +
    '.qf .qfc{display:flex;flex-wrap:wrap;gap:7px}' +
    '.qf .qfc button{display:inline-flex;align-items:center;gap:7px;min-height:34px;padding:0 13px;border:1px solid #dde0e5;border-radius:99px;background:#fff;color:#14171c;font:500 13.5px/1.2 Inter,sans-serif;cursor:pointer;transition:background .18s,border-color .18s,color .18s,transform .18s}' +
    '.qf .qfc button:hover{border-color:#14171c}.qf .qfc button:active{transform:scale(.97)}' +
    '.qf .qfc button[aria-pressed=true]{background:#14171c;border-color:#14171c;color:#fff}' +
    '.qf .qfc button i{width:9px;height:9px;border-radius:50%;flex:none}' +
    '.qf .qfc button[aria-pressed=true] i{box-shadow:0 0 0 2px #fff}' +
    '.qf .qfh{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:18px 0 8px;padding-top:14px;border-top:1px dashed #e3e6ea}' +
    '.qf .qfh b{font-size:14px}.qf .qfh button{border:0;background:none;color:#c8102e;font:600 13px Inter,sans-serif;cursor:pointer;padding:4px}' +
    '.qf .qfr{display:grid;gap:8px}' +
    '.qf .qi{display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;padding:12px 14px;border:1px solid #eceef1;border-radius:14px;background:#fafbfc;animation:qfIn .35s cubic-bezier(.22,1,.36,1) both;animation-delay:calc(var(--i) * 30ms)}' +
    '@keyframes qfIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}' +
    '.qf .qi .m{font-size:12.5px;color:#6b7280;display:flex;align-items:center;gap:8px;flex-wrap:wrap}' +
    '.qf .qi .t{font-weight:700;font-size:15px;margin:3px 0 6px;color:#14171c}' +
    '.qf .qi .tg{display:flex;flex-wrap:wrap;gap:5px}.qf .qi .tg span{font-size:12px;padding:3px 9px;border-radius:99px;background:#fff;border:1px solid #e3e6ea;color:#4b525c}' +
    '.qf .qi .tg span.on{background:#14171c;border-color:#14171c;color:#fff}' +
    '.qf .qi a{white-space:nowrap}' +
    '.qdf{display:inline-flex;align-items:center;gap:5px;font:600 11.5px/1 Inter,sans-serif;padding:4px 8px 4px 7px;border-radius:99px;color:#fff}' +
    '.qf .qe{padding:18px;text-align:center;color:#6b7280;font-size:14px;border:1px dashed #dde0e5;border-radius:14px}' +
    '.qdot{display:inline-block;width:8px;height:8px;border-radius:50%;margin:0 6px 1px 0;vertical-align:middle;flex:none}' +
    '@media (max-width:640px){.qf .qft{padding:14px 16px}.qf .qfb{padding:0 16px 16px}.qf .qi{grid-template-columns:1fr}.qf .qi a{width:100%;justify-content:center}.qf .qfc button{font-size:13px;padding:0 11px}}';
  var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);

  function units() {
    var out = [], T = (window.TESTS || {})[skill] || [];
    T.forEach(function (v) {
      v.tests.forEach(function (t) {
        t.parts.forEach(function (title, k) {
          var key = skill + '-' + v.vol + '-' + t.n + '-' + (k + 1), q = QB[key]; if (!q) return;
          out.push({ key: key, vol: v.vol, n: t.n, part: k + 1, title: title, d: q[0], types: q[1], url: t.online + '?part=' + (k + 1) });
        });
      });
    });
    return out;
  }
  function pdiff(d) { var x = DIFF[d]; return '<span class="qdf" style="background:' + x[1] + '">' + x[0] + '</span>'; }
  function chips(list, sel, attr, extra) {
    return list.map(function (x) { var on = sel.indexOf(x[0]) >= 0; return '<button type="button" data-' + attr + '="' + x[0] + '" aria-pressed="' + on + '">' + (extra ? extra(x) : '') + esc(x[1]) + '</button>'; }).join('');
  }
  function sel(u) { return st.types.length ? u.types.filter(function (t) { return st.types.indexOf(t[0]) >= 0; }) : []; }
  function href(u) {
    var s2 = sel(u); if (!s2.length) return u.url;
    var names = []; s2.forEach(function (t) { var nm = TN[t[0]] || t[0]; if (names.indexOf(nm) < 0) names.push(nm); });
    return u.url + '&q=' + s2.map(function (t) { return t[1] + '-' + t[2]; }).join(',') + '&t=' + encodeURIComponent(names.join(' & '));
  }
  function render(box) {
    var all = units();
    var list = all.filter(function (u) {
      if (st.diff.length && st.diff.indexOf(String(u.d)) < 0) return false;
      if (st.part.length && st.part.indexOf(String(u.part)) < 0) return false;
      if (st.types.length && !u.types.some(function (t) { return st.types.indexOf(t[0]) >= 0; })) return false;
      return true;
    });
    if (st.types.length || st.diff.length) list.sort(function (a, b) { return a.d - b.d || a.vol - b.vol || a.n - b.n || a.part - b.part; });
    var any = st.types.length || st.diff.length || st.part.length;
    var shown = st.more ? list : list.slice(0, 6);
    var parts = (skill === 'reading' ? [1, 2, 3] : [1, 2, 3, 4]).map(function (p) { return [String(p), label + ' ' + p]; });
    var nSel = st.types.length + st.diff.length + st.part.length;
    var head = '<button type="button" class="qft" data-tog aria-expanded="' + st.open + '"><span><b>Practise by question type</b><small>' + (nSel ? nSel + ' filter' + (nSel === 1 ? '' : 's') + ' on · ' + list.length + ' found' : 'Choose question types and difficulty') + '</small></span><i aria-hidden="true"></i></button>';
    if (!st.open) { box.classList.remove('open'); box.innerHTML = head; return; }
    box.classList.add('open');
    box.innerHTML = head + '<div class="qfb"><p class="qfs">Pick the question types you want to train and how hard you want it. When you choose a type, you practise only those questions. Every ' + label.toLowerCase() + ' is rated by its vocabulary, ' + (skill === 'listening' ? 'speed, traps and distractors' : 'sentence length and how tricky its questions are') + '.</p>' +
      '<div class="qfl">Question type</div><div class="qfc">' + chips(TYPES, st.types, 't') + '</div>' +
      '<div class="qfl">Difficulty</div><div class="qfc">' + chips([['1', 'Easy'], ['2', 'Medium'], ['3', 'Hard'], ['4', 'Nightmare']], st.diff, 'd', function (x) { return '<i style="background:' + DIFF[+x[0]][1] + '"></i>'; }) + '</div>' +
      '<div class="qfl">' + label + '</div><div class="qfc">' + chips(parts, st.part, 'p') + '</div>' +
      '<div class="qfh"><b>' + (any ? list.length + ' ' + label.toLowerCase() + (list.length === 1 ? '' : 's') + ' found' : 'All ' + list.length + ' ' + label.toLowerCase() + 's') + '</b>' + (any ? '<button type="button" data-clear>Clear filters</button>' : '') + '</div>' +
      (list.length ? '<div class="qfr">' + shown.map(function (u, i) {
        return '<div class="qi" style="--i:' + i + '"><div><div class="m">' + pdiff(u.d) + '<span>Volume ' + u.vol + ' · Test ' + u.n + ' · ' + label + ' ' + u.part + '</span></div><div class="t">' + esc(u.title) + '</div><div class="tg">' +
          u.types.map(function (t) { return '<a href="' + u.url + '&q=' + t[1] + '-' + t[2] + '&t=' + encodeURIComponent(TN[t[0]] || t[0]) + '" title="Practise only these questions" class="' + (st.types.indexOf(t[0]) >= 0 ? 'on' : '') + '">' + esc(TN[t[0]] || t[0]) + ' · Q' + t[1] + (t[2] > t[1] ? '–' + t[2] : '') + '</a>'; }).join('') +
          '</div></div><a class="btn red sm" href="' + href(u) + '">' + (sel(u).length ? 'Practise these' : 'Practise') + '</a></div>';
      }).join('') + '</div>' + (list.length > shown.length ? '<div style="text-align:center;margin-top:10px"><button type="button" class="btn ghost sm" data-more>Show all ' + list.length + '</button></div>' : '')
        : '<div class="qe">Nothing matches all of these filters. Try removing one.</div>') + '</div>';
  }
  function badges() {
    document.querySelectorAll('a.pgo:not([data-qd])').forEach(function (a) {
      var m = (a.getAttribute('href') || '').match(/\/tests\/(\w+)-(\d)\/test-(\d+)\?part=(\d)/); if (!m) return;
      var q = QB[m[1] + '-' + m[2] + '-' + m[3] + '-' + m[4]]; a.setAttribute('data-qd', '1'); if (!q) return;
      var li = a.closest('li'), em = li && li.querySelector('em'); if (!em) return;
      var d = DIFF[q[0]]; em.insertAdjacentHTML('afterbegin', '<span class="qdot" style="background:' + d[1] + '" title="' + d[0] + '"></span>');
      li.title = d[0] + ' · ' + q[1].map(function (t) { return TN[t[0]] || t[0]; }).join(', ');
    });
  }
  function put() {
    var main = (window.ZI && ZI.main) || document.querySelector('main');
    if (!main) return;
    badges();
    if (main.querySelector('.qf')) return;
    var seg = main.querySelector('.seg'); if (!seg || !window.TESTS) return;
    var box = document.createElement('section'); box.className = 'qf';
    seg.parentNode.insertBefore(box, seg);
    render(box);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-tog')) { st.open = !st.open; try { localStorage.setItem('zi-qf-open-' + skill, st.open ? '1' : '0'); } catch (x) {} render(box); return; }
      if (b.hasAttribute('data-clear')) { st.types = []; st.diff = []; st.part = []; st.more = false; }
      else if (b.hasAttribute('data-more')) st.more = true;
      else {
        var k = b.hasAttribute('data-t') ? 'types' : b.hasAttribute('data-d') ? 'diff' : b.hasAttribute('data-p') ? 'part' : null; if (!k) return;
        var v = b.getAttribute('data-t') || b.getAttribute('data-d') || b.getAttribute('data-p'), i = st[k].indexOf(v);
        if (i >= 0) st[k].splice(i, 1); else st[k].push(v); st.more = false;
      }
      save(); render(box);
    });
  }
  put();
  var main = (window.ZI && ZI.main) || document.querySelector('main');
  if (main) new MutationObserver(function () { clearTimeout(put.t); put.t = setTimeout(put, 20); }).observe(main, { childList: true, subtree: true });
})();
