# 내수동 작은예수(중등부) 2026 시스템 — 핸드오프

> 새 Claude 세션에서 이어 작업할 때 가장 먼저 읽을 문서. 마지막 업데이트: 2026-11-01 (최초 구축) · 2026-12-22 새 테마
> 고등부 시스템(`../publish/`, repo Tommyseok/nsdhs-2026-h1)을 같은 기능·수준으로 복제한 중등부 버전. 고등부 HANDOFF.md에 각 페이지 상세 동작이 있음.

## 핵심
| 항목 | 값 |
|---|---|
| 로컬 폴더 | `/Users/madup/Work/Claude_Projects/Personal_2/Runners/publish-ms/` |
| 브랜딩 | "내수동 작은예수 2026" / 짧게 "작은예수 2026" · 로고 `logo.svg`(보라 십자가) · 홈화면 아이콘 녹색 "작은예수" |
| PIN | `ms2026@jesus` — `ms-data.js`의 `MS.PIN` + 각 페이지 `PRIVATE_KEY`/nav `KEY` 치환 |
| Supabase | 고등부와 같은 프로젝트 `hycwzggbgnimuuhporwf`(Pro 플랜). 테이블은 모두 `ms_` 접두(17개), 버킷 `ms-student-photos`·`ms-outing-photos`·`ms-lesson-files`. 정책은 고등부와 동일(anon SEL/INS/UPD, DELETE 미허용) |
| 로컬 미리보기 | `.claude/launch.json` → `publish-ms-static` (port 8844) |

## 고등부와 다른 점
- **명단 단일 원본 = `ms-data.js`** (전역 `MS`). 고등부처럼 페이지마다 명단을 복제하지 않음 → 명단 변경은 이 파일 한 곳만.
  재생성 원본: 엑셀 "2026년 중등부 반편성(새로운앱).xlsx"의 "2026년 하반기 반 편성표" 블록.
- `ms-data.js`가 `localStorage`/`sessionStorage` 키에 자동으로 `ms:` 접두를 붙임 (고등부와 같은 origin `tommyseok.github.io`라 로그인·교적부 코드가 섞이지 않게).
- 구조: 23반(1-1~1-10, 2-1~2-8, 3-1~3-5, 반 키는 '1-1반'), 반마다 교사 1명. 고등부 "대가족" = 중등부 **그룹 1~4**(코드 식별자 `family`는 그대로), "국장단" = **운영진**.
- 그룹 보조 교사(반 없음, 그룹 있음 16명)는 자기 그룹 반 전체를 열람·사진·아웃팅 게시 가능 (고등부에 없는 규칙).
- 출석 입력: 담당 반 교사 = 본인 반 + 같은 그룹 반 · **교역자·부장·총무(하윤호·최규민·박두태) = 전체 23반** (attendance.html `ALL_ACCESS`, position 기준).
- 관리자(운영진) 8명: 하윤호(전도사님, 담당 교역자)·최규민(부장)·박두태(총무)·Tommy(시스템 관리) + 그룹장 송진우(1)·심수희(2)·조성만(3)·이민희(4).
- 동명이인 김다니엘 → **김다니엘A**(3학년, 3-2반) / **김다니엘B**(1학년, 1-1반).
- 미배정 3명(박연지·김봄·윤서현): 학생 정보(students.html)에서만 '미배정'으로 표시, 전체 열람 권한자만 보임.
- 장결 7명·유학 1명: `MS.specialTag()` 배지, 교사 화면에만 (공개 편성표 미노출).
- `MS.TERM_START = '2026-11-01'`(시스템 도입 주일): 출석률 분모·예배위원 순환(23주)·공과 주차의 기준. 고등부의 1학기 historical 데이터 없음.
- 제외한 고등부 페이지: teachers(셀편성)·relations(관계도)·lineup-*·term3*·survey*·retreat. students.html이 학생 정보 허브 역할.

## 페이지
dashboard(Home) · pastor(담당 교역자만) · attendance(출석 입력) · attendance-overview(전체 출석·관리 필요 학생) · prayer(학생상황·기도) · students(학생 정보+교적부) · photos · admin(운영진) · council(운영진 포털) · lessons(공과) · worship-duty(예배위원) · outings · menu · assignments(공개 편성표, PIN 없음)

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
- 차례: `MS.DUTY.start`(11/1)부터 `MS.CELL_ORDER` 순서로 한 주 한 반. 담당이 바꾸거나 더한 반은 그 주 `class`에 쉼표로 저장.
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
