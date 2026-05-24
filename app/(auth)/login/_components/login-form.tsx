"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

export function LoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  function validate() {
    const next: { email?: string; password?: string } = {}
    if (!email) next.email = "이메일을 입력해주세요."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "올바른 이메일 형식이 아닙니다."
    if (!password) next.password = "비밀번호를 입력해주세요."
    return next
  }

  function handleLogin() {
    const next = validate()
    if (Object.keys(next).length > 0) { setErrors(next); return }
    router.push("/dashboard")
  }

  function handleGoogleLogin() {
    toast.info("Google 로그인 기능은 준비 중입니다.")
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">로그인</CardTitle>
        <CardDescription>이메일과 비밀번호를 입력해주세요</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">이메일</Label>
          <Input
            id="email"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })) }}
            aria-invalid={errors.email ? true : undefined}
          />
          {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">비밀번호</Label>
            <button
              type="button"
              onClick={() => toast.info("비밀번호 재설정 기능은 준비 중입니다.")}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              비밀번호 찾기
            </button>
          </div>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: undefined })) }}
            aria-invalid={errors.password ? true : undefined}
          />
          {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
        </div>
        <Button className="w-full" onClick={handleLogin}>로그인</Button>
        <Separator />
        <Button variant="outline" className="w-full" onClick={handleGoogleLogin}>
          Google로 계속하기
        </Button>
      </CardContent>
      <CardFooter className="justify-center text-sm text-muted-foreground">
        계정이 없으신가요?&nbsp;
        <Link href="/register" className="font-medium text-foreground hover:underline">
          회원가입
        </Link>
      </CardFooter>
    </Card>
  )
}
