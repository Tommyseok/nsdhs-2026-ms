# 내수동 작은예수(중등부) 2026 시스템 — 핸드오프

> 새 Claude 세션에서 이어 작업할 때 가장 먼저 읽을 문서. 마지막 업데이트: 2026-11-01 (최초 구축) · 2026-12-22 새 테마
> 고등부 시스템(`../publish/`, repo Tommyseok/nsdhs-2026-h1)을 같은 기능·수준으로 복제한 중등부 버전. 고등부 HANDOFF.md에 각 페이지 상세 동작이 있음.

## 핵심
| 항목 | 값 |
|---|---|
| 로컬 폴더 | `/Users/madup/Work/Claude_Projects/Personal_2/Runners/publish-ms/` |
| 브랜딩 | "내수동 작은예수 2027" / 짧게 "작은예수 2027" · 로고 `logo.svg`(보라 십자가) · 홈화면 아이콘 녹색 "작은예수" |
| PIN | `ms2026@jesus` — `ms-data.js`의 `MS.PIN` + 각 페이지 `PRIVATE_KEY`/nav `KEY` 치환 |
| Supabase | 고등부와 같은 프로젝트 `hycwzggbgnimuuhporwf`(Pro 플랜). 테이블은 모두 `ms_` 접두(17개), 버킷 `ms-student-photos`·`ms-outing-photos`·`ms-lesson-files`. 정책은 고등부와 동일(anon SEL/INS/UPD, DELETE 미허용) |
| 로컬 미리보기 | `.claude/launch.json` → `publish-ms-static` (port 8844) |

## 고등부와 다른 점
- **명단 단일 원본 = `ms-data.js`** (전역 `MS`). 고등부처럼 페이지마다 명단을 복제하지 않음 → 명단 변경은 이 파일 한 곳만.
  재생성: 2027년 편성은 `../project/active/ms-system/read_2027.py` → `build_2027.cjs` (지난 명단 `ms-data-2026.js`와 대조해 학년을 올림).
- `ms-data.js`가 `localStorage`/`sessionStorage` 키에 자동으로 `ms:` 접두를 붙임 (고등부와 같은 origin `tommyseok.github.io`라 로그인·교적부 코드가 섞이지 않게).
- 구조(2027): 25반(1-1~1-7, 2-1~2-10, 3-1~3-8, 반 키는 '1-1반'), 반마다 교사 1명. 남자반은 1-1~1-3, 2-1~2-5, 3-1~3-3, 나머지는 여자반. 고등부 "대가족" = 중등부 **그룹 1~4**(코드 식별자 `family`는 그대로), "국장단" = **운영진**.
- 그룹 보조 교사(반 없음, 그룹 있음)는 자기 그룹 반 전체를 열람·사진·아웃팅 게시 가능 (고등부에 없는 규칙).
- 출석 입력: 담당 반 교사 = 본인 반 + 같은 그룹 반 · **교역자·부장·총무(하윤호·최규민·박두태) = 전체 반** (attendance.html `ALL_ACCESS`, position 기준).
- 관리자(운영진) 8명: 하윤호(전도사님, 담당 교역자)·최규민(부장)·박두태(총무)·Tommy(시스템 관리) + 그룹장 송진우(1)·심수희(2)·조성만(3)·이민희(4).
- 김다니엘(2-3반)은 이름이 **김다니엘B**로 저장돼 있다(출석·교적부 키). A는 졸업했지만 이름을 바꾸려면 서버 기록도 함께 바꿔야 한다. 김한나A(3-6)·김한나B(3-8)는 그대로.
- 미배정 7명(손나현·형윤서·임현지·조수빈·박연지·윤서현·김봄): 학생 정보(students.html)에서만 '미배정'으로 표시, 전체 열람 권한자만 보임.
- 장결 6명·유학 1명: `MS.specialTag()` 배지, 교사 화면에만 (공개 편성표 미노출).
- `MS.TERM_START = '2027-01-03'`(2027년 첫 주일): 누적 출석률 분모·주차별 표·공과 주차의 기준. 2026년 출석(9/6~12/27)은 `ms_attendance`에 그대로 있고 최근 4주·연속 결석 계산에는 이어진다.
- 제외한 고등부 페이지: teachers(셀편성)·relations(관계도)·lineup-*·term3*·survey*·retreat. students.html이 학생 정보 허브 역할.

## 페이지
dashboard(Home) · pastor(담당 교역자·부장) · attendance(출석 입력) · attendance-overview(전체 출석·관리 필요 학생) · prayer(학생상황·기도) · students(학생 정보+교적부) · photos · admin(운영진) · council(운영진 포털) · lessons(공과) · worship-duty(예배위원) · outings · menu · assignments(공개 편성표, PIN 없음)

