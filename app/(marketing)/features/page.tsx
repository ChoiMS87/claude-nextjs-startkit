import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Zap,
  Shield,
  Layers,
  BarChart3,
  Globe,
  Code2,
  ArrowRight,
  CheckCircle2,
  Palette,
  Layout,
  Smartphone,
  Lock,
  RefreshCw,
  Terminal,
} from "lucide-react"

const mainFeatures = [
  {
    icon: Zap,
    title: "빠른 개발",
    description:
      "Next.js 16 App Router와 최신 React 19로 최고 성능의 앱을 구축하세요. 서버 컴포넌트와 스트리밍으로 초기 로딩 속도를 극대화합니다.",
    badge: "성능",
  },
  {
    icon: Shield,
    title: "타입 안정성",
    description:
      "TypeScript strict 모드로 런타임 에러를 사전에 차단합니다. 코드 자동완성과 타입 추론으로 개발 생산성을 높이세요.",
    badge: "안정성",
  },
  {
    icon: Layers,
    title: "컴포넌트 시스템",
    description:
      "shadcn/ui + Radix UI 기반의 접근성 높은 컴포넌트를 바로 사용하세요. WAI-ARIA 표준을 준수하여 모든 사용자를 위한 UI를 만듭니다.",
    badge: "UI",
  },
  {
    icon: Layout,
    title: "대시보드 레이아웃",
    description:
      "사이드바와 모바일 반응형 대시보드 레이아웃이 이미 구성되어 있습니다. 네비게이션, 헤더, 콘텐츠 영역이 모두 포함됩니다.",
    badge: "레이아웃",
  },
  {
    icon: Globe,
    title: "다크 모드",
    description:
      "next-themes로 라이트/다크 모드 전환을 지원합니다. 시스템 설정을 자동으로 감지하고 사용자 선택을 기억합니다.",
    badge: "테마",
  },
  {
    icon: Code2,
    title: "클린 코드",
    description:
      "ESLint + TypeScript strict 설정으로 일관된 코드 품질을 유지하세요. 팀 전체가 동일한 코딩 컨벤션을 따를 수 있습니다.",
    badge: "품질",
  },
  {
    icon: Lock,
    title: "인증 페이지",
    description:
      "로그인, 회원가입 페이지가 완성되어 있습니다. 이메일/비밀번호와 소셜 로그인 UI가 기본 제공됩니다.",
    badge: "인증",
  },
  {
    icon: Smartphone,
    title: "반응형 디자인",
    description:
      "모바일부터 데스크톱까지 모든 화면 크기에 최적화된 레이아웃을 제공합니다. 모바일 네비게이션이 자동으로 적용됩니다.",
    badge: "반응형",
  },
  {
    icon: Palette,
    title: "Tailwind CSS v4",
    description:
      "최신 Tailwind CSS v4와 oklch 색상 시스템을 사용합니다. CSS 변수 기반의 테마로 브랜드 색상을 쉽게 커스터마이징하세요.",
    badge: "스타일링",
  },
]

const techStack = [
  { name: "Next.js 16", description: "App Router, Server Components" },
  { name: "React 19", description: "최신 훅, 동시성 렌더링" },
  { name: "TypeScript", description: "strict 모드, 완전한 타입 지원" },
  { name: "Tailwind CSS v4", description: "oklch 색상, CSS 변수" },
  { name: "shadcn/ui", description: "Radix UI 기반 접근성 컴포넌트" },
  { name: "next-themes", description: "다크/라이트 모드 전환" },
  { name: "Lucide React", description: "아이콘 라이브러리" },
  { name: "ESLint", description: "코드 품질 관리" },
]

const included = [
  "랜딩 페이지 (Hero + Features + CTA)",
  "로그인 / 회원가입 페이지",
  "대시보드 홈 (통계 카드, 사용자 목록)",
  "분석 페이지 (차트, 유입 경로)",
  "알림 센터",
  "사용자 관리 페이지",
  "문서 관리 페이지",
  "설정 페이지 (프로필, 알림)",
  "모바일 반응형 네비게이션",
  "다크 / 라이트 모드 토글",
  "shadcn/ui 컴포넌트 세트",
  "API 라우트 예시",
]

export default function FeaturesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-24 text-center sm:px-6">
        <Badge variant="secondary" className="mb-6">
          모든 기능 살펴보기
        </Badge>
        <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
          필요한 모든 것이{" "}
          <span className="text-primary">준비되어 있습니다</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          반복적인 설정 작업 없이 핵심 기능 개발에만 집중하세요.
          스타터킷이 나머지를 모두 처리합니다.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/register">
            <Button size="lg" className="gap-2">
              무료로 시작하기 <ArrowRight className="size-4" />
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button size="lg" variant="outline">
              데모 보기
            </Button>
          </Link>
        </div>
      </section>

      {/* Main Features */}
      <section className="bg-muted/30 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight">핵심 기능</h2>
            <p className="mt-3 text-muted-foreground">
              개발에 필요한 모든 기능이 이미 구현되어 있습니다.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mainFeatures.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="border-border/50">
                  <CardHeader>
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="size-5 text-primary" />
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {feature.badge}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight">기술 스택</h2>
            <p className="mt-3 text-muted-foreground">
              검증된 최신 기술로 구성된 스택입니다.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {techStack.map((tech) => (
              <Card key={tech.name} className="border-border/50">
                <CardContent className="flex items-start gap-3 pt-5">
                  <Terminal className="mt-0.5 size-4 shrink-0 text-primary" />
                  <div>
                    <p className="font-semibold text-sm">{tech.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{tech.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Included Pages */}
      <section className="bg-muted/30 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">포함된 페이지</h2>
            <p className="mt-3 text-muted-foreground">
              바로 사용할 수 있는 페이지와 컴포넌트가 기본 제공됩니다.
            </p>
          </div>
          <div className="mt-10 mx-auto max-w-2xl grid gap-3 sm:grid-cols-2">
            {included.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 className="size-5 shrink-0 text-primary" />
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight">지금 바로 시작하세요</h2>
          <p className="mt-3 opacity-80">
            설정에 시간 낭비하지 말고 핵심 기능 개발에 집중하세요.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/register">
              <Button size="lg" variant="secondary">
                무료로 시작하기
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button
                size="lg"
                variant="ghost"
                className="text-primary-foreground hover:bg-primary-foreground/10"
              >
                데모 보기
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
