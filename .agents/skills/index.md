# Project Agent Skills

Source of truth: `.agents/skills/{slug}/`. Claude Code loads them via
`.claude/skills/{slug}` relative symlinks.

| Skill | Use for |
| --- | --- |
| [content-delete](content-delete/SKILL.md) | Reference-safe deletion of an agent-authored doc (inbox) — repo-wide inbound-reference scan + structural check, then `git rm`; never orphans children or auto-rewrites links. |
| [cv-project-writer](cv-project-writer/SKILL.md) | 프로젝트 근거 확인 → CV 초안·검토 → 최종 경력 문구. 문체와 데이터 형식을 함께 관리하며 정본의 사실·공개 경계를 보존. |
| [interpretive-generative-visuals](interpretive-generative-visuals/SKILL.md) | Turning a word/concept into a mathematical generative visual grammar (Three.js/WebGL). |
| [lint](lint/SKILL.md) | Checking content `.md` frontmatter integrity and auto-filling missing fields (upper model analyzes, Haiku writes). Run before commit/push. |
| [notes-polish](notes-polish/SKILL.md) | Highlight (`==마커==`) + structure alignment over agent-authored collections (inbox). Body-mutating; independent of `/lint`. Manual batch or scoped to named files. |
| [absorb](absorb/SKILL.md) | 선택 자료를 비공개 개념 지도에 반영. |
| [direction](direction/SKILL.md) | 목표·범위·학습 순서와 이해 증명을 정리. |
| [learn](learn/SKILL.md) | 작은 실습과 사용자 설명을 구분해 학습·재개. |
| [interview](interview/SKILL.md) | 확인한 사용자 맥락을 버전 검사로 갱신. |
| [check](check/SKILL.md) | 비보조 답의 이해 확인·일정·독립 판정. |
| [restructure](restructure/SKILL.md) | 원문과 참조를 보존하며 지도를 재구성. |
| [study-artifact](study-artifact/SKILL.md) | 요청한 설명·퀴즈·그림·음성·영상 자료 제작. |
