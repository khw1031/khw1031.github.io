import { type Detail, detailSchema } from './types';

const data: Detail[] = [
  {
    title: 'Disposable',
    url: 'https://disposable.xify.kr',
    role: '개인 프로젝트 / AI 도구 공유 플랫폼',
    period: '2026.11 — 현재',
    subtitle: '작은 도구와 재현 방법을 나누는 Open Disposable 플랫폼',
    content: [
      {
        kind: 'prose',
        description: [
          '실제로 사용한 프로그램·레시피·스킬·규칙을 다른 사람이 그대로 쓰거나 자신의 AI 에이전트로 다시 만들 수 있도록 공유 플랫폼 개발·운영. GitHub PR 기반 등록·검증과 출처·라이선스 기록을 검색·설치·재현 안내로 연결',
        ],
      },
    ],
    references: [{ label: '공개 도구 레지스트리', url: 'https://github.com/x-ify/disposable' }],
  },
  {
    title: 'glowed',
    url: 'https://github.com/khw1031/glowed',
    role: 'Open Source / Go TUI',
    period: '2026.05',
    subtitle: '문서 탐색·편집과 AI 작업을 잇는 터미널 도구',
    content: [
      {
        kind: 'prose',
        description: [
          '문서를 찾고 읽는 흐름을 편집과 AI 작업까지 잇기 위해 만든 Markdown 탐색·편집 도구. 검색·미리보기·원본 편집을 한 화면에 모으고, 선택한 문서 내용을 AI 도구에 전달할 수 있도록 구성',
        ],
      },
    ],
  },
  {
    title: '@hynu/swagger-mcp',
    url: 'https://github.com/khw1031/swagger-mcp',
    role: 'Open Source / NPM Package',
    period: '2025.12',
    subtitle: 'AI가 필요한 API 명세를 찾아 쓰도록 돕는 도구',
    content: [
      {
        kind: 'prose',
        description: [
          'AI가 API 명세를 조회해 연동 코드를 작성하도록 돕는 오픈소스 도구 개발. 서비스와 API 목록에서 상세 명세로 범위를 좁혀 필요한 내용만 제공하도록 설계하고, 여러 서비스·환경에서 사용할 수 있는 패키지로 공개',
        ],
      },
    ],
  },
].map((d) => detailSchema.parse(d));

export const sideProjects = data;
