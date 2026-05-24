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

type Errors = { firstName?: string; email?: string; password?: string }

export function RegisterForm() {
  const router = useRouter()
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<Errors>({})

  function validate() {
    const next: Errors = {}
    if (!firstName.trim()) next.firstName = "이름을 입력해주세요."
    if (!email) next.email = "이메일을 입력해주세요."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "올바른 이메일 형식이 아닙니다."
    if (!password) next.password = "비밀번호를 입력해주세요."
    else if (password.length < 8) next.password = "비밀번호는 8자 이상이어야 합니다."
    return next
  }

  function handleRegister() {
    const next = validate()
    if (Object.keys(next).length > 0) { setErrors(next); return }
    router.push("/login")
  }

  function handleGoogleLogin() {
    toast.info("Google 로그인은 준비 중입니다.")
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">회원가입</CardTitle>
        <CardDescription>새 계정을 만들어 시작하세요</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="firstName">이름</Label>
            <Input
              id="firstName"
              placeholder="홍"
              value={firstName}
              onChange={(e) => { setFirstName(e.target.value); setErrors((p) => ({ ...p, firstName: undefined })) }}
              aria-invalid={errors.firstName ? true : undefined}
            />
            {errors.firstName && <p className="text-xs text-destructive">{errors.firstName}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName">성</Label>
            <Input
              id="lastName"
              placeholder="길동"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>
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
          <Label htmlFor="password">비밀번호</Label>
          <Input
            id="password"
            type="password"
            placeholder="8자 이상 입력하세요"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: undefined })) }}
            aria-invalid={errors.password ? true : undefined}
          />
          {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
        </div>
        <Button className="w-full" onClick={handleRegister}>회원가입</Button>
        <Separator />
        <Button variant="outline" className="w-full" onClick={handleGoogleLogin}>
          Google로 계속하기
        </Button>
      </CardContent>
      <CardFooter className="justify-center text-sm text-muted-foreground">
        이미 계정이 있으신가요?&nbsp;
        <Link href="/login" className="font-medium text-foreground hover:underline">
          로그인
        </Link>
      </CardFooter>
    </Card>
  )
}
