# DESIGN.md

본 사이트의 시각·구조 결정에 대한 단일 출처(SoT). 모든 UI PR은 이 문서의 원칙·토큰·컴포넌트 가이드를 따른다. 충돌 시 본 문서가 우선하며, 변경은 별도 PR로 본 문서를 먼저 갱신한 뒤 적용한다.

## 0. 영감 (Why HN-inspired + Agent-readable)

**브랜드**: `THNKR`

[Hacker News](https://news.ycombinator.com/)의 디자인 원칙을 차용한다:

- 화면 단위 면적당 최대한 많은 정보
- 텍스트가 일하고, 장식은 빠진다
- 카드·그림자·그라데이션·아이콘은 군더더기
- 색은 의미가 있을 때만, 그 외는 회색 계조
- 즉각적인 인터랙션 (애니메이션 없음)
- 시스템/웹 안전 폰트 — 다운로드 비용 최소화

본 사이트는 개인 블로그/이력이라 HN보다 조금 더 가독성을 챙기되(특히 한글), 위 정신은 그대로 유지한다.

**HN 화면과의 대조 (의도된 차이)**

| 항목 | HN | THNKR |
| --- | --- | --- |
| 헤더 색 | 오렌지 #ff6600 바 | iTerm2 `Apple System Colors Light` 팔레트 (현재 `#feffff` near-white) |
| 배경 | 크림 #f6f6ef | iTerm2 `Background Color` (현재 `#feffff`) |
| 폰트 | Verdana 10pt | 본문은 Kiwi Maru (Latin) + Pretendard Variable (한글), 코드는 Geist Mono |
| 본문 폭 | 거의 풀폭 | `max-w-3xl` 단일 컬럼 |
| 업보트 화살표 | `▲` 텍스트 | 없음 (개인 블로그라 투표가 없다) |
| 글 목록 패턴 | `1. ▲ Title (domain)` + submeta | `Title (domain)` + 메타 한 줄 (번호 매김은 선택) |
| nav 구분자 | pipe `\|` | pipe `\|` 또는 가운데 점 `·` |

**Agent-readable 설계**

LLM 기반 검색·요약·코딩 에이전트가 본 사이트와 본 저장소를 정확히 파싱하도록 설계한다.

- 시맨틱 HTML (`<article>`, `<time datetime>`, `<nav>`, `<main>`, h1~h3 1회씩 의미 있게)
- 컨텐츠는 모두 plain `.md` (Phase 2.2 마이그레이션 완료). MDX/JSX 안 씀
- JS-only 컨텐츠 금지. JS 없이도 모든 정보가 HTML로 노출
- `/llms.txt`, `/llms-full.txt`로 사이트 인덱스/본문을 평문으로 공급 (Phase 6 작업)
- JSON-LD (`Person`, `BlogPosting`, `BreadcrumbList`) 일관 적용 (Phase 5 작업)
- 결과: HN의 텍스트 중심 미학과 LLM/에이전트 친화성이 동일한 디자인 결정으로 수렴한다

**디자인 피드백 워크플로 — [Agentation](https://www.agentation.com/)**

UI 미세 조정은 사람의 시각 판단이 필요하다. 모호한 자연어 지시("좀 더 빡빡하게")보다 구조화된 피드백이 에이전트(Claude Code 등)에게 훨씬 잘 전달된다. 이 저장소의 디자인 이터레이션은 다음 원칙을 따른다.

- **Specificity** — "Button text unclear" > "fix this"
- **Atomicity** — 한 어노테이션 = 한 이슈
- **Context** — 기대 동작 vs 실제 동작을 함께 적는다

Agentation은 위 원칙을 자동화한다: 라이브 사이트에서 요소를 클릭 → 노트 추가 → CSS 셀렉터, 파일 경로, 컴포넌트 계층, computed style이 포함된 구조화 출력 생성 → MCP로 Claude Code에 전달. 본 저장소에서 UI 변경을 요청할 때 권장 입력 경로다 (`docs/agentation.md` 참조).

## 1. 핵심 원칙

1. **Readability before density** — 작성자가 지식을 다시 찾아 이해하고 적용하는 읽기 흐름을 우선한다. 목록과 메뉴는 간결하게 유지하고, 본문에는 충분한 글자 크기와 문단 간격을 둔다.
2. **Text-first** — 의미는 단어와 시맨틱 HTML로 전달한다. 장식용 아이콘·이모지·일러스트는 쓰지 않는다. 이해에 필요한 설명 그림은 해당 문단 가까이에 배치하고 대체 설명·결론을 담은 캡션을 붙인다.
3. **Minimal chrome** — 카드, 큰 라운드, 박스 그림자, 그라데이션, 블러 배경 금지.
4. **Single iTerm2-sourced palette** — 컬러는 `src/styles/themes/<name>.itermcolors`를 단일 출처로 사용. 빌드 시 `pnpm theme:gen`이 CSS 변수로 변환. 라이트/다크 토글 없이 **단일 테마**. 현재 채택: `Apple System Colors Light` (macOS 시스템 컬러 light variant). 스크립트가 배경 luminance를 보고 `color-scheme: light/dark`를 자동 결정.
5. **현재 서체 유지** — 본문의 라틴 글리프는 Kiwi Maru, 한글은 Pretendard Variable을 사용한다. 코드와 CV의 mono 스택은 Geist Mono + Pretendard Variable이다. 모두 self-hosted하며 글리프별 폴백을 사용한다.
6. **No motion** — `transition`/`animation` 사용 금지. 단, 텍스트 색 전환(`transition-colors`)과 포커스 링은 허용.
7. **Predictable single column** — 모든 페이지 본문 최대 폭 동일(`max-w-3xl` ≈ 48rem). 모바일/데스크톱 동일 레이아웃, 폰트 크기만 미세 조정.
8. **Agent-readable** — 시맨틱 HTML + plain `.md` 본문 + JSON-LD + `llms.txt`. JS 없이도 컨텐츠 100% 노출.

## 2. 토큰

`src/styles/global.css`의 `@theme` 블록과 1:1 매핑된다.

### 컬러 — 단일 테마, iTerm2에서 생성

소스: `src/styles/themes/AppleSystemColorsLight.itermcolors`. 빌드 직전 `scripts/iterm-to-css.ts`가 파싱해 `src/styles/theme.generated.css`로 변환. 그 결과 `:root`에 정의되어 모든 페이지에 적용.

| Token | Source iTerm key | Current value | 용도 |
| --- | --- | --- | --- |
| `--color-background` | `Background Color` | `#feffff` | 페이지 배경 (거의 순백) |
| `--color-foreground` | `Foreground Color` | `#000000` | 본문 텍스트 |
| `--color-muted` | `Ansi 8 Color` | `#464646` | 메타·캡션·비활성 텍스트 |
| `--color-border` | `Ansi 7 Color` | `#98989d` | 보더, 구분선 |
| `--color-surface` | `Selection Color` | `#b4d7ff` | 코드블록 / 인라인 코드 배경 (macOS 셀렉션 라이트 블루 — 튀어 보이면 매핑 변경 후보) |
| `--color-accent` | `Cursor Color` | `#98989d` | (선택) 액센트 — 본 디자인에서는 사용 안 함 |
| `--color-link` | `Link Color` | `#5a9af8` | (선택) 링크 색 — 본 디자인은 foreground+밑줄 사용 |

`color-scheme`은 generated CSS에서 자동 결정 (Background luminance > 0.5 → `light`, 아니면 `dark`).

전체 iTerm 팔레트는 `--iterm-*` 변수로도 노출되어 추후 액센트가 필요해지면 즉시 참조 가능.

### 라이트/다크 토글 없음

단일 테마. 페이지 전체가 항상 같은 컬러로 표시. 토글 인프라(`ThemeToggle.astro`, `theme.ts`, 관련 테스트, no-flash 스크립트)는 모두 제거.

### 타이포그래피 — 본문과 코드

현재 구현의 본문 서체를 유지하며 코드·CV와 스택을 구분한다.

- **본문 스택**: `"Kiwi Maru", "Pretendard Variable", ui-sans-serif, system-ui, sans-serif`
- **코드·CV 스택**: `"Geist Mono", "Pretendard Variable", ui-monospace, monospace`
- **사이트 기준 크기**: 14px. 메뉴와 목록의 밀도는 이 기준을 사용한다.
- **문서 본문**: 16px / line-height 1.8 / 최대 42em. 한글 문단을 연속해서 읽는 크기와 폭이다.
- **메타**: `text-sm` / muted color
- **본문 헤딩**: H1 1.625× / H2 1.375× / H3 1.125× / H4 이하 1× (본문 16px 기준 26 / 22 / 18 / 16px)
- **본문 간격**: 문단 상하 0.8em, 목록 항목 상하 0.3em. 크기와 여백으로 제목 단계와 문단 경계를 구분한다.
- **모바일 확대**: 브라우저 확대를 허용한다. viewport에서 최대 배율과 사용자 확대를 제한하지 않는다.
- **코드 (인라인 + 블록)**: 동일 스택 / `color-mix(fg 10%, transparent)` 배경 / 보더·라운드 없음

### 스페이싱

| 값 | 용도 |
| --- | --- |
| `py-2` ~ `py-3` | Header / Footer 내부 |
| `py-8` ~ `py-10` | Main 컨테이너 위/아래 |
| `gap-1.5` ~ `gap-2` | 메타 행 (날짜·태그·읽기시간) |
| `mt-6` ~ `mt-8` | 섹션 간격 |

Tailwind의 `space-y-12+`, `py-16+` 같은 큰 여백은 지양한다. 한 화면에 더 들어가게.

## 3. 컴포넌트 가이드

### Header (HN-inspired)

- 한 줄. `border-b border-border`, 좌: 브랜드 `THNKR` (`text-foreground font-medium`) + pipe-separated nav. 테마 토글 없음
- 브랜드: `THNKR` 텍스트만. 로고 아이콘 없음. 호버 효과 없음
- 네비 구분자: HN처럼 pipe `|` 또는 가운데 점 `·` — 둘 중 하나 일관 사용
- 네비 링크: 비활성 `text-muted`, 활성 `text-foreground`. 밑줄·박스 X
- 모바일에서도 햄버거 없이 동일 한 줄(공간 부족하면 nav를 두 줄로 wrap)

### Footer

- 한 줄. `border-t border-border`, `text-sm text-muted`
- 내용: 저작권/연도. 소셜 아이콘 X (필요하면 텍스트 링크, 본문 링크 규칙 적용)

### 글 목록 항목 (post list row, HN-inspired)

HN의 `1. ▲ Title (domain)` + submeta 구조를 차용하되 화살표·번호는 생략.

**구조 (HTML 의사 코드)**

```html
<li>
  <a class="title">제목</a>
  <span class="muted">(domain.com)</span>  <!-- 외부 링크일 때만 -->
  <div class="meta">
    <time>2026-05-18</time>
    <span> · </span>
    <span>5 min</span>
    <span> · </span>
    <a>tag1</a>, <a>tag2</a>
  </div>
</li>
```

**규칙**

- 카드 금지. flat list, 한 줄 + 하위 메타 줄
- title: `text-foreground` + 호버 시 `underline` (본문 링크 규칙)
- 외부 도메인은 title 뒤 `(domain.com)`을 `text-muted text-sm` 으로
- 메타 줄(날짜·readingTime·태그)은 `text-muted text-sm`, 구분자 가운데 점(`·`) 또는 pipe(`|`)
- 항목 간 간격 `space-y-3` 정도 (HN의 거의 0에 가까운 간격은 한글에선 너무 빡빡)
- 번호 매김(`1.`)은 옵션 — `<ol>` 사용 시 `list-decimal` 으로 자연스럽게 표시

### 글 상세 (post page)

- 헤더 영역: `H1` 제목 + 메타 한 줄(`pubDate · readingTime · tags`)
- 본문은 `prose` (Tailwind typography)에 다음 오버라이드:
  - 헤딩 위 여백 축소
  - `prose-pre`: `border border-border`, `bg-surface`
  - `prose-code`: 인라인 코드는 `border border-border`, 작은 가로 패딩, `bg-surface`
  - 인용은 좌측 보더 + `text-muted`
  - `prose-a`: 본문 링크 규칙 (아래)

### 설명 그림과 읽기 순서 (A 방향, 2026-10-26)

Posts·Inbox는 기존 본문의 논증 순서에 필요한 그림을 붙인다. 도입의 질문과 핵심 답이 요약 역할을 하므로 frontmatter summary를 별도 색상 요약 상자로 반복 출력하지 않는다. 절이 3개 이상이면 같은 컬럼 안에서 짧은 목차를 제공한다.

- 본문은 `##`부터 시작한다. 기존 `#` 본문은 렌더러가 전체 계층을 한 단계 낮추되, 이미 `##`로 시작하는 문서는 유지한다.
- 한 그림에는 주요 변화 하나를 둔다. 그림 안에 대상을 직접 적고, 본문과 캡션에 적용 조건·설명용 가정·실제 결과 여부를 구분한다.
- 여러 관계를 나타내는 도식은 관계별 선 모양을 구분한 Mermaid를 사용한다. 단순한 상태 비교는 SVG를 사용할 수 있다.
- 좁은 화면에는 도식의 순서를 세로로 바꾸고 글자를 읽을 수 있는 크기로 유지한다. 모든 핵심 정보는 본문에도 남겨 JavaScript나 그림 로딩에 의존하지 않는다.
- 목록 제목을 글자 수로 자르지 않는다. 한글 설명문은 강제 양쪽 정렬 없이 읽는다.
- 새 읽기 스타일은 `.reading-article`에 한정한다. CV·DocumentLayout 및 Labs 앱의 고유 스타일은 변경하지 않는다.

### 문서 페이지 (CV / DocumentLayout)

CV·이력 문서는 "타자기로 친 인쇄물" 미학을 **타이포·레이아웃만으로** 낸다. 종이 질감·그림자·테두리 프레임 같은 스큐어모피즘은 §4 안티패턴이라 쓰지 않는다. Geist Mono(라틴) + Pretendard(한글) 단일 스택을 그대로 사용한다.

- **카드 금지** — 항목별 배경 틴트/박스 없이 평면 텍스트. (기존 `bg-foreground/[0.025]` 카드는 제거됨)
- **기간은 우측 tabular 컬럼** — 각 항목 제목 줄 오른쪽에 `period`를 `text-xs text-muted tabular-nums`로 정렬해 타이핑 문서처럼 열을 맞춘다.
- **메타 서브라인** — role · (단일 title) · ※ect는 제목 아래 한 줄(`text-xs text-muted`).
- **콘텐츠 라벨** — What/How/Impact 등 블록 라벨은 `text-xs font-semibold uppercase tracking-wide text-muted`. 영문은 대문자 타입 라벨로, 한글 라벨은 대문자 변환이 no-op이라 그대로 표시된다.
- **본문은 foreground, 메타는 muted** — 서술/불릿 본문은 잉크(foreground), 라벨·역할·기간·부제는 muted로 위계를 준다. 불릿은 `-` 마커 + `grid-cols-[1ch_1fr]` 행잉 인덴트.
- **밀도** — 본문 블록이 없는 항목(경력·학력)은 `mt-2`로 촘촘하게, 본문이 있는 항목(프로젝트)은 `mt-16`로 분리. 섹션 간격은 `mt-[4.45rem]`.
- **구분선 없음** — 이름(레터헤드) 아래·섹션 제목 아래 `border-b`를 쓰지 않는다. 위계는 크기·굵기·여백으로만 준다.

### 링크 — **본 사이트의 단일 규칙**

색이 아닌 **밑줄**로 링크임을 표시한다. 모든 본문 링크에 동일 적용.

- 색: `text-foreground` (본문과 동일)
- 밑줄: 기본 `underline` + `underline-offset-2` + `decoration-from-font` (혹은 `decoration-1`)
- 호버: `decoration-2` (밑줄 두꺼움) 또는 단순히 그대로 — 색 변화 없음
- 방문 후: 색 변화 없음 (회색만 쓰므로 구분할 색이 없다 — 의도된 단순화)
- 외부 링크: 새 탭 (`target=_blank rel=noopener noreferrer`) — Phase 2.3 `rehype-external-links`가 자동 적용. 외부 표시 아이콘은 추가하지 않는다

**예외 (밑줄 없는 링크):**
- Header 브랜드 링크 (사이트 이름이라 명확)
- Header 네비 링크 (위치가 명확하고 색 대비로 충분)
- 글 목록의 메타 부분에 들어가는 부가 링크 (호버 시에만 밑줄)

### 태그

- pill/chip 금지. `#tagname` 텍스트 + 사이 간격만
- 태그 링크: 본문 링크 규칙 적용 (밑줄)

### 코드 하이라이트

- Shiki dual theme (`github-light` / `github-dark`)
- `prose-pre`에 1px 보더, `wrap: true` (수평 스크롤 대신 줄바꿈)

## 4. 안티패턴 (명시적 금지)

- `shadow-lg`, `shadow-xl`, `shadow-2xl` — 어떤 그림자도 사용 금지(`shadow-sm`도 일반 컴포넌트에는 금지; 코드블록 등 한정적)
- `rounded-2xl`, `rounded-3xl`, `rounded-full` (단, 버튼/아바타 등 의미 있는 경우 제외)
- `bg-gradient-*`, `from-*`, `to-*`
- `backdrop-blur-*`
- `animate-*`, 모든 `transition-transform`, `transition-all`, `scale-*` 호버 효과
- 이모지·아이콘으로 의미 전달 (텍스트로 대체. SVG 로고는 헤더에서 단 1회 가능)
- 카드 컨테이너(`bg-surface rounded shadow border` 조합)
- 큰 히어로 섹션 (배너 이미지 + 큰 헤딩 + CTA 버튼)
- `text-7xl+` 큰 타이포
- 호버 시 확대·회전·페이드

허용되는 모션은 **링크·버튼의 색 전환 (`transition-colors`)** 과 **포커스 링** 뿐이다.

## 5. 과거 변경 기록

아래는 이전 작업의 기록이다. 현행 크기·서체·색·컴포넌트 규정은 §1–3을 따른다.

### 완료 (커밋됨)

- `--color-accent` 제거, `--color-surface` light `#f4f4f5`로 변경
- Header `py-3` / Footer `py-4` / Main `py-8` 밀도 조정
- Header 브랜드 hover 제거
- prose 오버라이드 unlayered로 cascade 정렬 (헤딩 축소·링크 색 통일)
- Tailwind `@source not` 으로 안티패턴 클래스명 유출 차단

### 신규 (이번 PR에서 적용)

- **브랜드 `khw1031` → `THNKR`** — Header 브랜드 텍스트, 레이아웃 기본 title, og:site_name, Footer 저작권, 홈 페이지 h1 / title prop, e2e 기대 텍스트
- **`--font-display` 하이브리드 스택** — `"Geist Mono", "Pretendard Variable", ui-monospace, SFMono-Regular, "SF Mono", Menlo, Monaco, Consolas, monospace`. Pretendard는 dynamic-subset CSS로 unicode-range 기반 분할 로딩
- **본문 기본 폰트 사이즈 15px** — body에서 `font-size: 15px` 명시 (mono는 sans 16px보다 시각적으로 크다)
- prose 헤딩 스케일 mono용으로 축소 (1.4× / 1.2× / 1.1×)

## 6. 변경 절차

1. 본 문서를 먼저 PR로 갱신한다 (Why + What).
2. 동일 PR 또는 후속 PR로 토큰/컴포넌트 적용을 푸시한다.
3. 라이브에서 비주얼 회귀를 눈으로 확인한다.
4. 충돌하는 코드가 발견되면 (예: 어딘가에 `shadow-lg`가 들어옴) DESIGN.md를 인용하며 거절한다.

### 6.1 컬러 테마 교체 워크플로

1. 새 `.itermcolors` 파일을 `src/styles/themes/` 아래에 배치 (iterm2colorschemes.com 등에서 다운로드)
2. `scripts/iterm-to-css.ts`의 `SOURCE` 상수를 새 파일 경로로 변경
3. `pnpm theme:gen` 실행 → `src/styles/theme.generated.css` 갱신
4. (필요 시) `scripts/iterm-to-css.ts`의 `TOKEN_MAP` 매핑 조정. 기본 매핑:
   - `Background Color` → `--color-background`
   - `Foreground Color` → `--color-foreground`
   - `Ansi 8 Color` → `--color-muted`
   - `Ansi 7 Color` → `--color-border`
   - `Selection Color` → `--color-surface`
   - `Cursor Color` → `--color-accent` (참조용)
   - `Link Color` → `--color-link` (참조용)
5. `pnpm build`로 시각 확인, 커밋

각 빌드 직전 `prebuild` 훅이 자동으로 `theme:gen`을 실행하므로 generated 파일이 항상 최신이다.

## 7. 가드 (선택, Phase 9에서 강화)

빌드 산출물 `dist/**/*.html`에 대해 안티패턴 클래스가 0건임을 보장하는 정적 스캔 테스트 (`tests/design-guard.test.ts`) 추가 후보. Phase 9 성능/접근성 작업과 함께 도입.
