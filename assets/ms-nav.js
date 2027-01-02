/* ==========================================================
   작은예수 공통 메뉴 (고등부 runners-nav.js에서 가져옴)
   - PC: 상단 메뉴 / 모바일: 하단 탭바 + "전체" 메뉴판
   - 페이지에 <div data-r-nav></div> 를 두면 그 자리에 붙는다 (없으면 body 맨 앞)
     data-r-nav="tabs-only" 이면 상단 바 없이 탭바·메뉴판만 붙인다
   - 관리자가 끈 메뉴(nav_settings.enabled=false)는 숨긴다
   - RunnersNav.setUser({ name, admin }) 로 이름·관리자 메뉴를 갱신
   ========================================================== */
(function () {
  if (window.RunnersNav) return;

  var SUPA = 'https://hycwzggbgnimuuhporwf.supabase.co/rest/v1/ms_nav_settings?select=key&enabled=eq.false';
  var ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh5Y3d6Z2diZ25pbXV1aHBvcndmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg0NTQzMTAsImV4cCI6MjA5NDAzMDMxMH0.NeypbxUYf5xoBagDBUPvhit3UOp6k_-_SN32JGgbEJg';

  // 이 스크립트 위치(assets/)의 상위 = 사이트 루트
  var scriptSrc = (document.currentScript && document.currentScript.src) || '';
  var BASE = scriptSrc ? scriptSrc.replace(/assets\/ms-nav\.js.*$/, '') : '';
  var basePath = BASE ? new URL(BASE).pathname : '/';
  var CUR = location.pathname.indexOf(basePath) === 0 ? location.pathname.slice(basePath.length) : location.pathname.split('/').pop();
  if (!CUR) CUR = 'dashboard.html';
  var STANDALONE = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;

  var P = {
    bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15Z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
    phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M10.5 18.5h3"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-5h4v5"/>',
    check: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.8a3.3 3.3 0 0 1 0 6.4M18 14.8c2 .7 3.2 2.4 3.5 5.2"/>',
    pray: '<path d="M12 20s-7.5-4.3-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.7-7.5 10-7.5 10Z"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
    church: '<path d="M12 2.5v5M9.5 5h5"/><path d="M5 21v-8l7-5 7 5v8Z"/><path d="M10 21v-4h4v4"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    cup: '<path d="M5 8h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5Z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3.5v2M12 3.5v2"/>',
    puzzle: '<path d="M9 3.5h6v3a2 2 0 1 0 4 0V9.5h1.5v5H17a2 2 0 1 0 0 4h3.5V20.5h-17v-6H6a2 2 0 1 0 0-4H3.5v-7Z"/>',
    vote: '<path d="M4 13.5h16V20H4Z"/><path d="m8 9.5 3 3 5-6"/>',
    link: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20.5H3"/>',
    camera: '<path d="M4 8h3l1.5-2.5h7L17 8h3v11H4Z"/><circle cx="12" cy="13" r="3.5"/>',
    map: '<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6Z"/><path d="M9 4v14M15 6v14"/>',
    table: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M9 9.5v10"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l2.5 2.5M14.5 8.5 16 10"/>',
    logout: '<path d="M10 4H5v16h5"/><path d="m15 8 4 4-4 4M19 12H9"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };
  function ic(name, size) {
    size = size || 22;
    return '<svg class="r-ic" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || '') + '</svg>';
  }

  function keyQ() { try { return '?key=' + encodeURIComponent(localStorage.getItem('access_pin') || ''); } catch (e) { return ''; } }

  // [파일, 이름, 아이콘, 붙일 쿼리 함수]
  var TABS = [
    ['dashboard.html', '홈', 'home'],
    ['attendance.html', '학생', 'cap'],
    ['teachers.html', '선생님', 'users'],
    ['calendar.html', '일정', 'cal']
  ];
  var PASTOR_TAB = ['pastor.html', '목회자 화면', 'podium', null, '목회자']; // 전도사님, 부장님만. 마지막은 휴대폰 아래 메뉴에 쓰는 짧은 이름
  function tabList() { return (seesPastorView() ? [TABS[0], PASTOR_TAB].concat(TABS.slice(1)) : TABS).filter(function (t) { return !off(t); }); }
  var GROUPS = [
    { label: '매주', items: [
      ['attendance.html', '출석 입력', 'check'],
      ['students.html', '학생 정보', 'users'],
      ['lessons.html', '공과공부', 'book'],
      ['worship-duty.html', '주일 섬김표', 'church']
    ] },
    { label: '운영', items: [
      ['council.html', '운영진 포털', 'flag'],
      ['menu.html', '메뉴신청', 'cup']
    ] },
    { label: '자료', items: [
      ['attendance-overview.html', '전체 출석현황', 'chart'],
      ['photos.html', '사진 등록', 'camera'],
      ['outings.html', '아웃팅', 'map'],
      ['assignments.html', '공개용 편성표', 'table']
    ] }
  ];
  var ADMIN = ['admin.html', '관리자', 'key'], APPROVE = ['logins.html', '로그인 승인', 'check'], LOOK = [['dashboard.html?as=class', '담임 화면 써 보기', 'users'], ['dashboard.html?as=pastor&to=pastor', '목회자 화면 보기', 'users'], ['dashboard.html?as=pastor', '전도사님 화면 보기', 'users'], ['dashboard.html?as=lead', '부장님 화면 보기', 'users']];

  /* ---- 새 테마(<html data-theme="run">)일 때만 쓰는 모양 ---- */
  var RUN = document.documentElement.getAttribute('data-theme') === 'run' && !!window.RunIcons;
  var RUN_LOGO = '<span class="ms-logo"><small>내수동 교회 중등부</small><strong lang="en">Little Jesus</strong></span>';
  var RUN_TAB = {
    home: 'M4 11L12 4.5L20 11V20H14.5V14H9.5V20H4Z', podium: 'M3.5 5H20.5L18.5 10.5H5.5ZM7 10.5V20H17V10.5M12 12.5V18M10 14.5H14', check: 'M5 5H19V19H5ZM8.5 12L11 14.5L16 9.5',
    cap: 'M2.5 9.5L12 5L21.5 9.5L12 14ZM6.5 11.5V16.5Q12 20 17.500 16.5V11.5M21.5 9.5V15', cal: 'M4.5 6H19.5V20H4.5ZM4.5 10.5H19.5M8.5 3.5V7.5M15.5 3.5V7.5', users: 'M9 11A3.5 3.5 0 1 0 9 4A3.5 3.5 0 1 0 9 11M3 20Q3 14 9 14Q15 14 15 20M16 4.5Q19.5 5 19.5 8Q19.5 11 16 11M21 20Q21 15.5 17.5 14.5',
    pray: 'M12 20Q4 15 4.5 9.5Q5 5 9 5Q11 5 12 7.5Q13 5 15 5Q19.5 5 19.5 9.5Q20 15 12 20Z', grid: 'M4 7H20M4 12H20M4 17H20'
  };
  var RUN_ICON = { 'attendance.html': 'watch', 'prayer.html': 'heart', 'students.html': 'shoe', 'lessons.html': 'book', 'worship-duty.html': 'flag', 'council.html': 'whistle', 'menu.html': 'cup',
    'attendance-overview.html': 'oval', 'photos.html': 'camera', 'outings.html': 'map', 'assignments.html': 'table', 'admin.html': 'key', 'logins.html': 'watch', 'dashboard.html?as=class': 'whistle', 'dashboard.html?as=pastor&to=pastor': 'podium', 'dashboard.html?as=pastor': 'podium', 'dashboard.html?as=lead': 'podium' };
  function tabIc(k) { return RUN ? '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + RUN_TAB[k] + '"/></svg>' : ic(k); }
  function menuIc(it) { return RUN ? RunIcons.svg(RUN_ICON[it[0]] || 'flag', 28) : '<span class="r-sq">' + ic(it[2]) + '</span>'; }

  var state = { disabled: {}, user: null, mount: null, tabsOnly: false };

  function readUser() {
    if (state.user) return state.user;
    var n = '';
    try { n = localStorage.getItem('mock_teacher') || ''; } catch (e) {}
    return n ? { name: n, admin: false } : null;
  }
  /* 목회자 화면 메뉴: 담당 교역자와 부장 (ms-data.js의 MS.seesPastorView) */
  function seesPastorView() { var u = readUser(), v = ''; try { v = localStorage.getItem('nsdhs-ms-auth') ? localStorage.getItem('nav_all') || '' : ''; } catch (e) {} return !!u && (v === u.name + '|1' || window.MsLook === 'pastor' || window.MsLook === 'lead') && /* 카카오로 확인된 두 분(ms-auth.js가 적는다)과 관리자의 미리보기 */ typeof MS !== 'undefined' && MS.TEACHERS.some(function (t) { return t.name === u.name && MS.seesPastorView(t); }); }
  /* 담당 교역자 판별 (ms-data.js의 MS.isPastor) */
  function isPastor() {
    var u = readUser(); if (!u || !u.name || typeof MS === 'undefined') return false;
    return MS.TEACHERS.some(function (t) { return t.name === u.name && MS.isPastor(t); });
  }
  function noAdmin() { document.querySelectorAll('#teacher-select option').forEach(function (o) { if (o.value === 'Tommy') o.remove(); }); }
  document.addEventListener('DOMContentLoaded', function () { setTimeout(noAdmin, 0); }); window.addEventListener('load', noAdmin);
  function approves() { var u = readUser(); return isBoss() || !!u && typeof MS !== 'undefined' && MS.TEACHERS.some(function (t) { return t.name === u.name && (t.position === '부장' || t.position === '총무'); }); } // 로그인 신청을 승인하는 분. 실제 권한은 저장소의 ms_private.approver()
  function isBoss() { var u = readUser(), v = ''; try { v = localStorage.getItem('nav_boss') || ''; } catch (e) {} return !!u && v === u.name + '|1'; } // 카카오로 확인된 관리자(ms-auth.js가 적는다). 단추만 가리는 것이고 여는 것은 저장소에 물어 확인한다(ms-look.js)
  try { if (!window.MsLook) { sessionStorage.removeItem('ms_look'); sessionStorage.removeItem('ms_try'); sessionStorage.removeItem('ms_try_box'); } } catch (e) {} // 미리보기가 안 되는 화면으로 나가면 끝난다
  function href(it) { return BASE + it[0] + (it[3] ? it[3]() : ''); }
  function on(file) { return CUR === file; }
  function onTab(t) { return on(t[0]) || t[0] === 'attendance.html' && on('students.html'); } // 학생 탭은 출석과 학생 정보
  function inGroups(file) { return GROUPS.some(function (g) { return g.items.some(function (it) { return it[0] === file; }); }) || file === ADMIN[0]; }
  function off(it) { return !!state.disabled[it[0]]; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function render() {
    var m = state.mount; if (!m) return;
    var u = readUser();
    var list = tabList(), tabOnMore = !list.some(onTab);

    var top = state.tabsOnly ? '' :
      '<header class="r-top"><div class="r-wrap">' +
        '<a class="r-brand" href="' + BASE + 'dashboard.html"' + (RUN ? ' aria-label="내수동 교회 중등부 Little Jesus, 홈으로">' + RUN_LOGO : '><span class="r-lane"></span>작은예수') + '</a>' +
        '<nav class="r-topnav" aria-label="주요 메뉴">' +
          list.map(function (t) {
            return '<a href="' + href(t) + '"' + (on(t[0]) ? ' class="on" aria-current="page"' : '') + '>' + t[1] + '</a>';
          }).join('') +
          '<button type="button" data-r-open' + (tabOnMore ? ' class="on"' : '') + '>전체 메뉴</button>' +
        '</nav>' +
        '<div class="r-me">' + (RUN ? (u ? '<button type="button" class="run-me" data-r-open aria-label="전체 메뉴">' + (isPastor() ? esc(MS.PASTOR.position) : u.name === 'Tommy' ? '관리자' : esc(u.name) + ' 쌤') + '</button>' : '') + '</div>' : (u ? '<span class="r-me-name">' + esc(u.name) + (isPastor() ? ' ' + esc(MS.PASTOR.position) : ' 선생님') + '</span>' : '') +
          '<button type="button" class="r-avatar" data-r-open aria-label="전체 메뉴">' + (u ? esc(u.name.charAt(0)) : ic('grid', 18)) + '</button></div>') +
      '</div></header>';

    var tabs = '<nav class="r-tabs" style="grid-template-columns:repeat(' + (list.length + 1) + ',1fr)" aria-label="하단 메뉴">' +
      list.map(function (t) {
        return '<a href="' + href(t) + '"' + (onTab(t) ? ' class="on" aria-current="page"' : '') + (t[4] ? ' aria-label="' + t[1] + '"' : '') + '>' + tabIc(t[2]) + (t[4] || t[1]) + '</a>';
      }).join('') +
      '<button type="button" data-r-open' + (tabOnMore ? ' class="on"' : '') + '>' + tabIc('grid') + '전체 메뉴</button>' +
    '</nav>';

    var groups = GROUPS.map(function (g) {
      var items = g.items.filter(function (it) { return !off(it); });
      if (!items.length) return '';
      return '<div class="r-sheet-g">' + g.label + '</div><div class="r-sheet-grid">' +
        items.map(function (it) {
          return '<a href="' + href(it) + '"' + (on(it[0]) ? ' class="on"' : '') + '>' + menuIc(it) + it[1] + '</a>';
        }).join('') + '</div>';
    }).join('');
    var mg = (approves() ? [APPROVE] : []).concat(isBoss() ? LOOK : []).concat(u && u.admin && !off(ADMIN) ? [ADMIN] : []);
    if (mg.length) {
      groups += '<div class="r-sheet-g">관리</div><div class="r-sheet-grid">' + mg.map(function (it) { return '<a href="' + href(it) + '"' + (on(it[0]) ? ' class="on"' : '') + '>' + menuIc(it) + it[1] + '</a>'; }).join('') + '</div>';
    }
    var sheet = '<div class="r-sheet-bg" data-r-close></div>' +
      '<div class="r-sheet" role="dialog" aria-modal="true" aria-label="전체 메뉴">' +
        '<div class="r-sheet-grip"></div>' +
        '<div class="r-sheet-head"><b>전체 메뉴</b>' + (u ? '<span class="r-sheet-who">' + esc(u.name) + (isPastor() ? ' ' + esc(MS.PASTOR.position) : u.name === 'Tommy' ? ' 관리자' : ' 선생님') + '</span>' : '') +
          '<button type="button" class="r-sheet-close" data-r-close aria-label="닫기">' + ic('close', 18) + '</button></div>' +
        groups +
        ((u || !STANDALONE) ? '<div class="r-sheet-foot r-sheet-foot-wrap">' +
          (STANDALONE ? '' : '<a class="r-btn r-btn-soft r-btn-block" href="' + BASE + 'install.html">' + ic('phone', 18) + '홈 화면에 앱 추가</a>') +
          (u && myCell() && state.push === 'ios' ? '<a class="r-btn r-btn-soft r-btn-block" href="' + BASE + 'install.html">' + ic('bell', 18) + PUSH_LABEL.ios + '</a>' : '') +
          (u && myCell() && state.push && state.push !== 'na' && state.push !== 'ios' ? '<button type="button" class="r-btn r-btn-soft r-btn-block" data-r-push' + (state.push === 'busy' || state.push === 'denied' ? ' disabled' : '') + '>' + ic('bell', 18) + PUSH_LABEL[state.push] + '</button>' : '') +
          (u && myCell() && state.pushMsg ? '<p class="r-push-msg">' + state.pushMsg + '</p>' : '') +
          (u && !isBoss() && !window.MsLook && localStorage.getItem('nsdhs-ms-auth') ? '<a class="r-btn r-btn-soft r-btn-block" href="' + BASE + 'login.html?photo=1">' + ic('users', 18) + '내 사진</a>' : '') + // 카카오로 로그인한 선생님만
          (u ? '<button type="button" class="r-btn r-btn-ghost r-btn-block" data-r-logout>' + ic('logout', 18) + '로그아웃</button>' : '') +
          '</div>' : '') +
      '</div>';

    m.innerHTML = top + tabs + sheet;
    document.body.classList.add('r-body', 'r-has-tabs');
    pushCard();
  }

  function open() { document.documentElement.classList.add('r-sheet-open'); }
  function close() { document.documentElement.classList.remove('r-sheet-open'); }
  function logout() {
    try { localStorage.removeItem('mock_teacher'); } catch (e) {}
    location.href = BASE + 'dashboard.html';
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : null; if (!t) return;
    if (t.closest('[data-r-open]')) { e.preventDefault(); open(); }
    else if (t.closest('[data-r-close]')) { e.preventDefault(); close(); }
    else if (t.closest('[data-r-push-x]')) { try { localStorage.setItem('push_card_x', '1'); } catch (x) {} pushCard(); }
    else if (t.closest('[data-r-push]')) { e.preventDefault(); togglePush(); }
    else if (t.closest('[data-r-logout]')) { e.preventDefault(); if (window.RunnersNav.onLogout) window.RunnersNav.onLogout(); else logout(); close(); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  /* ---- 누름 반응: 물결 + 통통 ---- */
  var REDUCE = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var RIPPLE = '.r-btn, .r-chip, .r-tabs a, .r-tabs button, .r-sheet-grid a, a.r-tile, .d-hero-btn';
  var POP = 'button, .r-btn, .r-chip, [role="button"]';
  document.addEventListener('pointerdown', function (e) {
    if (REDUCE || RUN || !e.target.closest) return;
    var el = e.target.closest(RIPPLE); if (!el) return;
    var r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2;
    var s = document.createElement('span'); s.className = 'r-ripple';
    s.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left) + 'px;top:' + (e.clientY - r.top) + 'px';
    el.appendChild(s); setTimeout(function () { s.remove(); }, 600);
  }, { passive: true });
  document.addEventListener('click', function (e) {
    if (REDUCE || RUN || !e.target.closest) return;
    var el = e.target.closest(POP); if (!el || el.disabled) return;
    var sig = el.getAttribute('onclick');
    requestAnimationFrame(function () {
      var t = el;
      // 클릭 뒤 목록을 다시 그려 버튼이 바뀐 경우: 같은 onclick을 가진 새 버튼을 찾는다
      if (!t.isConnected && sig) t = Array.prototype.find.call(document.querySelectorAll('[onclick]'), function (x) { return x.getAttribute('onclick') === sig; });
      if (!t) return;
      t.classList.remove('r-pop'); void t.offsetWidth; t.classList.add('r-pop');
      setTimeout(function () { t.classList.remove('r-pop'); }, 400);
    });
  }, true);


  /* ---- 새 테마의 누르는 반응: 누르는 동안 .press, 떼면 .go (이동은 늦추지 않는다) ---- */
  if (RUN) (function () {
    var TAP = '.run-it, .run-tap, .sbtn, .cmd-bar button, .pick button, .r-brand, .r-tabs a, .r-tabs button, .r-sheet-grid a, .r-btn, .r-chip, .r-more-btn';
    var cur = null, t0 = 0;
    function up(ok) {
      var el = cur; cur = null; if (!el) return;
      setTimeout(function () {
        el.classList.remove('press'); if (!ok) return;
        el.classList.add('go'); setTimeout(function () { el.classList.remove('go'); }, 400);
      }, Math.max(0, 90 - (performance.now() - t0)));
    }
    document.addEventListener('pointerdown', function (e) {
      var el = e.target.closest && e.target.closest(TAP); up(false); if (!el || el.disabled || e.button) return;
      cur = el; t0 = performance.now(); el.classList.add('press');
    }, { passive: true });
    document.addEventListener('pointerup', function (e) { up(!!cur && cur.contains(e.target)); });
    document.addEventListener('pointercancel', function () { up(false); });
    window.addEventListener('pageshow', function () { document.querySelectorAll('.press,.go').forEach(function (x) { x.classList.remove('press', 'go'); }); });
  })();

  function mount() {
    var m = document.querySelector('[data-r-nav]');
    if (!m) { m = document.createElement('div'); m.setAttribute('data-r-nav', ''); document.body.insertBefore(m, document.body.firstChild); }
    state.mount = m;
    state.tabsOnly = m.getAttribute('data-r-nav') === 'tabs-only';
    render();
    fetch(SUPA, { headers: { apikey: ANON } })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) { (rows || []).forEach(function (r) { state.disabled[r.key] = true; }); if (rows && rows.length) render(); })
      .catch(function () {});
  }

  /* ---------- 휴대폰 알림 (Supabase 함수 ms-push. 고등부 함수 push와 섞지 말 것) ---------- */
  var PUSH_FN = 'https://hycwzggbgnimuuhporwf.supabase.co/functions/v1/ms-push';
  var PUSH_LABEL = { off: '주일 저녁 출석 알림 받기', on: '출석 알림 끄기', busy: '설정하는 중…', denied: '알림이 차단됨 (휴대폰 설정에서 허용)', na: '', ios: '출석 알림은 홈 화면 앱에서 켤 수 있어요' };
  var PUSH_OK = ('serviceWorker' in navigator) && ('PushManager' in window) && ('Notification' in window) && !!BASE;
  var IOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
  state.push = PUSH_OK ? 'off' : (IOS && !STANDALONE ? 'ios' : 'na');
  state.pushMsg = '';
  function pushCall(body) {
    return fetch(PUSH_FN, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (d) { if (!r.ok) throw new Error(d.error || r.status); return d; }); });
  }
  function b64key(s) {
    var p = '='.repeat((4 - s.length % 4) % 4), b = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')), a = new Uint8Array(b.length);
    for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
    return a;
  }
  // 알림은 주일 저녁 출석 알림뿐이라 담임 반이 있는 선생님에게만 보인다
  function myCell() {
    var n = state.user && state.user.name; if (!n || typeof MS === 'undefined') return null;
    var t = MS.TEACHERS.find(function (x) { return x.name === n; }); return (t && t.cell) || null;
  }
  function saveSub(sub) {
    var cell = myCell();
    try { localStorage.setItem('push_sync', new Date().toDateString()); } catch (e) {}
    return pushCall({ action: 'subscribe', subscription: sub.toJSON(), teacher: state.user ? state.user.name : null, cell: cell });
  }
  function pushState() {
    if (!PUSH_OK) return;
    if (Notification.permission === 'denied') { state.push = 'denied'; render(); return; }
    navigator.serviceWorker.getRegistration(BASE).then(function (reg) { return reg && reg.pushManager.getSubscription(); }).then(function (sub) {
      state.push = sub ? 'on' : 'off'; render();
      // 하루 한 번 이름·반 정보를 최신으로 맞춘다 (반이 바뀌거나 다른 선생님으로 들어온 경우)
      var synced = ''; try { synced = localStorage.getItem('push_sync') || ''; } catch (e) {}
      if (sub && state.user && synced !== new Date().toDateString()) saveSub(sub).catch(function () {});
    }).catch(function () {});
  }
  function togglePush() {
    if (!PUSH_OK || state.push === 'busy') return;
    var was = state.push; state.push = 'busy'; state.pushMsg = ''; render();
    navigator.serviceWorker.register(BASE + 'sw.js').then(function () { return navigator.serviceWorker.ready; }).then(function (reg) {
      return reg.pushManager.getSubscription().then(function (sub) {
        if (was === 'on' && sub) {
          var ep = sub.endpoint;
          return sub.unsubscribe().then(function () { return pushCall({ action: 'unsubscribe', endpoint: ep }); }).then(function () { state.push = 'off'; });
        }
        return Notification.requestPermission().then(function (perm) {
          if (perm !== 'granted') { state.push = perm === 'denied' ? 'denied' : 'off'; return; }
          return pushCall({ action: 'key' }).then(function (d) {
            return sub || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64key(d.key) });
          }).then(function (s) {
            return saveSub(s).then(function () { state.push = 'on'; state.pushMsg = '알림을 켰어요. 시험 알림이 곧 와요.'; return pushCall({ action: 'test', endpoint: s.endpoint }).catch(function () {}); });
          });
        });
      });
    }).catch(function () {
      state.push = was === 'busy' ? 'off' : was;
      state.pushMsg = '알림을 켜지 못했어요. 홈 화면에 추가한 앱에서 다시 눌러 주세요.';
    }).then(render);
  }

  /* Home 안내 칸 [data-r-push-card]: 아직 알림을 켜지 않은 담임 선생님에게만. '닫기'를 누르면 다시 나오지 않는다 */
  function pushCard() {
    var el = document.querySelector('[data-r-push-card]'); if (!el) return;
    var hid = ''; try { hid = localStorage.getItem('push_card_x') || ''; } catch (e) {}
    var ok = myCell() && !hid && (state.push === 'off' || state.push === 'busy' || state.push === 'ios' || (state.push === 'on' && state.pushMsg));
    el.hidden = !ok; if (!ok) { el.innerHTML = ''; return; }
    var done = state.push === 'on';
    el.innerHTML = '<p><b>' + (done ? '출석 알림을 켰어요' : '출석 알림') + '</b>' + (done ? '시험 알림이 곧 와요.' : '주일 저녁 6시에 우리 반 출석이 비어 있으면 휴대폰으로 알려 드려요.' + (state.push === 'ios' ? ' 아이폰은 홈 화면에 앱을 추가한 뒤 켤 수 있어요.' : '')) + (!done && state.pushMsg ? '<br>' + state.pushMsg : '') + '</p>' +
      (done ? '' : '<div>' + (state.push === 'ios' ? '<a class="r-btn r-btn-soft" href="' + BASE + 'install.html">앱 추가 방법</a>' : '<button type="button" class="r-btn r-btn-soft" data-r-push' + (state.push === 'busy' ? ' disabled' : '') + '>' + (state.push === 'busy' ? '켜는 중…' : '알림 받기') + '</button>') + '<button type="button" class="r-btn r-btn-ghost" data-r-push-x>닫기</button></div>');
  }

  window.RunnersNav = {
    isPastor: isPastor,
    setUser: function (u) { state.user = u ? { name: u.name || '', admin: !!u.admin } : null; render(); if (state.user) pushState(); },
    redraw: render, open: open, close: close, icon: ic, base: BASE, onLogout: null
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();

  // 오프라인 기본 화면(서비스 워커) — 사이트 루트의 sw.js
  if ('serviceWorker' in navigator && BASE && location.protocol !== 'file:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register(BASE + 'sw.js').catch(function () {}); });
  }
})();
