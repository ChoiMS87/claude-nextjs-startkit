"use client"

import { useState } from "react"
import { Plus, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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

const types = ["프로젝트", "문서", "사용자"] as const

export function CreateDialog() {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [type, setType] = useState<(typeof types)[number]>("프로젝트")
  const [description, setDescription] = useState("")
  const [created, setCreated] = useState<string | null>(null)

  function reset() {
    setTitle("")
    setType("프로젝트")
    setDescription("")
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    setCreated(`"${title}" ${type}이(가) 생성되었습니다.`)
    reset()
    setOpen(false)
  }

  return (
    <div className="flex items-center gap-2">
      {created && (
        <span className="hidden items-center gap-1 text-xs text-green-600 sm:flex dark:text-green-400">
          <Check className="size-3" /> {created}
        </span>
      )}
      <Dialog
        open={open}
        onOpenChange={(o) => {
          setOpen(o)
          if (o) setCreated(null)
        }}
      >
        <DialogTrigger asChild>
          <Button size="sm" className="gap-2">
            <Plus className="size-4" /> 새로 만들기
          </Button>
        </DialogTrigger>
        <DialogContent>
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>새 항목 만들기</DialogTitle>
              <DialogDescription>
                생성할 항목의 정보를 입력하세요.
              </DialogDescription>
            </DialogHeader>
            <div className="my-4 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="create-title">제목</Label>
                <Input
                  id="create-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="제목을 입력하세요"
                  autoFocus
                />
              </div>
              <div className="space-y-2">
                <Label>유형</Label>
                <div className="flex gap-2">
                  {types.map((t) => (
                    <Button
                      key={t}
                      type="button"
                      size="sm"
                      variant={type === t ? "default" : "outline"}
                      onClick={() => setType(t)}
                    >
                      {t}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="create-desc">설명</Label>
                <Textarea
                  id="create-desc"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="설명을 입력하세요 (선택)"
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline" size="sm">
                  취소
                </Button>
              </DialogClose>
              <Button type="submit" size="sm" disabled={!title.trim()}>
                만들기
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
