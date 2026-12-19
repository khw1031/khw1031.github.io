# 개인 지식 정리 공간의 현재 기능

작성자의 지식 정리를 최우선으로 둔다. 작성자와 열람자는 같은 사람이며, 외부 유입은 부수 효과다. 기능의 필요성과 우선순위는 작성자의 지식 정리에 주는 도움을 기준으로 검토한다.

이 문서는 저장소에 구현된 동작과 인터뷰에서 확정된 판단을 기록한다. 용어 정의는 [GLOSSARY.md](../GLOSSARY.md)에 둔다. 운영 반영 상태는 해당 커밋의 Deploy 워크플로 결과로 확인한다.

2026-10-06에 기존 지식 문서 239개(Inbox 235개, Sources 4개)를 `~/notepad/agents`로 이동했다. 로컬 전용 문서 2개도 포함하며, CV 경력 자료는 이동 대상에서 제외했다. 현재 사이트의 Posts·Inbox 문서는 모두 0개다. Sources 공간은 제거했다.

## 현재 제공하는 공간

| 공간 | 현재 동작 | 코드 근거 |
| --- | --- | --- |
| 홈 | 소개, Posts 최근 10건, 검색과 archive 이동 | [index.astro](../src/pages/index.astro) |
| Posts | 10건 단위 목록, 글 본문, 발행일과 읽기 시간, 태그 링크 | [목록 페이지](../src/pages/posts/[...page].astro), [PostLayout](../src/layouts/PostLayout.astro) |
| Inbox | 주제·개념별 지식 문서의 목록과 본문, 핵심요약과 문서 식별자 | [목록 페이지](../src/pages/inbox/[...page].astro), [PostLayout](../src/layouts/PostLayout.astro) |
| CV | 경력·프로젝트·학력 등의 이력서, 경력 기간 계산과 Markdown 복사 | [cv.astro](../src/pages/cv.astro), [cv.md.ts](../src/pages/cv.md.ts) |
| Labs | Game of Life, Pixelate, Apt, Patterns, Expression Plotter | [Labs 목록](../src/lib/labs.ts) |

## 공간별 목적

지식 정리, 개인 실험, 이력서는 서로 다른 활동이다. 현재 같은 사이트에서 제공하더라도 하나의 지식 정리 단계로 묶지 않는다.

| 영역 | 확정된 목적 | 현재 상태와 향후 방향 |
| --- | --- | --- |
| 지식 정리 | 기록한 지식을 다시 찾아 설명하거나 적용하는 주 활동 | 로컬에서 에이전트와 작성·수정하고, 운영 사이트에서 재열람·검색함. Inbox는 주제·개념, Posts는 자신의 프로젝트 경험을 다룸 |
| Labs | 개인적인 독립 실험 | 에이전트와 함께 실험을 구성할 수 있음. 지식 정리 흐름에 포함하지 않음 |
| CV | 이력서 페이지 | 경력·프로젝트·학력을 표시함. 원본 경력 자료는 비공개 저장소 `~/services/career`에 있음 |

Inbox는 재사용할 주제·개념별로 조사·분석을 모아 계속 다듬고 다시 읽는 지식 공간이다. Posts는 작성자 자신의 프로젝트 경험·구현·결과를 정리한다. Inbox에서 Posts로 옮기는 필수 단계는 두지 않는다. Sources 공간은 유지하지 않는다. 기존 문서는 notepad에 보존하며 비공개 원본은 `~/services/career`, `~/services/notes`에서 관리한다.

새 조사가 기존 주제에 대한 이해를 보완하면 해당 Inbox 문서를 갱신한다. 새로운 질문·개념이면 새 문서를 만든다. 파일명은 날짜 없이 주제를 나타내는 고정 slug를 사용하며, pubDate는 최초 발행 시점으로 유지하고 유의미한 수정은 updatedDate로 기록한다. 과거 조사 시점과 출처의 한계는 본문에 남긴다.

## 검색과 재탐색

| 기능 | 운영 사이트 | 개발 환경 | 검색·정렬 방식 |
| --- | --- | --- | --- |
| CMD+K | draft를 제외한 Posts·Inbox | Posts·Inbox의 draft도 포함 | 식별자·제목·공간 이름·URL의 부분 일치. 공백으로 나눈 검색어를 모두 만족해야 함 |
| 본문 검색 | draft를 제외한 Posts·Inbox | 빌드된 Pagefind 자산이 필요함 | 렌더링된 본문 검색 |
| Recent·archive·tags | Posts만 | Posts의 draft도 포함 | 일반 목록은 마지막 수정일, 없으면 발행일 기준 |
| RSS | Posts만 | 실행 환경의 목록 정책 적용 | 발행일 기준 |

Labs는 CMD+K·본문 검색·Recent·archive·tags·RSS에 들어가지 않는다. Labs 자체 목록과 도구는 유지하며, sitemap에는 포함된다.

