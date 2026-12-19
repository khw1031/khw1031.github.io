<!--
  decision.README.template.md — human-readable rendering of one design-wiki decision.
  Rendered by `design-manager wiki-decide`. Substitution slots (each a
  double-brace token in the body below): question, options, chosen, reason,
  actor, decidedAt, supersedes.
  This README is a derived view; decision.json is the machine-readable source of truth.
-->
# 결정: 기존 디자인을 유지하며 설명 그림을 배치할 기본 읽기 구조는 무엇인가?

- 선택(chosen): a
- 이유(reason): 사용자의 명시적 진행 지시: “A로 일단 가자”. 별도의 선택 이유는 진술되지 않았으며 에이전트 추천 이유와 구분한다.
- 결정자(actor): human:user
- 결정 시각(decidedAt): 2026-10-26T13:58:57.464Z
- 대체(supersedes): (none)

## 제시한 옵션 (options)

- a: A · 본문을 따라가는 설명 그림 (선택됨)
- b: B · 주요 장면으로 먼저 훑기

---

이 문서는 사람이 읽기 위한 파생 뷰다. 기계가 읽는 정본은 같은 디렉토리의 `decision.json`이다.
확정된 결정은 수정하지 않는다 — 정정은 새 결정으로 남기고 `supersedes`로 잇는다.
