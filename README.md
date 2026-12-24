# FoodOrder Frontend

고객용 반응형 웹과 OWNER/ADMIN 관리 화면을 구현하는 저장소.

- 스택: React, TypeScript, Vite, React Router, Axios, Tailwind CSS, shadcn/ui.
- 계약: [설계 문서](https://github.com/one-project-foodorder/docs)의 API.md, UI_DESIGN.md, USER_FLOW.md.
- 현재 단계: 앱 초기 소스, lockfile, shadcn/ui(Radix Nova) 생성 및 Mac mini에서 TypeScript/프로덕션 빌드 통과. 서비스 기능은 미구현.
- 결제는 테스트용만, 브라우저에 서버 비밀값을 넣지 않는다.

- 로컬 접속: `http://127.0.0.1:5173`, `/api` 개발 프록시 대상 `127.0.0.1:8080`. 통합 웹: Caddy `127.0.0.1:8081` (Mac 일반 터미널에서 보안 업데이트 이후 HTTP 200 재확인 완료).

## 프로젝트별 Node.js 버전

- `.node-version`: Node.js 24.24.0 고정. Mac mini ARM64에서 Node.js 24.24.0 및 npm 11.21.3 실행 확인.
- 시스템 기본 Node.js와 셸 설정을 바꾸지 않는다. `fnm`이 설치된 환경에서 다음 명령을 frontend 루트에서 실행한다. Windows는 같은 버전을 설치했는지 확인한다.

```sh
fnm exec --using=.node-version node --version
fnm exec --using=.node-version npm --version
```

다음 명령은 일반 터미널에서 실행한다. `package.json` 및 lockfile이 있으므로 재현 가능한 설치는 `npm ci`로 수행한다.

```sh
fnm exec --using=.node-version npm ci
fnm exec --using=.node-version npm run dev
```

Windows PowerShell에서도 fnm 명령을 동일하게 실행할 수 있다. fnm 미설치 환경에서는 별도 설치 여부를 결정하고 Node.js 24.24.0인지 확인한다. npm lockfile과 `package.json`의 Node 호환 조건은 앱 초기화 시 함께 관리한다.

## Windows/macOS 호환성

- Git 텍스트 줄바꿈은 `.gitattributes`로 관리한다. 파일명과 import 경로의 대소문자를 정확히 일치시키고 OS 전용 절대 경로는 사용하지 않는다.
- Node.js 버전과 npm lockfile을 공유하되 `node_modules`는 각 OS에서 설치한다. 초기 설치 및 lockfile 생성 후 재설치 검증은 `npm ci`로 진행한다.
- Windows와 macOS의 실제 Vite 실행·빌드는 초기화 이후 각 환경에서 검증한다.

초기화 검증: `fnm exec --using=.node-version npm run build`. shadcn CLI 4.24.1 및 Radix Nova 초기화 완료. 실제 UI 컴포넌트와 인증은 기능 구현 단계에서 추가한다.

## 초기 의존성 보안 검증 (2026-12-24)

- npm audit 초기 결과: high 3, critical 1 (취약 패키지 항목 4개). 동일 메이저 버전 내 Axios 1.23.0, React Router DOM 7.18.8(React Router 7.18.8), Vite 8.4.6으로 업데이트.
- 갱신된 lockfile 기준 npm audit: 0개. Mac mini에서 `npm run build` 재실행 통과. `fsevents` 2.3.3은 Vite의 선택적 개발 의존성이고 설치 스크립트 승인 경고가 남아 있다. 승인 정책은 변경하지 않으며 Vite 직접 실행/HMR 및 Windows 실행은 후속 검증한다. npm audit 결과는 전체 서비스 보안 검증을 대체하지 않는다.
