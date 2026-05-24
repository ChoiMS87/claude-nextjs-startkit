import Link from "next/link"
import { Logo } from "@/components/shared/logo"
import { siteConfig } from "@/lib/constants"

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <Logo />
            <p className="text-sm text-muted-foreground">{siteConfig.description}</p>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <Link href="/features" className="hover:text-foreground">기능</Link>
            <Link href="/login" className="hover:text-foreground">로그인</Link>
            <Link href="/register" className="hover:text-foreground">회원가입</Link>
            <Link href="/dashboard" className="hover:text-foreground">대시보드</Link>
          </nav>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
