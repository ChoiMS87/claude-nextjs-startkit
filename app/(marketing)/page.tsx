import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
} from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "빠른 개발",
    description: "Next.js 16 App Router와 최신 React 19로 최고 성능의 앱을 구축하세요.",
  },
  {
    icon: Shield,
    title: "타입 안정성",
    description: "TypeScript strict 모드로 런타임 에러를 사전에 차단합니다.",
  },
  {
    icon: Layers,
    title: "컴포넌트 시스템",
    description: "shadcn/ui + Radix UI 기반의 접근성 높은 컴포넌트를 바로 사용하세요.",
  },
  {
    icon: BarChart3,
    title: "대시보드 레이아웃",
    description: "사이드바와 모바일 반응형 대시보드 레이아웃이 이미 구성되어 있습니다.",
  },
  {
    icon: Globe,
    title: "다크 모드",
    description: "next-themes로 라이트/다크 모드 전환을 지원합니다.",
  },
  {
    icon: Code2,
    title: "클린 코드",
    description: "ESLint + TypeScript strict 설정으로 일관된 코드 품질을 유지하세요.",
  },
]

const included = [
  "랜딩 페이지 (Hero + Features + CTA)",
  "로그인 / 회원가입 페이지",
  "대시보드 레이아웃 (사이드바)",
  "모바일 반응형 네비게이션",
  "다크 / 라이트 모드 토글",
  "shadcn/ui 컴포넌트 세트",
  "API 라우트 예시",
  "TypeScript + ESLint 설정",
]

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-24 text-center sm:px-6">
        <Badge variant="secondary" className="mb-6">
          Next.js 16 · React 19 · Tailwind v4
        </Badge>
        <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
          빠르게 시작하는{" "}
          <span className="text-primary">웹 스타터킷</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          인증, 대시보드, 다크모드가 모두 포함된 Next.js 스타터킷으로
          아이디어를 즉시 구현하세요.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/dashboard">
            <Button size="lg" className="gap-2">
              대시보드 보기 <ArrowRight className="size-4" />
            </Button>
          </Link>
          <Link href="/register">
            <Button size="lg" variant="outline">
              시작하기
            </Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-muted/30 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight">모든 것이 준비되어 있습니다</h2>
            <p className="mt-3 text-muted-foreground">
              개발에 집중할 수 있도록 반복 작업은 이미 해결했습니다.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="border-border/50">
                  <CardHeader>
                    <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="size-5 text-primary" />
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

      {/* Included */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">포함된 항목</h2>
            <p className="mt-3 text-muted-foreground">
              바로 사용할 수 있는 페이지와 컴포넌트가 기본 제공됩니다.
            </p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 max-w-2xl mx-auto">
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
              <Button size="lg" variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10">
                데모 보기
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
