/* 예배위원 차례와 진행 단계. worship-duty.html과 Home이 함께 쓴다 (고등부 runners-duty.js에서 가져옴).
   ms-data.js의 반 순서대로 매주 한 반씩 돈다. 담당이 바꾸거나 함께할 반을 더한 주는 저장된 반(ms_worship_duty.class, 쉼표로 나눔)을 따른다.
   단계: 부탁(asked_at, 2주 전까지) → 봉사자 정함(confirmed, 1주 전까지) → 최종 확인(final_at, 1주 전부터) → 알림(told_at)
   담당 선생님과 시작 주일은 ms-data.js의 MS.DUTY */
window.RunnersDuty = (function () {
  var START = MS.DUTY.start, LIST = MS.CELL_ORDER;
  var ROLES = [{ label: '기도', field: 'prayer_people', need: 1 }, { label: '헌금', field: 'offering_people', need: 2 }];
  function str(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function local(s) { return new Date(s + 'T00:00:00'); }
  function add(week, n) { var d = local(week); d.setDate(d.getDate() + n); return str(d); }
  function coming() { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + (7 - d.getDay()) % 7); return str(d); } // 다가오는 주일. 주일에는 오늘
  function days(week) { return Math.round((Date.parse(week) - Date.parse(str(new Date()))) / 86400000); }
  function md(week) { var p = week.split('-'); return +p[1] + '/' + +p[2]; }
  function turn(week) { var n = Math.round((Date.parse(week) - Date.parse(START)) / 604800000), l = LIST.length; return ((n % l) + l) % l; }
  function rule(week) { return LIST[turn(week)]; }
  function classes(week, row) { var a = String(row && row.class || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean); return a.length ? a : [rule(week)]; }
  function infoOf(cls) { var t = (MS.CELL_TEACHERS[cls] || {}).homeroom; return { students: (MS.CELL_STUDENTS[cls] || []).map(function (s) { return s.name; }), teachers: t ? [t] : [] }; }
  function teachers(week, row) { // 그 주 반의 담임 [{n 이름, c 반}]
    var a = []; classes(week, row).forEach(function (c) { infoOf(c, week).teachers.forEach(function (n) { if (!a.some(function (x) { return x.n === n; })) a.push({ n: n, c: c }); }); }); return a;
  }
  function lacking(row) { return ROLES.reduce(function (s, r) { return s + Math.max(0, r.need - ((row && row[r.field]) || []).length); }, 0); }
  function sundays(ym) { var a = [], w = ym + '-01', d = local(w); w = add(w, (7 - d.getDay()) % 7); while (w.slice(0, 7) === ym) { a.push(w); w = add(w, 7); } return a; }
  /* 지금 할 일. map: 주일 → 저장된 행, name: 내 이름, lead: 담당인지 */
  function tasks(map, name, lead) {
    var out = [], first = coming();
    for (var i = 0; i < 4; i++) {
      var w = add(first, i * 7), D = days(w); if (D > 21) break;
      var row = map[w] || {}, cls = classes(w, row).join(', '), mine = teachers(w, row).some(function (t) { return t.n === name; }), has = lacking(row) < 3, m = md(w);
      if (mine && !row.confirmed) { out.push({ week: w, kind: 'pick', mine: true, text: m + ' 우리 반 차례예요. 봉사자를 정해 주세요' }); if (!lead || !has) continue; }
      if (mine && row.confirmed && !row.final_at && D <= 7) { out.push({ week: w, kind: 'check', mine: true, text: m + ' 봉사자가 그대로 맞는지 확인해 주세요' }); continue; }
      if (!lead) continue;
      if (!row.confirmed) {
        if (has) out.push({ week: w, kind: 'short', text: m + ' ' + cls + ' ' + lacking(row) + '명이 모자라요. 함께할 반을 더해 주세요' });
        else if (!row.asked_at) out.push({ week: w, kind: 'ask', text: m + ' ' + cls + '에 부탁하기' });
        else if (D <= 10) out.push({ week: w, kind: 'ask', text: m + ' ' + cls + '이 아직 안 정했어요. 다시 부탁하기' });
      } else if (!row.final_at) { if (D <= 7) out.push({ week: w, kind: 'check', text: m + ' ' + cls + ' 최종 확인 받기' }); }
      else if (!row.told_at && D <= 7) out.push({ week: w, kind: 'tell', text: m + ' 예배위원을 선생님들께 알리기' });
    }
    if (lead) { var ym = add(first, 14).slice(0, 7); if (sundays(ym)[0] >= first && !(map['M' + ym] || {}).told_at) out.push({ ym: ym, kind: 'month', text: +ym.slice(5) + '월 라인업을 선생님들께 보내기' }); }
    return out;
  }
  return {
    ROLES: ROLES, rule: rule, classes: classes, teachers: teachers, lacking: lacking, tasks: tasks, sundays: sundays, coming: coming, add: add, days: days, md: md, months: function () { var a = [], p = START.split('-'), y = +p[0], m = +p[1]; for (var i = 0; i < 12; i++) { a.push(y + '-' + String(m).padStart(2, '0')); if (++m > 12) { m = 1; y++; } } return a; },
    list: function () { return LIST; },
    // 함께할 반 추천: 지난 차례와 다음 차례에서 가장 먼 반
    helper: function (week) { return LIST[(turn(week) + Math.ceil(LIST.length / 2)) % LIST.length]; },
    info: infoOf,
    leads: function () { return MS.DUTY.leads; },
    isLead: function (me) { return !!me && MS.DUTY.leads.indexOf(me.name) >= 0; }, // 부탁하기와 할 일은 담당과 그 주 담임에게만 보인다
    status: function (row) { row = row || {}; return row.final_at ? ['최종 확인', 'ok'] : row.confirmed ? ['봉사자 정함', 'ok'] : lacking(row) < 3 ? [lacking(row) + '명 모자람', 'warn'] : row.asked_at ? ['정하는 중', 'note'] : ['아직 안 정함', '']; }
  };
})();
