/* 중등부 선생님 카카오 로그인. ms-data.js 다음에 부른다. 로그인한 적이 있거나 필요할 때만 로그인 부품을 내려받는다
   누가 무엇을 볼 수 있는지는 저장소가 정한다(ms_private). 이 파일은 받은 것만 넘긴다 */
window.MsAuth = (function () {
  var URL_BASE = 'https://hycwzggbgnimuuhporwf.supabase.co', KEY = 'nsdhs-ms-auth', made = null;
  var ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh5Y3d6Z2diZ25pbXV1aHBvcndmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg0NTQzMTAsImV4cCI6MjA5NDAzMDMxMH0.NeypbxUYf5xoBagDBUPvhit3UOp6k_-_SN32JGgbEJg';
  function has() { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } }
  function client() {
    return made = made || new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = 'assets/vendor/supabase-js-2.121.0.js';
      s.onload = function () { ok(supabase.createClient(URL_BASE, ANON, { auth: { storageKey: KEY, flowType: 'pkce', detectSessionInUrl: false, persistSession: true, autoRefreshToken: true } })); };
      s.onerror = function () { made = null; s.remove(); no(new Error('load')); }; document.head.append(s);
    });
  }
  async function rpc(name, args) { var r = await (await client()).rpc(name, args || {}); if (r.error) { var e = new Error(r.error.message || 'rpc'); e.code = r.error.code; throw e; } return r.data; }
  async function session() { var r = await (await client()).auth.getSession(); if (r.error && r.error.name === 'AuthRetryableFetchError') throw r.error; return r.data.session; }
  /* 관리자 페이지에서 추가한 분들. 지난번과 달라졌으면 참 */
  var got = null, moved = false;
  function roster(again) {
    if (again) got = null;
    return got = got || rpc('ms_roster').then(function (r) {
      if (!r || !r.students) return { can: false, students: [], teachers: [] };
      var v = r.students.length + r.teachers.length ? JSON.stringify({ students: r.students, teachers: r.teachers }) : '', old = localStorage.getItem('roster') || '';
      if (v !== old) { if (v) localStorage.setItem('roster', v); else localStorage.removeItem('roster'); moved = (localStorage.getItem('roster') || '') === v; }
      return r;
    }).catch(function (e) { got = null; throw e; });
  }
  // 화면을 막 열었고 아무것도 누르지 않았을 때만 새 명단으로 다시 연다. 아니면 다음 화면부터 보인다
  var touched = false; ['pointerdown', 'keydown'].forEach(function (k) { addEventListener(k, function () { touched = true; }, { capture: true, once: true }); });
  function fresh() { if (window.MsLook) return; roster().then(function () { if (moved && !touched && performance.now() < 15000) location.reload(); }, function (e) { console.warn(e); }); }
  /* 연결된 선생님이면 내 정보, 아니면 null. 인터넷이 끊긴 것은 오류로 알린다 */
  async function who() {
    if (!has() || !await session()) return null; var m = await rpc('ms_me'); if (!m || !m.linked) return null;
    try { localStorage.setItem('mock_teacher', m.name); var b = m.invite ? m.name + '|1' : ''; if ((localStorage.getItem('nav_boss') || '') !== b) { localStorage.setItem('nav_boss', b); if (window.RunnersNav) RunnersNav.redraw(); } var a = m.all ? m.name + '|1' : ''; if ((localStorage.getItem('nav_all') || '') !== a) { localStorage.setItem('nav_all', a); if (window.RunnersNav) RunnersNav.redraw(); } } catch (e) {} fresh(); return m;
  }
  return {
    has: has, client: client, rpc: rpc, session: session, who: who, roster: roster, me: function () { return rpc('ms_me'); },
    rest: async function (path) { var r = await fetch(URL_BASE + '/rest/v1/' + path, { headers: { apikey: ANON, Authorization: 'Bearer ' + ANON } }); if (!r.ok) throw new Error('rest ' + r.status); return r.json(); },
    on: true, // 카카오 로그인을 열었는지
    photos: async function (bucket) { var r = await fetch(URL_BASE + '/storage/v1/object/list/' + bucket, { method: 'POST', headers: { apikey: ANON, Authorization: 'Bearer ' + ANON, 'Content-Type': 'application/json' }, body: JSON.stringify({ prefix: '', limit: 1000 }) }); if (!r.ok) throw new Error('photos ' + r.status); return r.json(); },
    photo: async function (bucket, name, blob) { var me = has() && await session(); if (!me) { var n = new Error('login'); n.code = 'login'; throw n; } var r = await fetch(URL_BASE + '/storage/v1/object/' + bucket + '/' + name, { method: 'POST', headers: { apikey: ANON, Authorization: 'Bearer ' + me.access_token, 'Content-Type': 'image/jpeg', 'x-upsert': 'true', 'cache-control': '60' }, body: blob }); if (!r.ok) { var e = new Error('photo ' + r.status); e.code = r.status; throw e; } },
    signIn: async function () { var r = await (await client()).auth.signInWithOAuth({ provider: 'custom:kakao', options: { redirectTo: location.origin + location.pathname.replace(/[^/]*$/, '') + 'login.html' } }); if (r.error) throw r.error; },
    signOut: async function () { try { localStorage.removeItem('nav_boss'); localStorage.removeItem('roster'); } catch (e) {} if (has()) await (await client()).auth.signOut({ scope: 'local' }); }
  };
})();
