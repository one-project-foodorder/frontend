# FoodOrder Frontend

고객용 반응형 웹과 OWNER/ADMIN 관리 화면을 구현하는 저장소.

- 스택: React, TypeScript, Vite, React Router, Axios, Tailwind CSS, shadcn/ui.
- 계약: [설계 문서](https://github.com/one-project-foodorder/docs)의 API.md, UI_DESIGN.md, USER_FLOW.md.
- 현재 단계: 저장소 초기화 준비. 앱 소스, 의존성 및 실행 스크립트 미생성. 초기화 후 실제 설치/실행/검증 명령을 기록한다.
- 결제는 테스트용만, 브라우저에 서버 비밀값을 넣지 않는다.

- 로컬 접속: `http://127.0.0.1:5173`, `/api` 개발 프록시 대상 `127.0.0.1:8080`. 통합 웹: Caddy `127.0.0.1:8081` (설정 확정, 실제 실행 미검증).

## 프로젝트별 Node.js 버전

- `.node-version`: Node.js 24.24.0 고정. Mac mini ARM64에서 Node.js 24.24.0 및 npm 11.21.3 실행 확인.
- 시스템 기본 Node.js와 셸 설정을 바꾸지 않는다. `fnm`이 설치된 환경에서 다음 명령을 frontend 루트에서 실행한다. Windows는 같은 버전을 설치했는지 확인한다.

```sh
fnm exec --using=.node-version node --version
fnm exec --using=.node-version npm --version
```

앱 초기화 후에만 아래 명령을 실행한다. 현재 `package.json`, lockfile, Vite 앱은 미생성 상태이다.

```sh
fnm exec --using=.node-version npm install
fnm exec --using=.node-version npm run dev
```

Windows PowerShell에서도 fnm 명령을 동일하게 실행할 수 있다. fnm 미설치 환경에서는 별도 설치 여부를 결정하고 Node.js 24.24.0인지 확인한다. npm lockfile과 `package.json`의 Node 호환 조건은 앱 초기화 시 함께 관리한다.

## Windows/macOS 호환성

- Git 텍스트 줄바꿈은 `.gitattributes`로 관리한다. 파일명과 import 경로의 대소문자를 정확히 일치시키고 OS 전용 절대 경로는 사용하지 않는다.
- Node.js 버전과 npm lockfile을 공유하되 `node_modules`는 각 OS에서 설치한다. 초기 설치 및 lockfile 생성 후 재설치 검증은 `npm ci`로 진행한다.
- Windows와 macOS의 실제 Vite 실행·빌드는 초기화 이후 각 환경에서 검증한다.
