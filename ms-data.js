/* ============================================================
 * 내수동 중등부 2026 — 공통 데이터 (모든 페이지가 가장 먼저 로드)
 * 원본: 2026년 중등부 반편성(새로운앱).xlsx "2026년 하반기 반 편성표" 블록
 * 재생성: scratchpad gen_ms_data.py → gen_ms_js.py (연락처·주소는 절대 포함 금지 — 교적부 vault로만)
 * 명단 변경 시 이 파일 한 곳만 수정하면 전 페이지 반영
 * ============================================================ */

// 고등부 사이트와 같은 origin(tommyseok.github.io)이라 localStorage/sessionStorage 키가 섞이지 않도록 'ms:' 접두
(function () {
  const P = 'ms:';
  const S = Storage.prototype;
  const g = S.getItem, s = S.setItem, r = S.removeItem;
  S.getItem = function (k) { return g.call(this, P + k); };
  S.setItem = function (k, v) { return s.call(this, P + k, v); };
  S.removeItem = function (k) { return r.call(this, P + k); };
})();

const MS = {
  SITE_NAME: '내수동 작은예수',
  SHORT_NAME: '작은예수 2026',
  PIN: 'ms2026@jesus',
  TERM_START: '2026-11-01', // 시스템 도입 주일 — 출석률 기준
  DUTY: { start: '2026-11-01', leads: ['박두태'] }, // 예배위원: 1-1반이 시작한 주일, 담당 선생님(부탁하기·최종 확인·카톡 보내기)
  CELL_ORDER: ["1-1반", "1-2반", "1-3반", "1-4반", "1-5반", "1-6반", "1-7반", "1-8반", "1-9반", "1-10반", "2-1반", "2-2반", "2-3반", "2-4반", "2-5반", "2-6반", "2-7반", "2-8반", "3-1반", "3-2반", "3-3반", "3-4반", "3-5반"],
  FAMILY_IDS: [1, 2, 3, 4],
  FAMILY_LABEL: n => n + '그룹',
  TEACHERS: [
    {"name": "하윤호", "role": "담당 교역자", "position": "전도사님", "admin": true, "cell": null},
    {"name": "최규민", "role": "부장교사", "position": "부장", "admin": true, "cell": null},
    {"name": "Tommy", "role": "시스템 관리", "position": "시스템 관리", "admin": true, "cell": null},
    {"name": "김영광", "cell": "1-1반", "family": 1, "role": "교사", "admin": false},
    {"name": "홍정기", "cell": "1-2반", "family": 2, "role": "교사", "admin": false},
    {"name": "김동환", "cell": "1-3반", "family": 3, "role": "교사", "admin": false},
    {"name": "서현덕", "cell": "1-4반", "family": 1, "role": "교사", "admin": false},
    {"name": "이민희", "cell": "1-5반", "family": 4, "role": "교사·4그룹장", "position": "4그룹장", "admin": true},
    {"name": "이다혜", "cell": "1-6반", "family": 4, "role": "교사", "admin": false},
    {"name": "심수희", "cell": "1-7반", "family": 2, "role": "교사·2그룹장", "position": "2그룹장", "admin": true},
    {"name": "김혜진", "cell": "1-8반", "family": 3, "role": "교사", "admin": false},
    {"name": "김민서", "cell": "1-9반", "family": 1, "role": "교사", "admin": false},
    {"name": "문보나", "cell": "1-10반", "family": 2, "role": "교사", "admin": false},
    {"name": "이지호", "cell": "2-1반", "family": 2, "role": "교사", "admin": false},
    {"name": "백인주", "cell": "2-2반", "family": 4, "role": "교사", "admin": false},
    {"name": "정원웅", "cell": "2-3반", "family": 3, "role": "교사", "admin": false},
    {"name": "이예림", "cell": "2-4반", "family": 1, "role": "교사", "admin": false},
    {"name": "이효주", "cell": "2-5반", "family": 3, "role": "교사", "admin": false},
    {"name": "우인숙", "cell": "2-6반", "family": 1, "role": "교사", "admin": false},
    {"name": "두나린", "cell": "2-7반", "family": 4, "role": "교사", "admin": false},
    {"name": "이로아", "cell": "2-8반", "family": 2, "role": "교사", "admin": false},
    {"name": "송진우", "cell": "3-1반", "family": 1, "role": "교사·1그룹장", "position": "1그룹장", "admin": true},
    {"name": "황재연", "cell": "3-2반", "family": 2, "role": "교사", "admin": false},
    {"name": "조성만", "cell": "3-3반", "family": 3, "role": "교사·3그룹장", "position": "3그룹장", "admin": true},
    {"name": "박채영", "cell": "3-4반", "family": 3, "role": "교사", "admin": false},
    {"name": "김주영", "cell": "3-5반", "family": 4, "role": "교사", "admin": false},
    {"name": "김무진", "cell": null, "family": 1, "role": "1그룹 찬양팀", "admin": false},
    {"name": "류혜승", "cell": null, "family": 1, "role": "1그룹 보조", "admin": false},
    {"name": "박유선", "cell": null, "family": 1, "role": "1그룹 간식", "admin": false},
    {"name": "이희성", "cell": null, "family": 1, "role": "1그룹 새가족", "admin": false},
    {"name": "김유민", "cell": null, "family": 2, "role": "2그룹 보조", "admin": false},
    {"name": "서영석", "cell": null, "family": 2, "role": "2그룹 보조·예배팀", "admin": false},
    {"name": "신동근", "cell": null, "family": 2, "role": "2그룹 물품", "admin": false},
    {"name": "홍수민", "cell": null, "family": 2, "role": "2그룹 보조", "admin": false},
    {"name": "김광일", "cell": null, "family": 3, "role": "3그룹 찬양팀", "admin": false},
    {"name": "두일형", "cell": null, "family": 3, "role": "3그룹 보조", "admin": false},
    {"name": "윤명언", "cell": null, "family": 3, "role": "3그룹 보조", "admin": false},
    {"name": "정하영", "cell": null, "family": 3, "role": "3그룹 보조·예배팀", "admin": false},
    {"name": "김예영", "cell": null, "family": 4, "role": "4그룹 찬양팀", "admin": false},
    {"name": "김지연", "cell": null, "family": 4, "role": "4그룹 보조", "admin": false},
    {"name": "박두태", "cell": null, "family": 4, "role": "총무·4그룹", "position": "총무", "admin": true},
    {"name": "이일한", "cell": null, "family": 4, "role": "4그룹 간식", "admin": false},
    {"name": "박종식", "role": "찬양팀 (선교 예정)", "cell": null, "admin": false},
    {"name": "최선우", "role": "보조", "cell": null, "admin": false},
  ],
  CELL_STUDENTS: {
    "1-1반": [{"name": "김다니엘B", "grade": 1, "gender": "남"}, {"name": "박정우", "grade": 1, "gender": "남"}, {"name": "조자연", "grade": 1, "gender": "남"}, {"name": "한하람", "grade": 1, "gender": "남"}],
    "1-2반": [{"name": "김도진", "grade": 1, "gender": "남"}, {"name": "김민율", "grade": 1, "gender": "남"}, {"name": "류희정", "grade": 1, "gender": "남"}, {"name": "하은찬", "grade": 1, "gender": "남"}],
    "1-3반": [{"name": "강주원", "grade": 1, "gender": "남"}, {"name": "김윤우", "grade": 1, "gender": "남"}, {"name": "이승균", "grade": 1, "gender": "남"}, {"name": "이희승", "grade": 1, "gender": "남"}],
    "1-4반": [{"name": "김다민", "grade": 1, "gender": "남"}, {"name": "나준명", "grade": 1, "gender": "남"}, {"name": "방윤제", "grade": 1, "gender": "남"}, {"name": "홍세진", "grade": 1, "gender": "남"}],
    "1-5반": [{"name": "김진솔", "grade": 1, "gender": "남"}, {"name": "오희민", "grade": 1, "gender": "남"}, {"name": "이승찬", "grade": 1, "gender": "남"}],
    "1-6반": [{"name": "김리윤", "grade": 1, "gender": "여"}, {"name": "박나현", "grade": 1, "gender": "여"}, {"name": "박은빛", "grade": 1, "gender": "여"}, {"name": "유승아", "grade": 1, "gender": "여"}],
    "1-7반": [{"name": "강유은", "grade": 1, "gender": "여"}, {"name": "김채원", "grade": 1, "gender": "여"}, {"name": "지소원", "grade": 1, "gender": "여"}, {"name": "고예본", "grade": 1, "gender": "여"}],
    "1-8반": [{"name": "기드림", "grade": 1, "gender": "여"}, {"name": "정세빈", "grade": 1, "gender": "여"}, {"name": "이시은", "grade": 1, "gender": "여"}, {"name": "최혜진", "grade": 1, "gender": "여"}, {"name": "신제인", "grade": 1, "gender": "여"}],
    "1-9반": [{"name": "박세은", "grade": 1, "gender": "여"}, {"name": "어해규", "grade": 1, "gender": "여"}, {"name": "이희윤", "grade": 1, "gender": "여"}, {"name": "손나현", "grade": 1, "gender": "여"}],
    "1-10반": [{"name": "김은지", "grade": 1, "gender": "여"}, {"name": "서은지", "grade": 1, "gender": "여"}, {"name": "최가은", "grade": 1, "gender": "여"}, {"name": "형윤서", "grade": 1, "gender": "여"}],
    "2-1반": [{"name": "김수려", "grade": 2, "gender": "남"}, {"name": "유지우", "grade": 2, "gender": "남"}, {"name": "이민균", "grade": 2, "gender": "남"}, {"name": "조석준", "grade": 2, "gender": "남"}, {"name": "윤준성", "grade": 2, "gender": "남"}],
    "2-2반": [{"name": "김재우", "grade": 2, "gender": "남"}, {"name": "박서준", "grade": 2, "gender": "남"}, {"name": "이승진", "grade": 2, "gender": "남"}, {"name": "조강유", "grade": 2, "gender": "남"}],
    "2-3반": [{"name": "김다윗", "grade": 2, "gender": "남"}, {"name": "김희수", "grade": 2, "gender": "남"}, {"name": "배성윤", "grade": 2, "gender": "남"}, {"name": "이준철", "grade": 2, "gender": "남"}, {"name": "조주인", "grade": 2, "gender": "남"}],
    "2-4반": [{"name": "김다은", "grade": 2, "gender": "여"}, {"name": "안해영", "grade": 2, "gender": "여"}, {"name": "원혜연", "grade": 2, "gender": "여"}, {"name": "최가온", "grade": 2, "gender": "여"}, {"name": "임현지", "grade": 2, "gender": "여"}],
    "2-5반": [{"name": "김세린", "grade": 2, "gender": "여"}, {"name": "김주아", "grade": 2, "gender": "여"}, {"name": "장은빈", "grade": 2, "gender": "여"}, {"name": "정로아", "grade": 2, "gender": "여"}, {"name": "조수빈", "grade": 2, "gender": "여"}],
    "2-6반": [{"name": "김한나B", "grade": 2, "gender": "여"}, {"name": "백세빈", "grade": 2, "gender": "여"}, {"name": "양인아", "grade": 2, "gender": "여"}, {"name": "이은형", "grade": 2, "gender": "여"}],
    "2-7반": [{"name": "박지연", "grade": 2, "gender": "여"}, {"name": "방지윤", "grade": 2, "gender": "여"}, {"name": "오은율", "grade": 2, "gender": "여"}, {"name": "이서은", "grade": 2, "gender": "여"}],
    "2-8반": [{"name": "김한나A", "grade": 2, "gender": "여"}, {"name": "오혜준", "grade": 2, "gender": "여"}, {"name": "임태연", "grade": 2, "gender": "여"}, {"name": "박사랑", "grade": 2, "gender": "여"}],
    "3-1반": [{"name": "김민찬", "grade": 3, "gender": "남"}, {"name": "김서율", "grade": 3, "gender": "남"}, {"name": "유하준", "grade": 3, "gender": "남"}, {"name": "이준헌", "grade": 3, "gender": "남"}, {"name": "한서진", "grade": 3, "gender": "남"}],
    "3-2반": [{"name": "김다니엘A", "grade": 3, "gender": "남"}, {"name": "김온유", "grade": 3, "gender": "남"}, {"name": "김태율", "grade": 3, "gender": "남"}, {"name": "유재민", "grade": 3, "gender": "남"}, {"name": "최은우", "grade": 3, "gender": "남"}],
    "3-3반": [{"name": "김명민", "grade": 3, "gender": "남"}, {"name": "김정익", "grade": 3, "gender": "남"}, {"name": "명지호", "grade": 3, "gender": "남"}, {"name": "백찬영", "grade": 3, "gender": "남"}, {"name": "이재강", "grade": 3, "gender": "남"}],
    "3-4반": [{"name": "구서경", "grade": 3, "gender": "여"}, {"name": "곽지담", "grade": 3, "gender": "여"}, {"name": "박태희", "grade": 3, "gender": "여"}, {"name": "백에스더", "grade": 3, "gender": "여"}, {"name": "유하원", "grade": 3, "gender": "여"}],
    "3-5반": [{"name": "구은서", "grade": 3, "gender": "여"}, {"name": "김윤지", "grade": 3, "gender": "여"}, {"name": "신혜린", "grade": 3, "gender": "여"}, {"name": "원주연", "grade": 3, "gender": "여"}, {"name": "이애니", "grade": 3, "gender": "여"}],
  },
  UNASSIGNED: [{"name": "박연지", "grade": 2, "gender": "여"}, {"name": "윤서현", "grade": 2, "gender": "여"}, {"name": "김봄", "grade": 2, "gender": "여"}], // 교적에만 있고 반 미배정
  CELL_FAMILY: {"1-1반": 1, "1-2반": 2, "1-3반": 3, "1-4반": 1, "1-5반": 4, "1-6반": 4, "1-7반": 2, "1-8반": 3, "1-9반": 1, "1-10반": 2, "2-1반": 2, "2-2반": 4, "2-3반": 3, "2-4반": 1, "2-5반": 3, "2-6반": 1, "2-7반": 4, "2-8반": 2, "3-1반": 1, "3-2반": 2, "3-3반": 3, "3-4반": 3, "3-5반": 4},
  FAMILY_LEADERS: {"1": {"name": "송진우"}, "2": {"name": "심수희"}, "3": {"name": "조성만"}, "4": {"name": "이민희"}},
  FAMILY_HELPERS: {"1": ["김무진", "류혜승", "박유선", "이희성"], "2": ["김유민", "서영석", "신동근", "홍수민"], "3": ["김광일", "두일형", "윤명언", "정하영"], "4": ["김예영", "김지연", "박두태", "이일한"]},
  JANGGYEOL: ["고예본", "손나현", "윤준성", "임현지", "조수빈", "박사랑", "유하원"], // 장기결석 케어 — 교사 화면에만 표시
  ABROAD: ["신제인"], // 유학 중
  BIRTHDAYS: {"김다니엘B": "05-22", "박정우": "01-16", "조자연": "08-12", "한하람": "08-25", "김도진": "12-28", "김민율": "02-27", "류희정": "04-08", "하은찬": "06-12", "강주원": "07-08", "김윤우": "05-21", "이승균": "06-11", "이희승": "04-04", "김다민": "06-03", "나준명": "05-01", "방윤제": "05-15", "홍세진": "12-28", "김진솔": "11-28", "오희민": "08-26", "이승찬": "10-04", "김리윤": "07-02", "박나현": "11-06", "박은빛": "06-22", "유승아": "09-03", "강유은": "05-13", "김채원": "04-08", "지소원": "11-02", "고예본": "04-05", "기드림": "01-17", "정세빈": "04-11", "이시은": "10-31", "최혜진": "03-07", "신제인": "09-25", "박세은": "07-22", "어해규": "12-03", "이희윤": "04-04", "김은지": "04-13", "서은지": "04-11", "최가은": "09-12", "형윤서": "05-18", "김수려": "11-30", "유지우": "08-03", "이민균": "05-10", "조석준": "04-13", "윤준성": "03-02", "김재우": "04-20", "박서준": "09-14", "이승진": "02-21", "조강유": "09-26", "김다윗": "06-02", "김희수": "12-14", "배성윤": "03-20", "이준철": "07-06", "조주인": "06-22", "김다은": "01-25", "안해영": "06-15", "원혜연": "09-22", "최가온": "05-11", "임현지": "05-30", "김세린": "01-17", "김주아": "06-27", "장은빈": "04-30", "정로아": "02-10", "김한나B": "12-14", "백세빈": "09-12", "양인아": "10-08", "이은형": "07-03", "박지연": "08-07", "방지윤": "12-26", "오은율": "10-31", "이서은": "09-18", "김한나A": "09-10", "오혜준": "06-19", "임태연": "02-28", "박사랑": "06-02", "김민찬": "04-27", "김서율": "06-18", "유하준": "10-12", "이준헌": "02-17", "김다니엘A": "01-29", "김온유": "10-17", "김태율": "02-11", "유재민": "11-08", "최은우": "03-24", "김명민": "12-03", "김정익": "08-24", "명지호": "08-29", "백찬영": "11-05", "이재강": "07-20", "구서경": "01-26", "곽지담": "11-02", "박태희": "08-31", "백에스더": "06-04", "유하원": "10-12", "구은서": "01-26", "김윤지": "07-13", "신혜린": "02-24", "원주연": "02-08", "이애니": "12-30", "박연지": "08-01", "윤서현": "10-19", "김봄": "07-20"},
};
MS.ADMINS = MS.TEACHERS.filter(t => t.admin).map(t => t.name);
MS.CELL_TEACHERS = {};
MS.CELL_ORDER.forEach(c => { MS.CELL_TEACHERS[c] = { homeroom: (MS.TEACHERS.find(t => t.cell === c) || {}).name || '', sub: '' }; });
MS.STUDENT_TO_CELL = {};
Object.entries(MS.CELL_STUDENTS).forEach(([c, l]) => l.forEach(s => { MS.STUDENT_TO_CELL[s.name] = c; }));
MS.ALL_STUDENTS = Object.values(MS.CELL_STUDENTS).flat().concat(MS.UNASSIGNED);
MS.familyOfTeacher = name => { const t = MS.TEACHERS.find(x => x.name === name); return t ? (t.family || (t.cell ? MS.CELL_FAMILY[t.cell] : null)) : null; };
// 장결·유학 배지 (공개용 편성표에는 쓰지 말 것)
// 담당 교역자: 목회자 화면·Home 전체 요약·전체 반 출석 입력. 바뀌면 위 명단에서 이름과 position만 고친다
MS.isPastor = function (t) { return !!t && ['목사님', '전도사님'].includes(t.position); };
MS.PASTOR = MS.TEACHERS.find(MS.isPastor) || null;
MS.specialTag = function (name) {
  if (MS.JANGGYEOL.includes(name)) return '<span class="r-tag r-tag-note" title="장기결석(장결) 케어 대상">장결</span>';
  if (MS.ABROAD.includes(name)) return '<span class="r-tag" title="유학 중">유학</span>';
  return '';
};

// 명단에서 빠진 이름으로 로그인돼 있던 휴대폰은 로그아웃한다 (이름을 다시 고르게)
(function () {
  try {
    const n = localStorage.getItem('mock_teacher');
    if (n && !MS.TEACHERS.some(function (t) { return t.name === n; })) { localStorage.removeItem('mock_teacher'); localStorage.removeItem('access_pin'); sessionStorage.removeItem('vault_code'); }
  } catch (e) {}
})();
