"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/shared/page-header"
import { UserPlus, MessageSquare, AlertTriangle, CheckCircle2, CreditCard, CheckCheck } from "lucide-react"

type Notification = {
  id: number
  icon: typeof UserPlus
  title: string
  description: string
  time: string
  read: boolean
  tone: "default" | "success" | "warning"
}

const initial: Notification[] = [
  { id: 1, icon: UserPlus, title: "새 사용자 가입", description: "김민준님이 가입했습니다.", time: "방금 전", read: false, tone: "default" },
  { id: 2, icon: CreditCard, title: "결제 완료", description: "₩49,000 결제가 처리되었습니다.", time: "10분 전", read: false, tone: "success" },
  { id: 3, icon: AlertTriangle, title: "서버 사용량 경고", description: "CPU 사용량이 85%를 초과했습니다.", time: "1시간 전", read: false, tone: "warning" },
  { id: 4, icon: MessageSquare, title: "새 댓글", description: "이서연님이 댓글을 남겼습니다.", time: "3시간 전", read: true, tone: "default" },
  { id: 5, icon: CheckCircle2, title: "배포 성공", description: "v0.1.0 배포가 완료되었습니다.", time: "어제", read: true, tone: "success" },
]

const toneClass: Record<Notification["tone"], string> = {
  default: "bg-muted text-foreground",
  success: "bg-green-500/10 text-green-600 dark:text-green-400",
  warning: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
}

export default function NotificationsPage() {
  const [items, setItems] = useState(initial)
  const unread = items.filter((i) => !i.read).length

  const markAll = () => setItems((prev) => prev.map((i) => ({ ...i, read: true })))
  const toggle = (id: number) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, read: true } : i)))

  return (
    <div className="space-y-6">
      <PageHeader
        title="알림"
        description={unread > 0 ? `읽지 않은 알림 ${unread}개` : "모든 알림을 확인했습니다."}
      >
        <Button size="sm" variant="outline" className="gap-2" onClick={markAll} disabled={unread === 0}>
          <CheckCheck className="size-4" /> 모두 읽음
        </Button>
      </PageHeader>

      <Card>
        <CardContent className="divide-y p-0">
          {items.map((n) => {
            const Icon = n.icon
            return (
              <button
                key={n.id}
                onClick={() => toggle(n.id)}
                className="flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-muted/50"
              >
                <div className={`flex size-9 shrink-0 items-center justify-center rounded-full ${toneClass[n.tone]}`}>
                  <Icon className="size-4" />
                </div>
                <div className="flex-1 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium">{n.title}</p>
                    {!n.read && <span className="size-2 shrink-0 rounded-full bg-primary" aria-label="안읽음" />}
                  </div>
                  <p className="text-sm text-muted-foreground">{n.description}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">{n.time}</span>
              </button>
            )
          })}
        </CardContent>
      </Card>

      {unread === 0 && (
        <div className="flex justify-center">
          <Badge variant="secondary" className="gap-1">
            <CheckCheck className="size-3" /> 모든 알림 확인됨
          </Badge>
        </div>
      )}
    </div>
  )
}
