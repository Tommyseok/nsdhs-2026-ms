/* ============================================================
 * 내수동 중등부 2027 — 공통 데이터 (모든 페이지가 가장 먼저 로드)
 * 원본: "2027년 중등부 반편성.xlsx"(2027-01-01). 학년 안에서 이중선 위는 남자반, 아래는 여자반
 * 생일·선생님 섬김·주일 섬김표: 교적 시트(2027-01-01). 비고는 여기 적지 않는다 (로그인한 분 중 볼 수 있는 분에게만)
 * 연락처·주소는 절대 넣지 않는다 (교적부 vault로만)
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
  SHORT_NAME: '작은예수 2027',
  PIN: 'ms2026@jesus',
  TERM_START: '2027-01-03', // 2027년 첫 주일 — 출석률·공과 주차의 기준. 지난해 출석은 서버에 그대로 있다
  DUTY: { start: '2027-01-03', leads: ['박두태'] }, // 예전 예배위원 차례. 지금은 아래 SERVING을 쓴다
  CELL_ORDER: ["1-1반", "1-2반", "1-3반", "1-4반", "1-5반", "1-6반", "1-7반", "2-1반", "2-2반", "2-3반", "2-4반", "2-5반", "2-6반", "2-7반", "2-8반", "2-9반", "2-10반", "3-1반", "3-2반", "3-3반", "3-4반", "3-5반", "3-6반", "3-7반", "3-8반"],
  FAMILY_IDS: [1, 2, 3, 4],
  FAMILY_LABEL: n => n + '그룹',
  TEACHERS: [
    {"name": "하윤호", "role": "담당 교역자", "position": "전도사님", "admin": true, "cell": null},
    {"name": "최규민", "role": "부장교사", "position": "부장", "admin": true, "cell": null},
    {"name": "Tommy", "role": "시스템 관리", "position": "시스템 관리", "admin": true, "cell": null},
    {"name": "박두태", "cell": null, "family": 4, "role": "총무·4그룹", "position": "총무", "admin": true},
    {"name": "김동환", "cell": "1-1반", "family": 3, "role": "교사", "admin": false},
    {"name": "조성만", "cell": "1-2반", "family": 3, "role": "교사·3그룹장·성가대", "position": "3그룹장", "admin": true},
    {"name": "김영광", "cell": "1-3반", "family": 1, "role": "교사", "admin": false},
    {"name": "김주영", "cell": "1-4반", "family": 4, "role": "교사", "admin": false},
    {"name": "이효주", "cell": "1-5반", "family": 3, "role": "교사·예배팀", "admin": false},
    {"name": "윤명언", "cell": "1-6반", "family": 3, "role": "교사·성가대·찬양팀", "admin": false},
    {"name": "김민서", "cell": "1-7반", "family": 1, "role": "교사", "admin": false},
    {"name": "서현덕", "cell": "2-1반", "family": 1, "role": "교사", "admin": false},
    {"name": "김하철", "cell": "2-2반", "family": 4, "role": "교사", "admin": false},
    {"name": "홍정기", "cell": "2-3반", "family": 2, "role": "교사", "admin": false},
    {"name": "이지호", "cell": "2-4반", "family": 2, "role": "교사", "admin": false},
    {"name": "이민희", "cell": "2-5반", "family": 4, "role": "교사·4그룹장·교사기도팀", "position": "4그룹장", "admin": true},
    {"name": "심수희", "cell": "2-6반", "family": 2, "role": "교사·2그룹장·교사기도팀", "position": "2그룹장", "admin": true},
    {"name": "문보나", "cell": "2-7반", "family": 2, "role": "교사·성가대·찬양팀", "admin": false},
    {"name": "이다혜", "cell": "2-8반", "family": 4, "role": "교사·디자인팀", "admin": false},
    {"name": "김혜진", "cell": "2-9반", "family": 3, "role": "교사", "admin": false},
    {"name": "우인숙", "cell": "2-10반", "family": 1, "role": "교사", "admin": false},
    {"name": "황재연", "cell": "3-1반", "family": 2, "role": "교사·성가대", "admin": false},
    {"name": "송진우", "cell": "3-2반", "family": 1, "role": "교사·1그룹장", "position": "1그룹장", "admin": true},
    {"name": "이희성", "cell": "3-3반", "family": 1, "role": "교사", "admin": false},
    {"name": "두나린", "cell": "3-4반", "family": 4, "role": "교사", "admin": false},
    {"name": "박채영", "cell": "3-5반", "family": 3, "role": "교사", "admin": false},
    {"name": "김지연", "cell": "3-6반", "family": 4, "role": "교사", "admin": false},
    {"name": "이로아", "cell": "3-7반", "family": 2, "role": "교사", "admin": false},
    {"name": "이경연", "cell": "3-8반", "family": 4, "role": "교사", "admin": false},
    {"name": "김광일", "cell": null, "family": 3, "role": "3그룹 찬양팀", "admin": false},
    {"name": "김예영", "cell": null, "family": 4, "role": "4그룹 찬양팀", "admin": false},
    {"name": "정원웅", "role": "찬양팀", "cell": null, "admin": false},
    {"name": "이예림", "role": "찬양팀", "cell": null, "admin": false},
    {"name": "김무진", "cell": null, "family": 1, "role": "1그룹 예배팀", "admin": false},
    {"name": "정찬미", "cell": null, "admin": false, "role": "디자인팀"},
    {"name": "박유선", "cell": null, "family": 1, "role": "1그룹 간식", "admin": false},
    {"name": "이일한", "cell": null, "family": 4, "role": "4그룹 간식", "admin": false},
    {"name": "홍수민", "cell": null, "family": 2, "role": "2그룹 보조교사", "admin": false},
    {"name": "백인주", "role": "보조교사", "cell": null, "admin": false},
    {"name": "서영석", "cell": null, "family": 2, "role": "2그룹 보조교사", "admin": false},
    {"name": "두일형", "cell": null, "family": 3, "role": "3그룹 보조교사", "admin": false},
    {"name": "류혜승", "cell": null, "family": 1, "role": "1그룹 보조교사", "admin": false},
    {"name": "신동근", "cell": null, "family": 2, "role": "2그룹 보조교사", "admin": false},
    {"name": "이상현", "cell": null, "admin": false, "role": "보조교사"},
    {"name": "김유민", "cell": null, "family": 2, "role": "2그룹 보조교사", "admin": false},
    {"name": "최서영", "cell": null, "admin": false, "role": "보조교사"},
    {"name": "김하진", "cell": null, "admin": false, "role": "보조교사"},
    {"name": "박종식", "role": "선교 (인도네시아)", "cell": null, "admin": false},
    {"name": "이승엽", "cell": null, "admin": false, "role": "휴식"},
  ],
  CELL_STUDENTS: {
    "1-1반": [{"name": "김윤종", "grade": 1, "gender": "남"}, {"name": "김태정", "grade": 1, "gender": "남"}, {"name": "김하랑", "grade": 1, "gender": "남"}, {"name": "안예준", "grade": 1, "gender": "남"}],
    "1-2반": [{"name": "김이안", "grade": 1, "gender": "남"}, {"name": "윤하민", "grade": 1, "gender": "남"}, {"name": "최승겸", "grade": 1, "gender": "남"}, {"name": "하의진", "grade": 1, "gender": "남"}],
    "1-3반": [{"name": "강호원", "grade": 1, "gender": "남"}, {"name": "유재경", "grade": 1, "gender": "남"}, {"name": "진태오", "grade": 1, "gender": "남"}, {"name": "홍대양", "grade": 1, "gender": "남"}],
    "1-4반": [{"name": "김시온", "grade": 1, "gender": "여"}, {"name": "양신희", "grade": 1, "gender": "여"}, {"name": "조한샘", "grade": 1, "gender": "여"}, {"name": "허연우", "grade": 1, "gender": "여"}],
    "1-5반": [{"name": "김다율", "grade": 1, "gender": "여"}, {"name": "김세하", "grade": 1, "gender": "여"}, {"name": "김주은", "grade": 1, "gender": "여"}, {"name": "인라헬", "grade": 1, "gender": "여"}],
    "1-6반": [{"name": "나세연", "grade": 1, "gender": "여"}, {"name": "유재은", "grade": 1, "gender": "여"}, {"name": "윤채원", "grade": 1, "gender": "여"}, {"name": "최하린", "grade": 1, "gender": "여"}],
    "1-7반": [{"name": "김도연", "grade": 1, "gender": "여"}, {"name": "백소영", "grade": 1, "gender": "여"}, {"name": "윤주하", "grade": 1, "gender": "여"}, {"name": "차주아", "grade": 1, "gender": "여"}],
    "2-1반": [{"name": "김다민", "grade": 2, "gender": "남"}, {"name": "박정우", "grade": 2, "gender": "남"}, {"name": "방윤제", "grade": 2, "gender": "남"}, {"name": "하은찬", "grade": 2, "gender": "남"}],
    "2-2반": [{"name": "김도진", "grade": 2, "gender": "남"}, {"name": "김진솔", "grade": 2, "gender": "남"}, {"name": "이승균", "grade": 2, "gender": "남"}, {"name": "홍세진", "grade": 2, "gender": "남"}],
    "2-3반": [{"name": "김다니엘B", "grade": 2, "gender": "남"}, {"name": "김민율", "grade": 2, "gender": "남"}, {"name": "김윤우", "grade": 2, "gender": "남"}, {"name": "조자연", "grade": 2, "gender": "남"}],
    "2-4반": [{"name": "나준명", "grade": 2, "gender": "남"}, {"name": "류희정", "grade": 2, "gender": "남"}, {"name": "이희승", "grade": 2, "gender": "남"}, {"name": "한하람", "grade": 2, "gender": "남"}],
    "2-5반": [{"name": "강주원", "grade": 2, "gender": "남"}, {"name": "오희민", "grade": 2, "gender": "남"}, {"name": "이승찬", "grade": 2, "gender": "남"}],
    "2-6반": [{"name": "김은지", "grade": 2, "gender": "여"}, {"name": "박나현", "grade": 2, "gender": "여"}, {"name": "정세빈", "grade": 2, "gender": "여"}, {"name": "최혜진", "grade": 2, "gender": "여"}],
    "2-7반": [{"name": "강유은", "grade": 2, "gender": "여"}, {"name": "이시은", "grade": 2, "gender": "여"}, {"name": "지소원", "grade": 2, "gender": "여"}, {"name": "최가은", "grade": 2, "gender": "여"}],
    "2-8반": [{"name": "고예본", "grade": 2, "gender": "여"}, {"name": "김리윤", "grade": 2, "gender": "여"}, {"name": "김채원", "grade": 2, "gender": "여"}, {"name": "신제인", "grade": 2, "gender": "여"}],
    "2-9반": [{"name": "기드림", "grade": 2, "gender": "여"}, {"name": "박은빛", "grade": 2, "gender": "여"}, {"name": "어해규", "grade": 2, "gender": "여"}, {"name": "이희윤", "grade": 2, "gender": "여"}],
    "2-10반": [{"name": "박세은", "grade": 2, "gender": "여"}, {"name": "서은지", "grade": 2, "gender": "여"}, {"name": "유승아", "grade": 2, "gender": "여"}],
    "3-1반": [{"name": "김다윗", "grade": 3, "gender": "남"}, {"name": "박서준", "grade": 3, "gender": "남"}, {"name": "이민균", "grade": 3, "gender": "남"}, {"name": "이준철", "grade": 3, "gender": "남"}],
    "3-2반": [{"name": "김수려", "grade": 3, "gender": "남"}, {"name": "김희수", "grade": 3, "gender": "남"}, {"name": "배성윤", "grade": 3, "gender": "남"}, {"name": "윤준성", "grade": 3, "gender": "남"}, {"name": "조강유", "grade": 3, "gender": "남"}],
    "3-3반": [{"name": "김재우", "grade": 3, "gender": "남"}, {"name": "유지우", "grade": 3, "gender": "남"}, {"name": "이승진", "grade": 3, "gender": "남"}, {"name": "조석준", "grade": 3, "gender": "남"}, {"name": "조주인", "grade": 3, "gender": "남"}],
    "3-4반": [{"name": "김세린", "grade": 3, "gender": "여"}, {"name": "양인아", "grade": 3, "gender": "여"}, {"name": "오은율", "grade": 3, "gender": "여"}, {"name": "오혜준", "grade": 3, "gender": "여"}],
    "3-5반": [{"name": "김다은", "grade": 3, "gender": "여"}, {"name": "원혜연", "grade": 3, "gender": "여"}, {"name": "이은형", "grade": 3, "gender": "여"}, {"name": "최가온", "grade": 3, "gender": "여"}],
    "3-6반": [{"name": "김주아", "grade": 3, "gender": "여"}, {"name": "김한나A", "grade": 3, "gender": "여"}, {"name": "박지연", "grade": 3, "gender": "여"}, {"name": "정로아", "grade": 3, "gender": "여"}],
    "3-7반": [{"name": "박사랑", "grade": 3, "gender": "여"}, {"name": "방지윤", "grade": 3, "gender": "여"}, {"name": "안해영", "grade": 3, "gender": "여"}, {"name": "이서은", "grade": 3, "gender": "여"}, {"name": "임태연", "grade": 3, "gender": "여"}],
    "3-8반": [{"name": "김한나B", "grade": 3, "gender": "여"}, {"name": "도희영", "grade": 3, "gender": "여"}, {"name": "백세빈", "grade": 3, "gender": "여"}, {"name": "장은빈", "grade": 3, "gender": "여"}],
  },
  UNASSIGNED: [{"name": "손나현", "grade": 2, "gender": "여"}, {"name": "형윤서", "grade": 2, "gender": "여"}, {"name": "박연지", "grade": 3, "gender": "여"}, {"name": "임현지", "grade": 3, "gender": "여"}, {"name": "조수빈", "grade": 3, "gender": "여"}],
  FAMILY_LEADERS: {"1": {"name": "송진우"}, "2": {"name": "심수희"}, "3": {"name": "조성만"}, "4": {"name": "이민희"}},
  JANGGYEOL: ["고예본", "손나현", "윤준성", "임현지", "조수빈", "박사랑", "김도연", "양인아", "형윤서"], // 장기결석 케어 — 교사 화면에만 표시
  ABROAD: ["신제인"], // 유학 중
  BIRTHDAYS: {"김윤종": "06-27", "김태정": "07-02", "김하랑": "04-16", "안예준": "03-25", "김이안": "06-16", "윤하민": "04-13", "최승겸": "04-23", "하의진": "04-27", "강호원": "10-07", "유재경": "06-25", "진태오": "01-02", "홍대양": "12-22", "김시온": "09-23", "양신희": "01-03", "조한샘": "06-24", "허연우": "04-19", "김다율": "11-21", "김세하": "06-23", "김주은": "10-10", "인라헬": "05-02", "나세연": "11-17", "유재은": "06-23", "윤채원": "09-19", "최하린": "03-25", "김도연": "10-02", "백소영": "10-17", "윤주하": "12-05", "차주아": "06-18", "김다민": "06-03", "박정우": "01-16", "방윤제": "05-15", "하은찬": "06-12", "김도진": "12-28", "김진솔": "11-28", "이승균": "06-11", "홍세진": "12-28", "김다니엘B": "05-22", "김민율": "02-27", "김윤우": "05-21", "조자연": "08-12", "나준명": "05-01", "류희정": "04-08", "이희승": "04-04", "한하람": "08-25", "강주원": "07-08", "오희민": "08-26", "이승찬": "10-04", "김은지": "04-13", "박나현": "11-06", "정세빈": "04-11", "최혜진": "03-07", "강유은": "05-13", "이시은": "10-31", "지소원": "11-02", "최가은": "09-12", "고예본": "04-05", "김리윤": "07-02", "김채원": "04-08", "신제인": "09-25", "기드림": "01-17", "박은빛": "06-22", "어해규": "12-03", "이희윤": "04-04", "박세은": "07-22", "서은지": "04-11", "유승아": "09-03", "김다윗": "06-02", "박서준": "09-14", "이민균": "05-10", "이준철": "07-06", "김수려": "11-30", "김희수": "12-14", "배성윤": "03-20", "윤준성": "03-02", "조강유": "09-26", "김재우": "04-20", "유지우": "08-03", "이승진": "02-21", "조석준": "04-13", "조주인": "06-22", "김세린": "01-17", "양인아": "10-08", "오은율": "10-31", "오혜준": "06-19", "김다은": "01-25", "원혜연": "09-22", "이은형": "07-03", "최가온": "05-11", "김주아": "06-27", "김한나A": "09-10", "박지연": "08-07", "정로아": "02-10", "박사랑": "06-02", "방지윤": "12-26", "안해영": "06-15", "이서은": "09-18", "임태연": "02-28", "김한나B": "12-14", "백세빈": "09-12", "장은빈": "04-30", "형윤서": "05-18", "박연지": "08-01", "임현지": "05-30"},
  TEACHER_BIRTHDAYS: {"이승엽": "01-07", "서현덕": "01-14", "두일형": "01-15", "최서영": "01-16", "이로아": "02-08", "우인숙": "02-11", "이희성": "02-16", "류혜승": "02-20", "서영석": "02-26", "하윤호": "03-04", "박유선": "03-09", "김주영": "03-14", "이경연": "03-24", "박채영": "03-27", "김혜진": "04-02", "이민희": "04-04", "김민서": "04-16", "김하철": "04-26", "홍수민": "05-02", "이효주": "05-20", "이상현": "05-23", "문보나": "06-02", "정원웅": "06-10", "김하진": "06-14", "송진우": "06-22", "이예림": "06-25", "박종식": "07-01", "정찬미": "07-03", "두나린": "07-05", "최규민": "07-09", "이지호": "07-25", "조성만": "08-21", "김지연": "09-03", "이일한": "09-04", "김광일": "09-15", "백인주": "09-19", "윤명언": "10-07", "홍정기": "10-10", "김영광": "10-31", "신동근": "11-02", "황재연": "11-07", "김동환": "11-15", "김유민": "11-16", "김무진": "11-22", "심수희": "11-30", "김예영": "12-01", "이다혜": "12-15", "박두태": "12-31"}, // 양력. 음력인 분은 2027년 날짜
  // 주일 섬김표: [주일, 기도(3학년), 봉독(2학년), 헌금위원 반(1학년)]. 원본은 교적 시트의 "2027년 주일 섬김표"
  SERVING: [
    ["2027-01-10", "이준철", "김다니엘B", "1-1반"],
    ["2027-01-17", "김다윗", "김다민", "1-1반"],
    ["2027-01-24", "박서준", "하은찬", "1-2반"],
    ["2027-01-31", "이민균", "홍세진", "1-2반"],
    ["2027-02-07", "김희수", "김도진", "1-3반"],
    ["2027-02-14", "배성윤", "이승균", "1-3반"],
    ["2027-02-21", "김수려", "김진솔", "1-4반"],
    ["2027-02-28", "조강유", "조자연", "1-4반"],
    ["2027-03-07", "조주인", "방윤제", "1-5반"],
    ["2027-03-14", "조석준", "김민율", "1-5반"],
    ["2027-03-21", "김재우", "김윤우", "1-6반"],
    ["2027-03-28", "이승진", "한하람", "1-6반"],
    ["2027-04-04", "유지우", "나준명", "1-7반"],
    ["2027-04-11", "김세린", "류희정", "1-7반"],
    ["2027-04-18", "오은율", "이희승", "1-1반"],
    ["2027-04-25", "오혜준", "오희민", "1-1반"],
    ["2027-05-02", "이은형", "이승찬", "1-2반"],
    ["2027-05-09", "원혜연", "강주원", "1-2반"],
    ["2027-05-16", "김다은", "박나현", "1-3반"],
    ["2027-05-23", "최가온", "김은지", "1-3반"],
    ["2027-05-30", "정로아", "박은빛", "1-3반"],
    ["2027-06-06", "김주아", "정세빈", "1-4반"],
    ["2027-06-13", "김한나A", "서은지", "1-4반"],
    ["2027-06-20", "방지윤", "최가은", "1-5반"],
    ["2027-06-27", "이서은", "강유은", "1-5반"],
    ["2027-07-04", "임태연", "지소원", "1-6반"],
    ["2027-07-11", "안해영", "이시은", "1-6반"],
    ["2027-07-18", "김한나B", "김리윤", "1-7반"],
    ["2027-07-25", "장은빈", "이희윤", "1-7반"],
    ["2027-08-01", "백세빈", "신제인", "1-1반"],
    ["2027-08-08", "이준철", "박세은", "1-1반"],
    ["2027-08-15", "김다윗", "최혜진", "1-2반"],
    ["2027-08-22", "박서준", "김채원", "1-2반"],
    ["2027-08-29", "이민균", "유승아", "1-2반"],
    ["2027-09-05", "김희수", "어해규", "1-3반"],
    ["2027-09-12", "배성윤", "기드림", "1-3반"],
    ["2027-09-19", "김수려", "김다니엘B", "1-4반"],
    ["2027-09-26", "조강유", "김다민", "1-4반"],
    ["2027-10-03", "조주인", "하은찬", "1-5반"],
    ["2027-10-10", "조석준", "홍세진", "1-5반"],
    ["2027-10-17", "김재우", "김도진", "1-6반"],
    ["2027-10-24", "이승진", "이승균", "1-6반"],
    ["2027-10-31", "유지우", "김진솔", "1-6반"],
    ["2027-11-07", "김세린", "조자연", "1-7반"],
    ["2027-11-14", "오은율", "방윤제", "1-7반"],
    ["2027-11-21", "오혜준", "김민율", "1-1반"],
    ["2027-11-28", "이은형", "김윤우", "1-1반"],
    ["2027-12-05", "원혜연", "한하람", "1-2반"],
    ["2027-12-12", "김다은", "나준명", "1-2반"],
    ["2027-12-19", "최가온", "류희정", "1-3반"],
    ["2027-12-26", "정로아", "이희승", "1-3반"],
  ],
};
// 관리자 페이지에서 추가한 분들(ms_roster). 로그인한 선생님의 기기에 받아 둔 것을 여기서 명단에 합친다. 위 명단에 옮겨 적으면 위의 것을 쓴다
MS.ADDED = new Set();
(function () {
  try {
    const r = JSON.parse(localStorage.getItem('roster') || 'null'); if (!r) return;
    const has = new Set(Object.values(MS.CELL_STUDENTS).flat().concat(MS.UNASSIGNED).map(s => s.name));
    r.students.forEach(s => { if (has.has(s.name)) return; (MS.CELL_STUDENTS[s.cls] || MS.UNASSIGNED).push({ name: s.name, grade: s.grade, gender: s.gender }); MS.ADDED.add(s.name); });
    r.teachers.forEach(t => { if (!MS.TEACHERS.some(x => x.name === t.name)) MS.TEACHERS.push({ name: t.name, role: t.role, team: t.team, cell: null, admin: false }); });
  } catch (e) { console.warn(e); }
})();
MS.ADMINS = MS.TEACHERS.filter(t => t.admin).map(t => t.name);
// 반의 그룹과 그룹 보조는 위 명단의 family를 따른다 (그룹을 바꿀 때는 선생님의 family만 고친다)
MS.CELL_FAMILY = {};
MS.CELL_ORDER.forEach(c => { MS.CELL_FAMILY[c] = (MS.TEACHERS.find(t => t.cell === c) || {}).family; });
MS.FAMILY_HELPERS = {};
MS.FAMILY_IDS.forEach(n => { MS.FAMILY_HELPERS[n] = MS.TEACHERS.filter(t => !t.cell && t.family === n).map(t => t.name); });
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
// 목회자 화면과 Home 전체 요약은 중등부에서는 부장님도 함께 본다 (2027-01-01). 호칭은 isPastor를 따른다
MS.seesPastorView = function (t) { return MS.isPastor(t) || (!!t && t.position === '부장'); };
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
