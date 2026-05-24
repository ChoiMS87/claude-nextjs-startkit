import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { PageHeader } from "@/components/shared/page-header"
import { CreateDialog } from "./_components/create-dialog"
import {
  Users,
  TrendingUp,
  DollarSign,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"

export const metadata: Metadata = {
  title: "대시보드",
}

const stats = [
  {
    title: "총 수익",
    value: "₩12,450,000",
    change: "+20.1%",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "활성 사용자",
    value: "2,350",
    change: "+15.3%",
    trend: "up",
    icon: Users,
  },
  {
    title: "신규 가입",
    value: "128",
    change: "-4.5%",
    trend: "down",
    icon: TrendingUp,
  },
  {
    title: "서버 응답",
    value: "98.5%",
    change: "+0.2%",
    trend: "up",
    icon: Activity,
  },
]

const recentUsers = [
  { name: "김민준", email: "minjun@example.com", status: "활성", initials: "김" },
  { name: "이서연", email: "seoyeon@example.com", status: "활성", initials: "이" },
  { name: "박도윤", email: "doyun@example.com", status: "대기", initials: "박" },
  { name: "최지아", email: "jia@example.com", status: "활성", initials: "최" },
  { name: "정시우", email: "siwoo@example.com", status: "비활성", initials: "정" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="대시보드" description="서비스 현황을 한눈에 확인하세요.">
        <CreateDialog />
      </PageHeader>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          const isUp = stat.trend === "up"
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{stat.value}</p>
                <div className="mt-1 flex items-center gap-1 text-xs">
                  {isUp ? (
                    <ArrowUpRight className="size-3 text-green-500" />
                  ) : (
                    <ArrowDownRight className="size-3 text-red-500" />
                  )}
                  <span className={isUp ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}>
                    {stat.change}
                  </span>
                  <span className="text-muted-foreground">지난 달 대비</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Recent Users */}
      <Card>
        <CardHeader>
          <CardTitle>최근 가입 사용자</CardTitle>
          <CardDescription>최근 가입한 5명의 사용자입니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentUsers.map((user) => (
              <div key={user.email} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="size-9">
                    <AvatarFallback className="text-sm">{user.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <Badge
                  variant={
                    user.status === "활성"
                      ? "default"
                      : user.status === "대기"
                      ? "secondary"
                      : "outline"
                  }
                  className="text-xs"
                >
                  {user.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
