"use client"

import { useMemo, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
import { FileText, FileSpreadsheet, FileImage, MoreHorizontal, Search, FilePlus, Download, Trash2 } from "lucide-react"

type Doc = {
  id: number
  name: string
  kind: "문서" | "스프레드시트" | "이미지"
  size: string
  modified: string
}

const iconByKind = {
  문서: { icon: FileText, cls: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
  스프레드시트: { icon: FileSpreadsheet, cls: "bg-green-500/10 text-green-600 dark:text-green-400" },
  이미지: { icon: FileImage, cls: "bg-purple-500/10 text-purple-600 dark:text-purple-400" },
} as const

const initialDocs: Doc[] = [
  { id: 1, name: "2026 사업계획서.docx", kind: "문서", size: "2.4 MB", modified: "2026-05-20" },
  { id: 2, name: "1분기 매출.xlsx", kind: "스프레드시트", size: "880 KB", modified: "2026-05-18" },
  { id: 3, name: "브랜드 로고.png", kind: "이미지", size: "1.1 MB", modified: "2026-05-15" },
  { id: 4, name: "회의록.docx", kind: "문서", size: "340 KB", modified: "2026-05-12" },
  { id: 5, name: "사용자 통계.xlsx", kind: "스프레드시트", size: "1.6 MB", modified: "2026-05-09" },
]

export default function DocumentsPage() {
  const [docs, setDocs] = useState(initialDocs)
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return docs
    return docs.filter((d) => d.name.toLowerCase().includes(q))
  }, [docs, query])

  const remove = (id: number) => setDocs((prev) => prev.filter((d) => d.id !== id))

  const addDoc = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    const fileName = name.includes(".") ? name : `${name}.docx`
    setDocs((prev) => [
      { id: Date.now(), name: fileName, kind: "문서", size: "0 KB", modified: "2026-05-24" },
      ...prev,
    ])
    setName("")
    setOpen(false)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="문서" description={`총 ${docs.length}개의 문서`}>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2">
              <FilePlus className="size-4" /> 새 문서
            </Button>
          </DialogTrigger>
          <DialogContent>
            <form onSubmit={addDoc}>
              <DialogHeader>
                <DialogTitle>새 문서</DialogTitle>
                <DialogDescription>문서 이름을 입력하세요.</DialogDescription>
              </DialogHeader>
              <div className="my-4 space-y-2">
                <Label htmlFor="doc-name">문서 이름</Label>
                <Input id="doc-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="새 문서.docx" autoFocus />
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="outline" size="sm">취소</Button>
                </DialogClose>
                <Button type="submit" size="sm" disabled={!name.trim()}>만들기</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </PageHeader>

      <div className="relative max-w-sm">
        <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="문서 이름 검색" className="pl-8" />
      </div>

      <Card>
        <CardContent className="divide-y p-0">
          {filtered.length === 0 ? (
            <p className="p-8 text-center text-sm text-muted-foreground">검색 결과가 없습니다.</p>
          ) : (
            filtered.map((d) => {
              const { icon: Icon, cls } = iconByKind[d.kind]
              return (
                <div key={d.id} className="flex items-center justify-between gap-3 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${cls}`}>
                      <Icon className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{d.name}</p>
                      <p className="text-xs text-muted-foreground">{d.size} · {d.modified}</p>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon-sm" aria-label="작업">
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onSelect={() => alert(`${d.name} 다운로드 (데모)`)}>
                        <Download className="size-4" /> 다운로드
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive" onSelect={() => remove(d.id)}>
                        <Trash2 className="size-4" /> 삭제
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              )
            })
          )}
        </CardContent>
      </Card>
    </div>
  )
}
