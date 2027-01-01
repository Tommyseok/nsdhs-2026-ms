/* 전도사님, 부장님 화면 미리보기. 카카오로 확인된 관리자만 전체 메뉴에서 연다(dashboard.html?as=pastor, ?as=lead). 이 창에서만 켜지고 끝내기를 누르면 돌아온다.
   모양만 그분들 것이다. 자료는 관리자가 받을 수 있는 것 그대로라 아이들 이야기, 비고, 두 분께만 남긴 안부는 저장소가 주지 않는다.
   누른 것은 저장소로 보내지 않고, 이 기기에 남기는 값도 섞이지 않게 따로 둔다. ms-data.js 바로 다음, 다른 스크립트보다 먼저 부른다 */
(function () {
  var KEY = 'ms_look', q = (/[?&]as=(pastor|lead)(&|$)/.exec(location.search) || [])[1], v = '';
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
  function seen() { if (sure) return; sure = true; try { sessionStorage.setItem(KEY, who + '|1'); } catch (e) {} root.style.visibility = ''; }
  if (!sure) document.addEventListener('DOMContentLoaded', function () { if (!window.MsAuth) return end(); MsAuth.me().then(function () { if (!sure) end(); }, end); });

  /* 맨 위 알림 줄 */
  var NOTE = '아이들 이야기, 비고, 두 분께만 남긴 안부는 빠져 있어요', bar, t;
  function said() { if (!bar || (navigator.userActivation && !navigator.userActivation.isActive)) return; var s = bar.querySelector('small'); clearTimeout(t); s.textContent = '미리보기라서 저장되지 않아요'; t = setTimeout(function () { s.textContent = NOTE; }, 3500); }
  function draw() {
    bar = document.createElement('div'); bar.id = 'ml-bar'; bar.innerHTML = '<span><b>' + LABEL + ' 화면 미리보기</b><small role="status">' + NOTE + '</small></span><button type="button">끝내기</button>';
    var c = document.createElement('style'); c.textContent = '#ml-bar{position:sticky;top:0;z-index:9000;display:flex;align-items:center;gap:12px;padding:calc(8px + env(safe-area-inset-top)) 16px 8px;background:#1F4D40;color:#fff;word-break:keep-all}#ml-bar span{flex:1;min-width:0}#ml-bar b{display:block;font-size:15px;line-height:1.35}#ml-bar small{display:block;font-size:13px;line-height:1.4;color:#D3E8DF}#ml-bar button{flex:none;min-height:44px;padding:0 16px;border:0;border-radius:12px;background:#fff;color:#1F4D40;font:inherit;font-size:15px;font-weight:700;cursor:pointer}#ml-bar button:focus-visible{outline:3px solid #F4B942;outline-offset:2px}';
    document.head.append(c); document.body.prepend(bar); bar.querySelector('button').onclick = end;
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-r-logout]')) { e.preventDefault(); e.stopImmediatePropagation(); end(); } }, true); // 미리보기에서 로그아웃은 끝내기
  }
  if (document.body) draw(); else document.addEventListener('DOMContentLoaded', draw);
})();
