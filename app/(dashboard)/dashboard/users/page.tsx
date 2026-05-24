"use client"

import { useMemo, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { PageHeader } from "@/components/shared/page-header"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { MoreHorizontal, Search, UserPlus, Pencil, Trash2 } from "lucide-react"

type User = {
  id: number
  name: string
  email: string
  role: string
  status: "활성" | "대기" | "비활성"
  initials: string
}

const initialUsers: User[] = [
  { id: 1, name: "김민준", email: "minjun@example.com", role: "관리자", status: "활성", initials: "김" },
  { id: 2, name: "이서연", email: "seoyeon@example.com", role: "편집자", status: "활성", initials: "이" },
  { id: 3, name: "박도윤", email: "doyun@example.com", role: "뷰어", status: "대기", initials: "박" },
  { id: 4, name: "최지아", email: "jia@example.com", role: "편집자", status: "활성", initials: "최" },
  { id: 5, name: "정시우", email: "siwoo@example.com", role: "뷰어", status: "비활성", initials: "정" },
]

const statusVariant = (s: User["status"]) =>
  s === "활성" ? "default" : s === "대기" ? "secondary" : "outline"

export default function UsersPage() {
  const [users, setUsers] = useState(initialUsers)
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return users
    return users.filter(
      (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    )
  }, [users, query])

  const remove = (id: number) => setUsers((prev) => prev.filter((u) => u.id !== id))

  const addUser = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    setUsers((prev) => [
      { id: Date.now(), name, email, role: "뷰어", status: "대기", initials: name.trim()[0] },
      ...prev,
    ])
    setName("")
    setEmail("")
    setOpen(false)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="사용자" description={`총 ${users.length}명의 사용자`}>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2">
              <UserPlus className="size-4" /> 사용자 추가
            </Button>
          </DialogTrigger>
          <DialogContent>
            <form onSubmit={addUser}>
              <DialogHeader>
                <DialogTitle>사용자 추가</DialogTitle>
                <DialogDescription>새 사용자의 정보를 입력하세요.</DialogDescription>
              </DialogHeader>
              <div className="my-4 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="user-name">이름</Label>
                  <Input id="user-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="홍길동" autoFocus />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="user-email">이메일</Label>
                  <Input id="user-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" />
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="outline" size="sm">취소</Button>
                </DialogClose>
                <Button type="submit" size="sm" disabled={!name.trim() || !email.trim()}>추가</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </PageHeader>

      <div className="relative max-w-sm">
        <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="이름 또는 이메일 검색"
          className="pl-8"
        />
      </div>

      <Card>
        <CardContent className="divide-y p-0">
          {filtered.length === 0 ? (
            <p className="p-8 text-center text-sm text-muted-foreground">검색 결과가 없습니다.</p>
          ) : (
            filtered.map((u) => (
              <div key={u.id} className="flex items-center justify-between gap-3 p-4">
                <div className="flex items-center gap-3">
                  <Avatar className="size-9">
                    <AvatarFallback className="text-sm">{u.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{u.name}</p>
                    <p className="text-xs text-muted-foreground">{u.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden text-xs text-muted-foreground sm:block">{u.role}</span>
                  <Badge variant={statusVariant(u.status)} className="text-xs">{u.status}</Badge>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon-sm" aria-label="작업">
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onSelect={() => alert(`${u.name} 편집 (데모)`)}>
                        <Pencil className="size-4" /> 편집
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive" onSelect={() => remove(u.id)}>
                        <Trash2 className="size-4" /> 삭제
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  )
}
