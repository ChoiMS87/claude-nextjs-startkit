"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/shared/page-header"
import { ArrowUpRight, ArrowDownRight, Eye, MousePointerClick, Timer, Users } from "lucide-react"

type Range = "7일" | "30일" | "90일"

const dataByRange: Record<Range, {
  stats: { title: string; value: string; change: string; trend: "up" | "down"; icon: typeof Eye }[]
  bars: { label: string; value: number }[]
  sources: { name: string; share: number }[]
}> = {
  "7일": {
    stats: [
      { title: "페이지뷰", value: "48,210", change: "+12.4%", trend: "up", icon: Eye },
      { title: "방문자", value: "12,840", change: "+8.1%", trend: "up", icon: Users },
      { title: "클릭률", value: "4.7%", change: "-0.6%", trend: "down", icon: MousePointerClick },
      { title: "평균 체류", value: "2분 41초", change: "+5.2%", trend: "up", icon: Timer },
    ],
    bars: [
      { label: "월", value: 42 }, { label: "화", value: 58 }, { label: "수", value: 71 },
      { label: "목", value: 49 }, { label: "금", value: 88 }, { label: "토", value: 63 }, { label: "일", value: 35 },
    ],
    sources: [
      { name: "직접 유입", share: 38 }, { name: "검색", share: 31 },
      { name: "소셜", share: 19 }, { name: "추천", share: 12 },
    ],
  },
  "30일": {
    stats: [
      { title: "페이지뷰", value: "210,540", change: "+18.9%", trend: "up", icon: Eye },
      { title: "방문자", value: "54,120", change: "+11.3%", trend: "up", icon: Users },
      { title: "클릭률", value: "5.1%", change: "+0.4%", trend: "up", icon: MousePointerClick },
      { title: "평균 체류", value: "2분 58초", change: "+2.1%", trend: "up", icon: Timer },
    ],
    bars: [
      { label: "1주", value: 64 }, { label: "2주", value: 78 }, { label: "3주", value: 55 }, { label: "4주", value: 92 },
    ],
    sources: [
      { name: "검색", share: 41 }, { name: "직접 유입", share: 29 },
      { name: "소셜", share: 18 }, { name: "추천", share: 12 },
    ],
  },
  "90일": {
    stats: [
      { title: "페이지뷰", value: "612,300", change: "+24.6%", trend: "up", icon: Eye },
      { title: "방문자", value: "158,900", change: "+15.7%", trend: "up", icon: Users },
      { title: "클릭률", value: "4.9%", change: "-0.2%", trend: "down", icon: MousePointerClick },
      { title: "평균 체류", value: "3분 12초", change: "+6.8%", trend: "up", icon: Timer },
    ],
    bars: [
      { label: "1월", value: 58 }, { label: "2월", value: 72 }, { label: "3월", value: 95 },
    ],
    sources: [
      { name: "검색", share: 44 }, { name: "직접 유입", share: 27 },
      { name: "소셜", share: 17 }, { name: "추천", share: 12 },
    ],
  },
}

const ranges: Range[] = ["7일", "30일", "90일"]

export default function AnalyticsPage() {
  const [range, setRange] = useState<Range>("7일")
  const data = dataByRange[range]
  const maxBar = Math.max(...data.bars.map((b) => b.value))

  return (
    <div className="space-y-6">
      <PageHeader title="분석" description="트래픽과 사용자 행동을 분석합니다.">
        <div className="flex gap-1">
          {ranges.map((r) => (
            <Button
              key={r}
              size="sm"
              variant={range === r ? "default" : "outline"}
              onClick={() => setRange(r)}
            >
              {r}
            </Button>
          ))}
        </div>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.stats.map((stat) => {
          const Icon = stat.icon
          const isUp = stat.trend === "up"
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <Icon className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{stat.value}</p>
                <div className="mt-1 flex items-center gap-1 text-xs">
                  {isUp ? <ArrowUpRight className="size-3 text-green-500" /> : <ArrowDownRight className="size-3 text-red-500" />}
                  <span className={isUp ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}>{stat.change}</span>
                  <span className="text-muted-foreground">지난 기간 대비</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>방문 추이</CardTitle>
            <CardDescription>최근 {range} 동안의 방문자 추이입니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-48 items-end justify-between gap-2">
              {data.bars.map((bar) => (
                <div key={bar.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <div
                    className="w-full rounded-t-md bg-primary/80 transition-all"
                    style={{ height: `${(bar.value / maxBar) * 85}%` }}
                    title={`${bar.value}`}
                  />
                  <span className="text-xs text-muted-foreground">{bar.label}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>유입 경로</CardTitle>
            <CardDescription>소스별 방문 비중</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.sources.map((s) => (
              <div key={s.name} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span>{s.name}</span>
                  <span className="text-muted-foreground">{s.share}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${s.share}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
