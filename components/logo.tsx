import Image from "next/image"

import { cn } from "@/lib/utils"

/** The Skill Otter logo, otter and name. Size it by height. `onDark` is for dark backgrounds. */
export function Logo({ className, onDark }: { className?: string; onDark?: boolean }) {
  return (
    <Image
      src={onDark ? "/logo-on-dark.svg" : "/logo.svg"}
      alt="Skill Otter"
      width={100}
      height={41}
      loading="eager"
      className={cn("h-11 w-auto", className)}
    />
  )
}

/** The otter without whiskers, for small sizes such as the collapsed sidebar. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image src="/logo-mark.svg" alt="Skill Otter" width={38} height={41} className={cn("h-10 w-auto", className)} />
  )
}
