"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { PageHeader } from "@/components/shared/page-header"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { toast } from "sonner"

const notifySettings = [
  { key: "email", label: "이메일 알림", description: "중요 활동을 이메일로 받습니다.", default: true },
  { key: "push", label: "푸시 알림", description: "브라우저 푸시 알림을 받습니다.", default: false },
  { key: "weekly", label: "주간 리포트", description: "매주 요약 리포트를 받습니다.", default: true },
] as const

export default function SettingsPage() {
  const [name, setName] = useState("김민준")
  const [email, setEmail] = useState("minjun@example.com")
  const [toggles, setToggles] = useState<Record<string, boolean>>(
    Object.fromEntries(notifySettings.map((s) => [s.key, s.default]))
  )

  const save = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("변경사항이 저장되었습니다.")
  }

  return (
    <div className="space-y-6">
      <PageHeader title="설정" description="계정과 환경설정을 관리합니다." />

      <form onSubmit={save} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>프로필</CardTitle>
            <CardDescription>계정 기본 정보를 수정합니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">이름</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="max-w-sm" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">이메일</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="max-w-sm" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>알림</CardTitle>
            <CardDescription>받을 알림 종류를 선택합니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            {notifySettings.map((s, i) => (
              <div key={s.key}>
                {i > 0 && <Separator className="my-1" />}
                <div className="flex items-center justify-between py-2">
                  <div className="space-y-0.5">
                    <Label htmlFor={`toggle-${s.key}`} className="cursor-pointer">{s.label}</Label>
                    <p className="text-sm text-muted-foreground">{s.description}</p>
                  </div>
                  <Switch
                    id={`toggle-${s.key}`}
                    checked={toggles[s.key]}
                    onCheckedChange={(v) => setToggles((prev) => ({ ...prev, [s.key]: v }))}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>테마</CardTitle>
            <CardDescription>화면 테마를 변경합니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>다크 모드</Label>
                <p className="text-sm text-muted-foreground">라이트/다크 모드를 전환합니다.</p>
              </div>
              <ThemeToggle />
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center justify-end gap-3">
          <Button type="submit" size="sm">변경사항 저장</Button>
        </div>
      </form>
    </div>
  )
}