## 🔒 교적부(연락처) — vault
- 연락처·주소·부모 정보는 **절대 repo에 평문으로 넣지 말 것**. `ms_student_vault`에 AES-GCM 암호문만 저장 (salt `nsdhs-ms-vault-2026`, PBKDF2 150k — 고등부와 다른 salt).
- 2026-11-01 최초 업로드 완료(104명 + __check__). 재업로드: 리포 밖 로컬 도구 `../ms-vault-import.py "<엑셀 경로>"` — 실행 시 뜨는 입력 창에서 교적부 코드 입력(로그 미노출), 104명 + `__check__` 업로드 후 복호화 재검증. 코드 값은 대화·문서·커밋 어디에도 남기지 말 것.

## 남은 일 / 주의
- 배포 완료: repo Tommyseok/nsdhs-2026-ms → https://tommyseok.github.io/nsdhs-2026-ms/ (push는 Tommyseok 계정, 고등부와 동일 절차)
- 공과 제목·내용은 DB가 비어 있어 관리자가 처음 입력해야 Home 카드에 보임 (lessons.html 편집 화면에 제목 입력칸 추가됨).
- 고등부 attendance-overview.html `recentWeeks()`의 `toISOString()` 날짜 밀림 버그는 중등부에서만 수정됨 (고등부는 미수정).

## 2026-12-22 새 테마(낙서 그림)
- 화면 틀은 고등부 새 디자인(12/22)을 옮겨 오고, 명단·권한은 `ms-data.js` 그대로. 고등부 커밋과 중등부 수정을 3-way 병합해서 만들었다(기준 9c7f706).
- 공통 파일: `assets/ms.css`(기본) → `assets/ms-theme.css`(색·손글씨 제목, 색은 맨 위 변수) → 페이지 `<style>` → `assets/ms-pages.css`. 메뉴는 `assets/ms-nav.js` 한 곳(페이지마다 복사하던 옛 메뉴 없음).
- `assets/doodle.js`: 직접 그린 그림. `Doodle.look(이름)` 학생마다 정해진 캐릭터, `Doodle.yard(칸, 목록)` 출석하면 색칠, `RunFaces.by` 사진 없는 학생 얼굴, `RunIcons.svg` 메뉴 그림. 큰 그림은 `assets/art/*.webp`.
- 앱: `manifest.webmanifest`, `sw.js`(VERSION `littlejesus-v1`), `install.html`, `offline.html`. 공통 파일을 고치면 `?v=`와 sw VERSION을 같이 올린다. 고등부와 주소가 같아서 sw는 `littlejesus-` 저장본만 지운다.
- 일부러 뺀 고등부 기능: 카카오 로그인·승인, 휴대폰 알림, 목회자 화면, 예배위원 단계, 수련회 배너. **고등부 알림 함수(`functions/v1/push`)를 중등부에서 부르면 고등부 선생님에게 간다. 붙일 때는 중등부용으로 따로 만들 것.**
- 새해 반 편성: `ms-data.js`만 바꾸면 전 화면에 반영(반·교사·학생·TERM_START).

## 2026-12-22 주일 저녁 출석 알림
- 매주 일요일 18:00(한국). 그 주 출석이 한 건도 없는 반의, 알림을 켠 담임 선생님에게만 "오늘 출석이 아직 없어요". 같은 주에 두 번 가지 않는다.
- 서버 함수 `ms-push`(소스 `../project/active/ms-push/index.ts`), 테이블 `ms_push_subscriptions`·`ms_push_config`·`ms_push_log`, 예약 작업 `ms-push-attendance-reminder`. 고등부 `push`와 모두 따로다.
- 발송은 예약 작업만 아는 열쇠(`ms_push_config.cron_key`)가 있어야 된다. 값은 어디에도 적지 말 것. 시험은 SQL에서 `net.http_post`로 `{"action":"reminder","dry":true,"week":"YYYY-MM-DD"}`(보낼 반만 계산).
- 켜는 곳: Home 안내 칸(담임만, 닫으면 다시 안 나옴)과 전체 메뉴 아래. 아이폰은 홈 화면 앱에서만 켤 수 있다.
- 잠시 멈추기: `select cron.alter_job((select jobid from cron.job where jobname='ms-push-attendance-reminder'), active := false);`

## 예배위원 진행 단계 (2026-12-22)
- 규칙은 `assets/ms-duty.js` 한 곳. worship-duty.html과 Home이 함께 쓴다. 기도 1명·헌금 2명(ROLES).
- 단계: 부탁(asked_at) → 봉사자 정함(confirmed) → 최종 확인(final_at, final_by) → 알림(told_at). `ms_worship_duty`에 열 4개 추가(마이그레이션 `ms_worship_duty_steps`).
- 차례: `MS.DUTY.start`(2027-01-03, 1-1반)부터 `MS.CELL_ORDER` 순서로 한 주 한 반. 담당이 바꾸거나 더한 반은 그 주 `class`에 쉼표로 저장.
- 담당 선생님: `ms-data.js`의 `MS.DUTY.leads`. 이름을 바꾸면 끝. 정하기·최종 확인은 그 주 담임과 담당만 할 수 있다.
- 달 라인업을 보낸 표시는 id `M2027-01` 같은 행으로 남는다.
- 자동 알림은 없다. 담당이 카톡 공유로 부탁한다.

