import type { NavItem, NavGroup, SiteConfig } from "@/lib/types"
import {
  LayoutDashboard,
  Users,
  Settings,
  BarChart3,
  FileText,
  Bell,
} from "lucide-react"

export const siteConfig: SiteConfig = {
  name: "StartKit",
  description: "Next.js 스타터킷으로 빠르게 개발을 시작하세요.",
  url: "https://example.com",
}

export const marketingNav: NavItem[] = [
  { title: "홈", href: "/" },
  { title: "기능", href: "/features" },
]

export const dashboardNav: NavGroup[] = [
  {
    items: [
      { title: "대시보드", href: "/dashboard", icon: LayoutDashboard },
      { title: "분석", href: "/dashboard/analytics", icon: BarChart3 },
      { title: "알림", href: "/dashboard/notifications", icon: Bell, badge: "3" },
    ],
  },
  {
    title: "관리",
    items: [
      { title: "사용자", href: "/dashboard/users", icon: Users },
      { title: "문서", href: "/dashboard/documents", icon: FileText },
      { title: "설정", href: "/dashboard/settings", icon: Settings },
    ],
  },
]
