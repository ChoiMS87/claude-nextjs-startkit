# CLAUDE.md

이 파일은 Claude Code(claude.ai/code)가 이 저장소에서 작업할 때 참고하는 가이드입니다.

## 중요: Next.js 버전 안내

이 프로젝트는 **Next.js 16.2.6**과 **React 19**를 사용합니다. 학습 데이터와 다른 breaking change가 있을 수 있습니다. Next.js 관련 코드를 작성하기 전에 `node_modules/next/dist/docs/`의 가이드를 먼저 확인하세요.

## 명령어

모든 명령어는 `claude-nextjs-startkit/` 디렉토리에서 실행해야 합니다:

```bash
npm run dev      # 개발 서버 시작 (포트 3000)
npm run build    # 프로덕션 빌드
npm run lint     # ESLint 실행
npx shadcn add <component>  # shadcn/ui 컴포넌트 추가
```

## 브라우저 접속

개발 서버는 포트 3000에서 실행됩니다. `https://vscode.flowwork.cloud/absproxy/3000/`으로 접속하세요 (localhost 아님). `.env.local`에 `NEXT_PUBLIC_BASE_PATH=/absproxy/3000` 환경변수가 설정되어 있습니다.

## 아키텍처

### 라우트 그룹

`app/` 하위에 각자 레이아웃을 가진 세 개의 병렬 라우트 그룹이 있습니다:

| 그룹 | 레이아웃 | 용도 |
|---|---|---|
| `(marketing)/` | Header + Footer | 공개 랜딩 페이지 |
| `(auth)/` | 중앙 카드 + 로고 | 로그인 및 회원가입 페이지 |
| `(dashboard)/` | Sidebar + 반응형 헤더 | 인증된 앱 페이지 |

라우트별 컴포넌트는 페이지 파일 옆 `_components/` 서브디렉토리에 위치합니다.

### 컴포넌트 계층

- `components/ui/` — shadcn/ui 기본 컴포넌트. **직접 수정 금지**; `npx shadcn add`로 재생성. 스타일: `radix-nova`, 기본 색상: `neutral`.
- `components/layout/` — 구조적 컴포넌트: `Sidebar`, `Header`(마케팅), `MobileNav`, `Footer`
- `components/shared/` — 기능 간 재사용 컴포넌트: `Logo`, `ThemeToggle`, `PageHeader`. 주의: `Logo`는 `layout/`이 아닌 여기에 위치합니다.

### 네비게이션 및 설정

네비게이션 항목은 `lib/constants.ts`에 정의되고 `lib/types.ts`에서 타입이 지정됩니다:
- `siteConfig` — 사이트 이름, 설명, URL (루트 레이아웃 메타데이터에 사용)
- `marketingNav` — `Header`의 공개 사이트 네비게이션
- `dashboardNav` — `Sidebar`에서 사용, Lucide 아이콘과 선택적 `badge` 문자열을 가진 `NavGroup` 배열로 구성

대시보드 페이지 추가 방법: 페이지 파일 생성 후 `lib/constants.ts`의 `dashboardNav`에 `NavItem` 항목 추가.

### 스타일링

- Tailwind CSS v4 + `tw-animate-css`. CSS 변수(oklch 색상 공간)는 `app/globals.css`에 정의.
- 조건부 클래스 병합 시 `@/lib/utils`의 `cn()`을 항상 사용 (`clsx` + `tailwind-merge` 래퍼).
- 다크모드: `next-themes`의 `attribute="class"` 방식. Sidebar는 별도의 CSS 변수 오버라이드를 가집니다.

### 경로 별칭

`@/`는 프로젝트 루트로 해석됩니다 (`tsconfig.json`에 설정).

### 테마

`providers/theme-provider.tsx`가 `next-themes`를 감쌉니다. 루트 레이아웃에서 `defaultTheme="system"`으로 적용됩니다. `ThemeToggle` 공유 컴포넌트가 UI 토글을 제공합니다.

### 전역 Provider

루트 레이아웃(`app/layout.tsx`)이 `ThemeProvider`, `TooltipProvider`(shadcn), `Toaster`(Sonner)로 앱을 감쌉니다. 하위 레이아웃에서 다시 추가하지 마세요.

### 훅

`hooks/use-mobile.ts` — `useMobile()`은 768px 브레이크포인트 기준으로 boolean을 반환합니다. 클라이언트 컴포넌트의 반응형 처리에 사용하세요.

### API 라우트

`app/api/health/route.ts` — `{ status, timestamp }`를 반환하는 헬스체크 엔드포인트.

### UI 언어

모든 UI 텍스트는 한국어로 작성합니다. 페이지, 폼, 네비게이션, 레이블에 추가하는 사용자 향 문자열은 한국어로 유지하세요.