## 목회자 화면 (2026-12-22)
- `pastor.html` + `assets/ms-pastor.js`(계산) + 교역자 Home 요약(`renderPastorSummary`). `MS.isPastor`(position이 목사님·전도사님)인 사람만 보이고, 아니면 학생 데이터를 조회하지 않는다.
- 챙길 아이: 최근 4주 안 긴급 글, 최근 6주 안에서 입력한 주만 세어 2주 이상 이어진 결석, 2주 안 새 메모. 장결·유학은 결석에서 뺀다.
- 이름 선택 + 접근 코드로 들어오는 구조라 화면을 가리는 수준이다. 연락처·메모는 교적부 코드가 있어야 열린다.

## 움직이는 그림 (2026-12-22)
- `assets/art/*-move.webp`(hero·trio·pray·pastor, 16프레임). 멈춘 `*.webp`는 움직임 줄이기를 켠 휴대폰과 첫 화면용이니 지우지 말 것.
- Home은 멈춘 그림을 먼저 보이고 움직이는 그림을 다 받으면 바꾼다. 나머지는 `<picture>`.
- 다시 만들기: `project/active/ms-theme/art_move.cjs`(프레임) → `art_move_pack.py`(묶기, Pillow).
- `Doodle.yard`: 누르면 폴짝(ms-pop), 반 모두 출석하면 차례로 두 번 뛴다(ms-cheer).

## 2027년 반 편성 (2027-01-01)
- 반의 그룹(`MS.CELL_FAMILY`)과 그룹 보조(`MS.FAMILY_HELPERS`)는 이제 `TEACHERS`의 `family`에서 저절로 나온다. 그룹을 바꿀 때는 선생님의 `family`만 고친다.
- 엑셀에는 그룹이 없어서 담임의 지난 그룹을 따랐다. 새 담임 김하철(2-2)·이경연(3-8)은 4그룹으로 임시.
- 백인주·정원웅·이예림은 반 없는 교사로 남겨 둠(명단에서 빼면 바로 로그아웃된다).
- 반 이름은 해마다 다른 아이들을 가리킨다. 지난 기록을 볼 때 기록의 `cell`로 판단하지 말고 학생 이름으로 볼 것(`ms-pastor.js` `cellEntered`).
- 1학년 28명과 도희영(3-8)은 생일·연락처가 없다.
- 목회자 화면·Home 전체 요약은 담당 교역자와 부장이 본다(`MS.seesPastorView`). 총무는 안 보임. 2027-01-01 사용자 결정, 중등부만.

## 2027-01-01 네 칸 메뉴와 섬김표
- 아래 메뉴는 홈·학생·선생님·일정. 홈(`dashboard.html`)이 바로 출석 입력이고 `attendance.html`은 홈으로 넘긴다
- 명단·생일·선생님 섬김·주일 섬김표(`MS.SERVING`)는 `ms-data.js` 한 곳. `worship-duty.html`은 섬김표 화면으로 바뀌었고 `ms_worship_duty` 표와 `assets/ms-duty.js`는 쓰지 않는다
- 카카오 로그인은 아직 꺼 두었다(`assets/ms-auth.js`의 `has()`). 비고와 연락처는 이 저장소에 적지 않는다
- 홈 맨 위는 "작은예수 중등부 다 모였나요?"와 교회 그림(종이 울리고 아이들이 뛴다). 사용자 요청으로 계속 둔다. 학생을 누르면 그 줄이 화면 위쪽으로 올라온다(`rise`)
- 화면 왼쪽 위 로고는 "내수동 교회 중등부 / Little Jesus"(The 없이). 앱 이름과 탭 제목은 작은예수 그대로

## 2027-01-01 카카오 로그인과 새 홈 (littlejesus-v12)
- 카카오 로그인을 켰다. 선생님 승인은 Tommy가 `logins.html`에서 한다. 접근 코드로 들어오는 길도 그대로 있다
- 저장소는 `ms_private` 스키마와 `ms_*` 함수. 고등부 `hs_*`와 따로다. 이야기, 안부, 연락처, 비고는 로그인한 사람에게만 저장소가 골라 보낸다
- 홈: 교회 그림, 선생님 안부, 우리 반 배너, 일정. 출석은 `attendance.html`(학생 탭 첫 칸), 학생 정보는 `students.html`
- 선생님 탭: 교회 앞에 선생님들이 모인 그림. 러너스 트랙 모양은 쓰지 않는다
- 연락처와 비고는 저장소에만 둔다. 이 폴더(공개)에는 적지 않는다
