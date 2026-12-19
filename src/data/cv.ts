import { sideProjects } from './side-projects';
import { type DocumentPage, documentPageSchema } from './types';

const data: DocumentPage = documentPageSchema.parse({
  title: '김현우',
  description: '현업 업무에 AI를 적용하는 도구와 플랫폼을 설계·개발하는 김현우의 이력서.',
  sections: [
    {
      title: '경력',
      details: [
        {
          title: '한샘',
          role: '프론트엔드 / AI Transformation',
          period: '2023.02.01 — 재직중',
        },
        {
          title: '슈퍼메이커즈',
          role: '프론트엔드',
          period: '2021.12.20 — 2022.12.31',
        },
        {
          title: '한화생명',
          role: '프론트엔드',
          period: '2021.01.18 — 2021.12.25',
        },
        {
          title: '인프랩',
          role: '프론트엔드',
          period: '2018.10.01 — 2020.04.01',
        },
        {
          title: '텀블벅',
          role: '프론트엔드',
          period: '2017.07.03 — 2018.04.07',
        },
        {
          title: '현대엘엔씨(구 한화L&C)',
          role: '재무팀',
          period: '2014.07.01 — 2016.05.31',
        },
      ],
    },
    {
      title: '주요 프로젝트',
      details: [
        {
          title: 'AX Studio — 현업 업무의 AI 실행·검수 플랫폼',
          period: '2026.06 — 현재',
          role: '리드 / 풀스택',
          content: [
            {
              kind: 'prose',
              description: [
                '상품상세 수정 때마다 반복되던 제작 작업과 관리자 재입력을 줄이기 위해 AX Studio 개발. 현업 인터뷰로 제작 절차를 정리하고, 디자인 규칙에 따른 생성·편집·검수·발행을 하나의 작업 흐름으로 구성',
                'LLM으로 상품상세를 생성하고 자연어로 일부를 수정하는 기능을 직접 설계·개발 중. 상품 기획·이미지 제작·정책 조회로 활용 범위를 넓히는 AX 플랫폼 확장 방향 설계',
              ],
            },
          ],
          impact: [
            '현업이 생성 결과를 직접 수정·검수하고 변경 이력을 확인할 수 있는 작업 환경 마련',
          ],
        },
        {
          title: 'AI-Ready HTML 디자인 가이드',
          period: '2026.09 — 현재',
          role: '리드',
          content: [
            {
              kind: 'prose',
              description: [
                'AI가 복잡한 디자인 파일에서 필요한 규칙을 놓치는 문제를 줄이기 위해, 디자인 규칙과 실제 화면 사례를 가이드로 정리. 디자인 요소와 구현 코드의 대응 관계, 변경 영향을 자동으로 검사하도록 구성',
                '기획자와 개발자가 같은 가이드를 바탕으로 시안을 만들고 구현을 검토하는 도구 제공. 새 규칙과 시안은 디자이너 검토를 거쳐 반영하는 절차 마련',
              ],
            },
          ],
          impact: ['디자이너가 검토한 규칙을 기획·개발·AI 작업에서 함께 참조하는 기준으로 연결'],
        },
        {
          title: '한샘 인테리어 플래너',
          period: '2026.02 — 2026.10',
          role: 'FE 리드',
          content: [
            {
              kind: 'prose',
              description: [
                '고객이 인테리어 상담부터 시공 완료까지 진행 상황을 확인하는 모바일 앱의 웹 화면 개발·출시. 팀원마다 달랐던 AI 활용 방식을 공통 개발 절차로 정리해 요구사항부터 구현·리뷰까지 같은 기준으로 작업하도록 구성',
                '출시 후 현장 초대·상담 연결·기록 화면의 기능 추가와 운영 개선 담당',
              ],
            },
          ],
          impact: ['공통 절차를 적용한 뒤 팀원별 산출물의 형태와 작업 흐름을 일관되게 정리'],
          references: [
            {
              label: 'App Store',
              url: 'https://apps.apple.com/kr/app/%ED%95%9C%EC%83%98-%EC%9D%B8%ED%85%8C%EB%A6%AC%EC%96%B4-%ED%94%8C%EB%9E%98%EB%84%88/id6760631818',
            },
            {
              label: 'Google Play',
              url: 'https://play.google.com/store/apps/details?id=com.hanssem.consultation',
            },
          ],
        },
        {
          title: 'AI 개발 워크플로우 설계·표준화',
          period: '2026.01 — 2026.02',
          role: '리드',
          content: [
            {
              kind: 'prose',
              description: [
                'AI 개발에서 요구사항과 결정이 대화에 흩어지는 문제를 줄이기 위해, 요구사항·설계·작업 분해·구현·리뷰를 단계별 문서와 검증 기준으로 연결하는 공통 절차 설계',
                '이전 단계의 결과를 다음 작업에 전달하고 사람이 중간 결과를 확인하도록 구성. 결정과 진행 상태를 기록해 대화가 끊겨도 작업을 이어갈 수 있도록 설계',
              ],
            },
          ],
          impact: [
            '제품 개발에 적용한 절차를 사내 공통 도구로 배포하고, 운영 업무와 다른 팀의 개발 절차에서 재사용',
          ],
        },
        {
          title: 'IT AI 개발 도구 생태계 구축',
          period: '2026.01 — 현재',
          role: '리드',
          content: [
            {
              kind: 'prose',
              description: [
                '개인과 팀에 흩어진 AI 도구를 구성원이 찾아 설치할 수 있도록 공통 라이브러리와 검색·배포 환경 구축. API 명세 조회와 디자인 요소 검색 등 반복 개발 업무를 돕는 도구 제공',
                '도구의 작성·배포·기여 방식을 정리하고, 다른 팀도 자체 도구를 등록하고 유지할 수 있도록 운영 체계 구성',
              ],
            },
          ],
          impact: [
            '프론트엔드 중심으로 시작한 공유 공간을 PM·백엔드 등 다른 팀이 직접 기여·운영하는 라이브러리로 확장',
          ],
        },
        {
          title: '리모델링 운영 어드민',
          period: '2026.03 — 현재',
          role: '프론트엔드',
          content: [
            {
              kind: 'prose',
              description: [
                '운영자가 상품후기와 상품 정보를 관리할 수 있도록 후기 키워드·AI 요약 결과·상품 노출 관리 화면 개발. 일괄등록과 저장 확인, 오류 안내 흐름을 정리하고 운영 요청과 QA 이슈 반영',
              ],
            },
          ],
          impact: ['후기 키워드와 요약 결과의 노출 여부·우선순위를 운영자가 관리할 수 있도록 지원'],
        },
        {
          title: '바이브 파일럿 AI 워크플로우',
          period: '2025.12',
          role: '파트 리드',
          content: [
            {
              kind: 'prose',
              description: [
                '팀에서 AI를 활용한 개발 방식을 시험하기 위해 고객 상담 웹 파일럿 진행. 계획·작업 분해·구현 결과를 문서로 연결하고, 중간 결과를 사람이 확인하는 절차 적용',
              ],
            },
          ],
          impact: ['팀 작업에 적용할 개발 절차와 재사용할 규칙·템플릿 정리'],
        },
      ],
    },
    {
      title: '오픈소스',
      details: sideProjects,
    },
    {
      title: '교육',
      details: [
        {
          title: '패스트캠퍼스',
          period: '2017',
          content: [{ title: '프론트엔드 풀타임 부트캠프(수료)' }],
        },
        {
          title: 'Udacity',
          period: '2016',
          content: [{ title: 'Nano Degree, Intro to Programming(수료)' }],
        },
        {
          title: '홍익대학교',
          period: '2006.03 - 2010.02',
          content: [{ title: '예술학과(중퇴)' }],
        },
        {
          title: '성균관대학교',
          period: '2005.03 - 2014.07',
          content: [{ title: '경영학과(졸업)' }],
        },
      ],
    },
  ],
});

export const cv = data;
