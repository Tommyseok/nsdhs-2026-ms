/* 담임 화면 써 보기. 카카오로 확인된 관리자만 전체 메뉴에서 연다(dashboard.html?as=class). 고른 반 담임의 화면을 그대로 쓰되, 누르고 적은 것은 저장소로 보내지 않고 이 창에만 둔다.
   끝내기를 누르거나 창을 닫으면 사라진다. 선생님 명단은 바뀌지 않는다 */
(function () {
  var KEY = 'ms_try', BOX = 'ms_try_box', S = window.sessionStorage, as = (/[?&]as=(\w+)/.exec(location.search) || [])[1], v = '';
  var wipe = function () { try { S.removeItem(KEY); S.removeItem(BOX); } catch (e) {} };
  try {
    if (as === 'pastor' || as === 'lead') wipe();
    if (as === 'class') { wipe(); S.removeItem('ms_look'); S.setItem(KEY, '1-1반'); history.replaceState(null, '', location.pathname + location.hash); }
    v = S.getItem(KEY) || '';
  } catch (e) {}
  if (!v) return;
  var cls = v.split('|')[0], sure = v.split('|')[1] === '1', T = MS.TEACHERS.find(function (t) { return t.cell === cls; }), root = document.documentElement;
  var end = function () { wipe(); location.replace('dashboard.html'); };
  var P = Storage.prototype, get = P.getItem, set = P.setItem, del = P.removeItem, AUTH = 'nsdhs-ms-auth';
  if (!T || !get.call(localStorage, AUTH) || (!sure && !/dashboard\.html$|\/$/.test(location.pathname))) return end();
  window.MsLook = 'class'; if (!sure) root.style.visibility = 'hidden'; // 관리자인지 저장소가 답할 때까지 아무것도 보이지 않는다

  var mem = {}, mine = function (s, k) { return s === window.localStorage && String(k).indexOf(AUTH) !== 0; };
  P.getItem = function (k) { if (!mine(this, k)) return get.call(this, k); if (k === 'mock_teacher') return T.name; return k in mem ? mem[k] : k === 'attendance_data' || k === 'nav_boss' ? null : get.call(this, k); };
  P.setItem = function (k, x) { if (!mine(this, k)) return set.call(this, k, x); mem[k] = String(x); };
  P.removeItem = function (k) { if (!mine(this, k)) return del.call(this, k); mem[k] = null; };

  /* 이 창에만 두는 것 */
  var box = { id: 9e9, notes: [], att: {}, over: {}, kid: {} }; try { box = JSON.parse(S.getItem(BOX)) || box; } catch (e) {}
  var keep = function () { try { S.setItem(BOX, JSON.stringify(box)); } catch (e) {} };
  var teamOf = function (c) { var a = (c || '').match(/^(\d)-(\d+)/); return !a ? '' : a[1] === '1' ? '1a' : a[1] + (+a[2] <= (a[1] === '2' ? 5 : 3) ? 'a' : 'b'); }, team = teamOf(cls);
  var near = function (n) { var t = MS.TEACHERS.find(function (x) { return x.name === n; }); return !!t && n !== T.name && teamOf(t.cell) === team; };
  var find = function (id) { return box.notes.find(function (n) { return n.id === id; }); }, over = function (id) { return box.over[id] = box.over[id] || { pray: false, replies: [] }; };
  var DO = {
    ms_note_save: function (a) {
      var k = a.kid || null, n = box.notes.find(function (x) { return x.week === a.wk && x.student === k; });
      if (!n) box.notes.push(n = { id: ++box.id, student: k, cls: a.room, week: a.wk, by: T.name, mine: true, prays: [], replies: [] });
      n.look = a.look || null; n.body = (a.txt || '').trim(); n.fam = !!a.to_fam; if (!n.look && !n.body) box.notes.splice(box.notes.indexOf(n), 1); return n.id;
    },
    ms_note_pray: function (a) { over(a.note).pray = !!a.yes; return null; },
    ms_note_tell: function (a) { over(a.note).replies.push({ id: ++box.id, by: T.name, body: a.txt, mine: true, at: (new Date().getMonth() + 1) + '/' + new Date().getDate() }); return box.id; },
    ms_note_untell: function (a) { Object.keys(box.over).forEach(function (k) { box.over[k].replies = box.over[k].replies.filter(function (r) { return r.id !== a.reply; }); }); return null; },
    ms_student_save: function (a) { box.kid[a.kid] = Object.assign(box.kid[a.kid] || {}, a.patch); return null; }
  };
  var real = window.fetch.bind(window), out = function (x, s) { return new Response(x === undefined ? null : JSON.stringify(x), { status: s || 200, headers: { 'content-type': 'application/json' } }); };
  window.fetch = async function (i, o) {
    var u = new URL(typeof i === 'string' ? i : i.url || String(i), location.href), m = ((o && o.method) || (i && i.method) || 'GET').toUpperCase(), p = u.pathname, n = (/\/rest\/v1\/rpc\/(\w+)$/.exec(p) || [])[1], tb = (/\/rest\/v1\/(\w+)$/.exec(p) || [])[1];
    if (!/\.supabase\.co$/.test(u.hostname) || p.indexOf('/auth/v1/') === 0) return real(i, o);
    var body = async function () { try { return JSON.parse((o && o.body) || (i && i.text ? await i.clone().text() : '') || '{}'); } catch (e) { return {}; } };
    if (DO[n]) { if (!sure) return out({ code: 'PREVIEW', message: 'preview' }, 403); var r0 = DO[n](await body()); keep(); return out(r0); }
    if (tb === 'ms_attendance' && m === 'POST') { [].concat(await body()).forEach(function (x) { var k = x.week + '|' + x.student; box.att[k] = Object.assign(box.att[k] || {}, x); }); keep(); return out([], 201); }
    var ok = n ? /^ms_(me|notes|students|faces)$/.test(n) : p.indexOf('/rest/v1/') === 0 ? m === 'GET' || m === 'HEAD' : p.indexOf('/storage/v1/') === 0 ? m === 'GET' || m === 'HEAD' || /\/object\/list\//.test(p) : false;
    if (!ok) { if (tb !== 'ms_access_log') said(); return out({ code: 'PREVIEW', message: 'preview' }, 403); }
    var r = await real(i, o); if (!r.ok || !(n || tb === 'ms_attendance' || tb === 'ms_prayers')) return r; var x = await r.json();
    if (tb === 'ms_prayers') { if (Array.isArray(x)) x = x.filter(function (y) { return y.share === true; }); return out(x); }
    if (tb === 'ms_attendance') {
      if (!Array.isArray(x)) return out(x); var w = (u.searchParams.get('week') || '').split('.'), seen0 = {}, last = x.length < 1000;
      x = x.map(function (y) { var k = y.week + '|' + y.student; seen0[k] = 1; return box.att[k] ? Object.assign({}, y, box.att[k]) : y; });
      if (last) Object.keys(box.att).forEach(function (k) { var a = box.att[k]; if (!seen0[k] && !(w[0] === 'gte' && a.week < w[1]) && !(w[0] === 'eq' && a.week !== w[1])) x.push(a); });
      return out(x);
    }
    if (n === 'ms_me') { if (!x || !x.invite) { end(); return out({ linked: false }); } seen(); return out({ linked: true, name: T.name, role: '교사', cell: cls, fam: MS.CELL_FAMILY[cls], team: team, all: false, invite: false, admin: false }); }
    if (n === 'ms_faces') return out(Object.assign({}, x, { me: null }));
    if (n === 'ms_students') return out({ put: false, list: x.list.filter(function (s) { return s.cls === cls; }).map(function (s) { return Object.assign({}, s, { note: true, edit: true }, box.kid[s.name]); }) });
    return out(box.notes.concat(x.filter(function (y) { return !y.mine && !y.student && near(y.by); }).map(function (y) { var v = box.over[y.id]; return Object.assign({}, y, { mine: false, prays: y.prays.filter(function (q) { return q !== T.name; }).concat(v && v.pray ? [T.name] : []), replies: v ? v.replies : [] }); })));
  };
  function seen() { if (sure) return; sure = true; try { S.setItem(KEY, cls + '|1'); } catch (e) {} root.style.visibility = ''; }
  if (!sure) document.addEventListener('DOMContentLoaded', function () { if (!window.MsAuth) return end(); MsAuth.me().then(function () { if (!sure) end(); }, end); });

  /* 맨 위 알림 줄: 반 바꾸기, 끝내기 */
  var NOTE = '눌러도 실제로 저장되지 않아요', bar, t;
  function said() { if (!bar || (navigator.userActivation && !navigator.userActivation.isActive)) return; var s = bar.querySelector('small'); clearTimeout(t); s.textContent = '이 기능은 써 보기에서 되지 않아요'; t = setTimeout(function () { s.textContent = NOTE; }, 3500); }
  function draw() {
    bar = document.createElement('div'); bar.id = 'ml-bar';
    bar.innerHTML = '<span><label><select aria-label="반 고르기">' + MS.CELL_ORDER.filter(function (c) { return MS.TEACHERS.some(function (q) { return q.cell === c; }); }).map(function (c) { return '<option' + (c === cls ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select><b>담임 화면 써 보기</b></label><small role="status">' + NOTE + '</small></span><button type="button">끝내기</button>';
    var c = document.createElement('style'); c.textContent = '#ml-bar{position:sticky;top:0;z-index:9000;display:flex;align-items:center;gap:12px;padding:calc(8px + env(safe-area-inset-top)) 16px 8px;background:#1F4D40;color:#fff;word-break:keep-all}#ml-bar span{flex:1;min-width:0}#ml-bar label{display:flex;align-items:center;gap:8px}#ml-bar select{min-height:44px;padding:0 8px;border:1px solid #7FB3A0;border-radius:12px;background:#2C6454;color:#fff;font:inherit;font-size:16px;font-weight:700}#ml-bar b{font-size:15px;line-height:1.35}#ml-bar small{display:block;margin-top:4px;font-size:13px;line-height:1.4;color:#D3E8DF}#ml-bar button{flex:none;min-height:44px;padding:0 16px;border:0;border-radius:12px;background:#fff;color:#1F4D40;font:inherit;font-size:15px;font-weight:700;cursor:pointer}#ml-bar :is(button,select):focus-visible{outline:3px solid #F4B942;outline-offset:2px}';
    document.head.append(c); document.body.prepend(bar); bar.querySelector('button').onclick = end;
    bar.querySelector('select').onchange = function (e) { wipe(); try { S.setItem(KEY, e.target.value + '|1'); } catch (x) {} location.replace('dashboard.html'); };
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-r-logout]')) { e.preventDefault(); e.stopImmediatePropagation(); end(); } }, true); // 써 보기에서 로그아웃은 끝내기
  }
  if (document.body) draw(); else document.addEventListener('DOMContentLoaded', draw);
})();

/* 전도사님, 부장님 화면 미리보기. 카카오로 확인된 관리자만 전체 메뉴에서 연다(dashboard.html?as=pastor, ?as=lead). 이 창에서만 켜지고 끝내기를 누르면 돌아온다.
   모양만 그분들 것이다. 자료는 관리자가 받을 수 있는 것 그대로라 아이들 이야기와 두 분께만 남긴 안부는 저장소가 주지 않는다.
   누른 것은 저장소로 보내지 않고, 이 기기에 남기는 값도 섞이지 않게 따로 둔다. ms-data.js 바로 다음, 다른 스크립트보다 먼저 부른다 */
(function () {
  var KEY = 'ms_look', q = (/[?&]as=(pastor|lead)(&|$)/.exec(location.search) || [])[1], to = !!q && /[?&]to=pastor(&|$)/.test(location.search), v = ''; // to: 확인되면 홈을 거치지 않고 목회자 화면으로
  try { if (q) { sessionStorage.setItem(KEY, q); history.replaceState(null, '', location.pathname + location.hash); } v = sessionStorage.getItem(KEY) || ''; } catch (e) {}
  var who = v.split('|')[0], sure = v.split('|')[1] === '1'; if (who !== 'pastor' && who !== 'lead') return;
  var end = function () { try { sessionStorage.removeItem(KEY); } catch (e) {} location.replace('dashboard.html'); };
  var P = Storage.prototype, get = P.getItem, set = P.setItem, del = P.removeItem, AUTH = 'nsdhs-ms-auth';
  if (!get.call(localStorage, AUTH) || (!sure && !/dashboard\.html$|\/$/.test(location.pathname))) return end(); // 카카오로 로그인하지 않았거나 아직 확인 전
  var role = who === 'pastor' ? '전도사님' : '부장', T = MS.TEACHERS.find(function (t) { return t.position === role; }); if (!T) return end();
  window.MsLook = who; var LABEL = who === 'pastor' ? '전도사님' : '부장님', root = document.documentElement;
  if (!sure) root.style.visibility = 'hidden'; // 관리자인지 저장소가 답할 때까지 아무것도 보이지 않는다

  /* 이 기기에 남기는 값: 로그인만 그대로 쓰고 나머지는 이 화면을 떠나면 사라지게 */
  var mem = {}, mine = function (s, k) { return s === window.localStorage && String(k).indexOf(AUTH) !== 0; };
  P.getItem = function (k) { if (!mine(this, k)) return get.call(this, k); if (k === 'mock_teacher') return T.name; return k in mem ? mem[k] : get.call(this, k); };
  P.setItem = function (k, x) { if (!mine(this, k)) return set.call(this, k, x); mem[k] = String(x); };
  P.removeItem = function (k) { if (!mine(this, k)) return del.call(this, k); mem[k] = null; };

  /* 저장소: 읽기만 지나간다. 모르는 요청은 막는다 */
  var real = window.fetch.bind(window), READ = /^ms_(me|notes|students|faces)$/;
  var json = function (x, r) { return new Response(JSON.stringify(x), { status: r.status, headers: { 'content-type': 'application/json' } }); };
  window.fetch = async function (i, o) {
    var u = new URL(typeof i === 'string' ? i : i.url || String(i), location.href), m = ((o && o.method) || (i && i.method) || 'GET').toUpperCase(), p = u.pathname, n = (/\/rest\/v1\/rpc\/(\w+)$/.exec(p) || [])[1];
    if (!/\.supabase\.co$/.test(u.hostname) || p.indexOf('/auth/v1/') === 0) return real(i, o);
    var ok = n ? READ.test(n) : p.indexOf('/rest/v1/') === 0 ? m === 'GET' || m === 'HEAD' : p.indexOf('/storage/v1/') === 0 ? m === 'GET' || m === 'HEAD' || /\/object\/list\//.test(p) : false;
    if (!ok) { if (!/access_log/.test(p)) said(); return new Response('{"code":"PREVIEW","message":"preview"}', { status: 403, headers: { 'content-type': 'application/json' } }); }
    var r = await real(i, o), hidden = /\/rest\/v1\/ms_prayers$/.test(p); if (!r.ok || !(n || hidden)) return r;
    var x = await r.json();
    if (hidden) { if (Array.isArray(x)) x.forEach(function (y) { if (y.share !== true && 'text' in y) y.text = '함께 나누지 않은 글이라 미리보기에는 나오지 않아요'; }); return json(x, r); }
    if (n === 'ms_me') { if (!x || !x.invite) { end(); return json({ linked: false }, r); } seen(); return json({ linked: true, name: T.name, role: T.position, cell: null, fam: null, team: 'wl', all: true, invite: false }, r); }
    if (n === 'ms_faces') return json(Object.assign({}, x, { me: null }), r);
    if (n === 'ms_notes') return json(x.filter(function (y) { return !y.mine; }), r);
    return json(Object.assign({}, x, { put: false }), r);
  };
  function seen() { if (sure) return; sure = true; try { sessionStorage.setItem(KEY, who + '|1'); } catch (e) {} if (to) return location.replace('pastor.html'); root.style.visibility = ''; }
  if (!sure) document.addEventListener('DOMContentLoaded', function () { if (!window.MsAuth) return end(); MsAuth.me().then(function () { if (!sure) end(); }, end); });

  /* 맨 위 알림 줄 */
  var NOTE = '아이들 이야기와 두 분께만 남긴 안부는 빠져 있어요', bar, t;
  function said() { if (!bar || (navigator.userActivation && !navigator.userActivation.isActive)) return; var s = bar.querySelector('small'); clearTimeout(t); s.textContent = '미리보기라서 저장되지 않아요'; t = setTimeout(function () { s.textContent = NOTE; }, 3500); }
  function draw() {
    bar = document.createElement('div'); bar.id = 'ml-bar'; bar.innerHTML = '<span><b>' + LABEL + ' 화면 미리보기</b><small role="status">' + NOTE + '</small></span><button type="button">끝내기</button>';
    var c = document.createElement('style'); c.textContent = '#ml-bar{position:sticky;top:0;z-index:9000;display:flex;align-items:center;gap:12px;padding:calc(8px + env(safe-area-inset-top)) 16px 8px;background:#1F4D40;color:#fff;word-break:keep-all}#ml-bar span{flex:1;min-width:0}#ml-bar b{display:block;font-size:15px;line-height:1.35}#ml-bar small{display:block;font-size:13px;line-height:1.4;color:#D3E8DF}#ml-bar button{flex:none;min-height:44px;padding:0 16px;border:0;border-radius:12px;background:#fff;color:#1F4D40;font:inherit;font-size:15px;font-weight:700;cursor:pointer}#ml-bar button:focus-visible{outline:3px solid #F4B942;outline-offset:2px}';
    document.head.append(c); document.body.prepend(bar); bar.querySelector('button').onclick = end;
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-r-logout]')) { e.preventDefault(); e.stopImmediatePropagation(); end(); } }, true); // 미리보기에서 로그아웃은 끝내기
  }
  if (document.body) draw(); else document.addEventListener('DOMContentLoaded', draw);
})();
