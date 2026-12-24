# AGENTS.md — frontend

적용: frontend 전체. 통합 작업 시 ../AGENTS.md와 중앙 [docs](https://github.com/one-project-foodorder/docs)의 관련 명세를 먼저 읽는다. 독립 클론에서 docs 기준이 확인되지 않으면 계약 관련 구현을 중단하고 필요한 문서를 요청한다.

- 확정 스택: React, TypeScript, Vite, React Router, Axios, Tailwind CSS, shadcn/ui. Node.js 24.24.0은 `.node-version`으로 고정하고 fnm 명령에만 적용한다. 나머지 정확한 버전은 초기화 때 호환성 확인. npm lockfile 유지.
- UI_DESIGN/USER_FLOW/API 기준. 고객 모바일 우선 반응형, 밝은 오렌지·음식 사진, OWNER/ADMIN PC 사이드바/테이블. FoodOrder는 임시 이름.
- 기능별 구조(app, layouts, features, shared 권고), 공통 API client와 인증 복구/오류 로직 재사용. 응답 타입과 DTO 일치; 무분별한 any 금지.
- 비회원 공개 조회, 인증된 CUSTOMER만 카트/주문. 서버 인가를 UI 숨김으로 대체하지 않는다. Access 15분, Refresh 세션 최대 7일, 절대 만료 미연장. 새로고침 세션 복구 및 중복 갱신/요청 방지.
- 서버 금액 권위, 상품 합계 기준 최소 주문금액. 주문/결제 변경 자동 반복 금지. 실제 결제/실제 개인정보 금지. PG·주소 업체 확정 전 가짜 성공 구현 금지.
- 동일 오리진 API 경로, 로컬 프록시 설정은 infra/BE 계약과 맞춘다. Vite 환경변수는 공개 가능 값만 사용. 개발 서버 127.0.0.1:5173, /api 프록시 대상 127.0.0.1:8080, 통합 웹 Caddy 127.0.0.1:8081(ADR-12).
- 로딩·빈 결과·입력/서버 오류·접근성·이미지 실패 및 핵심 브라우저 수동 흐름을 검증. 실제 실행 명령과 결과 기록.
- 기능 ID, API 영향, 변경 파일, 테스트 결과를 보고한다. 확정 정책·API·주요 의존성 변경은 승인 후. 사용자 변경 보존, 범위 외 수정·무단 커밋/푸시/병합 금지.