근거: [collections.ts](../src/lib/collections.ts), [NoteIdPalette](../src/components/NoteIdPalette.astro), [search.astro](../src/pages/search.astro), [rss.xml.ts](../src/pages/rss.xml.ts), [astro.config.mjs](../astro.config.mjs).

## 문서 열람과 작성 보조

- Posts·Inbox에서 본문 Markdown과 저장소 경로를 복사할 수 있다.
- 문서는 표, 강조 마커, 수식, Mermaid 다이어그램, 코드 강조, 제목 앵커를 지원한다.
- 개발 환경의 Posts·Inbox에서는 본문을 선택해 피드백을 모으고, 수정·삭제·복사·되돌리기를 할 수 있다. 피드백은 에이전트에게 전달할 자료이며, 이 기능이 원본 문서를 직접 수정하지는 않는다.
- 저장소 도구는 frontmatter, 문서 식별자, 다른 문자 혼입, 강조 처리 상태를 검사하고 raw Markdown을 생성한다.

근거: [CopyMarkdown](../src/components/CopyMarkdown.astro), [CopyPath](../src/components/CopyPath.astro), [markdown-plugins.ts](../src/lib/markdown-plugins.ts), [NoteAnnotator](../src/components/NoteAnnotator.astro), [scripts](../scripts).

## 문서 노출의 현재 경계

`draft`는 목록·검색·sitemap에서 제외한다. 직접 URL과 raw Markdown은 운영에서 접근할 수 있다.

로컬 전용 Inbox 문서는 별도 파일 제외 규칙을 적용해 콘텐츠 로딩과 raw Markdown 생성에서 모두 제외한다. 이 정책은 draft와 다르다.

근거: [Posts 상세 경로](../src/pages/posts/[slug].astro), [Inbox 상세 경로](../src/pages/inbox/[slug].astro), [generate-raw-markdown.ts](../scripts/generate-raw-markdown.ts), [local-content.ts](../src/lib/local-content.ts).

## 확정된 원본 보관·공개 방식

보관용 원본과 공개 문서를 다른 저장소에 둔다. 경력 원본은 `~/services/career`, 개인 인터뷰와 수집·맥락 자료는 `~/services/notes`(둘 다 비공개)에 보관하고 로컬에서 열람·수정한다. 이 원본과 첨부파일은 HTML·검색 데이터·raw Markdown 등 배포 산출물에 포함하지 않는다.

사이트에는 작성자가 선택한 공개 문서만 게시한다. 원본에서 공개할 내용을 골라 Posts·Inbox 또는 CV에 별도로 반영할 수 있다. 저장·커밋 자체는 공개를 뜻하지 않는다. 운영 사이트에서 비공개 원본을 열람하는 로그인 기능은 현재 범위에 넣지 않는다.

보관 폴더와 작성 규칙을 반영했으며, 콘텐츠 로더와 raw 생성 대상은 Posts·Inbox로 한정된다. 빌드 산출물에 private 경로·문서·새 첨부파일이 포함되지 않으며 비공개 경로는 404를 반환한다. 기존 CV 자료가 참조하는 공개 이미지 9개는 유지한다. 기존 Sources 문서 4개는 나머지 지식 문서와 함께 notepad로 이동했다. Sources의 경로·로더·개발 검색·검사 규칙을 제거했다.

문서가 마지막 한 개까지 이동된 경우에도 캐시의 이전 문서를 제거하도록 콘텐츠 로더를 보완했다. HTML과 Pagefind에 이동한 문서가 남지 않으며, 기존 raw Markdown도 prebuild에서 정리한다.

## 작성 방법과 본문 가독성

첫 부분에서 문서의 질문과 핵심 답을 짧게 파악하고, 본문에서 정의·원리·근거·예시·적용을 연결한다. 문서 성격에 맞는 목차를 고르며 고정 템플릿은 강제하지 않는다. 항목 나열·중복·군더더기를 줄이되 이해에 필요한 설명과 근거의 한계는 유지한다. 규칙은 [AGENTS.md](../AGENTS.md)의 Writing & Readability에 둔다.

본문은 16px, 줄 간격 1.8, 최대 폭 42em으로 조정했다. 문단·목록 간격과 제목 단계의 크기 차이를 늘렸고, 모바일 확대를 허용했다. 메뉴와 목록의 기준 크기는 14px이다. [DESIGN.md](../DESIGN.md)와 [global.css](../src/styles/global.css)에 반영했다.

기존 문서는 먼저 notepad 관리 규칙에 맞춰 이동했다. frontmatter는 title·선택 aliases/source_scope로 정리하고, 본문 첫 H1과 마지막 태그 줄을 맞췄다. 주제별 영문 파일명, 문서 간 wikilink, 공유 이미지 경로와 목차 요약을 정리했다. 원래 frontmatter와 본문은 별도 백업으로 보존했다.

대표 문서 두 개(톱다운 학습 사례, DESIGN.md 포맷)를 골라 도입부의 반복을 줄이고 설명하는 내용을 제목과 절 제목에 드러냈다. 기존 출처와 사례의 기록 시점은 유지했다. 전체 문서의 의미를 일괄 개작하지 않았다.

