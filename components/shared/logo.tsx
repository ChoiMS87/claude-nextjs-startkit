import { Layers } from "lucide-react"
import Link from "next/link"
import { siteConfig } from "@/lib/constants"
import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  iconOnly?: boolean
}

export function Logo({ className, iconOnly }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2 font-bold text-foreground", className)}
    >
      <Layers className="size-6 text-primary" />
      {!iconOnly && <span>{siteConfig.name}</span>}
    </Link>
  )
}