작성 방식은 새 문서와 개별 수정부터 적용한다. notepad로 옮긴 239개 지식 문서의 일괄 재작성은 보류한다. 개별 문서를 수정할 때 기존 근거와 기록 시점의 한계를 유지한다.

## 인터뷰에서 확정된 판단

- 주 사용자는 작성자다. 작성자와 열람자를 서로 다른 사람으로 전제하지 않는다.
- 작성자의 지식 정리가 최우선이며, 외부 유입은 부수 효과다.
- 지식 정리의 성공 기준은 필요한 지식을 다시 찾아 설명하거나 적용할 수 있는 것이다.
- 로컬에서 에이전트와 작성·수정하고, 운영 사이트에서 재열람·검색한다.
- 이전 TODO 계획은 제거했다. 미구현 기능을 새 작업 목록으로 승계하지 않는다.
- Labs는 에이전트와 함께 구성할 수 있는 개인 실험 공간이며 지식 정리와 독립적이다.
- Inbox는 조사·분석·개념을 계속 다듬는 지식 공간이며 Posts는 프로젝트 경험·구현·결과를 정리한다. Inbox에서 Posts로 옮기는 필수 단계는 없다.
- 비공개로 전환하려는 대상은 원본 저장소이며, 웹사이트 접근 제한은 요구하지 않는다. 경력 원본과 개인 인터뷰 내용도 원본 관리에 필요하다.
- 경력 원본·개인 인터뷰는 별도 비공개 저장소(`~/services/career`, `~/services/notes`)에서 관리하며 배포에서 제외한다. 선택한 공개 문서만 사이트에 게시한다.
- 문서는 핵심을 먼저 파악한 뒤 연결된 설명으로 이해하는 방식으로 작성한다. 고정 목차는 강제하지 않는다.
- 작성 규칙과 본문 화면 가독성을 함께 개선한다. 대표 문서 두세 개를 먼저 검토한 뒤 전체 적용 여부를 판단한다.
- 기존 지식 문서는 모두 notepad의 agents 관리 형식으로 이동한다. CV 자료는 이번 이동에서 제외한다.
- Sources 공간을 제거한다. 신규 Inbox는 주제·개념별로 유지하며 조사 결과를 기존 문서에 반영한다.

## GitHub Pages의 private 저장소 지원

2026-10-06에 공식 문서로 확인했다. 저장소의 공개 여부와 배포된 웹사이트의 접근 가능 여부는 별도 설정이다.

| 상황 | 지원 조건 |
| --- | --- |
| public 저장소에서 Pages 배포 | GitHub Free에서도 가능 |
| 개인 private 저장소에서 Pages 배포 | GitHub Pro에서 가능 |
| 조직 private 저장소에서 Pages 배포 | GitHub Team 또는 Enterprise 계열에서 가능 |
| 배포 사이트 자체를 비공개로 제한 | GitHub Enterprise Cloud 조직의 private·internal 저장소에서 만든 프로젝트 사이트에 접근 제어 제공 |

private 저장소에서 배포하더라도 사이트가 자동으로 비공개가 되지는 않는다. Pages의 비공개 사이트 접근 제어는 저장소 읽기 권한을 가진 사람에게 접근을 제한하며, 사용자·조직 사이트에는 적용할 수 없다. 따라서 현재의 사용자 사이트 구조를 그대로 두고 개인 GitHub Pro만으로 사이트 접근까지 비공개로 제한하는 것은 지원되지 않는다.

근거: [What is GitHub Pages?](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [Changing the visibility of your GitHub Pages site](https://docs.github.com/en/enterprise-cloud%40latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site).

원하는 공개 범위는 저장소 비공개·배포 사이트 공개로 확정했다. 2026-10-06에 사용자가 개인 계정을 Pro로 변경했다고 알렸고, 요청에 따라 저장소를 private으로 전환했다. API에서 private 상태와 비로그인 저장소 접근 불가를 확인했다. 원격 `main`의 Pages 재배포는 빌드·게시 모두 성공했으며, 사이트는 공개 상태로 주요 페이지와 정적 자산이 HTTP 200을 반환했다. 이 재배포에는 로컬 미커밋 변경사항이 포함되지 않았다.

경력 원본과 개인 인터뷰 자료는 HTML·검색 데이터·raw Markdown 배포에서 제외하기로 확정했다. 저장소 비공개 설정 자체가 배포 파일의 접근을 제한하지는 않으므로, 원본은 콘텐츠 로더와 정적 파일 복사 대상 밖에 보관하고 빌드 결과에서도 제외되는지 확인한다.

## 후속 범위

현재 공간의 역할·검색 범위·원본 보관·작성 방식과 첫 Career 구성은 확정했다. me와 별도 근거 저장소의 추가 마이그레이션은 구체적인 대상 범위를 정한 뒤 진행한다. 원본 간 경력 사실의 차이는 출처를 유지하고 개별 확인한다.
